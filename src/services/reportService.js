import { api, withMockFallback } from './api';
import { mockReports, STATUS } from '../data/mockReports';

let localReports = [...mockReports];

function delay(ms = 250) {
  return new Promise((r) => setTimeout(r, ms));
}

export const reportService = {
  async submit(payload) {
    return withMockFallback(
      async () => (await api.post('/reports', payload)).data,
      async () => {
        await delay();
        const ref = `TLA-${new Date().getFullYear()}-${String(localReports.length + 1).padStart(4, '0')}`;
        const record = {
          ref,
          category: payload.category,
          submittedAt: new Date().toISOString(),
          urgency: payload.urgency || 'low',
          status: STATUS.received,
          assignedProvider: null,
          language: payload.language || 'en',
          contactPreference: payload.contactPreference || 'none',
          consentGiven: payload.consent === true,
        };
        localReports.unshift(record);
        return { ...record };
      }
    );
  },

  async track(refCode) {
    return withMockFallback(
      async () => (await api.get(`/reports/track/${encodeURIComponent(refCode)}`)).data,
      async () => {
        await delay(200);
        const found = localReports.find(
          (r) => r.ref.toLowerCase() === String(refCode).trim().toLowerCase()
        );
        if (!found) return null;
        // Public tracking exposes only coarse status — never details/notes.
        return {
          ref: found.ref,
          status: found.status,
          statusLabel: STATUS[found.status],
          submittedAt: found.submittedAt,
        };
      }
    );
  },

  async list() {
    return withMockFallback(
      async () => (await api.get('/reports')).data,
      async () => {
        await delay(150);
        return [...localReports];
      }
    );
  },

  async get(ref) {
    return withMockFallback(
      async () => (await api.get(`/reports/${encodeURIComponent(ref)}`)).data,
      async () => {
        await delay(150);
        return localReports.find((r) => r.ref === ref) || null;
      }
    );
  },

  async updateStatus(ref, status) {
    return withMockFallback(
      async () => (await api.patch(`/reports/${encodeURIComponent(ref)}`, { status })).data,
      async () => {
        await delay(150);
        const r = localReports.find((x) => x.ref === ref);
        if (r) r.status = status;
        return r;
      }
    );
  },
};
