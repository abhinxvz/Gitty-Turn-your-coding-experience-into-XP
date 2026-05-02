import { Router } from 'express';
import { ActivityController } from '../controllers/ActivityController';
import { authMiddleware } from '../middleware/auth';

const router = Router();
const activityController = new ActivityController();

router.post('/', authMiddleware, (req, res) => activityController.create(req, res));
router.get('/', authMiddleware, (req, res) => activityController.getActivities(req, res));
router.get('/stats', authMiddleware, (req, res) => activityController.getStats(req, res));

export default router;
