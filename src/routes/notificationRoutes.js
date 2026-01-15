import express from 'express';
import * as notificationController from '../controllers/notificationController.js';
import { verifyToken } from '../utils/authMiddleware.js';

const router = express.Router();

router.get('/', verifyToken, notificationController.getNotifications);
router.put('/:id/read', verifyToken, notificationController.markRead);

export default router;
