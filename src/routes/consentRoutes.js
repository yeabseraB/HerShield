import { Router } from 'express';
import { authenticate, authorize } from '../middleware/auth.js';
import { referenceCodeLimiter } from '../middleware/rateLimiter.js';
import { ROLES } from '../config/constants.js';
import * as c from '../controllers/consentController.js';

const router = Router();

// Public (survivor, via reference code)
router.post('/', referenceCodeLimiter, c.recordConsent);
router.post('/withdraw', referenceCodeLimiter, c.withdrawConsent);

// Staff
router.get('/request/:requestId', authenticate, authorize(ROLES.ADMIN), c.getConsentsForRequest);
router.get('/request/:requestId/verify', authenticate, authorize(ROLES.ADMIN), c.verifyConsent);

export default router;
