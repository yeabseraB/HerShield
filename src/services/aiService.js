import { api, withMockFallback } from './api';
import { mockAnalytics, demoKpis } from '../data/mockAnalytics';

function delay(ms = 250) {
  return new Promise((r) => setTimeout(r, ms));
}

// Rule-based frontend mock. Replace with backend calls when available.
// The assistant must stay empathetic, non-judgmental, never diagnose,
// never make legal decisions, and never fabricate providers.

const RULES = [
  {
    match: /(emergency|danger|unsafe|hurt|violence happening|right now)/i,
    reply:
      'If you or someone else is in immediate danger, please contact your local emergency services right away. ' +
      'You can also reach out to a trusted person or organization near you. You deserve to be safe.',
  },
  {
    match: /(legal|lawyer|court|police report|rights)/i,
    reply:
      'For legal questions, I can help you find organizations that provide legal information and assistance. ' +
      'I cannot provide legal advice or make legal decisions — a qualified legal professional can explain your options. ' +
      'Would you like me to point you toward legal support services?',
  },
  {
    match: /(health|doctor|hospital|medical|clinic|injur)/i,
    reply:
      'Healthcare support services can provide medical care and information about your health. ' +
      'I cannot diagnose conditions, but I can help you find healthcare providers. ' +
      'Would you like information on finding healthcare support?',
  },
  {
    match: /(shelter|safe place|protection|stay somewhere)/i,
    reply:
      'Protection and shelter services exist to help people find safe places to stay and plan for safety. ' +
      'Availability varies by location. You can browse the provider directory or submit a support request and a coordinator can help connect you with appropriate services.',
  },
  {
    match: /(counsel|therap|depress|anxious|mental|emotion)/i,
    reply:
      'Psychological support — including counseling — can help you process what you are going through. ' +
      'Many services offer confidential support in different languages. I can help you find counseling resources. ' +
      'Would you like me to share how to look for psychological support?',
  },
  {
    match: /(report|submit|request|help me|start)/i,
    reply:
      'You can request support through our confidential assistance form. You do not need to share your identity, ' +
      'and submitting a request does not automatically share your information with any organization. ' +
      'Would you like guidance on how the request process works?',
  },
  {
    match: /(who are you|what can you do|help|hi|hello|hey|salam)/i,
    reply:
      "Hello — I'm the TILA assistant. I can help you understand your options, learn about support categories " +
      '(healthcare, legal, psychological, and protection), and find ways to connect with organizations. ' +
      'I provide general information only. What would you like to know?',
  },
];

const FALLBACK =
  "Thank you for sharing that with me. I want to make sure you get accurate information — could you tell me a bit more about what you're looking for? " +
  'I can help with healthcare, legal, psychological, or protection support, or explain how to request assistance.';

export const aiService = {
  async chat(messages) {
    return withMockFallback(
      async () => {
        const { data } = await api.post('/assistant/chat', { messages });
        return data.reply;
      },
      async () => {
        await delay(900);
        const last = [...messages].reverse().find((m) => m.role === 'user');
        const text = last?.text || '';
        const rule = RULES.find((r) => r.match.test(text));
        return rule ? rule.reply : FALLBACK;
      }
    );
  },

  async analytics() {
    return withMockFallback(
      async () => (await api.get('/admin/analytics')).data,
      async () => {
        await delay(300);
        return { analytics: mockAnalytics, kpis: demoKpis };
      }
    );
  },
};
