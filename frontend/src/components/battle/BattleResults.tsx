'use client';

import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Trophy, Zap, Target, Clock, TrendingUp, Home, RotateCcw } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface BattleResultsProps {
  myScore: number;
  opponentScore: number;
  timeElapsed: number;
  problemsSolved: number;
  totalProblems: number;
  mode: 'bot' | 'human';
  difficulty: string;
}

export default function BattleResults({
  myScore,
  opponentScore,
  timeElapsed,
  problemsSolved,
  totalProblems,
  mode,
  difficulty
}: BattleResultsProps) {
  const router = useRouter();
  const isWinner = myScore > opponentScore;
  const xpGained = myScore + (isWinner ? 50 : 25);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}m ${secs}s`;
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <Card className="bg-slate-800 border-purple-500/30 max-w-2xl w-full p-8">
        {/* Result Header */}
        <div className="text-center mb-8">
          {isWinner ? (
            <>
              <div className="w-24 h-24 bg-yellow-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Trophy className="w-12 h-12 text-yellow-400" />
              </div>
              <h2 className="text-4xl font-bold text-white mb-2">Victory!</h2>
              <p className="text-yellow-300 text-lg">You defeated the {mode === 'bot' ? 'AI bot' : 'opponent'}!</p>
            </>
          ) : (
            <>
              <div className="w-24 h-24 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Target className="w-12 h-12 text-blue-400" />
              </div>
              <h2 className="text-4xl font-bold text-white mb-2">Good Try!</h2>
              <p className="text-blue-300 text-lg">Keep practicing to improve!</p>
            </>
          )}
        </div>

        {/* Score Comparison */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-slate-900 rounded-lg p-4 text-center">
            <div className="text-sm text-purple-300 mb-1">Your Score</div>
            <div className="text-3xl font-bold text-white">{myScore}</div>
          </div>
          <div className="bg-slate-900 rounded-lg p-4 text-center">
            <div className="text-sm text-purple-300 mb-1">Opponent Score</div>
            <div className="text-3xl font-bold text-white">{opponentScore}</div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-slate-900 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <Target className="w-5 h-5 text-green-400" />
              <span className="text-sm text-purple-300">Problems Solved</span>
            </div>
            <div className="text-2xl font-bold text-white">{problemsSolved}/{totalProblems}</div>
          </div>

          <div className="bg-slate-900 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <Clock className="w-5 h-5 text-blue-400" />
              <span className="text-sm text-purple-300">Time Taken</span>
            </div>
            <div className="text-2xl font-bold text-white">{formatTime(timeElapsed)}</div>
          </div>

          <div className="bg-slate-900 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <Zap className="w-5 h-5 text-yellow-400" />
              <span className="text-sm text-purple-300">XP Gained</span>
            </div>
            <div className="text-2xl font-bold text-yellow-400">+{xpGained}</div>
          </div>

          <div className="bg-slate-900 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-5 h-5 text-purple-400" />
              <span className="text-sm text-purple-300">Difficulty</span>
            </div>
            <div className="text-2xl font-bold text-white">{difficulty}</div>
          </div>
        </div>

        {/* Achievements */}
        {isWinner && (
          <div className="bg-gradient-to-r from-yellow-500/10 to-orange-500/10 border border-yellow-500/30 rounded-lg p-4 mb-6">
            <div className="flex items-center gap-3">
              <Trophy className="w-6 h-6 text-yellow-400" />
              <div>
                <div className="text-white font-semibold">Achievement Unlocked!</div>
                <div className="text-sm text-yellow-300">Battle Winner - Defeated {mode === 'bot' ? 'AI' : 'human'} opponent</div>
              </div>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex gap-3">
          <Button
            onClick={() => router.push('/battle')}
            className="flex-1 bg-purple-600 hover:bg-purple-700"
          >
            <RotateCcw className="w-4 h-4 mr-2" />
            Battle Again
          </Button>
          <Button
            onClick={() => router.push('/dashboard')}
            variant="outline"
            className="flex-1"
          >
            <Home className="w-4 h-4 mr-2" />
            Dashboard
          </Button>
        </div>
      </Card>
    </div>
  );
}
