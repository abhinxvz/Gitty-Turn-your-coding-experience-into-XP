import {
  BarChart3Icon,
  BrainCircuitIcon,
  ShieldCheckIcon,
  SwordsIcon,
  TrophyIcon,
} from "lucide-react";

export const FEATURES = [
  {
    title: "IDE Extension Tracking",
    description:
      "Track active coding time (not idle), file edits, saves, builds, test runs, debugging sessions, error frequency, and fix resolution time with privacy-first event tracking.",
    icon: BarChart3Icon,
    image: "/images/feature-one.svg",
  },
  {
    title: "Gamification & XP System",
    description:
      "Convert real coding activity into XP, levels, streaks, and achievements like Focus Session and Bug Hunter while keeping feedback motivating and transparent.",
    icon: TrophyIcon,
    image: "/images/feature-two.svg",
  },
  {
    title: "Backend Analytics Engine",
    description:
      "Compute ranking, skill profiles (DSA, frontend, backend), productivity windows, and error patterns to generate daily and weekly performance insights.",
    icon: BrainCircuitIcon,
    image: "/images/feature-three.svg",
  },
  {
    title: "1v1 Battle System",
    description:
      "Compete in Quick Duels, Ranked ELO matchmaking, or Custom Rooms on real coding problems with scoring based on correctness, speed, and submission quality.",
    icon: SwordsIcon,
    image: "/images/feature-four.svg",
  },
  {
    title: "Session Summary & Privacy",
    description:
      "End each session with a smart summary: active time, peak focus, error count, fastest fix, longest stuck period, top edited file, and productivity score—without keylogging typed content.",
    icon: ShieldCheckIcon,
    image: "/images/feature-five.svg",
  },
];
