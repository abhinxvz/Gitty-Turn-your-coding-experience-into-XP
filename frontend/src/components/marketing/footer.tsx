"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Container from "../global/container";
import Icons from "../global/icons";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";
import { MagicCard } from "../ui/magic-card";

type FooterItem = {
  id: string;
  label: string;
  group: "Product" | "Company" | "Resources";
  content: {
    title: string;
    summary: string;
    bullets?: string[];
  };
};

const FOOTER_ITEMS: FooterItem[] = [
  {
    id: "features",
    label: "Features",
    group: "Product",
    content: {
      title: "Gitty Features",
      summary:
        "Track active coding time, gain XP, climb leaderboards, and get smart session summaries without keylogging typed content.",
      bullets: [
        "Privacy-first IDE activity tracking",
        "XP, levels, and streak progression",
        "Session analytics and productivity insights",
      ],
    },
  },
  {
    id: "pricing",
    label: "Pricing",
    group: "Product",
    content: {
      title: "Gitty Pricing",
      summary:
        "Choose between Free and Pro plans based on your coding goals, battle needs, and analytics depth.",
      bullets: [
        "Free: essential tracking + XP",
        "Pro: ranked duels + advanced analytics",
        "Annual billing discount available",
      ],
    },
  },
  {
    id: "battles",
    label: "1v1 Battles",
    group: "Product",
    content: {
      title: "1v1 Battle System",
      summary:
        "Compete in Quick Duel, Ranked Duel (ELO/MMR), or Custom Rooms on real coding problems.",
      bullets: [
        "Scored by correctness, speed, and submissions",
        "Custom room rules and timers",
        "Tournament bracket support",
      ],
    },
  },
  {
    id: "about",
    label: "About",
    group: "Company",
    content: {
      title: "About Gitty",
      summary:
        "Gitty turns daily coding into a game-like experience while helping developers improve focus and performance.",
      bullets: [
        "Built for developers and teams",
        "Gamified productivity, not distraction",
      ],
    },
  },
  {
    id: "privacy",
    label: "Privacy",
    group: "Company",
    content: {
      title: "Privacy Policy (Preview)",
      summary:
        "Gitty does not store your typed source content. We track activity events and aggregate coding behavior.",
      bullets: [
        "No keylogging of typed code",
        "Only editor/activity telemetry",
        "Data used for insights and progression",
      ],
    },
  },
  {
    id: "terms",
    label: "Terms",
    group: "Company",
    content: {
      title: "Terms & Conditions (Preview)",
      summary:
        "Use Gitty responsibly. Ranked and room behavior should follow fair-play and platform policies.",
      bullets: [
        "Account responsibility",
        "Fair competition rules",
        "Service usage guidelines",
      ],
    },
  },
  {
    id: "blog",
    label: "Blog",
    group: "Resources",
    content: {
      title: "Engineering Blog",
      summary:
        "Read updates on product releases, battle improvements, and best practices for coding performance.",
    },
  },
  {
    id: "support",
    label: "Support",
    group: "Resources",
    content: {
      title: "Support Center",
      summary:
        "Need help? Get onboarding support, troubleshooting, and guidance for extension setup and sync.",
      bullets: [
        "Setup and integration help",
        "Battle/ranking FAQs",
        "Issue reporting",
      ],
    },
  },
];

const Footer = () => {
  const [activeItemId, setActiveItemId] = useState<string | null>(null);

  const activeItem = useMemo(
    () => FOOTER_ITEMS.find((item) => item.id === activeItemId) ?? null,
    [activeItemId],
  );

  const grouped = useMemo(
    () => ({
      Product: FOOTER_ITEMS.filter((item) => item.group === "Product"),
      Company: FOOTER_ITEMS.filter((item) => item.group === "Company"),
      Resources: FOOTER_ITEMS.filter((item) => item.group === "Resources"),
    }),
    [],
  );

  return (
    <footer
      id="footer"
      className="relative w-full max-w-6xl mx-auto px-6 lg:px-8 pt-14 pb-8 border-t border-foreground/5"
    >
      <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
        <Container>
          <div className="max-w-xs">
            <div className="flex items-center gap-2">
              <Icons.icon className="w-auto h-5" />
              <span className="text-base md:text-lg font-semibold text-foreground">
                Gitty
              </span>
            </div>
            <p className="text-sm text-muted-foreground mt-4">
              Turn your coding experience into XP with privacy-first activity
              tracking and battle-ready developer analytics.
            </p>
          </div>
        </Container>

        {(["Product", "Company", "Resources"] as const).map((group, idx) => (
          <Container key={group} delay={0.1 + idx * 0.1}>
            <div>
              <h3 className="text-sm font-semibold text-foreground">{group}</h3>
              <ul className="mt-4 space-y-3">
                {grouped[group].map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => setActiveItemId(item.id)}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors text-left"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </Container>
        ))}
      </div>

      <Container delay={0.5} className="mt-10">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3 border-t border-foreground/5 pt-6">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Gitty. All rights reserved.
          </p>
          <Link
            href="/"
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            Back to top
          </Link>
        </div>
      </Container>

      <Dialog
        open={!!activeItem}
        onOpenChange={(open) => !open && setActiveItemId(null)}
      >
        <DialogContent className="sm:max-w-xl border-border/60 bg-background/70 p-0 overflow-hidden">
          <div className="rounded-2xl bg-background/40 relative border border-border/50">
            <MagicCard
              gradientFrom="#38bdf8"
              gradientTo="#3b82f6"
              gradientColor="rgba(59,130,246,0.1)"
              className="px-6 py-6 w-full h-full overflow-hidden rounded-2xl"
            >
              <div className="absolute -bottom-5 -right-5 bg-blue-500/20 w-24 h-24 blur-3xl z-0" />
              <div className="relative z-10">
                <DialogHeader>
                  <DialogTitle>{activeItem?.content.title}</DialogTitle>
                  <DialogDescription className="pt-1">
                    {activeItem?.content.summary}
                  </DialogDescription>
                </DialogHeader>

                {activeItem?.content.bullets?.length ? (
                  <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                    {activeItem.content.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2">
                        <span className="mt-[7px] size-1.5 rounded-full bg-primary shrink-0" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </MagicCard>
          </div>
        </DialogContent>
      </Dialog>
    </footer>
  );
};

export default Footer;
