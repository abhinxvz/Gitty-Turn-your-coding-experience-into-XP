import { Request, Response } from 'express';
import { SessionModel } from '../models/Session';
import { ActivityModel } from '../models/Activity';

export class SessionController {
  async createSession(req: Request, res: Response): Promise<void> {
    try {
      const userId = req.user?.id;
      if (!userId) {
        res.status(401).json({ message: 'Unauthorized' });
        return;
      }

      // Check if there's already an active session
      const activeSession = await SessionModel.findActiveSession(userId);
      if (activeSession) {
        res.status(400).json({ 
          message: 'Active session already exists',
          session: activeSession 
        });
        return;
      }

      const session = await SessionModel.create({
        user: { connect: { id: userId } }
      });

      res.status(201).json(session);
    } catch (error) {
      console.error('Error creating session:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }

  async endSession(req: Request, res: Response): Promise<void> {
    try {
      const userId = req.user?.id;
      const { sessionId } = req.params;
      const sessionData = req.body;

      if (!userId) {
        res.status(401).json({ message: 'Unauthorized' });
        return;
      }

      // Verify session belongs to user
      const session = await SessionModel.findById(sessionId);
      if (!session || session.userId !== userId) {
        res.status(404).json({ message: 'Session not found' });
        return;
      }

      const updatedSession = await SessionModel.endSession(sessionId, {
        endTime: new Date(),
        ...sessionData
      });

      res.json(updatedSession);
    } catch (error) {
      console.error('Error ending session:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }

  async getActiveSessions(req: Request, res: Response): Promise<void> {
    try {
      const userId = req.user?.id;
      if (!userId) {
        res.status(401).json({ message: 'Unauthorized' });
        return;
      }

      const activeSession = await SessionModel.findActiveSession(userId);
      res.json({ activeSession });
    } catch (error) {
      console.error('Error getting active sessions:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }

  async getSessions(req: Request, res: Response): Promise<void> {
    try {
      const userId = req.user?.id;
      const limit = parseInt(req.query.limit as string) || 20;

      if (!userId) {
        res.status(401).json({ message: 'Unauthorized' });
        return;
      }

      const sessions = await SessionModel.findByUserId(userId, limit);
      res.json(sessions);
    } catch (error) {
      console.error('Error getting sessions:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }

  async getSessionDetails(req: Request, res: Response): Promise<void> {
    try {
      const userId = req.user?.id;
      const { sessionId } = req.params;

      if (!userId) {
        res.status(401).json({ message: 'Unauthorized' });
        return;
      }

      const session = await SessionModel.findById(sessionId);
      if (!session || session.userId !== userId) {
        res.status(404).json({ message: 'Session not found' });
        return;
      }

      res.json(session);
    } catch (error) {
      console.error('Error getting session details:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }

  async getSessionStats(req: Request, res: Response): Promise<void> {
    try {
      const userId = req.user?.id;
      const days = parseInt(req.query.days as string) || 30;

      if (!userId) {
        res.status(401).json({ message: 'Unauthorized' });
        return;
      }

      const stats = await SessionModel.getSessionStats(userId, days);
      res.json(stats);
    } catch (error) {
      console.error('Error getting session stats:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }

  async getWeeklyData(req: Request, res: Response): Promise<void> {
    try {
      const userId = req.user?.id;

      if (!userId) {
        res.status(401).json({ message: 'Unauthorized' });
        return;
      }

      const weeklyData = await SessionModel.getWeeklySessionData(userId);
      res.json(weeklyData);
    } catch (error) {
      console.error('Error getting weekly data:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }

  async updateSession(req: Request, res: Response): Promise<void> {
    try {
      const userId = req.user?.id;
      const { sessionId } = req.params;
      const updateData = req.body;

      if (!userId) {
        res.status(401).json({ message: 'Unauthorized' });
        return;
      }

      // Verify session belongs to user
      const session = await SessionModel.findById(sessionId);
      if (!session || session.userId !== userId) {
        res.status(404).json({ message: 'Session not found' });
        return;
      }

      const updatedSession = await SessionModel.update(sessionId, updateData);
      res.json(updatedSession);
    } catch (error) {
      console.error('Error updating session:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }

  async deleteSession(req: Request, res: Response): Promise<void> {
    try {
      const userId = req.user?.id;
      const { sessionId } = req.params;

      if (!userId) {
        res.status(401).json({ message: 'Unauthorized' });
        return;
      }

      // Verify session belongs to user
      const session = await SessionModel.findById(sessionId);
      if (!session || session.userId !== userId) {
        res.status(404).json({ message: 'Session not found' });
        return;
      }

      await SessionModel.delete(sessionId);
      res.json({ message: 'Session deleted successfully' });
    } catch (error) {
      console.error('Error deleting session:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }
}