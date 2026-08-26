import { Router } from 'express';
import { getAllUsers, getUserProfile, getHealthStatus } from '../controllers/UserController';
import { authenticateToken } from '../middleware/authenticateToken';

const router = Router();

router.get('/users', authenticateToken, getAllUsers);
router.get('/profile/:id', authenticateToken, getUserProfile);
router.get('/health', authenticateToken, getHealthStatus);

export default router;