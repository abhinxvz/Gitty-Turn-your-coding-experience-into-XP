import { prisma } from '../config/database';
import type { User, Prisma } from '../types/prisma';

export type { User };

export class UserModel {
  static async create(data: Prisma.UserCreateInput): Promise<User> {
    return prisma.user.create({ data });
  }

  static async findById(id: string): Promise<User | null> {
    return prisma.user.findUnique({ where: { id } });
  }

  static async findByEmail(email: string): Promise<User | null> {
    return prisma.user.findUnique({ where: { email } });
  }

  static async findByUsername(username: string): Promise<User | null> {
    return prisma.user.findUnique({ where: { username } });
  }

  static async update(id: string, data: Prisma.UserUpdateInput): Promise<User> {
    return prisma.user.update({ where: { id }, data });
  }

  static async delete(id: string): Promise<User> {
    return prisma.user.delete({ where: { id } });
  }

  static async findAll(): Promise<User[]> {
    return prisma.user.findMany({
      orderBy: { totalXP: 'desc' }
    });
  }

  static calculateLevel(totalXP: number): number {
    return Math.floor(Math.sqrt(totalXP / 100)) + 1;
  }

  static async addXP(userId: string, xp: number): Promise<User> {
    const user = await prisma.user.findUnique({ where: { id: userId } });
    if (!user) throw new Error('User not found');

    const newTotalXP = user.totalXP + xp;
    const newLevel = this.calculateLevel(newTotalXP);

    return prisma.user.update({
      where: { id: userId },
      data: {
        totalXP: newTotalXP,
        level: newLevel
      }
    });
  }

  static async updateStreak(userId: string): Promise<User> {
    const user = await prisma.user.findUnique({ where: { id: userId } });
    if (!user) throw new Error('User not found');

    const now = new Date();
    const lastActive = new Date(user.lastActive);
    const daysDiff = Math.floor((now.getTime() - lastActive.getTime()) / (1000 * 60 * 60 * 24));

    let newStreak = user.streak;
    if (daysDiff === 1) {
      newStreak += 1;
    } else if (daysDiff > 1) {
      newStreak = 1;
    }

    return prisma.user.update({
      where: { id: userId },
      data: {
        streak: newStreak,
        lastActive: now
      }
    });
  }
}

export default UserModel;
