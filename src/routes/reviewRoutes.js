import express from 'express';
import * as reviewController from '../controllers/reviewController.js';
import { verifyToken, checkRole } from '../utils/authMiddleware.js';

const router = express.Router();

router.post('/', verifyToken, checkRole(['client']), reviewController.createReview);
router.get('/:userId', reviewController.getReviews);

export default router;
