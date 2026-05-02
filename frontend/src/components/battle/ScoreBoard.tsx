'use client';

import { Card } from '@/components/ui/card';
import { User, Bot, Trophy, Zap } from 'lucide-react';

interface ScoreBoardProps {
  myScore: number;
  opponentScore: number;
  mode: 'bot' | 'human';
}

export default function ScoreBoard({ myScore, opponentScore, mode }: ScoreBoardProps) {
  const isWinning = myScore > opponentScore;
  const isTied = myScore === opponentScore;

  return (
    <Card className="bg-slate-800 border-purple-500/30 p-4">
      <div className="flex items-center gap-6">
        {/* Your Score */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-500/20 rounded-full flex items-center justify-center">
            <User className="w-5 h-5 text-blue-400" />
          </div>
          <div>
            <div className="text-xs text-blue-300">You</div>
            <div className="text-2xl font-bold text-white flex items-center gap-1">
              {myScore}
              {isWinning && !isTied && <Trophy className="w-4 h-4 text-yellow-400" />}
            </div>
          </div>
        </div>

        {/* VS Divider */}
        <div className="text-purple-400 font-bold text-lg">VS</div>

        {/* Opponent Score */}
        <div className="flex items-center gap-3">
          <div className={`w-10 h-10 ${mode === 'bot' ? 'bg-purple-500/20' : 'bg-green-500/20'} rounded-full flex items-center justify-center`}>
            {mode === 'bot' ? (
              <Bot className="w-5 h-5 text-purple-400" />
            ) : (
              <User className="w-5 h-5 text-green-400" />
            )}
          </div>
          <div>
            <div className={`text-xs ${mode === 'bot' ? 'text-purple-300' : 'text-green-300'}`}>
              {mode === 'bot' ? 'AI Bot' : 'Opponent'}
            </div>
            <div className="text-2xl font-bold text-white flex items-center gap-1">
              {opponentScore}
              {!isWinning && !isTied && <Trophy className="w-4 h-4 text-yellow-400" />}
            </div>
          </div>
        </div>
      </div>

      {/* Status Message */}
      <div className="mt-3 text-center">
        {isTied ? (
          <div className="text-sm text-purple-300 flex items-center justify-center gap-1">
            <Zap className="w-4 h-4" />
            It's a tie! Keep pushing!
          </div>
        ) : isWinning ? (
          <div className="text-sm text-green-400 flex items-center justify-center gap-1">
            <Trophy className="w-4 h-4" />
            You're in the lead!
          </div>
        ) : (
          <div className="text-sm text-red-400 flex items-center justify-center gap-1">
            <Zap className="w-4 h-4" />
            Catch up! You can do it!
          </div>
        )}
      </div>
    </Card>
  );
}
