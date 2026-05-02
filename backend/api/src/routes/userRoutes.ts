import { Router } from 'express';
import { UserController } from '../controllers/UserController';
import { authMiddleware } from '../middleware/auth';

const router = Router();
const userController = new UserController();

router.post('/register', (req, res) => userController.register(req, res));
router.post('/login', (req, res) => userController.login(req, res));
router.get('/me', authMiddleware, (req, res) => userController.getProfile(req, res));
router.get('/leaderboard', (req, res) => userController.getLeaderboard(req, res));

export default router;
