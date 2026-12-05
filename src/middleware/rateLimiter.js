import rateLimit from 'express-rate-limit';

// Public endpoints that take a reference code are brute-force targets.
export const referenceCodeLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20,                       // 20 attempts per IP per 15 min
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: 'Too many attempts. Please try again later.' },
});

// Chatbot calls cost money (Gemini) and can be abused.
export const aiLimiter = rateLimit({
  windowMs: 60 * 1000,
  limit: Number(process.env.AI_RATE_LIMIT) || 15, // messages per IP per minute (raise only for testing)
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: 'Too many messages. Please wait a moment.' },
});
