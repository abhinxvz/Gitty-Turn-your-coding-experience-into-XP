export interface Battle {
    id: string;
    participants: string[];
    startTime: Date;
    endTime: Date;
    status: 'pending' | 'active' | 'completed';
    scores: Map<string, number>;
}

export class BattleModel {
    static create(data: Partial<Battle>): Battle {
        return {
            id: data.id || '',
            participants: data.participants || [],
            startTime: data.startTime || new Date(),
            endTime: data.endTime || new Date(Date.now() + 3600000),
            status: data.status || 'pending',
            scores: data.scores || new Map()
        };
    }
}
