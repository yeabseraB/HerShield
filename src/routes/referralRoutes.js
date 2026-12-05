import { Router } from 'express';
import { authenticate, authorize } from '../middleware/auth.js';
import { ROLES } from '../config/constants.js';
import * as c from '../controllers/referralController.js';

const router = Router();
router.use(authenticate); // every referral route needs a logged-in staff member

router.post('/', authorize(ROLES.ADMIN), c.createReferral);
router.get('/', authorize(ROLES.ADMIN, ROLES.PROVIDER), c.listReferrals);
router.get('/:id', authorize(ROLES.ADMIN, ROLES.PROVIDER), c.getReferral);
router.patch('/:id', authorize(ROLES.ADMIN, ROLES.PROVIDER), c.updateReferralStatus);

export default router;
