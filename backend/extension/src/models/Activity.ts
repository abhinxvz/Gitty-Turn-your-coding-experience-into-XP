export interface Activity {
    id?: string;
    userId: string;
    timestamp: Date;
    duration: number;
    linesAdded: number;
    linesDeleted: number;
    language: string;
    fileName: string;
    xpEarned: number;
}

export class ActivityModel {
    static calculateXP(linesAdded: number, linesDeleted: number, duration: number): number {
        const baseXP = (linesAdded * 2) + (linesDeleted * 1);
        const timeBonus = Math.floor(duration / 60) * 5;
        return baseXP + timeBonus;
    }

    static create(data: Partial<Activity>): Activity {
        return {
            userId: data.userId || '',
            timestamp: data.timestamp || new Date(),
            duration: data.duration || 0,
            linesAdded: data.linesAdded || 0,
            linesDeleted: data.linesDeleted || 0,
            language: data.language || 'unknown',
            fileName: data.fileName || '',
            xpEarned: data.xpEarned || 0
        };
    }
}
