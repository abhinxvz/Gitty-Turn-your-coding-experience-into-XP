import { Request, Response } from 'express';
import { BattleModel } from '../models/Battle';

export class BattleController {
  async create(req: Request, res: Response): Promise<void> {
    try {
      const userId = req.user.userId;
      const { 
        duration = 3600, 
        opponentId, 
        difficulty, 
        questionCount = 3 
      } = req.body;

      const participantIds = opponentId ? [userId, opponentId] : [userId];
      const endTime = new Date(Date.now() + duration * 1000);

      const battle = await BattleModel.create(
        participantIds, 
        endTime, 
        difficulty, 
        questionCount
      );

      res.status(201).json(battle);
    } catch (error) {
      console.error('Create battle error:', error);
      res.status(500).json({ error: 'Failed to create battle' });
    }
  }

  async join(req: Request, res: Response): Promise<void> {
    try {
      const { battleId } = req.body;
      const userId = req.user.userId;

      if (!battleId) {
        // Create new battle if no battleId provided
        const endTime = new Date(Date.now() + 3600000);
        const battle = await BattleModel.create([userId], endTime, undefined, 3);
        await BattleModel.updateStatus(battle.id, 'ACTIVE');
        
        const updatedBattle = await BattleModel.findById(battle.id);
        res.json(updatedBattle);
        return;
      }

      const battle = await BattleModel.findById(battleId);
      if (!battle) {
        res.status(404).json({ error: 'Battle not found' });
        return;
      }

      if (battle.status === 'COMPLETED') {
        res.status(400).json({ error: 'Battle already completed' });
        return;
      }

      // Check if user is already a participant
      const isParticipant = battle.participants.some(p => p.userId === userId);
      if (!isParticipant) {
        // Add user as participant (you'll need to add this method to BattleModel)
        res.status(400).json({ error: 'Cannot join this battle' });
        return;
      }

      // Update battle status to active
      const updatedBattle = await BattleModel.updateStatus(battleId, 'ACTIVE');
      res.json(updatedBattle);
    } catch (error) {
      console.error('Join battle error:', error);
      res.status(500).json({ error: 'Failed to join battle' });
    }
  }

  async getActiveBattles(req: Request, res: Response): Promise<void> {
    try {
      const pendingBattles = await BattleModel.findByStatus('PENDING');
      const activeBattles = await BattleModel.findByStatus('ACTIVE');

      const battles = [...pendingBattles, ...activeBattles].sort(
        (a, b) => b.startTime.getTime() - a.startTime.getTime()
      );

      res.json(battles);
    } catch (error) {
      console.error('Get active battles error:', error);
      res.status(500).json({ error: 'Failed to fetch battles' });
    }
  }

  async getBattleDetails(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const battle = await BattleModel.findById(id);

      if (!battle) {
        res.status(404).json({ error: 'Battle not found' });
        return;
      }

      res.json(battle);
    } catch (error) {
      console.error('Get battle details error:', error);
      res.status(500).json({ error: 'Failed to fetch battle details' });
    }
  }

  async updateScore(req: Request, res: Response): Promise<void> {
    try {
      const { battleId } = req.params;
      const { score } = req.body;
      const userId = req.user.userId;

      await BattleModel.updateScore(battleId, userId, score);

      res.json({ message: 'Score updated successfully' });
    } catch (error) {
      console.error('Update score error:', error);
      res.status(500).json({ error: 'Failed to update score' });
    }
  }

  async completeBattle(req: Request, res: Response): Promise<void> {
    try {
      const { battleId } = req.params;
      const { winnerId } = req.body;

      const battle = await BattleModel.setWinner(battleId, winnerId);

      res.json(battle);
    } catch (error) {
      console.error('Complete battle error:', error);
      res.status(500).json({ error: 'Failed to complete battle' });
    }
  }

  async getUserBattles(req: Request, res: Response): Promise<void> {
    try {
      const userId = req.user.userId;
      const limit = parseInt(req.query.limit as string) || 10;

      const battles = await BattleModel.findByUserId(userId, limit);

      res.json(battles);
    } catch (error) {
      console.error('Get user battles error:', error);
      res.status(500).json({ error: 'Failed to fetch user battles' });
    }
  }

  async getUserStats(req: Request, res: Response): Promise<void> {
    try {
      const userId = req.user.userId;
      const stats = await BattleModel.getUserBattleStats(userId);

      res.json(stats);
    } catch (error) {
      console.error('Get user stats error:', error);
      res.status(500).json({ error: 'Failed to fetch user stats' });
    }
  }
}

export default new BattleController();
