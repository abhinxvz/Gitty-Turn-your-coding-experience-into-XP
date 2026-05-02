'use client';

import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { User, Bot, Zap, Code, CheckCircle, Clock } from 'lucide-react';
import { useEffect, useState } from 'react';

interface OpponentStatusProps {
  mode: 'bot' | 'human';
  opponentScore: number;
  difficulty: string;
}

export default function OpponentStatus({ mode, opponentScore, difficulty }: OpponentStatusProps) {
  const [opponentActivity, setOpponentActivity] = useState('Thinking...');
  const [problemsSolved, setProblemsSolved] = useState(0);

  useEffect(() => {
    // Simulate opponent activity
    const activities = [
      'Writing code...',
      'Running tests...',
      'Debugging...',
      'Optimizing solution...',
      'Reading problem...'
    ];

    const interval = setInterval(() => {
      setOpponentActivity(activities[Math.floor(Math.random() * activities.length)]);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    setProblemsSolved(Math.floor(opponentScore / 100));
  }, [opponentScore]);

  return (
    <Card className="bg-slate-800 border-purple-500/30 h-full flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-slate-700">
        <div className="flex items-center gap-3">
          <div className={`w-12 h-12 ${mode === 'bot' ? 'bg-purple-500/20' : 'bg-green-500/20'} rounded-full flex items-center justify-center`}>
            {mode === 'bot' ? (
              <Bot className="w-6 h-6 text-purple-400" />
            ) : (
              <User className="w-6 h-6 text-green-400" />
            )}
          </div>
          <div className="flex-1">
            <h3 className="text-white font-bold text-lg">
              {mode === 'bot' ? 'AI Opponent' : 'Player 2'}
            </h3>
            <p className={`text-sm ${mode === 'bot' ? 'text-purple-300' : 'text-green-300'}`}>
              {mode === 'bot' ? `${difficulty} Bot` : 'Online'}
            </p>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="p-4 space-y-4 flex-1">
        {/* Score */}
        <div className="bg-slate-900 rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-purple-200 text-sm">Score</span>
            <Zap className="w-4 h-4 text-yellow-400" />
          </div>
          <div className="text-3xl font-bold text-white">{opponentScore}</div>
        </div>

        {/* Problems Solved */}
        <div className="bg-slate-900 rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-purple-200 text-sm">Problems Solved</span>
            <CheckCircle className="w-4 h-4 text-green-400" />
          </div>
          <div className="text-3xl font-bold text-white">{problemsSolved}/3</div>
          <div className="mt-2 w-full bg-slate-700 rounded-full h-2">
            <div 
              className="bg-green-500 h-2 rounded-full transition-all duration-500"
              style={{ width: `${(problemsSolved / 3) * 100}%` }}
            />
          </div>
        </div>

        {/* Current Activity */}
        <div className="bg-slate-900 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <Code className="w-4 h-4 text-blue-400" />
            <span className="text-purple-200 text-sm">Activity</span>
          </div>
          <div className="text-white flex items-center gap-2">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            <span className="text-sm">{opponentActivity}</span>
          </div>
        </div>

        {/* Performance Stats */}
        <div className="bg-slate-900 rounded-lg p-4">
          <h4 className="text-purple-200 text-sm mb-3">Performance</h4>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-purple-300">Accuracy</span>
              <span className="text-white font-semibold">
                {mode === 'bot' ? '85%' : '92%'}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-purple-300">Avg Time</span>
              <span className="text-white font-semibold">
                {mode === 'bot' ? '8m 30s' : '12m 15s'}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-purple-300">Streak</span>
              <span className="text-white font-semibold">
                {mode === 'bot' ? '5 🔥' : '3 🔥'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Status Footer */}
      <div className="p-4 border-t border-slate-700">
        <div className="flex items-center justify-center gap-2 text-sm">
          <Clock className="w-4 h-4 text-purple-400" />
          <span className="text-purple-300">
            {mode === 'bot' ? 'Bot is actively solving' : 'Opponent is online'}
          </span>
        </div>
      </div>
    </Card>
  );
}
