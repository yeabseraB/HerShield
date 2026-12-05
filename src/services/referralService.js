import { api, withMockFallback } from './api';
import { mockReferrals } from '../data/mockReports';
import { STATUS } from '../data/mockReports';

let referrals = [...mockReferrals];

function delay(ms = 200) {
  return new Promise((r) => setTimeout(r, ms));
}

const REFERRAL_STATUS = ['assigned', 'responded', 'progress', 'completed'];

export const referralService = {
  async list() {
    return withMockFallback(
      async () => (await api.get('/referrals')).data,
      async () => {
        await delay(150);
        return [...referrals];
      }
    );
  },

  async assign({ reportRef, providerId, providerName, category }) {
    return withMockFallback(
      async () => (await api.post('/referrals', { reportRef, providerId })).data,
      async () => {
        await delay(250);
        const ref = {
          id: `r${referrals.length + 1}`,
          reportRef,
          providerId,
          providerName,
          category,
          status: 'assigned',
          assignedAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          timeline: [{ at: new Date().toISOString(), label: 'Referral assigned to provider', by: 'Coordinator' }],
          notes: [],
        };
        referrals.unshift(ref);
        return ref;
      }
    );
  },

  async updateStatus(id, status) {
    return withMockFallback(
      async () => (await api.patch(`/referrals/${id}`, { status })).data,
      async () => {
        await delay(200);
        const r = referrals.find((x) => x.id === id);
        if (!r) return null;
        r.status = status;
        r.updatedAt = new Date().toISOString();
        r.timeline.push({ at: r.updatedAt, label: `Status updated to ${status}`, by: 'Coordinator' });
        return r;
      }
    );
  },

  async addNote(id, text) {
    return withMockFallback(
      async () => (await api.post(`/referrals/${id}/notes`, { text })).data,
      async () => {
        await delay(150);
        const r = referrals.find((x) => x.id === id);
        if (!r) return null;
        const note = { at: new Date().toISOString(), text, by: 'Coordinator' };
        r.notes.push(note);
        return r;
      }
    );
  },

  async eligibleRequests() {
    const reports = await withMockFallback(
      async () => (await api.get('/reports')).data,
      async () => {
        const { mockReports } = await import('../data/mockReports');
        return mockReports;
      }
    );
    const referredRefs = new Set(referrals.map((r) => r.reportRef));
    return reports.filter((r) => !referredRefs.has(r.ref));
  },
};

export { REFERRAL_STATUS, STATUS };
