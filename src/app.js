
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';

// ---------- Route Imports ----------
import consentRoutes from './routes/consentRoutes.js';
import providerRoutes from './routes/providerRoutes.js';
import referralRoutes from './routes/referralRoutes.js';
import trackingRoutes from './routes/trackingRoutes.js';
import aiRoutes from './routes/aiRoutes.js';
import locationRoutes from './routes/locationRoutes.js';
import directoryRoutes from './routes/directoryRoutes.js';
import analyticsRoutes from './routes/analyticsRoutes.js';

// Dev 1 adds: authRoutes, userRoutes, reportRoutes here.

// ---------- Middleware Imports ----------
import { notFound, errorHandler } from './middleware/errorHandler.js';

const app = express();

// ---------- Global Middleware ----------
app.use(helmet());

app.use(cors({
  origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173',
}));

app.use(express.json({ limit: '100kb' }));

// ---------- Health Check ----------
app.get('/api/health', (req, res) => {
  res.json({ success: true });
});

// ---------- API Routes ----------
app.use('/api/consents', consentRoutes);
app.use('/api/providers', providerRoutes);
app.use('/api/referrals', referralRoutes);
app.use('/api/tracking', trackingRoutes);
app.use('/api/ai', aiRoutes);
app.use('/api/locations', locationRoutes);
app.use('/api/directory', directoryRoutes);
app.use('/api/analytics', analyticsRoutes);

// ---------- Error Handling ----------
app.use(notFound);
app.use(errorHandler);

export default app;
