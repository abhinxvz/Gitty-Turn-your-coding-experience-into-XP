import { Request, Response } from 'express';
import { ActivityModel } from '../models/Activity';
import { SessionModel } from '../models/Session';
import { UserModel } from '../models/User';

export class ActivityController {
  async create(req: Request, res: Response): Promise<void> {
    try {
      const { duration, linesAdded, linesDeleted, language, fileName, sessionId } = req.body;
      const userId = req.user.userId;

      const xpEarned = this.calculateXP(linesAdded, linesDeleted, duration);

      // Create activity data
      const activityData: any = {
        user: { connect: { id: userId } },
        duration,
        linesAdded,
        linesDeleted,
        language,
        fileName,
        xpEarned
      };

      // Link to session if provided
      if (sessionId) {
        // Verify session belongs to user
        const session = await SessionModel.findById(sessionId);
        if (session && session.userId === userId) {
          activityData.session = { connect: { id: sessionId } };
        }
      }

      const activity = await ActivityModel.create(activityData);

      // Update user XP and level
      await UserModel.addXP(userId, xpEarned);

      res.status(201).json(activity);
    } catch (error) {
      console.error('Create activity error:', error);
      res.status(500).json({ error: 'Failed to create activity' });
    }
  }

  async getActivities(req: Request, res: Response): Promise<void> {
    try {
      const userId = (req.query.userId as string) || req.user.userId;
      const limit = parseInt(req.query.limit as string) || 20;

      const activities = await ActivityModel.findByUserId(userId, limit);

      res.json(activities);
    } catch (error) {
      console.error('Get activities error:', error);
      res.status(500).json({ error: 'Failed to fetch activities' });
    }
  }

  async getStats(req: Request, res: Response): Promise<void> {
    try {
      const userId = req.user.userId;

      const totalDuration = await ActivityModel.getTotalDurationByUserId(userId);
      const totalXP = await ActivityModel.getTotalXPByUserId(userId);
      const languageStats = await ActivityModel.getLanguageStats(userId);

      const activities = await ActivityModel.findByUserId(userId);

      const stats = {
        totalActivities: activities.length,
        totalDuration,
        totalXP,
        totalLinesAdded: activities.reduce((sum, a) => sum + a.linesAdded, 0),
        totalLinesDeleted: activities.reduce((sum, a) => sum + a.linesDeleted, 0),
        languageBreakdown: languageStats.map(stat => ({
          language: stat.language,
          count: stat._count,
          duration: stat._sum.duration || 0,
          xpEarned: stat._sum.xpEarned || 0
        }))
      };

      res.json(stats);
    } catch (error) {
      console.error('Get stats error:', error);
      res.status(500).json({ error: 'Failed to fetch stats' });
    }
  }

  async getDateRangeActivities(req: Request, res: Response): Promise<void> {
    try {
      const userId = req.user.userId;
      const { startDate, endDate } = req.query;

      if (!startDate || !endDate) {
        res.status(400).json({ error: 'Start date and end date are required' });
        return;
      }

      const activities = await ActivityModel.findByUserIdAndDateRange(
        userId,
        new Date(startDate as string),
        new Date(endDate as string)
      );

      res.json(activities);
    } catch (error) {
      console.error('Get date range activities error:', error);
      res.status(500).json({ error: 'Failed to fetch activities' });
    }
  }

  private calculateXP(linesAdded: number, linesDeleted: number, duration: number): number {
    const baseXP = (linesAdded * 2) + (linesDeleted * 1);
    const timeBonus = Math.floor(duration / 60) * 5;
    return baseXP + timeBonus;
  }
}

export default new ActivityController();
