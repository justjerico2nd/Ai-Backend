import express from 'express';
import * as portfolioController from '../controllers/portfolioController.js';
import { verifyToken, checkRole } from '../utils/authMiddleware.js';

const router = express.Router();

router.get('/:freelancerId', portfolioController.getPortfolioItems);
router.post('/', verifyToken, checkRole(['freelancer']), portfolioController.addPortfolioItem);
router.delete('/:id', verifyToken, checkRole(['freelancer']), portfolioController.deletePortfolioItem);

export default router;
