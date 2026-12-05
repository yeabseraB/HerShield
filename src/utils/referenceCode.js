import crypto from 'crypto';

// 31 characters: no 0/O, 1/I/L so codes are easy to read aloud or copy by hand.
const ALPHABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
const CODE_LENGTH = 12; // 31^12 is about 7.9 x 10^17 combinations

function getSecret() {
  if (!process.env.REFERENCE_CODE_SECRET) {
    throw new Error('REFERENCE_CODE_SECRET is not set');
  }
  return process.env.REFERENCE_CODE_SECRET;
}

// "abcd-efgh 2345" -> "ABCDEFGH2345"
export function normalizeReferenceCode(input) {
  return String(input || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
}

export function isValidReferenceCode(input) {
  const n = normalizeReferenceCode(input);
  return n.length === CODE_LENGTH && [...n].every((c) => ALPHABET.includes(c));
}

// Deterministic keyed hash, so we can look a code up without storing it.
export function hashReferenceCode(input) {
  return crypto.createHmac('sha256', getSecret())
    .update(normalizeReferenceCode(input))
    .digest('hex');
}

// Returns the code to show the survivor ONCE, and the hash to store.
export function generateReferenceCode() {
  let raw = '';
  for (let i = 0; i < CODE_LENGTH; i++) {
    raw += ALPHABET[crypto.randomInt(ALPHABET.length)]; // unbiased CSPRNG
  }
  const code = `${raw.slice(0, 4)}-${raw.slice(4, 8)}-${raw.slice(8, 12)}`;
  return { code, hash: hashReferenceCode(raw) };
}
