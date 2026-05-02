import { prisma } from '../config/database';
import type { Battle, BattleStatus, Prisma } from '../types/prisma';
import { LeetCodeService, BattleQuestion } from '../services/LeetCodeService';

export type { Battle, BattleStatus };

export type BattleWithRelations = Prisma.BattleGetPayload<{
  include: {
    participants: { include: { user: true } };
    scores: true;
    winner: true;
  };
}>;

export class BattleModel {
  static async create(
    participantIds: string[],
    endTime: Date,
    difficulty?: 'EASY' | 'MEDIUM' | 'HARD',
    questionCount: number = 3
  ): Promise<BattleWithRelations> {
    // Fetch LeetCode questions for the battle
    const questions = await LeetCodeService.getRandomProblems(questionCount, difficulty);

    return prisma.battle.create({
      data: {
        endTime,
        questions: questions as any,
        participants: {
          create: participantIds.map(userId => ({ userId }))
        },
        scores: {
          create: participantIds.map(userId => ({ userId, score: 0 }))
        }
      },
      include: {
        participants: { include: { user: true } },
        scores: true,
        winner: true
      }
    });
  }

  static async findById(id: string): Promise<BattleWithRelations | null> {
    return prisma.battle.findUnique({
      where: { id },
      include: {
        participants: { include: { user: true } },
        scores: true,
        winner: true
      }
    });
  }

  static async findByUserId(userId: string, limit?: number): Promise<BattleWithRelations[]> {
    return prisma.battle.findMany({
      where: {
        participants: {
          some: { userId }
        }
      },
      orderBy: { startTime: 'desc' },
      take: limit,
      include: {
        participants: { include: { user: true } },
        scores: true,
        winner: true
      }
    });
  }

  static async findByStatus(status: BattleStatus): Promise<BattleWithRelations[]> {
    return prisma.battle.findMany({
      where: { status },
      include: {
        participants: { include: { user: true } },
        scores: true,
        winner: true
      }
    });
  }

  static async updateStatus(id: string, status: BattleStatus): Promise<BattleWithRelations> {
    return prisma.battle.update({
      where: { id },
      data: { status },
      include: {
        participants: { include: { user: true } },
        scores: true,
        winner: true
      }
    });
  }

  static async updateScore(
    battleId: string,
    userId: string,
    score: number
  ): Promise<void> {
    await prisma.battleScore.upsert({
      where: {
        battleId_userId: { battleId, userId }
      },
      update: { score },
      create: { battleId, userId, score }
    });
  }

  static async setWinner(battleId: string, winnerId: string): Promise<BattleWithRelations> {
    return prisma.battle.update({
      where: { id: battleId },
      data: {
        winnerId,
        status: 'COMPLETED'
      },
      include: {
        participants: { include: { user: true } },
        scores: true,
        winner: true
      }
    });
  }

  static async getScores(battleId: string): Promise<Array<{ userId: string; score: number }>> {
    const scores = await prisma.battleScore.findMany({
      where: { battleId }
    });

    return scores.map((score: { userId: string; score: number }) => ({
      userId: score.userId,
      score: score.score
    }));
  }

  static async delete(id: string): Promise<Battle> {
    return prisma.battle.delete({
      where: { id },
      include: {
        participants: true,
        scores: true
      }
    });
  }

  static async getUserBattleStats(userId: string): Promise<{
    total: number;
    wins: number;
    losses: number;
    winRate: number;
  }> {
    const total = await prisma.battleParticipant.count({
      where: { userId }
    });

    const wins = await prisma.battle.count({
      where: { winnerId: userId }
    });

    const losses = total - wins;
    const winRate = total > 0 ? (wins / total) * 100 : 0;

    return { total, wins, losses, winRate };
  }
}

export default BattleModel;
