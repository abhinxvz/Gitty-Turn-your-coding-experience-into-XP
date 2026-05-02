"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Icons from "@/components/global/icons";
import { MagicCard } from "@/components/ui/magic-card";
import {
  BellIcon,
  BoltIcon,
  TrophyIcon,
  SwordsIcon,
  ActivityIcon,
  BarChart3Icon,
  TerminalIcon,
  SettingsIcon,
  Code2Icon,
  FlameIcon,
  Clock3Icon,
  GaugeIcon,
  CheckCircle2Icon,
  ZapIcon,
  ShieldCheckIcon,
  CrownIcon,
  LogOutIcon,
  ChevronRightIcon,
} from "lucide-react";

type User = {
  id: string;
  username: string;
  email: string;
  totalXP: number;
  level: number;
  streak: number;
};

type ActivityItem = {
  id: string;
  timestamp: string;
  duration: number;
  linesAdded: number;
  linesDeleted: number;
  language: string;
  fileName: string;
  xpEarned: number;
};

type LeaderboardUser = {
  id: string;
  username: string;
  totalXP: number;
  level: number;
  streak: number;
};

const API_BASE =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") ||
  "http://localhost:3001";

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [activities, setActivities] = useState<ActivityItem[]>([]);
  const [leaderboard, setLeaderboard] = useState<LeaderboardUser[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token =
      typeof window !== "undefined"
        ? localStorage.getItem("gitty_token")
        : null;

    if (!token) {
      router.push("/auth");
      return;
    }

    const headers = { Authorization: `Bearer ${token}` };
    let cancelled = false;

    const loadDashboardData = async () => {
      const [meRes, activitiesRes, leaderboardRes] = await Promise.all([
        fetch(`${API_BASE}/api/users/me`, { headers, cache: "no-store" }),
        fetch(`${API_BASE}/api/activities?limit=10`, {
          headers,
          cache: "no-store",
        }),
        fetch(`${API_BASE}/api/users/leaderboard?limit=5`, {
          cache: "no-store",
        }),
      ]);

      if (!meRes.ok) throw new Error("Session expired");

      const me = await meRes.json();
      const act = activitiesRes.ok ? await activitiesRes.json() : [];
      const board = leaderboardRes.ok ? await leaderboardRes.json() : [];

      return { me, act, board };
    };

    const refreshDashboard = async () => {
      try {
        const { me, act, board } = await loadDashboardData();

        if (cancelled) return;

        setUser(me);
        setActivities(Array.isArray(act) ? act : []);
        setLeaderboard(Array.isArray(board) ? board : []);
      } catch {
        if (cancelled) return;

        localStorage.removeItem("gitty_token");
        localStorage.removeItem("gitty_user");
        router.push("/auth");
      }
    };

    void refreshDashboard().finally(() => {
      if (!cancelled) {
        setLoading(false);
      }
    });

    const refreshOnVisibility = () => {
      if (document.visibilityState === "visible") {
        void refreshDashboard();
      }
    };

    const refreshInterval = window.setInterval(() => {
      if (document.visibilityState === "visible") {
        void refreshDashboard();
      }
    }, 15000);

    window.addEventListener("focus", refreshDashboard);
    document.addEventListener("visibilitychange", refreshOnVisibility);

    return () => {
      cancelled = true;
      window.clearInterval(refreshInterval);
      window.removeEventListener("focus", refreshDashboard);
      document.removeEventListener("visibilitychange", refreshOnVisibility);
    };
  }, [router]);

  const stats = useMemo(() => {
    const totalDuration = activities.reduce((sum, a) => sum + a.duration, 0);
    const totalLines = activities.reduce((sum, a) => sum + a.linesAdded, 0);
    const productivity = user
      ? Math.min(
          100,
          Math.max(
            55,
            Math.floor((user.totalXP / Math.max(user.level, 1)) % 100),
          ),
        )
      : 82;

    return {
      totalDuration,
      totalLines,
      productivity,
      commits: activities.length ? activities.length * 2 : 0,
    };
  }, [activities, user]);

  const progressPercent = useMemo(() => {
    if (!user) return 0;
    const currentLevelBase = Math.pow(Math.max(user.level - 1, 1), 2) * 100;
    const nextLevelXP = Math.pow(user.level, 2) * 100;
    const inLevel = Math.max(user.totalXP - currentLevelBase, 0);
    const range = Math.max(nextLevelXP - currentLevelBase, 1);
    return Math.min(100, Math.round((inLevel / range) * 100));
  }, [user]);

  const handleLogout = () => {
    localStorage.removeItem("gitty_token");
    localStorage.removeItem("gitty_user");
    router.push("/auth");
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background text-foreground grid place-items-center">
        <div className="animate-pulse text-primary tracking-wider">
          Loading Gitty dashboard...
        </div>
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[60rem] h-72 bg-gradient-to-r from-sky-500/15 to-blue-600/15 blur-[9rem]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(56,189,248,0.08),transparent_28%),radial-gradient(circle_at_80%_0%,rgba(59,130,246,0.08),transparent_30%)]" />
      </div>

      <header className="sticky top-0 z-30 h-16 border-b border-border/50 bg-background/75 backdrop-blur-md">
        <div className="h-full px-6 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <Link href="/" className="flex items-center gap-2">
              <Icons.icon className="w-6 text-primary" />
              <span className="text-xl font-semibold hidden sm:block">
                Gitty
              </span>
            </Link>

            <nav className="hidden md:flex items-center gap-2 rounded-full border border-border/60 bg-background/50 px-3 py-1">
              <Link href="/dashboard" className="inline-flex items-center rounded-full px-3 py-1.5 text-sm font-medium text-foreground bg-foreground/5">
                Command Center
              </Link>
              <Link href="/battle" className="inline-flex items-center rounded-full px-3 py-1.5 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-foreground/5 transition-colors">
                Battle Arena
              </Link>
              <span className="inline-flex items-center rounded-full px-3 py-1.5 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-foreground/5 transition-colors cursor-pointer">
                Global Ranks
              </span>
            </nav>
          </div>

          <div className="flex items-center gap-3 text-sm">
            <div className="hidden md:flex items-center gap-3 px-3 py-1 rounded-full border border-blue-500/20 bg-blue-500/5">
              <BoltIcon className="size-4 text-primary" />
              <span className="text-primary font-semibold">
                {user.totalXP.toLocaleString()} XP
              </span>
              <span className="text-muted-foreground">|</span>
              <span className="text-foreground">LEVEL {user.level}</span>
            </div>
            <BellIcon className="size-4 text-muted-foreground cursor-pointer hover:text-foreground transition-colors" />
            <ZapIcon className="size-4 text-muted-foreground cursor-pointer hover:text-foreground transition-colors" />
            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
            >
              <LogOutIcon className="size-4" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </header>

      <div className="relative z-10 grid grid-cols-1 xl:grid-cols-[280px_1fr_340px] gap-6 p-6">
        <aside className="rounded-2xl border border-border/60 bg-card/50 p-4 h-fit shadow-[0_0_0_1px_rgba(59,130,246,0.08)]">
          <div className="rounded-xl border border-border/60 bg-background/70 p-4 mb-4">
            <div className="text-xs text-muted-foreground tracking-wide">
              AUTHENTICATED AS
            </div>
            <div className="text-2xl font-bold text-primary mt-1 uppercase">
              {user.username}
            </div>
            <div className="text-sky-300 text-sm flex items-center gap-2 mt-1">
              <ShieldCheckIcon className="size-4" /> VERIFIED ARCHITECT
            </div>
          </div>

          <nav className="space-y-2 text-sm">
            <Link
              href="/dashboard"
              className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg border border-sky-400/40 bg-sky-500/10 text-sky-200 transition-all"
            >
              <span className="flex items-center gap-3">
                <Code2Icon className="size-4" />
                <span>Command Center</span>
              </span>
              <ChevronRightIcon className="size-4 opacity-60" />
            </Link>
            <Link
              href="/battle"
              className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg border border-transparent text-muted-foreground hover:bg-foreground/5 hover:text-foreground transition-all"
            >
              <span className="flex items-center gap-3">
                <SwordsIcon className="size-4" />
                <span>Battle Arena</span>
              </span>
              <ChevronRightIcon className="size-4 opacity-60" />
            </Link>
            <button className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg border border-transparent text-muted-foreground hover:bg-foreground/5 hover:text-foreground transition-all">
              <span className="flex items-center gap-3">
                <ActivityIcon className="size-4" />
                <span>Neural Metrics</span>
              </span>
              <ChevronRightIcon className="size-4 opacity-60" />
            </button>
            <Link
              href="/dashboard/sessions"
              className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg border border-transparent text-muted-foreground hover:bg-foreground/5 hover:text-foreground transition-all"
            >
              <span className="flex items-center gap-3">
                <Clock3Icon className="size-4" />
                <span>Session History</span>
              </span>
              <ChevronRightIcon className="size-4 opacity-60" />
            </Link>
            <Link
              href="/sessions"
              className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg border border-transparent text-muted-foreground hover:bg-foreground/5 hover:text-foreground transition-all"
            >
              <span className="flex items-center gap-3">
                <Clock3Icon className="size-4" />
                <span>Session Analytics</span>
              </span>
              <ChevronRightIcon className="size-4 opacity-60" />
            </Link>
            <button className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg border border-transparent text-muted-foreground hover:bg-foreground/5 hover:text-foreground transition-all">
              <span className="flex items-center gap-3">
                <BarChart3Icon className="size-4" />
                <span>Global Ranks</span>
              </span>
              <ChevronRightIcon className="size-4 opacity-60" />
            </button>
          </nav>

          <Link href="/battle" className="mt-6 w-full block rounded-lg border border-blue-400/30 bg-gradient-to-r from-sky-400 to-blue-500 text-black font-semibold py-2.5 hover:opacity-90 transition-opacity text-center">
            INITIATE BATTLE
          </Link>

          <div className="mt-8 space-y-2 text-muted-foreground text-sm">
            <button className="flex items-center gap-2 hover:text-foreground transition-colors">
              <SettingsIcon className="size-4" /> Settings
            </button>
            <button className="flex items-center gap-2 hover:text-foreground transition-colors">
              <TerminalIcon className="size-4" /> Terminal
            </button>
          </div>
        </aside>

        <main className="space-y-6">
          <div>
            <h1 className="text-6xl font-bold tracking-tight">
              Command Center
            </h1>
            <p className="text-muted-foreground mt-2 text-2xl">
              Operational window for{" "}
              <span className="text-primary">{user.username}</span>. All systems
              nominal.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <GlowCard title="Level Progress">
              <div className="text-5xl font-bold">
                {user.totalXP.toLocaleString()}
                <span className="text-muted-foreground text-2xl">
                  {" "}
                  / {Math.pow(user.level, 2) * 100} XP
                </span>
              </div>
              <div className="mt-4 h-2 rounded-full bg-muted overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-sky-400 to-blue-500 transition-all duration-500"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              <div className="mt-2 text-primary text-sm font-medium">
                {progressPercent}%
              </div>
            </GlowCard>

            <GlowCard title="Coding Session">
              <div className="text-5xl font-bold tabular-nums">
                {Math.floor(stats.totalDuration / 3600)}:{String(Math.floor((stats.totalDuration % 3600) / 60)).padStart(2, '0')}:{String(stats.totalDuration % 60).padStart(2, '0')}
              </div>
              <div className="mt-4 text-muted-foreground flex items-center gap-2">
                <GaugeIcon className="size-4 text-primary" /> FOCUS INTENSITY:
                {stats.productivity > 70 ? ' HIGH' : stats.productivity > 40 ? ' MEDIUM' : ' LOW'}
              </div>
            </GlowCard>
          </div>

          <GlowCard title="Daily Echo Summary">
            <div className="grid md:grid-cols-3 gap-4 mt-4">
              <MiniStat
                icon={Code2Icon}
                label="Commits"
                value={`${stats.commits}`}
              />
              <MiniStat
                icon={ActivityIcon}
                label="LOC Added"
                value={stats.totalLines.toLocaleString()}
              />
              <MiniStat
                icon={CheckCircle2Icon}
                label="Quality"
                value={`${stats.productivity}%`}
              />
            </div>

            <div className="mt-5 flex flex-wrap gap-5 text-muted-foreground">
              <span className="inline-flex items-center gap-2">
                <Clock3Icon className="size-4 text-primary" />
                Active Time: {Math.floor(stats.totalDuration / 60)}m
              </span>
              <span className="inline-flex items-center gap-2">
                <FlameIcon className="size-4 text-pink-400" />
                {user.streak} Day Streak
              </span>
              <span className="inline-flex items-center gap-2">
                <TrophyIcon className="size-4 text-primary" />
                Productivity Score: {stats.productivity}
              </span>
            </div>
          </GlowCard>
        </main>

        <aside className="space-y-6">
          <GlowCard title={`${user.streak} Day Streak`}>
            <div className="grid grid-cols-7 gap-2">
              {Array.from({ length: 14 }).map((_, i) => (
                <div
                  key={i}
                  className={`h-8 rounded-md transition-all ${
                    i < Math.min(14, user.streak)
                      ? i % 5 === 0
                        ? "bg-pink-500/90"
                        : "bg-sky-500/70"
                      : "bg-muted"
                  }`}
                />
              ))}
            </div>
            <p className="mt-3 text-muted-foreground text-sm">
              Consistent performance boosts XP multipliers
            </p>
          </GlowCard>

          <GlowCard title="Battle History">
            <div className="space-y-3">
              {activities.length > 0 ? (
                activities.slice(0, 3).map((activity) => (
                  <HistoryItem 
                    key={activity.id}
                    title={`Coded ${activity.language}`} 
                    xp={`+${activity.xpEarned} XP`} 
                  />
                ))
              ) : (
                <>
                  <HistoryItem title="Start coding to earn XP" xp="0 XP" />
                  <HistoryItem title="Complete challenges" xp="0 XP" />
                  <HistoryItem title="Battle opponents" xp="0 XP" />
                </>
              )}
            </div>
          </GlowCard>

          <GlowCard title="Top Operators">
            <div className="space-y-2">
              {leaderboard.length > 0 ? (
                leaderboard.slice(0, 5).map((u, idx) => (
                  <div
                    key={u.id}
                    className="flex items-center justify-between py-1.5 border-b border-border/50"
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-primary w-5">{idx + 1}</span>
                      <span
                        className={
                          u.id === user.id
                            ? "text-sky-200 font-semibold"
                            : "text-foreground"
                        }
                      >
                        {u.username}
                      </span>
                    </div>
                    <span className="text-muted-foreground">
                      {u.totalXP.toLocaleString()} XP
                    </span>
                  </div>
                ))
              ) : (
                <div className="text-center text-muted-foreground py-4">
                  No leaderboard data yet
                </div>
              )}
            </div>
          </GlowCard>

          <GlowCard title="Arena Is Open">
            <p className="text-muted-foreground mb-4">
              Challenge opponents in live coding battles. Test your skills!
            </p>
            <Link href="/battle" className="w-full block rounded-lg border border-blue-400/30 bg-gradient-to-r from-sky-400 to-blue-500 text-black font-semibold py-2.5 hover:opacity-90 transition-opacity text-center">
              JOIN MATCH
            </Link>
          </GlowCard>
        </aside>
      </div>
    </div>
  );
}

