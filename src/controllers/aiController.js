import { pool } from '../config/db.js';
import { LANGUAGES, SERVICE_CATEGORIES } from '../config/constants.js';
import { EMERGENCY_CONTACTS } from '../config/emergency.js';
import { SUGGESTED_QUESTIONS, FALLBACK_REPLY, EMERGENCY_MESSAGE, DISCLAIMER } from '../config/i18n.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { HttpError } from '../utils/errors.js';
import { assertValid, isString, isOneOf, isLatitude, isLongitude } from '../utils/validators.js';
import { searchVerifiedProviders } from '../models/locationModel.js';
import {
  detectEmergency, guessCategories, askAssistant, classifyNeeds,
  scoreProviders, capPerCategory,
} from '../services/assistantService.js';
import { GeminiUnavailableError } from '../services/geminiService.js';

// Shared by chat and recommend: "both coordinates or neither".
function readLocation(body, errors) {
  const { latitude, longitude } = body;
  if (latitude === undefined && longitude === undefined) return { lat: null, lng: null };
  if (!isLatitude(latitude)) errors.latitude = 'Must be between -90 and 90';
  if (!isLongitude(longitude)) errors.longitude = 'Must be between -180 and 180';
  return { lat: Number(latitude), lng: Number(longitude) };
}

function readLanguage(body, errors) {
  const language = body.language === undefined ? 'en' : body.language;
  if (!isOneOf(language, LANGUAGES)) errors.language = `Must be one of: ${LANGUAGES.join(', ')}`;
  return language;
}

// GET /api/ai/suggestions?language=am
export const getSuggestions = asyncHandler(async (req, res) => {
  const language = req.query.language || 'en';
  if (!isOneOf(language, LANGUAGES)) throw new HttpError(400, `language must be one of: ${LANGUAGES.join(', ')}`);
  res.json({ success: true, language, suggestions: SUGGESTED_QUESTIONS[language], disclaimer: DISCLAIMER[language] });
});

// POST /api/ai/chat  (public)
export const chat = asyncHandler(async (req, res) => {
  const b = req.body || {};
  const errors = {};
  if (!isString(b.message, 1, 1000)) errors.message = 'Required, 1-1000 characters';
  if (b.history !== undefined && !Array.isArray(b.history)) errors.history = 'Must be an array';
  const language = readLanguage(b, errors);
  const { lat, lng } = readLocation(b, errors);
  assertValid(errors);

  const keywordEmergency = detectEmergency(b.message);
  let reply; let categories; let urgent = keywordEmergency; let ai_available = true;

  try {
    const ai = await askAssistant({ message: b.message, history: b.history, language });
    reply = ai.reply; categories = ai.categories; urgent = urgent || ai.urgent;
  } catch (err) {
    // Gemini down / no key / bad output: the chatbot degrades gracefully instead of failing.
    if (!(err instanceof GeminiUnavailableError) && err.message !== 'Bad model output') throw err;
    ai_available = false;
    reply = FALLBACK_REPLY[language];
    categories = guessCategories(b.message);
    if (categories.length === 0) categories = [...SERVICE_CATEGORIES]; // show everything rather than nothing
  }

  // Provider details always come from OUR database, never from the model.
  let providers = [];
  if (categories.length) {
    const found = await searchVerifiedProviders(pool, {
      lat, lng, categories, excludeUnavailable: true, limit: 30,
    });
    providers = capPerCategory(found, 3);
  }

  res.json({
    success: true,
    reply,
    language,
    urgent,
    emergency: urgent ? { message: EMERGENCY_MESSAGE[language], contacts: EMERGENCY_CONTACTS } : null,
    suggested_categories: categories,
    providers,
    ai_available,
    disclaimer: DISCLAIMER[language],
  });
});

// POST /api/ai/recommend  (public)
export const recommend = asyncHandler(async (req, res) => {
  const b = req.body || {};
  const errors = {};
  if (b.support_category !== undefined && !isOneOf(b.support_category, SERVICE_CATEGORIES))
    errors.support_category = `Must be one of: ${SERVICE_CATEGORIES.join(', ')}`;
  if (b.needs !== undefined && !isString(b.needs, 1, 1000)) errors.needs = '1-1000 characters';
  if (b.radius_km !== undefined && !(Number(b.radius_km) > 0 && Number(b.radius_km) <= 500))
    errors.radius_km = 'Must be between 1 and 500';
  const language = readLanguage(b, errors);
  const { lat, lng } = readLocation(b, errors);
  assertValid(errors);

  let categories = []; let ai_used = false;
  if (b.support_category) categories = [b.support_category];
  else if (b.needs) ({ categories, ai_used } = await classifyNeeds(b.needs, language));

  const candidates = await searchVerifiedProviders(pool, {
    lat, lng, radiusKm: b.radius_km ? Number(b.radius_km) : null,
    categories: categories.length ? categories : null, excludeUnavailable: true, limit: 50,
  });

  res.json({
    success: true,
    language,
    categories,
    ai_used,
    recommendations: scoreProviders(candidates, categories).slice(0, 5),
    disclaimer: DISCLAIMER[language],
  });
});
