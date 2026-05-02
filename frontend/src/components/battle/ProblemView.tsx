'use client';

import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';

interface Question {
  questionId: string;
  title: string;
  titleSlug: string;
  difficulty: string;
  link: string;
}

interface ProblemViewProps {
  question: Question;
  currentIndex: number;
  totalQuestions: number;
  onPrevious: () => void;
  onNext: () => void;
}

export default function ProblemView({
  question,
  currentIndex,
  totalQuestions,
  onPrevious,
  onNext
}: ProblemViewProps) {
  const getDifficultyColor = (diff: string) => {
    switch (diff.toLowerCase()) {
      case 'easy': return 'text-green-400 bg-green-500/20';
      case 'medium': return 'text-yellow-400 bg-yellow-500/20';
      case 'hard': return 'text-red-400 bg-red-500/20';
      default: return 'text-gray-400 bg-gray-500/20';
    }
  };

  return (
    <Card className="bg-slate-800 border-purple-500/30 h-full flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-slate-700">
        <div className="flex items-center justify-between mb-3">
          <Badge className={getDifficultyColor(question.difficulty)}>
            {question.difficulty}
          </Badge>
          <span className="text-purple-300 text-sm">
            Problem {currentIndex + 1} of {totalQuestions}
          </span>
        </div>
        <h2 className="text-xl font-bold text-white mb-2">{question.title}</h2>
        <a
          href={question.link}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-400 hover:text-blue-300 text-sm flex items-center gap-1"
        >
          View on LeetCode
          <ExternalLink className="w-3 h-3" />
        </a>
      </div>

      {/* Problem Description */}
      <div className="flex-1 overflow-auto p-4">
        <div className="text-purple-100 space-y-4">
          <div>
            <h3 className="text-lg font-semibold text-white mb-2">Description</h3>
            <p className="text-sm leading-relaxed">
              Solve this problem from LeetCode. Click the link above to view the full problem description,
              examples, and constraints.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-white mb-2">Tips</h3>
            <ul className="text-sm space-y-2 list-disc list-inside">
              <li>Read the problem carefully</li>
              <li>Think about edge cases</li>
              <li>Test your solution before submitting</li>
              <li>Optimize for time and space complexity</li>
            </ul>
          </div>

          <div className="bg-slate-900 rounded p-4">
            <h3 className="text-lg font-semibold text-white mb-2">Scoring</h3>
            <div className="text-sm space-y-1">
              <div className="flex justify-between">
                <span className="text-purple-200">Correct Solution:</span>
                <span className="text-green-400 font-bold">+100 XP</span>
              </div>
              <div className="flex justify-between">
                <span className="text-purple-200">Time Bonus:</span>
                <span className="text-blue-400 font-bold">+50 XP</span>
              </div>
              <div className="flex justify-between">
                <span className="text-purple-200">First to Solve:</span>
                <span className="text-yellow-400 font-bold">+25 XP</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="p-4 border-t border-slate-700 flex gap-2">
        <Button
          onClick={onPrevious}
          disabled={currentIndex === 0}
          variant="outline"
          className="flex-1"
        >
          <ChevronLeft className="w-4 h-4 mr-1" />
          Previous
        </Button>
        <Button
          onClick={onNext}
          disabled={currentIndex === totalQuestions - 1}
          variant="outline"
          className="flex-1"
        >
          Next
          <ChevronRight className="w-4 h-4 ml-1" />
        </Button>
      </div>
    </Card>
  );
}
