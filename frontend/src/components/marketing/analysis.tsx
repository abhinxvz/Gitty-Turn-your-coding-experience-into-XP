"use client";

import Container from "../global/container";
import { MagicCard } from "../ui/magic-card";
import {
  Clock3Icon,
  TargetIcon,
  AlertTriangleIcon,
  ZapIcon,
  TimerIcon,
  FileCode2Icon,
  GaugeIcon,
} from "lucide-react";

const SESSION_METRICS = [
  {
    label: "Total active time",
    value: "1h 27m",
    icon: Clock3Icon,
    note: "Active coding only (idle time excluded)",
  },
  {
    label: "Peak focus",
    value: "7:40pm – 8:20pm",
    icon: TargetIcon,
    note: "Highest sustained productivity window",
  },
  {
    label: "Errors faced",
    value: "12",
    icon: AlertTriangleIcon,
    note: "Build/test/debug errors captured in session",
  },
  {
    label: "Fastest fix",
    value: "2 mins",
    icon: ZapIcon,
    note: "Quickest error resolution time",
  },
  {
    label: "Longest stuck time",
    value: "18 mins",
    icon: TimerIcon,
    note: "Longest uninterrupted blocked period",
  },
  {
    label: "Most edited file",
    value: "Solution.java",
    icon: FileCode2Icon,
    note: "Highest edit frequency in this session",
  },
  {
    label: "Productivity score",
    value: "82 / 100",
    icon: GaugeIcon,
    note: "Weighted score from focus, fixes, and momentum",
  },
];

const Analysis = () => {
  return (
    <section
      id="session-summary"
      className="relative flex flex-col items-center justify-center w-full py-20"
    >
      <Container>
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-14">
          <h2 className="text-2xl md:text-4xl lg:text-5xl font-heading font-medium !leading-snug">
            Session Summary <br />
            <span className="font-subheading italic">wow factor</span>
          </h2>
          <p className="text-base md:text-lg text-accent-foreground/80 mt-4">
            At the end of every coding session, Gitty turns raw activity into a
            smart performance summary so you instantly see how you worked, where
            you got stuck, and how to improve next time.
          </p>
        </div>
      </Container>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative w-full">
        {SESSION_METRICS.map((metric, index) => (
          <Container key={metric.label} delay={0.1 + index * 0.05}>
            <div className="rounded-2xl bg-background/40 relative border border-border/50">
              <MagicCard
                gradientFrom="#38bdf8"
                gradientTo="#3b82f6"
                gradientColor="rgba(59,130,246,0.1)"
                className="p-5 lg:p-6 w-full overflow-hidden h-full"
              >
                <div className="absolute -bottom-4 -right-4 bg-blue-500/20 w-24 h-24 blur-3xl z-0" />
                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-sm md:text-base font-medium text-muted-foreground">
                      {metric.label}
                    </h3>
                    <metric.icon className="w-5 h-5 text-primary" />
                  </div>
                  <p className="text-2xl md:text-3xl font-semibold mt-3">
                    {metric.value}
                  </p>
                  <p className="text-sm text-muted-foreground mt-3">
                    {metric.note}
                  </p>
                </div>
              </MagicCard>
            </div>
          </Container>
        ))}
      </div>

      <Container delay={0.45}>
        <div className="mt-10 rounded-2xl bg-background/40 relative border border-border/50 max-w-4xl mx-auto w-full">
          <MagicCard
            gradientFrom="#38bdf8"
            gradientTo="#3b82f6"
            gradientColor="rgba(59,130,246,0.1)"
            className="px-5 py-6 md:px-8 md:py-7 w-full h-full overflow-hidden rounded-2xl"
          >
            <div className="absolute -bottom-5 -right-5 bg-blue-500/20 w-24 h-24 blur-3xl z-0" />
            <div className="relative z-10">
              <h4 className="text-lg md:text-xl font-semibold">Summary note</h4>
              <p className="text-sm md:text-base text-muted-foreground mt-2">
                “Strong focus block between 7:40pm and 8:20pm. Error volume was
                moderate, but recovery speed stayed high. Improve next session
                by reducing stuck time on `Solution.java` with earlier test
                checkpoints.”
              </p>
            </div>
          </MagicCard>
        </div>
      </Container>
    </section>
  );
};

export default Analysis;
