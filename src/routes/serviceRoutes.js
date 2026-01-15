import express from 'express';
import * as serviceController from '../controllers/serviceController.js';
import { verifyToken, checkRole } from '../utils/authMiddleware.js';

const router = express.Router();

// Public routes
router.get('/', serviceController.getServices);
router.get('/:id', serviceController.getServiceById);

// Protected routes (Freelancer only)
router.post('/', verifyToken, checkRole(['freelancer']), serviceController.createService);
router.put('/:id', verifyToken, checkRole(['freelancer']), serviceController.updateService);
router.delete('/:id', verifyToken, checkRole(['freelancer']), serviceController.deleteService);

export default router;
