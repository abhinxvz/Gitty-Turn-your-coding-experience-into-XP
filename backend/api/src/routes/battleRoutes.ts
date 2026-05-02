import { Router } from 'express';
import { BattleController } from '../controllers/BattleController';
import { authMiddleware } from '../middleware/auth';

const router = Router();
const battleController = new BattleController();

router.post('/', authMiddleware, (req, res) => battleController.create(req, res));
router.post('/join', authMiddleware, (req, res) => battleController.join(req, res));
router.get('/active', authMiddleware, (req, res) => battleController.getActiveBattles(req, res));
router.get('/:id', authMiddleware, (req, res) => battleController.getBattleDetails(req, res));

export default router;
