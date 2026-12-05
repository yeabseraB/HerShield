import { Router } from 'express';
import { aiLimiter } from '../middleware/rateLimiter.js';
import * as c from '../controllers/aiController.js';

const router = Router();
router.get('/suggestions', c.getSuggestions);
router.post('/chat', aiLimiter, c.chat);
router.post('/recommend', aiLimiter, c.recommend);
export default router;
