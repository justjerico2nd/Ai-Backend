import express from 'express';
import * as projectController from '../controllers/projectController.js';
import { verifyToken } from '../utils/authMiddleware.js';

const router = express.Router();

router.get('/', verifyToken, projectController.getProjects);
router.get('/:id', verifyToken, projectController.getProjectById);
router.put('/:id/status', verifyToken, projectController.updateProjectStatus);

export default router;
