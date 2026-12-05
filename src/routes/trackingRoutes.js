import { Router } from 'express';
import { referenceCodeLimiter } from '../middleware/rateLimiter.js';
import { lookupReference } from '../controllers/trackingController.js';

const router = Router();
router.post('/lookup', referenceCodeLimiter, lookupReference); // public

export default router;
