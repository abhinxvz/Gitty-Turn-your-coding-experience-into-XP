export interface User {
    id: string;
    username: string;
    email: string;
    totalXP: number;
    level: number;
    streak: number;
    lastActive: Date;
}

export class UserModel {
    static calculateLevel(xp: number): number {
        return Math.floor(Math.sqrt(xp / 100)) + 1;
    }

    static xpForNextLevel(currentLevel: number): number {
        return Math.pow(currentLevel, 2) * 100;
    }
}
