import axios from 'axios';

// Axios instance for the Express backend in ../BACKEND.
// VITE_API_BASE_URL configures the base URL; no secrets live here.
const USE_MOCK = import.meta.env.VITE_USE_MOCK !== 'false';

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api',
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
});

export function isMockMode() {
  return USE_MOCK;
}

// Helper: run a request, falling back to a mock handler when mock mode
// is enabled or the backend is unreachable.
export async function withMockFallback(requestFn, mockFn) {
  if (USE_MOCK) return mockFn();
  try {
    return await requestFn();
  } catch {
    return mockFn();
  }
}
