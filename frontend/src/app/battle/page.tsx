'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Swords, Bot, Users, Trophy, Zap, ArrowRight, Clock, Target } from 'lucide-react';
import Container from '@/components/global/container';
import Wrapper from '@/components/global/wrapper';
import { MagicCard } from '@/components/ui/magic-card';
import { cn } from '@/lib';

export default function BattlePage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const createBattle = async (mode: 'bot' | 'human', difficulty: string) => {
    setIsLoading(true);
    try {
      router.push(`/battle/arena?mode=${mode}&difficulty=${difficulty}`);
    } catch (error) {
      console.error('Failed to create battle:', error);
      setIsLoading(false);
    }
  };

  const battleModes = [
    {
      id: 'bot',
      title: 'Battle AI Bot',
      description: 'Practice against our intelligent coding bot',
      icon: Bot,
      gradient: 'from-purple-600 to-blue-600',
      iconBg: 'from-purple-500/20 to-blue-500/20',
      iconColor: 'text-purple-400',
    },
    {
      id: 'human',
      title: 'Battle Human',
      description: 'Challenge real players in live coding battles',
      icon: Users,
      gradient: 'from-sky-600 to-blue-600',
      iconBg: 'from-sky-500/20 to-blue-500/20',
      iconColor: 'text-blue-400',
    },
  ];

  const difficulties = [
    { level: 'EASY', color: 'from-green-600 to-emerald-600', icon: Zap, label: 'Easy Mode' },
    { level: 'MEDIUM', color: 'from-yellow-600 to-orange-600', icon: Target, label: 'Medium Mode' },
    { level: 'HARD', color: 'from-red-600 to-rose-600', icon: Trophy, label: 'Hard Mode' },
  ];

  return (
    <div className="relative flex flex-col items-center justify-center w-full min-h-screen">
      {/* Background Effects - Same as landing page */}
      <div className="absolute flex lg:hidden size-40 rounded-full bg-blue-500 blur-[10rem] top-0 left-1/2 -translate-x-1/2 -z-10"></div>
      <div className="hidden lg:block absolute top-1/8 left-1/2 -z-10 bg-gradient-to-r from-sky-500 to-blue-600 w-1/2 lg:w-3/4 -translate-x-1/2 h-1/4 -translate-y-1/2 inset-0 blur-[4rem] lg:blur-[10rem]"></div>

      <Wrapper className="py-20">
        {/* Header */}
        <Container delay={0.1}>
          <div className="flex flex-col items-center text-center max-w-2xl mx-auto">
            <div className="relative mb-6">
              <Swords className="size-16 text-primary" />
              <div className="absolute inset-0 blur-xl bg-primary/50" />
            </div>
            <h1 className="text-4xl md:text-4xl lg:text-7xl font-bold !leading-tight">
              Code Battle Arena
            </h1>
            <p className="text-base md:text-lg text-center text-accent-foreground/80 mt-6">
              Choose your opponent and prove your coding skills in real-time battles
            </p>
          </div>
        </Container>

        {/* Battle Mode Selection */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12 max-w-5xl mx-auto">
          {battleModes.map((mode, idx) => (
            <Container key={mode.id} delay={0.2 + idx * 0.1}>
              <div className="relative flex flex-col rounded-2xl lg:rounded-3xl bg-card border border-border/50 hover:border-border/100 transition-colors">
                <MagicCard
                  gradientFrom="#38bdf8"
                  gradientTo="#3b82f6"
                  className="p-6 lg:p-8 lg:rounded-3xl"
                  gradientColor="rgba(59,130,246,0.1)"
                >
                  <div className="text-center">
                    {/* Icon */}
                    <div className="relative w-24 h-24 mx-auto mb-6">
                      <div className={cn(
                        "absolute inset-0 rounded-full blur-2xl opacity-50",
                        mode.id === 'bot' ? 'bg-purple-500' : 'bg-blue-500'
                      )} />
                      <div className={cn(
                        "relative w-24 h-24 rounded-full flex items-center justify-center border-2",
                        mode.id === 'bot' 
                          ? 'border-purple-500/30 bg-gradient-to-br from-purple-500/10 to-blue-500/10' 
                          : 'border-blue-500/30 bg-gradient-to-br from-sky-500/10 to-blue-500/10'
                      )}>
                        <mode.icon className={cn("size-12", mode.iconColor)} />
                      </div>
                    </div>

                    {/* Title & Description */}
                    <h2 className="text-2xl md:text-3xl font-semibold mb-3">
                      {mode.title}
                    </h2>
                    <p className="text-sm md:text-base text-muted-foreground mb-8">
                      {mode.description}
                    </p>

                    {/* Difficulty Buttons */}
                    <div className="space-y-3">
                      {difficulties.map((diff) => (
                        <Button
                          key={diff.level}
                          onClick={() => createBattle(mode.id as 'bot' | 'human', diff.level)}
                          disabled={isLoading}
                          className={cn(
                            "w-full h-12 text-base font-semibold group/btn border-0 shadow-lg",
                            `bg-gradient-to-r ${diff.color} hover:opacity-90 text-white transition-all duration-200`
                          )}
                        >
                          <diff.icon className="size-4 mr-2" />
                          {diff.label}
                          <ArrowRight className="size-4 ml-auto group-hover/btn:translate-x-1 transition-transform" />
                        </Button>
                      ))}
                    </div>
                  </div>
                </MagicCard>
              </div>
            </Container>
          ))}
        </div>

        {/* Battle Rules */}
        <Container delay={0.4}>
          <div className="relative flex flex-col rounded-2xl lg:rounded-3xl bg-card border border-border/50 mt-12 max-w-4xl mx-auto">
            <MagicCard
              gradientFrom="#38bdf8"
              gradientTo="#3b82f6"
              className="p-6 lg:p-8 lg:rounded-3xl"
              gradientColor="rgba(59,130,246,0.1)"
            >
              <h3 className="text-xl md:text-2xl font-semibold text-center mb-8">
                Battle Rules
              </h3>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-sky-400 to-blue-600 bg-clip-text text-transparent mb-2">
                    3
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Problems per Battle
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-sky-400 to-blue-600 bg-clip-text text-transparent mb-2">
                    60
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Minutes Duration
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-sky-400 to-blue-600 bg-clip-text text-transparent mb-2">
                    100
                  </div>
                  <div className="text-sm text-muted-foreground">
                    XP per Win
                  </div>
                </div>
              </div>
            </MagicCard>
          </div>
        </Container>
      </Wrapper>
    </div>
  );
}
