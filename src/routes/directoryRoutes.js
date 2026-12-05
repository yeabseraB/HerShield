import { Router } from 'express';
import * as c from '../controllers/directoryController.js';

const router = Router();
router.get('/one-stop-centers', c.oneStopCenters);
router.get('/legal', c.legalServices);
export default router;