function GlowCard({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl bg-card/50 relative border border-border/60 shadow-[0_0_0_1px_rgba(59,130,246,0.08)]">
      <MagicCard
        gradientFrom="#38bdf8"
        gradientTo="#3b82f6"
        gradientColor="rgba(59,130,246,0.1)"
        className="p-6 w-full h-full overflow-hidden rounded-2xl"
      >
        <div className="absolute -bottom-5 -right-5 bg-blue-500/20 w-24 h-24 blur-3xl z-0" />
        <section className="relative z-10">
          <div className="text-muted-foreground text-sm tracking-[0.15em] uppercase mb-3">
            {title}
          </div>
          {children}
        </section>
      </MagicCard>
    </div>
  );
}

function MiniStat({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-xl border border-border/60 bg-background/70 p-4">
      <Icon className="size-4 text-primary mb-2" />
      <div className="text-3xl font-semibold">{value}</div>
      <div className="text-muted-foreground text-sm">{label}</div>
    </div>
  );
}

function HistoryItem({ title, xp }: { title: string; xp: string }) {
  return (
    <div className="rounded-lg border border-border/60 bg-background/70 p-3 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <CrownIcon className="size-4 text-primary" />
        <span className="text-foreground">{title}</span>
      </div>
      <span className="text-primary text-sm font-medium">{xp}</span>
    </div>
  );
}
