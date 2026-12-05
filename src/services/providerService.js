import { api, withMockFallback } from './api';
import { mockProviders } from '../data/mockProviders';

let providers = [...mockProviders];

function delay(ms = 200) {
  return new Promise((r) => setTimeout(r, ms));
}

export const providerService = {
  async list({ category, query } = {}) {
    return withMockFallback(
      async () => {
        const { data } = await api.get('/providers', { params: { category, q: query } });
        return data;
      },
      async () => {
        await delay();
        let result = providers;
        if (category) result = result.filter((p) => p.categories.includes(category));
        if (query) {
          const q = query.toLowerCase();
          result = result.filter(
            (p) =>
              p.name.toLowerCase().includes(q) ||
              p.location.toLowerCase().includes(q) ||
              p.categories.some((c) => c.includes(q))
          );
        }
        return result;
      }
    );
  },

  async get(id) {
    return withMockFallback(
      async () => (await api.get(`/providers/${id}`)).data,
      async () => {
        await delay(120);
        return providers.find((p) => p.id === id) || null;
      }
    );
  },

  async create(payload) {
    return withMockFallback(
      async () => (await api.post('/providers', payload)).data,
      async () => {
        await delay(200);
        const p = { id: `p${providers.length + 1}`, verified: false, ...payload };
        providers.push(p);
        return p;
      }
    );
  },

  async update(id, payload) {
    return withMockFallback(
      async () => (await api.patch(`/providers/${id}`, payload)).data,
      async () => {
        await delay(200);
        const p = providers.find((x) => x.id === id);
        if (p) Object.assign(p, payload);
        return p;
      }
    );
  },

  async setVerified(id, verified) {
    return withMockFallback(
      async () => (await api.patch(`/providers/${id}/verification`, { verified })).data,
      async () => {
        await delay(150);
        const p = providers.find((x) => x.id === id);
        if (p) p.verified = verified;
        return p;
      }
    );
  },
};
