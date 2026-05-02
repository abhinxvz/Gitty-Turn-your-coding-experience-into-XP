import {
  EyeIcon,
  LockIcon,
  Settings2Icon,
  TrophyIcon,
  UsersIcon,
} from "lucide-react";
import Container from "../global/container";
import { MagicCard } from "../ui/magic-card";

const ROOM_CAPABILITIES = [
  {
    title: "Create Rooms",
    description:
      "Spin up public or private coding rooms instantly and configure your match environment before the duel starts.",
    icon: UsersIcon,
  },
  {
    title: "Set Rules",
    description:
      "Choose difficulty, time limit, and language preferences so every room matches your exact challenge format.",
    icon: Settings2Icon,
  },
  {
    title: "Invite & Compete",
    description:
      "Invite friends for custom battles, practice rounds, or team events with smooth join flow and shared timing.",
    icon: LockIcon,
  },
  {
    title: "Spectator Mode",
    description:
      "Allow optional spectators to watch live progress without interrupting the active participants.",
    icon: EyeIcon,
  },
  {
    title: "Tournament Brackets",
    description:
      "Run room-based tournaments with bracket progression and clear winner tracking across multiple rounds.",
    icon: TrophyIcon,
  },
];

const LanguageSupport = () => {
  return (
    <section
      id="rooms"
      className="relative flex flex-col items-center justify-center max-w-5xl py-20 mx-auto"
    >
      <Container>
        <div className="flex flex-col items-center justify-center w-full max-w-3xl mx-auto text-center">
          <h2 className="text-2xl md:text-4xl lg:text-5xl font-heading font-medium !leading-snug mb-6">
            Room System{" "}
            <span className="font-subheading italic">capabilities</span>
          </h2>
          <p className="text-base md:text-lg text-center text-accent-foreground/80 max-w-2xl mx-auto">
            Build your own competitive coding arena with flexible room controls,
            spectator support, and tournament-ready workflows.
          </p>
        </div>
      </Container>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch justify-start max-w-4xl mx-auto pt-10 relative w-full">
        <div className="absolute top-1/2 -translate-y-1/2 right-1/4 w-3/5 h-14 lg:h-20 bg-gradient-to-r from-blue-400 to-indigo-500 rounded-full -rotate-12 blur-[10rem] -z-10"></div>

        {ROOM_CAPABILITIES.map((capability, idx) => (
          <Container
            key={capability.title}
            delay={0.05 * idx}
            className="h-full"
          >
            <div className="rounded-2xl bg-background/40 relative border border-border/50 h-full">
              <MagicCard
                gradientFrom="#38bdf8"
                gradientTo="#3b82f6"
                gradientColor="rgba(59,130,246,0.1)"
                className="p-5 lg:p-6 w-full h-full overflow-hidden"
              >
                <div className="absolute -bottom-5 -right-5 bg-blue-500/20 w-24 h-24 blur-3xl z-0" />
                <div className="relative z-10">
                  <div className="flex items-center gap-2">
                    <capability.icon className="size-5 text-primary" />
                    <h3 className="text-lg font-semibold">
                      {capability.title}
                    </h3>
                  </div>
                  <p className="text-sm text-muted-foreground mt-3">
                    {capability.description}
                  </p>
                </div>
              </MagicCard>
            </div>
          </Container>
        ))}
      </div>
    </section>
  );
};

export default LanguageSupport;
