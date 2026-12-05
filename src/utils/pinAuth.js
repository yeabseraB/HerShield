// Discreet survivor access control.
// Stores a salted SHA-256 hash of the user's PIN in localStorage and an
// active-session flag in sessionStorage (cleared when the tab closes).
// This is a usability/privacy layer for the frontend demo — a real
// deployment must enforce authentication and authorization on the backend.

const ACCOUNT_KEY = 'tila.vault';
const SESSION_KEY = 'tila.session';

async function sha256(text) {
  const data = new TextEncoder().encode(text);
  const buf = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('');
}

function randomSalt() {
  const arr = new Uint8Array(16);
  crypto.getRandomValues(arr);
  return Array.from(arr).map((b) => b.toString(16).padStart(2, '0')).join('');
}

export async function registerPin(pin) {
  const salt = randomSalt();
  const hash = await sha256(`${salt}:${pin}`);
  localStorage.setItem(ACCOUNT_KEY, JSON.stringify({ salt, hash, createdAt: Date.now() }));
  startSession();
}

export async function verifyPin(pin) {
  try {
    const raw = localStorage.getItem(ACCOUNT_KEY);
    if (!raw) return false;
    const { salt, hash } = JSON.parse(raw);
    return (await sha256(`${salt}:${pin}`)) === hash;
  } catch {
    return false;
  }
}

export function hasAccount() {
  try {
    return Boolean(localStorage.getItem(ACCOUNT_KEY));
  } catch {
    return false;
  }
}

export function startSession() {
  try {
    sessionStorage.setItem(SESSION_KEY, String(Date.now()));
  } catch {
    /* storage unavailable */
  }
}

export function hasSession() {
  try {
    return Boolean(sessionStorage.getItem(SESSION_KEY));
  } catch {
    return false;
  }
}

export function endSession() {
  try {
    sessionStorage.removeItem(SESSION_KEY);
  } catch {
    /* storage unavailable */
  }
}

// Simple PIN policy: 4–8 digits.
export function isValidPin(pin) {
  return /^\d{4,8}$/.test(pin);
}
