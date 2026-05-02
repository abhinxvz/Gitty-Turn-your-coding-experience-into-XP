'use client';

import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Play, Send, Check, X, Code } from 'lucide-react';

interface CodeEditorProps {
  code: string;
  onChange: (code: string) => void;
  onRun: () => void;
  onSubmit: () => void;
  isRunning: boolean;
  testResults: any;
}

export default function CodeEditor({
  code,
  onChange,
  onRun,
  onSubmit,
  isRunning,
  testResults
}: CodeEditorProps) {
  const [language, setLanguage] = useState('javascript');

  return (
    <Card className="bg-slate-800 border-purple-500/30 h-full flex flex-col">
      {/* Editor Header */}
      <div className="flex items-center justify-between p-4 border-b border-slate-700">
        <div className="flex items-center gap-2">
          <Code className="w-5 h-5 text-purple-400" />
          <span className="text-white font-semibold">Code Editor</span>
        </div>
        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          className="bg-slate-700 text-white px-3 py-1 rounded border border-slate-600 focus:outline-none focus:border-purple-500"
        >
          <option value="javascript">JavaScript</option>
          <option value="python">Python</option>
          <option value="java">Java</option>
          <option value="cpp">C++</option>
        </select>
      </div>

      {/* Code Area */}
      <div className="flex-1 p-4">
        <textarea
          value={code}
          onChange={(e) => onChange(e.target.value)}
          className="w-full h-full bg-slate-900 text-white font-mono text-sm p-4 rounded border border-slate-700 focus:outline-none focus:border-purple-500 resize-none"
          spellCheck={false}
          style={{ 
            tabSize: 2,
            lineHeight: '1.5'
          }}
        />
      </div>

      {/* Test Results */}
      {testResults && (
        <div className="p-4 border-t border-slate-700">
          <div className="bg-slate-900 rounded p-3">
            <div className="flex items-center gap-2 mb-2">
              {testResults.passed ? (
                <>
                  <Check className="w-5 h-5 text-green-400" />
                  <span className="text-green-400 font-semibold">All Tests Passed!</span>
                </>
              ) : (
                <>
                  <X className="w-5 h-5 text-red-400" />
                  <span className="text-red-400 font-semibold">Some Tests Failed</span>
                </>
              )}
            </div>
            <div className="space-y-1">
              {testResults.tests.map((test: any, idx: number) => (
                <div key={idx} className="flex items-center gap-2 text-sm">
                  {test.passed ? (
                    <Check className="w-4 h-4 text-green-400" />
                  ) : (
                    <X className="w-4 h-4 text-red-400" />
                  )}
                  <span className={test.passed ? 'text-green-300' : 'text-red-300'}>
                    {test.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Action Buttons */}
      <div className="p-4 border-t border-slate-700 flex gap-3">
        <Button
          onClick={onRun}
          disabled={isRunning}
          className="flex-1 bg-blue-600 hover:bg-blue-700"
        >
          <Play className="w-4 h-4 mr-2" />
          {isRunning ? 'Running...' : 'Run Code'}
        </Button>
        <Button
          onClick={onSubmit}
          disabled={!testResults?.passed}
          className="flex-1 bg-green-600 hover:bg-green-700 disabled:opacity-50"
        >
          <Send className="w-4 h-4 mr-2" />
          Submit
        </Button>
      </div>
    </Card>
  );
}
