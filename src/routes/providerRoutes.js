import { Router } from 'express';
import { authenticate, authorize } from '../middleware/auth.js';
import { ROLES } from '../config/constants.js';
import * as c from '../controllers/providerController.js';

const router = Router();
const adminOnly = [authenticate, authorize(ROLES.ADMIN)];

router.get('/', c.listPublicProviders);                       // public
router.get('/admin/all', ...adminOnly, c.listAdminProviders); // must be BEFORE '/:id'
router.get('/:id', c.getProvider);                            // public
router.post('/', ...adminOnly, c.registerProvider);
router.patch('/:id', ...adminOnly, c.updateProviderDetails);
router.patch('/:id/verification', ...adminOnly, c.changeVerification);

export default router;
