import { prisma } from '../config/database';
import type { Activity, Prisma } from '../types/prisma';

export type { Activity };

export type ActivityWithUser = Prisma.ActivityGetPayload<{
  include: { user: true };
}>;

export class ActivityModel {
  static async create(data: Prisma.ActivityCreateInput): Promise<Activity> {
    return prisma.activity.create({ data });
  }

  static async findById(id: string): Promise<ActivityWithUser | null> {
    return prisma.activity.findUnique({
      where: { id },
      include: { user: true }
    });
  }

  static async findByUserId(userId: string, limit?: number): Promise<ActivityWithUser[]> {
    return prisma.activity.findMany({
      where: { userId },
      orderBy: { timestamp: 'desc' },
      take: limit,
      include: { user: true }
    });
  }

  static async findByUserIdAndDateRange(
    userId: string,
    startDate: Date,
    endDate: Date
  ): Promise<Activity[]> {
    return prisma.activity.findMany({
      where: {
        userId,
        timestamp: {
          gte: startDate,
          lte: endDate
        }
      },
      orderBy: { timestamp: 'desc' }
    });
  }

  static async getTotalXPByUserId(userId: string): Promise<number> {
    const result = await prisma.activity.aggregate({
      where: { userId },
      _sum: { xpEarned: true }
    });
    return result._sum.xpEarned || 0;
  }

  static async getTotalDurationByUserId(userId: string): Promise<number> {
    const result = await prisma.activity.aggregate({
      where: { userId },
      _sum: { duration: true }
    });
    return result._sum.duration || 0;
  }

  static async getLanguageStats(userId: string): Promise<Prisma.PickEnumerable<Prisma.ActivityGroupByOutputType, "language"[]> & {
    language: any;
    _sum: {
      duration: number | null;
      xpEarned: number | null;
    };
    _count: number;
  }[]> {
    return prisma.activity.groupBy({
      by: ['language'],
      where: { userId },
      _sum: {
        duration: true,
        xpEarned: true
      },
      _count: true,
      orderBy: {
        _sum: {
          duration: 'desc'
        }
      }
    });
  }

  static async delete(id: string): Promise<Activity> {
    return prisma.activity.delete({ where: { id } });
  }

  static async deleteByUserId(userId: string): Promise<Prisma.BatchPayload> {
    return prisma.activity.deleteMany({ where: { userId } });
  }
}

export default ActivityModel;
