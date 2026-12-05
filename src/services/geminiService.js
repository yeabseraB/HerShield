// Thin wrapper over the Gemini REST API (uses Node's built-in fetch, no extra package).

export class GeminiUnavailableError extends Error {}

const TIMEOUT_MS = 15000;

export function isGeminiConfigured() {
  return Boolean(process.env.GEMINI_API_KEY);
}

/**
 * Ask Gemini for a JSON object that follows `schema`.
 * @param systemInstruction string
 * @param contents [{ role: 'user'|'model', text }]
 * @param schema Gemini responseSchema (types in UPPERCASE: OBJECT, STRING, ARRAY, BOOLEAN)
 * @returns parsed object. Throws GeminiUnavailableError on any failure.
 */
export async function generateJson({ systemInstruction, contents, schema }) {
  if (!isGeminiConfigured()) throw new GeminiUnavailableError('GEMINI_API_KEY not set');

  const base = process.env.GEMINI_BASE_URL || 'https://generativelanguage.googleapis.com';
  const model = process.env.GEMINI_MODEL || 'gemini-3.7-flash';
  const url = `${base}/v1beta/models/${encodeURIComponent(model)}:generateContent`;

  const body = {
    systemInstruction: { parts: [{ text: systemInstruction }] },
    contents: contents.map((c) => ({ role: c.role, parts: [{ text: c.text }] })),
    generationConfig: {
      responseMimeType: 'application/json',
      responseSchema: schema,
      temperature: 0.4,
      maxOutputTokens: 2048,
    },
  };

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': process.env.GEMINI_API_KEY },
      body: JSON.stringify(body),
      signal: controller.signal,
    });
    if (!res.ok) throw new GeminiUnavailableError(`Gemini HTTP ${res.status}`);
    const data = await res.json();
    const text = data?.candidates?.[0]?.content?.parts?.map((p) => p.text || '').join('');
    if (!text) throw new GeminiUnavailableError('Empty Gemini response (possibly blocked)');
    return JSON.parse(text);
  } catch (err) {
    if (err instanceof GeminiUnavailableError) throw err;
    throw new GeminiUnavailableError(err.name === 'AbortError' ? 'Gemini timeout' : 'Gemini call failed');
  } finally {
    clearTimeout(timer);
  }
}
