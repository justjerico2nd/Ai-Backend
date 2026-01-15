import express from 'express';
import * as proposalController from '../controllers/proposalController.js';
import { verifyToken, checkRole } from '../utils/authMiddleware.js';

const router = express.Router();

router.get('/', verifyToken, proposalController.getProposals);
router.get('/:id', verifyToken, proposalController.getProposalById);
router.post('/', verifyToken, checkRole(['freelancer']), proposalController.createProposal);
router.put('/:id', verifyToken, proposalController.updateProposal);
router.post('/:id/accept', verifyToken, checkRole(['client']), proposalController.acceptProposal);
router.post('/:id/reject', verifyToken, proposalController.rejectProposal);

export default router;
