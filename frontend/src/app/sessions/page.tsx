"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Icons from "@/components/global/icons";
import SessionAnalytics from "@/components/dashboard/SessionAnalytics";
import {
  Clock,
  TrendingUp,
  Zap,
  Calendar,
  ChevronLeft,
  Activity,
} from "lucide-react";

interface Session {
  id: string;
  startTime: string;
  endTime?: string;
  totalActiveTime: number;
  peakFocusStart?: string;
  peakFocusEnd?: string;
  peakFocusDuration: number;
  errorsFaced: number;
  errorsFixed: number;
  fastestFixTime?: number;
  longestStuckTime: number;
  mostEditedFile?: string;
  productivityScore: number;
  totalXpEarned: number;
  totalLinesAdded: number;
  totalLinesDeleted: number;
  filesEditedCount: number;
}

interface SessionStats {
  totalSessions: number;
  totalActiveTime: number;
  averageProductivityScore: number;
  totalXpEarned: number;
  bestSession: Session | null;
}

const API_BASE =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") ||
  "http://localhost:3001";

export default function SessionsPage() {
  const router = useRouter();
  const [sessions, setSessions] = useState<Session[]>([]);
  const [stats, setStats] = useState<SessionStats | null>(null);
  const [selectedSession, setSelectedSession] = useState<Session | null>(null);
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

    const loadSessionData = async () => {
      const [sessionsRes, statsRes] = await Promise.all([
        fetch(`${API_BASE}/api/sessions?limit=20`, {
          headers,
          cache: "no-store",
        }),
        fetch(`${API_BASE}/api/sessions/stats?days=30`, {
          headers,
          cache: "no-store",
        }),
      ]);

      if (!sessionsRes.ok) throw new Error("Failed to fetch sessions");

      const sessionsData = await sessionsRes.json();
      const statsData = statsRes.ok ? await statsRes.json() : null;

      return { sessionsData, statsData };
    };

    const refreshSessions = async () => {
      try {
        const { sessionsData, statsData } = await loadSessionData();

        if (cancelled) return;

        setSessions(Array.isArray(sessionsData) ? sessionsData : []);
        setStats(statsData);
        if (sessionsData.length > 0) {
          setSelectedSession(sessionsData[0]);
        }
      } catch (error) {
        if (cancelled) return;

        console.error("Error fetching sessions:", error);
      }
    };

    void refreshSessions().finally(() => {
      if (!cancelled) {
        setLoading(false);
      }
    });

    const refreshOnVisibility = () => {
      if (document.visibilityState === "visible") {
        void refreshSessions();
      }
    };

    const refreshInterval = window.setInterval(() => {
      if (document.visibilityState === "visible") {
        void refreshSessions();
      }
    }, 15000);

    window.addEventListener("focus", refreshSessions);
    document.addEventListener("visibilitychange", refreshOnVisibility);

    return () => {
      cancelled = true;
      window.clearInterval(refreshInterval);
      window.removeEventListener("focus", refreshSessions);
      document.removeEventListener("visibilitychange", refreshOnVisibility);
    };
  }, [router]);

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    
    if (hours > 0) {
      return `${hours}h ${minutes}m`;
    }
    return `${minutes}m`;
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background text-foreground grid place-items-center">
        <div className="animate-pulse text-primary tracking-wider">
          Loading sessions...
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[60rem] h-72 bg-gradient-to-r from-sky-500/15 to-blue-600/15 blur-[9rem]" />
      </div>

      <header className="sticky top-0 z-30 h-16 border-b border-border/50 bg-background/75 backdrop-blur-md">
        <div className="h-full px-6 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <Link href="/dashboard" className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
              <ChevronLeft className="size-5" />
              <span>Back to Dashboard</span>
            </Link>
          </div>
          <Link href="/" className="flex items-center gap-2">
            <Icons.icon className="w-6 text-primary" />
            <span className="text-xl font-semibold">Gitty</span>
          </Link>
        </div>
      </header>

      <div className="relative z-10 p-6 max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-5xl font-bold tracking-tight mb-2">
            Session Analytics
          </h1>
          <p className="text-muted-foreground text-xl">
            Detailed insights into your coding sessions
          </p>
        </div>

        {/* Stats Overview */}
        {stats && (
          <div className="grid md:grid-cols-4 gap-4 mb-8">
            <StatCard
              icon={Calendar}
              label="Total Sessions"
              value={stats.totalSessions.toString()}
              color="blue"
            />
            <StatCard
              icon={Clock}
              label="Total Active Time"
              value={formatTime(stats.totalActiveTime)}
              color="green"
            />
            <StatCard
              icon={TrendingUp}
              label="Avg Productivity"
              value={`${stats.averageProductivityScore}%`}
              color="purple"
            />
            <StatCard
              icon={Zap}
              label="Total XP Earned"
              value={stats.totalXpEarned.toLocaleString()}
              color="orange"
            />
          </div>
        )}

        <div className="grid lg:grid-cols-[350px_1fr] gap-6">
          {/* Session List */}
          <div className="rounded-2xl border border-border/60 bg-card/50 p-4 h-fit max-h-[800px] overflow-y-auto shadow-[0_0_0_1px_rgba(59,130,246,0.08)]">
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Activity className="size-5 text-primary" />
              Recent Sessions
            </h2>
            
            {sessions.length === 0 ? (
              <div className="text-center text-muted-foreground py-8">
                No sessions found. Start coding to track your sessions!
              </div>
            ) : (
              <div className="space-y-2">
                {sessions.map((session) => (
                  <button
                    key={session.id}
                    onClick={() => setSelectedSession(session)}
                    className={`w-full text-left rounded-lg border p-3 transition-all ${
                      selectedSession?.id === session.id
                        ? 'border-primary bg-primary/10'
                        : 'border-border/60 bg-background/70 hover:bg-foreground/5'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-muted-foreground">
                        {formatDate(session.startTime)}
                      </span>
                      <span className={`text-xs font-medium px-2 py-1 rounded ${
                        session.productivityScore >= 80
                          ? 'bg-green-500/20 text-green-400'
                          : session.productivityScore >= 60
                          ? 'bg-blue-500/20 text-blue-400'
                          : 'bg-yellow-500/20 text-yellow-400'
                      }`}>
                        {session.productivityScore}%
                      </span>
                    </div>
                    <div className="flex items-center gap-4 text-sm">
                      <span className="text-foreground">
                        {formatTime(session.totalActiveTime)}
                      </span>
                      <span className="text-muted-foreground">
                        {session.totalXpEarned} XP
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Session Details */}
          <div>
            {selectedSession ? (
              <>
                <div className="rounded-2xl border border-border/60 bg-card/50 p-6 mb-6 shadow-[0_0_0_1px_rgba(59,130,246,0.08)]">
                  <h2 className="text-2xl font-bold mb-2">
                    Session Details
                  </h2>
                  <p className="text-muted-foreground">
                    Started: {formatDate(selectedSession.startTime)}
                    {selectedSession.endTime && ` • Ended: ${formatDate(selectedSession.endTime)}`}
                  </p>
                </div>
                
                <SessionAnalytics session={selectedSession} />
              </>
            ) : (
              <div className="rounded-2xl border border-border/60 bg-card/50 p-12 text-center shadow-[0_0_0_1px_rgba(59,130,246,0.08)]">
                <Activity className="size-16 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground text-lg">
                  Select a session to view details
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({
  icon: Icon,
  label,
  value,
  color,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  color: 'blue' | 'green' | 'purple' | 'orange';
}) {
  const colorClasses = {
    blue: 'text-blue-400 bg-blue-500/10',
    green: 'text-green-400 bg-green-500/10',
    purple: 'text-purple-400 bg-purple-500/10',
    orange: 'text-orange-400 bg-orange-500/10',
  };

  return (
    <div className="rounded-xl border border-border/60 bg-card/50 p-4 shadow-[0_0_0_1px_rgba(59,130,246,0.08)]">
      <div className={`inline-flex items-center justify-center w-10 h-10 rounded-lg ${colorClasses[color]} mb-3`}>
        <Icon className="size-5" />
      </div>
      <div className="text-3xl font-bold text-foreground mb-1">{value}</div>
      <div className="text-sm text-muted-foreground">{label}</div>
    </div>
  );
}
