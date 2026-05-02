export type PLAN = {
  id: string;
  title: string;
  desc: string;
  monthlyPrice: number;
  annuallyPrice: number;
  badge?: string;
  buttonText: string;
  features: string[];
  link: string;
};

export const PLANS: PLAN[] = [
  {
    id: "free",
    title: "Free",
    desc: "Perfect for individual developers getting started with activity tracking, XP progression, and basic session insights.",
    monthlyPrice: 0,
    annuallyPrice: 0,
    badge: "Get Started",
    buttonText: "Start for Free",
    features: [
      "Active coding time tracking (privacy-first)",
      "XP points, levels, and streaks",
      "Basic achievements",
      "Daily session summary",
      "Weekly performance snapshot",
      "Public leaderboard access",
      "1 Quick Duel per day",
      "Community support",
    ],
    link: "#",
  },
  {
    id: "pro",
    title: "Pro",
    desc: "Built for serious coders who want advanced analytics, unlimited battles, and competitive progression.",
    monthlyPrice: 12,
    annuallyPrice: 120,
    badge: "Most Popular",
    buttonText: "Upgrade to Pro",
    features: [
      "Everything in Free",
      "Advanced analytics engine",
      "Skill profile (DSA, frontend, backend, etc.)",
      "Productivity pattern insights + suggestions",
      "Full session summary metrics",
      "Unlimited Quick Duels",
      "Ranked 1v1 matchmaking (ELO/MMR)",
      "Custom rooms + friend invites",
      "Room rules (difficulty, timer, languages)",
      "Spectator mode and tournament brackets",
      "Priority support",
    ],
    link: "#",
  },
];

export const PLANS_FAQ = [
  {
    id: 1,
    question: "Does Gitty track what I type?",
    answer:
      "No. Gitty is privacy-first and does not keylog typed content. It tracks editor activity events and aggregate typing intensity, not your raw text.",
  },
  {
    id: 2,
    question: "What is counted as active coding time?",
    answer:
      "Active coding time includes meaningful editor activity such as edits, saves, builds, test runs, and debugging events while filtering idle periods.",
  },
  {
    id: 3,
    question: "How do ranked battles work?",
    answer:
      "Ranked duels use an ELO/MMR-style system. Match outcomes consider correctness, solve time, wrong submissions, and hint usage.",
  },
  {
    id: 4,
    question: "Can I create private rooms with friends?",
    answer:
      "Yes. Pro users can create private custom rooms, invite friends, set rules, and run bracket-style tournaments.",
  },
  {
    id: 5,
    question: "Is there a discount for annual billing?",
    answer:
      "Yes. The Pro annual plan is discounted compared to monthly billing.",
  },
  {
    id: 6,
    question: "Can I switch plans later?",
    answer:
      "Absolutely. You can upgrade or downgrade at any time. Changes are applied according to your billing cycle.",
  },
];

export const PLANS_TABLE = [
  {
    id: 1,
    title: "Free",
    priceMonthly: "$0",
    priceYearly: "$0",
    buttonText: "Start for Free",
    usage: {
      members: "1 member",
      battles: "1 Quick Duel/day",
      analytics: "Basic",
      rooms: "No custom rooms",
    },
    features: [
      "Active coding tracking",
      "XP, levels, and streaks",
      "Daily summary",
      "Weekly snapshot",
      "Public leaderboard",
      "Community support",
    ],
  },
  {
    id: 2,
    title: "Pro",
    priceMonthly: "$12",
    priceYearly: "$120",
    buttonText: "Upgrade to Pro",
    usage: {
      members: "1 member",
      battles: "Unlimited + Ranked",
      analytics: "Advanced",
      rooms: "Custom + Tournament",
    },
    features: [
      "Everything in Free",
      "Advanced analytics and insights",
      "Skill profiling by domain",
      "Unlimited quick duels",
      "Ranked ELO/MMR matchmaking",
      "Custom rooms with invites",
      "Rule configuration and spectators",
      "Tournament brackets",
      "Priority support",
    ],
  },
];
