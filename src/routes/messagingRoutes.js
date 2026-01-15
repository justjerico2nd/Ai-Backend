import express from 'express';
import * as messagingController from '../controllers/messagingController.js';
import { verifyToken } from '../utils/authMiddleware.js';

const router = express.Router();

router.post('/', verifyToken, messagingController.sendMessage);
router.get('/', verifyToken, messagingController.getMessages);

export default router;
