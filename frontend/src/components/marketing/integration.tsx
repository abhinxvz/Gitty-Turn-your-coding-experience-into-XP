import {
  SwordsIcon,
  TimerIcon,
  TrophyIcon,
  UsersIcon,
  BrainIcon,
} from "lucide-react";
import Container from "../global/container";
import { MagicCard } from "../ui/magic-card";

const BATTLE_MODES = [
  {
    title: "Quick Duel",
    duration: "10–15 mins",
    description:
      "Jump into a fast head-to-head match with a random easy/medium problem inspired by LeetCode/Codeforces style.",
    icon: TimerIcon,
  },
  {
    title: "Ranked Duel",
    duration: "MMR / ELO",
    description:
      "Compete in skill-based matchmaking. Win cleanly to climb the leaderboard and improve your rank.",
    icon: TrophyIcon,
  },
  {
    title: "Custom Room",
    duration: "Flexible timer",
    description:
      "Create a private/public room, invite friends, pick difficulty/language, and run your own coding showdown.",
    icon: UsersIcon,
  },
];

const SCORING_FACTORS = [
  "Correctness (pass all test cases)",
  "Time to solve",
  "Number of wrong submissions",
  "Hints used / partial progress",
];

const Integration = () => {
  return (
    <section
      id="battles"
      className="relative flex flex-col items-center justify-center w-full py-20"
    >
      <Container>
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-14">
          <h2 className="text-2xl md:text-4xl lg:text-6xl font-heading font-semibold !leading-snug">
            1v1 Battle <span className="font-subheading italic">System</span>
          </h2>
          <p className="text-base md:text-lg text-accent-foreground/80 mt-4">
            Challenge developers on real coding problems with multiple battle
            formats. Gitty scores each duel using correctness, speed, and
            submission quality.
          </p>
        </div>
      </Container>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
        {BATTLE_MODES.map((mode, index) => (
          <Container key={mode.title} delay={0.1 + index * 0.08}>
            <div className="rounded-2xl bg-background/40 relative border border-border/50 h-full">
              <MagicCard
                gradientFrom="#38bdf8"
                gradientTo="#3b82f6"
                gradientColor="rgba(59,130,246,0.1)"
                className="p-5 lg:p-6 w-full h-full overflow-hidden"
              >
                <div className="absolute -bottom-5 -right-5 bg-blue-500/20 w-24 h-24 blur-3xl z-0" />
                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-xl font-semibold">{mode.title}</h3>
                    <mode.icon className="size-5 text-primary" />
                  </div>
                  <p className="text-sm text-primary/90 mt-2">
                    {mode.duration}
                  </p>
                  <p className="text-sm text-muted-foreground mt-4">
                    {mode.description}
                  </p>
                </div>
              </MagicCard>
            </div>
          </Container>
        ))}
      </div>

      <Container delay={0.4}>
        <div className="mt-10 rounded-2xl bg-background/40 relative border border-border/50 max-w-4xl mx-auto w-full">
          <MagicCard
            gradientFrom="#38bdf8"
            gradientTo="#3b82f6"
            gradientColor="rgba(59,130,246,0.1)"
            className="px-5 py-6 md:px-8 md:py-7 w-full h-full overflow-hidden rounded-2xl"
          >
            <div className="absolute -bottom-5 -right-5 bg-blue-500/20 w-24 h-24 blur-3xl z-0" />
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-3">
                <BrainIcon className="size-5 text-primary" />
                <h4 className="text-lg md:text-xl font-semibold">
                  Battle Scoring Factors
                </h4>
              </div>

              <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm md:text-base text-muted-foreground">
                {SCORING_FACTORS.map((factor) => (
                  <li key={factor} className="flex items-start gap-2">
                    <SwordsIcon className="size-4 mt-1 text-primary shrink-0" />
                    <span>{factor}</span>
                  </li>
                ))}
              </ul>
            </div>
          </MagicCard>
        </div>
      </Container>
    </section>
  );
};

export default Integration;
