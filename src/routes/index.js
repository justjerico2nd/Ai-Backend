import express from 'express';
import authRoutes from './authRoutes.js';
import profileRoutes from './profileRoutes.js';
import serviceRoutes from './serviceRoutes.js';
import uploadRoutes from './uploadRoutes.js';
import portfolioRoutes from './portfolioRoutes.js';
import proposalRoutes from './proposalRoutes.js';
import projectRoutes from './projectRoutes.js';
import milestoneRoutes from './milestoneRoutes.js';
import messagingRoutes from './messagingRoutes.js';
import reviewRoutes from './reviewRoutes.js';
import timeTrackingRoutes from './timeTrackingRoutes.js';
import notificationRoutes from './notificationRoutes.js';
import analyticsRoutes from './analyticsRoutes.js';
import path from 'path';
import { fileURLToPath } from 'url';

const router = express.Router();

router.use('/auth', authRoutes);
router.use('/profiles', profileRoutes);
router.use('/services', serviceRoutes);
router.use('/upload', uploadRoutes);
router.use('/portfolio', portfolioRoutes);
router.use('/proposals', proposalRoutes);
router.use('/projects', projectRoutes);
router.use('/milestones', milestoneRoutes);
router.use('/messages', messagingRoutes);
router.use('/reviews', reviewRoutes);
router.use('/time-tracking', timeTrackingRoutes);
router.use('/notifications', notificationRoutes);
router.use('/analytics', analyticsRoutes);

// Serve uploads statically (for testing)
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
router.use('/uploads', express.static(path.join(__dirname, '../../uploads')));

export default router;
