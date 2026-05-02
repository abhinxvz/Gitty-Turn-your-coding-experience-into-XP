'use client';

import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Clock } from 'lucide-react';
import CodeEditor from './CodeEditor';
import OpponentStatus from './OpponentStatus';
import ProblemView from './ProblemView';
import ScoreBoard from './ScoreBoard';
import BattleResults from './BattleResults';

interface BattleArenaProps {
  mode: 'bot' | 'human';
  difficulty: string;
}

interface Question {
  questionId: string;
  title: string;
  titleSlug: string;
  difficulty: string;
  link: string;
}

export default function BattleArena({ mode, difficulty }: BattleArenaProps) {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [timeLeft, setTimeLeft] = useState(3600);
  const [myScore, setMyScore] = useState(0);
  const [opponentScore, setOpponentScore] = useState(0);
  const [code, setCode] = useState('// Write your solution here\n\n');
  const [isRunning, setIsRunning] = useState(false);
  const [testResults, setTestResults] = useState<any>(null);
  const [showResults, setShowResults] = useState(false);

  useEffect(() => {
    fetchBattleQuestions();
    
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 0) {
          clearInterval(timer);
          setShowResults(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    if (mode === 'bot') {
      const botInterval = setInterval(() => {
        setOpponentScore(prev => {
          const increment = difficulty === 'EASY' ? 5 : difficulty === 'MEDIUM' ? 3 : 2;
          const newScore = prev + increment;
          if (newScore >= 300) {
            clearInterval(botInterval);
            setShowResults(true);
            return 300;
          }
          return newScore;
        });
      }, 5000);

      return () => {
        clearInterval(timer);
        clearInterval(botInterval);
      };
    }

    return () => clearInterval(timer);
  }, [mode, difficulty]);

  const fetchBattleQuestions = async () => {
    const mockQuestions: Question[] = [
      {
        questionId: '1',
        title: 'Two Sum',
        titleSlug: 'two-sum',
        difficulty: 'Easy',
        link: 'https://leetcode.com/problems/two-sum/'
      },
      {
        questionId: '2',
        title: 'Add Two Numbers',
        titleSlug: 'add-two-numbers',
        difficulty: 'Medium',
        link: 'https://leetcode.com/problems/add-two-numbers/'
      },
      {
        questionId: '3',
        title: 'Longest Substring',
        titleSlug: 'longest-substring-without-repeating-characters',
        difficulty: 'Medium',
        link: 'https://leetcode.com/problems/longest-substring-without-repeating-characters/'
      }
    ];
    setQuestions(mockQuestions);
  };

  const runCode = async () => {
    setIsRunning(true);
    setTimeout(() => {
      setTestResults({
        passed: Math.random() > 0.3,
        tests: [
          { name: 'Test 1', passed: true },
          { name: 'Test 2', passed: true },
          { name: 'Test 3', passed: Math.random() > 0.3 }
        ]
      });
      setIsRunning(false);
    }, 2000);
  };

  const submitSolution = async () => {
    if (testResults?.passed) {
      const newScore = myScore + 100;
      setMyScore(newScore);
      
      if (currentQuestion === questions.length - 1) {
        setShowResults(true);
        return;
      }
      
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(prev => prev + 1);
        setCode('// Write your solution here\n\n');
        setTestResults(null);
      }
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getDifficultyColor = (diff: string) => {
    switch (diff.toLowerCase()) {
      case 'easy': return 'bg-gradient-to-r from-green-600 to-emerald-600';
      case 'medium': return 'bg-gradient-to-r from-yellow-600 to-orange-600';
      case 'hard': return 'bg-gradient-to-r from-red-600 to-rose-600';
      default: return 'bg-gray-500';
    }
  };

  if (questions.length === 0) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-xl">Loading battle...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[60rem] h-72 bg-gradient-to-r from-sky-500/15 to-blue-600/15 blur-[10rem]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(56,189,248,0.08),transparent_28%),radial-gradient(circle_at_80%_0%,rgba(59,130,246,0.08),transparent_30%)]" />
      </div>

      {showResults && (
        <BattleResults
          myScore={myScore}
          opponentScore={opponentScore}
          timeElapsed={3600 - timeLeft}
          problemsSolved={Math.floor(myScore / 100)}
          totalProblems={questions.length}
          mode={mode}
          difficulty={difficulty}
        />
      )}

      <div className="relative z-10 p-6">
        {/* Top Bar */}
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Badge className={`${getDifficultyColor(difficulty)} text-white px-4 py-2 border-0`}>
              {difficulty}
            </Badge>
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-sky-400" />
              <span className="text-2xl font-mono font-bold bg-gradient-to-r from-sky-400 to-blue-600 bg-clip-text text-transparent">
                {formatTime(timeLeft)}
              </span>
            </div>
          </div>

          <ScoreBoard 
            myScore={myScore} 
            opponentScore={opponentScore}
            mode={mode}
          />
        </div>

        {/* Main Battle Area */}
        <div className="grid grid-cols-12 gap-6 h-[calc(100vh-140px)]">
          <div className="col-span-4 overflow-auto">
            <ProblemView 
              question={questions[currentQuestion]}
              currentIndex={currentQuestion}
              totalQuestions={questions.length}
              onPrevious={() => setCurrentQuestion(Math.max(0, currentQuestion - 1))}
              onNext={() => setCurrentQuestion(Math.min(questions.length - 1, currentQuestion + 1))}
            />
          </div>

          <div className="col-span-5 flex flex-col gap-4">
            <CodeEditor 
              code={code}
              onChange={setCode}
              onRun={runCode}
              onSubmit={submitSolution}
              isRunning={isRunning}
              testResults={testResults}
            />
          </div>

          <div className="col-span-3">
            <OpponentStatus 
              mode={mode}
              opponentScore={opponentScore}
              difficulty={difficulty}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
