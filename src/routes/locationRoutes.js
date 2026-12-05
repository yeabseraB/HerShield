import { Router } from 'express';
import * as c from '../controllers/locationController.js';

const router = Router();
router.get('/providers', c.nearbyProviders);
router.get('/map', c.mapData);
export default router;
