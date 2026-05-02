"use client";

import { Clock, Flame, Zap, AlertCircle, FileCode, TrendingUp } from "lucide-react";

interface SessionMetrics {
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

interface SessionAnalyticsProps {
  session: SessionMetrics;
}

export default function SessionAnalytics({ session }: SessionAnalyticsProps) {
  const formatTime = (seconds: number): string => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    if (hours > 0) {
      return `${hours}h ${minutes}m`;
    }
    return `${minutes}m`;
  };

  const formatTimeOfDay = (timestamp: string | null): string => {
    if (!timestamp) return "N/A";
    const date = new Date(timestamp);
    return date.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
  };

  const getFileName = (path: string | null): string => {
    if (!path) return "N/A";
    return path.split(/[/\\]/).pop() || path;
  };

  const getScoreColor = (score: number): string => {
    if (score >= 80) return "text-green-400";
    if (score >= 60) return "text-blue-400";
    if (score >= 40) return "text-yellow-400";
    return "text-orange-400";
  };

  const getScoreGradient = (score: number): string => {
    if (score >= 80) return "from-green-500 to-emerald-500";
    if (score >= 60) return "from-blue-500 to-cyan-500";
    if (score >= 40) return "from-yellow-500 to-amber-500";
    return "from-orange-500 to-red-500";
  };

  return (
    <div className="space-y-6">
      {/* Productivity Score - Hero Section */}
      <div className="rounded-2xl border border-border/60 bg-card/50 p-6 shadow-[0_0_0_1px_rgba(59,130,246,0.08)]">
        <div className="text-center">
          <div className="text-sm text-muted-foreground tracking-wide uppercase mb-2">
            Productivity Score
          </div>
          <div className={`text-7xl font-bold ${getScoreColor(session.productivityScore)}`}>
            {session.productivityScore}
            <span className="text-3xl text-muted-foreground">/100</span>
          </div>
          <div className="mt-4 h-3 rounded-full bg-muted overflow-hidden">
            <div
              className={`h-full bg-gradient-to-r ${getScoreGradient(session.productivityScore)} transition-all duration-500`}
              style={{ width: `${session.productivityScore}%` }}
            />
          </div>
          <p className="mt-3 text-muted-foreground text-sm">
            Weighted score from focus, fixes, and momentum
          </p>
        </div>
      </div>

      {/* Key Metrics Grid */}
      <div className="grid md:grid-cols-2 gap-4">
        {/* Total Active Time */}
        <MetricCard
          icon={Clock}
          label="Total Active Time"
          value={formatTime(session.totalActiveTime)}
          subtitle="Active coding only (idle time excluded)"
          color="text-blue-400"
        />

        {/* Peak Focus Window */}
        <MetricCard
          icon={Flame}
          label="Peak Focus"
          value={
            session.peakFocusStart && session.peakFocusEnd
              ? `${formatTimeOfDay(session.peakFocusStart)} – ${formatTimeOfDay(session.peakFocusEnd)}`
              : "N/A"
          }
          subtitle="Highest sustained productivity window"
          color="text-orange-400"
        />

        {/* Errors Faced */}
        <MetricCard
          icon={AlertCircle}
          label="Errors Faced"
          value={session.errorsFaced.toString()}
          subtitle="Build/test/debug errors captured in session"
          color="text-red-400"
        />

        {/* Fastest Fix */}
        <MetricCard
          icon={Zap}
          label="Fastest Fix"
          value={session.fastestFixTime ? formatTime(Math.floor(session.fastestFixTime / 1000)) : "N/A"}
          subtitle="Quickest error resolution time"
          color="text-green-400"
        />

        {/* Longest Stuck Time */}
        <MetricCard
          icon={TrendingUp}
          label="Longest Stuck Time"
          value={formatTime(Math.floor(session.longestStuckTime / 1000))}
          subtitle="Longest uninterrupted blocked period"
          color="text-yellow-400"
        />

        {/* Most Edited File */}
        <MetricCard
          icon={FileCode}
          label="Most Edited File"
          value={getFileName(session.mostEditedFile)}
          subtitle={`${session.mostEditedFileCount} edits - Highest frequency in session`}
          color="text-purple-400"
        />
      </div>

      {/* Additional Stats */}
      <div className="rounded-2xl border border-border/60 bg-card/50 p-6 shadow-[0_0_0_1px_rgba(59,130,246,0.08)]">
        <div className="text-sm text-muted-foreground tracking-wide uppercase mb-4">
          Additional Stats
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <StatItem label="Lines Added" value={session.totalLinesAdded.toLocaleString()} />
          <StatItem label="Lines Deleted" value={session.totalLinesDeleted.toLocaleString()} />
          <StatItem label="Files Edited" value={session.filesEditedCount.toString()} />
          <StatItem label="XP Earned" value={session.totalXpEarned.toLocaleString()} />
          <StatItem label="Errors Fixed" value={session.errorsFixed.toString()} />
          <StatItem
            label="Fix Rate"
            value={
              session.errorsFaced > 0
                ? `${Math.round((session.errorsFixed / session.errorsFaced) * 100)}%`
                : "N/A"
            }
          />
        </div>
      </div>
    </div>
  );
}

function MetricCard({
  icon: Icon,
  label,
  value,
  subtitle,
  color,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  subtitle: string;
  color: string;
}) {
  return (
    <div className="rounded-xl border border-border/60 bg-background/70 p-4">
      <div className="flex items-start gap-3">
        <Icon className={`size-5 ${color} mt-1`} />
        <div className="flex-1">
          <div className="text-xs text-muted-foreground uppercase tracking-wide mb-1">
            {label}
          </div>
          <div className="text-2xl font-bold text-foreground mb-1">{value}</div>
          <div className="text-xs text-muted-foreground">{subtitle}</div>
        </div>
      </div>
    </div>
  );
}

function StatItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="text-center">
      <div className="text-2xl font-bold text-foreground">{value}</div>
      <div className="text-xs text-muted-foreground mt-1">{label}</div>
    </div>
  );
}
