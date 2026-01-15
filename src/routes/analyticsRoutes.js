import express from 'express';
import * as analyticsController from '../controllers/analyticsController.js';
import { verifyToken } from '../utils/authMiddleware.js';

const router = express.Router();

router.get('/', verifyToken, analyticsController.getAnalytics);

export default router;
