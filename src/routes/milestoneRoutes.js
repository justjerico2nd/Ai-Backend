import express from 'express';
import * as milestoneController from '../controllers/milestoneController.js';
import { verifyToken } from '../utils/authMiddleware.js';

const router = express.Router();

router.post('/', verifyToken, milestoneController.createMilestone);
router.get('/:projectId', verifyToken, milestoneController.getMilestones);
router.put('/:id', verifyToken, milestoneController.updateMilestone);
router.delete('/:id', verifyToken, milestoneController.deleteMilestone);

export default router;
