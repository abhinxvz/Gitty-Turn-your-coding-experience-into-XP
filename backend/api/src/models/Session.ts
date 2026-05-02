import { prisma } from '../config/database';
import type { Session, Prisma } from '../types/prisma';

export type { Session };

export type SessionWithActivities = Prisma.SessionGetPayload<{
  include: { activities: true; user: true };
}>;

export class SessionModel {
  static async create(data: Prisma.SessionCreateInput): Promise<Session> {
    return prisma.session.create({ data });
  }

  static async findById(id: string): Promise<SessionWithActivities | null> {
    return prisma.session.findUnique({
      where: { id },
      include: { 
        activities: true,
        user: true 
      }
    });
  }

  static async findByUserId(userId: string, limit?: number): Promise<SessionWithActivities[]> {
    return prisma.session.findMany({
      where: { userId },
      orderBy: { startTime: 'desc' },
      take: limit,
      include: { 
        activities: true,
        user: true 
      }
    });
  }

  static async findActiveSession(userId: string): Promise<Session | null> {
    return prisma.session.findFirst({
      where: { 
        userId,
        endTime: null 
      },
      orderBy: { startTime: 'desc' }
    });
  }

  static async update(id: string, data: Prisma.SessionUpdateInput): Promise<Session> {
    return prisma.session.update({
      where: { id },
      data
    });
  }

  static async endSession(id: string, sessionData: {
    endTime: Date;
    totalActiveTime: number;
    idleTime: number;
    peakFocusStart?: Date;
    peakFocusEnd?: Date;
    peakFocusDuration: number;
    errorsFaced: number;
    errorsFixed: number;
    fastestFixTime?: number;
    longestStuckTime: number;
    mostEditedFile?: string;
    mostEditedFileCount: number;
    productivityScore: number;
    totalXpEarned: number;
    totalLinesAdded: number;
    totalLinesDeleted: number;
    filesEditedCount: number;
  }): Promise<Session> {
    return prisma.session.update({
      where: { id },
      data: sessionData
    });
  }

  static async getSessionStats(userId: string, days: number = 30): Promise<{
    totalSessions: number;
    totalActiveTime: number;
    averageProductivityScore: number;
    totalXpEarned: number;
    bestSession: Session | null;
  }> {
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);

    const sessions = await prisma.session.findMany({
      where: {
        userId,
        startTime: { gte: startDate },
        endTime: { not: null }
      }
    });

    const totalSessions = sessions.length;
    const totalActiveTime = sessions.reduce((sum, s) => sum + s.totalActiveTime, 0);
    const totalXpEarned = sessions.reduce((sum, s) => sum + s.totalXpEarned, 0);
    const averageProductivityScore = totalSessions > 0 
      ? sessions.reduce((sum, s) => sum + s.productivityScore, 0) / totalSessions 
      : 0;

    const bestSession = sessions.reduce((best, current) => 
      !best || current.productivityScore > best.productivityScore ? current : best
    , null as Session | null);

    return {
      totalSessions,
      totalActiveTime,
      averageProductivityScore: Math.round(averageProductivityScore),
      totalXpEarned,
      bestSession
    };
  }

  static async getWeeklySessionData(userId: string): Promise<Array<{
    date: string;
    activeTime: number;
    productivityScore: number;
    xpEarned: number;
  }>> {
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - 7);

    const sessions = await prisma.session.findMany({
      where: {
        userId,
        startTime: { gte: startDate },
        endTime: { not: null }
      },
      orderBy: { startTime: 'asc' }
    });

    // Group by date
    const dailyData = new Map<string, {
      activeTime: number;
      productivityScore: number;
      xpEarned: number;
      sessionCount: number;
    }>();

    sessions.forEach(session => {
      const date = session.startTime.toISOString().split('T')[0];
      const existing = dailyData.get(date) || {
        activeTime: 0,
        productivityScore: 0,
        xpEarned: 0,
        sessionCount: 0
      };

      dailyData.set(date, {
        activeTime: existing.activeTime + session.totalActiveTime,
        productivityScore: existing.productivityScore + session.productivityScore,
        xpEarned: existing.xpEarned + session.totalXpEarned,
        sessionCount: existing.sessionCount + 1
      });
    });

    return Array.from(dailyData.entries()).map(([date, data]) => ({
      date,
      activeTime: data.activeTime,
      productivityScore: data.sessionCount > 0 ? Math.round(data.productivityScore / data.sessionCount) : 0,
      xpEarned: data.xpEarned
    }));
  }

  static async delete(id: string): Promise<Session> {
    return prisma.session.delete({ where: { id } });
  }

  static async deleteByUserId(userId: string): Promise<Prisma.BatchPayload> {
    return prisma.session.deleteMany({ where: { userId } });
  }
}

export default SessionModel;