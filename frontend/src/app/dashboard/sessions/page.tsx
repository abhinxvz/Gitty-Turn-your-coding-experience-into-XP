"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Icons from "@/components/global/icons";
import SessionAnalytics from "@/components/dashboard/SessionAnalytics";
import {
  Clock,
  TrendingUp,
  Calendar,
  ArrowLeft,
  Activity,
  Zap,
} from "lucide-react";

interface Session {
  id: string;
  startTime: string;
  endTime: string | null;
  totalActiveTime: number;
  idleTime: number;
  peakFocusStart: string | null;
  peakFocusEnd: string | null;
  peakFocusDuration: number;
  errorsFaced: number;
  errorsFixed: number;
  fastestFixTime: number | null;
  longestStuckTime: number;
  mostEditedFile: string | null;
  mostEditedFileCount: number;
  productivityScore: number;
  totalXpEarned: number;
  totalLinesAdded: number;
  totalLinesDeleted: number;
  filesEditedCount: number;
}

const API_BASE =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") ||
  "http://localhost:3001";

export default function SessionsPage() {
  const router = useRouter();
  const [sessions, setSessions] = useState<Session[]>([]);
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

    fetch(`${API_BASE}/api/sessions?limit=20`, { headers })
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch sessions");
        return res.json();
      })
      .then((data) => {
        setSessions(Array.isArray(data) ? data : []);
        if (data.length > 0) {
          setSelectedSession(data[0]);
        }
      })
      .catch((err) => {
        console.error("Error fetching sessions:", err);
      })
      .finally(() => setLoading(false));
  }, [router]);

  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const formatTime = (seconds: number): string => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    if (hours > 0) {
      return `${hours}h ${minutes}m`;
    }
    return `${minutes}m`;
  };

  const getScoreColor = (score: number): string => {
    if (score >= 80) return "text-green-400";
    if (score >= 60) return "text-blue-400";
    if (score >= 40) return "text-yellow-400";
    return "text-orange-400";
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
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(56,189,248,0.08),transparent_28%),radial-gradient(circle_at_80%_0%,rgba(59,130,246,0.08),transparent_30%)]" />
      </div>

      <header className="sticky top-0 z-30 h-16 border-b border-border/50 bg-background/75 backdrop-blur-md">
        <div className="h-full px-6 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <Link href="/dashboard" className="flex items-center gap-2">
              <Icons.icon className="w-6 text-primary" />
              <span className="text-xl font-semibold">Gitty</span>
            </Link>
          </div>

          <Link
            href="/dashboard"
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="size-4" />
            <span>Back to Dashboard</span>
          </Link>
        </div>
      </header>

      <div className="relative z-10 p-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <h1 className="text-5xl font-bold tracking-tight">
              Session History
            </h1>
            <p className="text-muted-foreground mt-2 text-xl">
              Detailed analytics for your coding sessions
            </p>
          </div>

          {sessions.length === 0 ? (
            <div className="rounded-2xl border border-border/60 bg-card/50 p-12 text-center">
              <Activity className="size-16 text-muted-foreground mx-auto mb-4" />
              <h2 className="text-2xl font-semibold mb-2">No Sessions Yet</h2>
              <p className="text-muted-foreground">
                Start coding with the Gitty extension to track your sessions!
              </p>
            </div>
          ) : (
            <div className="grid lg:grid-cols-[350px_1fr] gap-6">
              {/* Session List */}
              <div className="space-y-3">
                <div className="text-sm text-muted-foreground tracking-wide uppercase mb-4">
                  Recent Sessions ({sessions.length})
                </div>
                <div className="space-y-2 max-h-[calc(100vh-300px)] overflow-y-auto pr-2">
                  {sessions.map((session) => (
                    <button
                      key={session.id}
                      onClick={() => setSelectedSession(session)}
                      className={`w-full text-left rounded-xl border p-4 transition-all ${
                        selectedSession?.id === session.id
                          ? "border-blue-400/60 bg-blue-500/10"
                          : "border-border/60 bg-background/70 hover:bg-foreground/5"
                      }`}
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <Calendar className="size-4 text-primary" />
                          <span className="font-medium">
                            {formatDate(session.startTime)}
                          </span>
                        </div>
                        <span
                          className={`text-lg font-bold ${getScoreColor(session.productivityScore)}`}
                        >
                          {session.productivityScore}
                        </span>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Clock className="size-3" />
                          {formatTime(session.totalActiveTime)}
                        </span>
                        <span className="flex items-center gap-1">
                          <Zap className="size-3" />
                          {session.totalXpEarned} XP
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Session Details */}
              <div>
                {selectedSession ? (
                  <div>
                    <div className="mb-6 rounded-xl border border-border/60 bg-background/70 p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="text-sm text-muted-foreground">
                            Session Date
                          </div>
                          <div className="text-2xl font-bold">
                            {formatDate(selectedSession.startTime)}
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-sm text-muted-foreground">
                            Duration
                          </div>
                          <div className="text-2xl font-bold">
                            {formatTime(selectedSession.totalActiveTime)}
                          </div>
                        </div>
                      </div>
                    </div>

                    <SessionAnalytics session={selectedSession} />
                  </div>
                ) : (
                  <div className="rounded-2xl border border-border/60 bg-card/50 p-12 text-center">
                    <TrendingUp className="size-16 text-muted-foreground mx-auto mb-4" />
                    <h2 className="text-2xl font-semibold mb-2">
                      Select a Session
                    </h2>
                    <p className="text-muted-foreground">
                      Choose a session from the list to view detailed analytics
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
