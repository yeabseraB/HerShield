
// Single source of truth for allowed values.
// Shared between backend and frontend.

// ---------- User Roles ----------
export const ROLES = {
  ADMIN: 'admin',
  PROVIDER: 'provider',
};

// ---------- Consent ----------
export const CONSENT_TYPES = [
  'referral',
  'contact',
  'data_sharing',
];

// ---------- Service Categories ----------
export const SERVICE_CATEGORIES = [
  'healthcare',
  'legal',
  'psychological',
  'protection',
];

// ---------- Verification ----------
export const VERIFICATION_STATUSES = [
  'pending',
  'verified',
  'rejected',
  'suspended',
];

// ---------- Availability ----------
export const AVAILABILITY = [
  'available',
  'limited',
  'unavailable',
];

// ---------- Referral ----------
export const REFERRAL_STATUSES = [
  'pending',
  'accepted',
  'in_progress',
  'completed',
  'declined',
  'cancelled',
];

// Allowed referral status transitions.
// Empty array means final state.
export const REFERRAL_TRANSITIONS = {
  pending: ['accepted', 'declined', 'cancelled'],
  accepted: ['in_progress', 'cancelled'],
  in_progress: ['completed', 'cancelled'],
  completed: [],
  declined: [],
  cancelled: [],
};

// Referral status → Assistance request status.
export const REQUEST_STATUS_FOR_REFERRAL = {
  pending: 'referred',
  accepted: 'referred',
  in_progress: 'in_progress',
  completed: 'completed',
  declined: 'submitted',
  cancelled: 'submitted',
};

// ---------- General Messages ----------
export const GENERIC_NOT_FOUND =
  'No request found for this reference code.';

// ---------- Languages ----------
export const LANGUAGES = [
  'en', // English
  'am', // Amharic
  'om', // Afaan Oromo
  'ti', // Tigrinya
];

// ---------- Organizations ----------
export const ONE_STOP_CENTER_TYPE = 'one_stop_center';

// ---------- Analytics & Privacy ----------
export const DEFAULT_MIN_GROUP_SIZE = 5;
