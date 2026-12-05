import { Router } from 'express';
import { authenticate, authorize } from '../middleware/auth.js';
import { ROLES } from '../config/constants.js';
import * as c from '../controllers/analyticsController.js';

const router = Router();
router.use(authenticate, authorize(ROLES.ADMIN)); // all analytics are admin-only

router.get('/overview', c.overview);
router.get('/distribution', c.distribution);
router.get('/geographic', c.geographic);
export default router;
