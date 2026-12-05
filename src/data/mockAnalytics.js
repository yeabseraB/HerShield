// Demonstration analytics data — synthetic aggregates only.
// Small groups must be suppressed in reporting to protect privacy.

export const mockAnalytics = {
  requestsOverTime: [
    { month: 'Aug', requests: 8, referrals: 3 },
    { month: 'Sep', requests: 12, referrals: 6 },
    { month: 'Oct', requests: 15, referrals: 8 },
    { month: 'Nov', requests: 11, referrals: 7 },
    { month: 'Dec', requests: 9, referrals: 5 },
  ],
  requestsByCategory: [
    { name: 'Healthcare', value: 14 },
    { name: 'Legal', value: 11 },
    { name: 'Psychological', value: 16 },
    { name: 'Protection', value: 9 },
  ],
  referralOutcomes: [
    { name: 'Completed', value: 18 },
    { name: 'In progress', value: 9 },
    { name: 'Assigned', value: 5 },
    { name: 'Unassigned', value: 6 },
  ],
  serviceDistribution: [
    { region: 'Addis Ababa', value: 22 },
    { region: 'Oromia', value: 10 },
    { region: 'Amhara', value: 8 },
    { region: 'SNNPR', value: 5 },
    { region: 'Tigray', value: 3 },
    { region: 'Other', value: 2 },
  ],
  providerResponse: [
    { name: 'Addis Community Health Center', avgHours: 18 },
    { name: 'Safe Haven Shelter Network', avgHours: 26 },
    { name: 'Mekelle Rights Advocacy Group', avgHours: 31 },
    { name: "Women's Legal Aid Initiative", avgHours: 22 },
  ],
};

export const demoKpis = {
  totalRequests: 50,
  pendingRequests: 15,
  activeReferrals: 14,
  completedReferrals: 18,
  registeredProviders: 8,
  avgResponseHours: 24,
};
