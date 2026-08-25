
import { Router } from 'express';
import { getAllUsers, getUserProfile, getHealthStatus } from '../controllers/UserController';

const router = Router();

router.get('/users', getAllUsers);
router.get('/profile/:id', getUserProfile);
router.get('/health', getHealthStatus);

export default router;