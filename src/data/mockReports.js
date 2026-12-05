// Demonstration assistance requests. Synthetic data only —
// no real survivor information. Reference codes follow TLA-YYYY-NNNN.

export const STATUS = {
  received: 'received',
  assigned: 'assigned',
  responded: 'responded',
  progress: 'progress',
  completed: 'completed',
};

export const STATUS_LABELS = {
  received: 'Request received',
  assigned: 'Referral assigned',
  responded: 'Provider responded',
  progress: 'Assistance in progress',
  completed: 'Completed',
};

export const URGENCY_LABELS = {
  low: 'Not urgent',
  medium: 'Within days',
  high: 'Urgent',
};

export const CATEGORY_LABELS = {
  healthcare: 'Healthcare',
  legal: 'Legal',
  psychological: 'Psychological',
  protection: 'Protection & Shelter',
};

export const mockReports = [
  {
    ref: 'TLA-2026-0001',
    category: 'healthcare',
    submittedAt: '2026-12-01T09:12:00Z',
    urgency: 'medium',
    status: 'progress',
    assignedProvider: 'Addis Community Health Center',
    language: 'am',
    contactPreference: 'message',
    consentGiven: true,
  },
  {
    ref: 'TLA-2026-0002',
    category: 'legal',
    submittedAt: '2026-12-02T14:40:00Z',
    urgency: 'high',
    status: 'assigned',
    assignedProvider: 'Mekelle Rights Advocacy Group',
    language: 'ti',
    contactPreference: 'phone',
    consentGiven: true,
  },
  {
    ref: 'TLA-2026-0003',
    category: 'psychological',
    submittedAt: '2026-12-03T08:05:00Z',
    urgency: 'low',
    status: 'received',
    assignedProvider: null,
    language: 'en',
    contactPreference: 'none',
    consentGiven: true,
  },
  {
    ref: 'TLA-2026-0004',
    category: 'protection',
    submittedAt: '2026-11-28T19:22:00Z',
    urgency: 'high',
    status: 'responded',
    assignedProvider: 'Safe Haven Shelter Network',
    language: 'om',
    contactPreference: 'message',
    consentGiven: true,
  },
  {
    ref: 'TLA-2026-0005',
    category: 'legal',
    submittedAt: '2026-11-30T11:00:00Z',
    urgency: 'medium',
    status: 'completed',
    assignedProvider: "Women's Legal Aid Initiative",
    language: 'am',
    contactPreference: 'phone',
    consentGiven: true,
  },
  {
    ref: 'TLA-2026-0006',
    category: 'healthcare',
    submittedAt: '2026-12-04T16:45:00Z',
    urgency: 'low',
    status: 'received',
    assignedProvider: null,
    language: 'en',
    contactPreference: 'none',
    consentGiven: true,
  },
];

export const mockReferrals = [
  {
    id: 'r1',
    reportRef: 'TLA-2026-0001',
    providerId: 'p1',
    providerName: 'Addis Community Health Center',
    category: 'healthcare',
    status: 'progress',
    assignedAt: '2026-12-02T10:00:00Z',
    updatedAt: '2026-12-04T09:30:00Z',
    timeline: [
      { at: '2026-12-02T10:00:00Z', label: 'Referral assigned to provider', by: 'Coordinator' },
      { at: '2026-12-03T11:20:00Z', label: 'Provider responded', by: 'Provider' },
      { at: '2026-12-04T09:30:00Z', label: 'Assistance in progress', by: 'Provider' },
    ],
    notes: [
      { at: '2026-12-03T11:25:00Z', text: 'Provider confirmed intake appointment scheduled.', by: 'Coordinator' },
    ],
  },
  {
    id: 'r2',
    reportRef: 'TLA-2026-0002',
    providerId: 'p6',
    providerName: 'Mekelle Rights Advocacy Group',
    category: 'legal',
    status: 'assigned',
    assignedAt: '2026-12-03T15:10:00Z',
    updatedAt: '2026-12-03T15:10:00Z',
    timeline: [
      { at: '2026-12-03T15:10:00Z', label: 'Referral assigned to provider', by: 'Coordinator' },
    ],
    notes: [],
  },
  {
    id: 'r3',
    reportRef: 'TLA-2026-0004',
    providerId: 'p4',
    providerName: 'Safe Haven Shelter Network',
    category: 'protection',
    status: 'responded',
    assignedAt: '2026-11-29T08:00:00Z',
    updatedAt: '2026-11-30T13:45:00Z',
    timeline: [
      { at: '2026-11-29T08:00:00Z', label: 'Referral assigned to provider', by: 'Coordinator' },
      { at: '2026-11-30T13:45:00Z', label: 'Provider responded', by: 'Provider' },
    ],
    notes: [
      { at: '2026-11-30T14:00:00Z', text: 'Shelter intake options discussed; awaiting survivor preference.', by: 'Coordinator' },
    ],
  },
  {
    id: 'r4',
    reportRef: 'TLA-2026-0005',
    providerId: 'p2',
    providerName: "Women's Legal Aid Initiative",
    category: 'legal',
    status: 'completed',
    assignedAt: '2026-12-01T09:00:00Z',
    updatedAt: '2026-12-04T16:00:00Z',
    timeline: [
      { at: '2026-12-01T09:00:00Z', label: 'Referral assigned to provider', by: 'Coordinator' },
      { at: '2026-12-02T10:30:00Z', label: 'Provider responded', by: 'Provider' },
      { at: '2026-12-04T16:00:00Z', label: 'Assistance completed', by: 'Provider' },
    ],
    notes: [
      { at: '2026-12-04T16:05:00Z', text: 'Legal consultation completed; follow-up resources provided.', by: 'Coordinator' },
    ],
  },
];

export const mockUsers = [
  { id: 'u1', name: 'Almaz T.', email: 'admin@tila.demo', role: 'Administrator', org: 'TILA Coordination', active: true },
  { id: 'u2', name: 'Dawit K.', email: 'coordinator@org.demo', role: 'Organization Coordinator', org: 'Addis Community Health Center', active: true },
  { id: 'u3', name: 'Selamawit G.', email: 'provider@shelter.demo', role: 'Service Provider', org: 'Safe Haven Shelter Network', active: true },
  { id: 'u4', name: 'Yonas M.', email: 'yonas@org.demo', role: 'Organization Coordinator', org: 'Mekelle Rights Advocacy Group', active: false },
];
