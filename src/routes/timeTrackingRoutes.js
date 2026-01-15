import express from 'express';
import * as timeTrackingController from '../controllers/timeTrackingController.js';
import { verifyToken, checkRole } from '../utils/authMiddleware.js';

const router = express.Router();

router.post('/', verifyToken, checkRole(['freelancer']), timeTrackingController.logTime);
router.get('/:projectId', verifyToken, timeTrackingController.getTimeLogs);
router.put('/:id/approve', verifyToken, checkRole(['client']), timeTrackingController.approveTimeLog);

export default router;
