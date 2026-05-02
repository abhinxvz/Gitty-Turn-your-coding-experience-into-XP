'use client';

import { useState, useEffect, useRef, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import BattleArena from '@/components/battle/BattleArena';

function ArenaContent() {
  const searchParams = useSearchParams();
  const mode = searchParams.get('mode') as 'bot' | 'human';
  const difficulty = searchParams.get('difficulty') || 'MEDIUM';

  return <BattleArena mode={mode} difficulty={difficulty} />;
}

export default function ArenaPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-slate-900 flex items-center justify-center text-white">Loading battle...</div>}>
      <ArenaContent />
    </Suspense>
  );
}
