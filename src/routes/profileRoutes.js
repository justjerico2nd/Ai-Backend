import express from 'express';
import * as profileController from '../controllers/profileController.js';
import { verifyToken } from '../utils/authMiddleware.js';

const router = express.Router();

router.post('/', verifyToken, profileController.createProfile);
router.get('/me', verifyToken, profileController.getMyProfile);
router.put('/', verifyToken, profileController.updateProfile);
router.get('/:id', profileController.getProfileById); // Public profile access

export default router;
