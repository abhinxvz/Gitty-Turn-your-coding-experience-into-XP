import { Router } from 'express';
import { SessionController } from '../controllers/SessionController';
import { authMiddleware } from '../middleware/auth';

const router = Router();
const sessionController = new SessionController();

router.post('/', authMiddleware, (req, res) => sessionController.createSession(req, res));
router.get('/', authMiddleware, (req, res) => sessionController.getSessions(req, res));
router.get('/active', authMiddleware, (req, res) => sessionController.getActiveSessions(req, res));
router.get('/stats', authMiddleware, (req, res) => sessionController.getSessionStats(req, res));
router.get('/weekly', authMiddleware, (req, res) => sessionController.getWeeklyData(req, res));
router.get('/:sessionId', authMiddleware, (req, res) => sessionController.getSessionDetails(req, res));
router.put('/:sessionId', authMiddleware, (req, res) => sessionController.updateSession(req, res));
router.post('/:sessionId/end', authMiddleware, (req, res) => sessionController.endSession(req, res));
router.delete('/:sessionId', authMiddleware, (req, res) => sessionController.deleteSession(req, res));

export default router;