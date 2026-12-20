import { Container, Button } from "./ui";
import { Logo } from "./Logo";
import { BrowserMockup } from "./BrowserMockup";
import { Reveal } from "./Reveal";
import { useTypewriter } from "@/hooks/useTypewriter";
import {
  StarIcon,
  SearchIcon,
  SparklesIcon,
  ShieldIcon,
  BoltIcon,
  DevicesIcon,
  GlobeIcon,
  PlayIcon,
  AppleIcon,
} from "./icons";

const chips = [
  { label: "Private search", icon: SearchIcon },
  { label: "Translate", icon: GlobeIcon },
  { label: "Summarize", icon: SparklesIcon },
  { label: "Block trackers", icon: ShieldIcon },
];

const tiles = [
  { label: "Design", letter: "D", from: "#fbbf24", to: "#f43f5e" },
  { label: "Docs", letter: "N", from: "#38bdf8", to: "#6366f1" },
  { label: "Mail", letter: "M", from: "#34d399", to: "#0ea5e9" },
  { label: "Code", letter: "</>", from: "#a78bfa", to: "#ec4899" },
  { label: "News", letter: "N", from: "#fb7185", to: "#f59e0b" },
  { label: "Video", letter: "▶", from: "#f472b6", to: "#8b5cf6" },
  { label: "Maps", letter: "◎", from: "#22d3ee", to: "#3b82f6" },
  { label: "Notes", letter: "✎", from: "#facc15", to: "#fb923c" },
];

function HeroNewTab() {
  const placeholder = useTypewriter([
    "Search the web privately…",
    "Translate this page…",
    "Summarize with on-device AI…",
    "Block trackers on this site…",
  ]);

  return (
    <div
      className="px-5 py-10 sm:px-8 sm:py-14"
      style={{
        background:
          "radial-gradient(120% 120% at 50% 0%, rgba(244,63,94,0.10), transparent 62%)",
      }}
    >
      <div className="mx-auto flex max-w-md flex-col items-center text-center">
        <div className="animate-float-y">
          <Logo className="h-14 w-14 drop-shadow-[0_10px_30px_rgba(244,63,94,0.45)]" />
        </div>
        <p className="mt-5 text-sm text-zinc-400">Good evening, Alex</p>

        <div className="mt-4 flex w-full items-center gap-3 rounded-2xl border border-white/10 bg-ink-950/70 px-4 py-3.5 shadow-xl backdrop-blur">
          <SearchIcon className="h-5 w-5 shrink-0 text-zinc-500" />
          <span className="flex-1 truncate text-left text-sm text-zinc-300">
            {placeholder}
            <span className="ml-0.5 inline-block h-4 w-[2px] translate-y-0.5 animate-caret bg-brand-via" />
          </span>
          <SparklesIcon className="h-5 w-5 shrink-0 text-brand-via" />
        </div>

        <div className="mt-4 flex flex-wrap justify-center gap-2">
          {chips.map((c) => (
            <span
              key={c.label}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-zinc-300"
            >
              <c.icon className="h-3.5 w-3.5 text-zinc-400" />
              {c.label}
            </span>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-10 grid max-w-lg grid-cols-4 gap-3 sm:gap-4">
        {tiles.map((t) => (
          <button
            key={t.label}
            className="group flex flex-col items-center gap-2 rounded-2xl p-2 transition-transform duration-300 hover:-translate-y-1"
          >
            <span
              className="flex h-12 w-12 items-center justify-center rounded-2xl text-sm font-bold text-white shadow-lg transition-transform duration-300 group-hover:scale-105 sm:h-14 sm:w-14"
              style={{
                backgroundImage: `linear-gradient(135deg, ${t.from}, ${t.to})`,
                boxShadow: `0 8px 22px ${t.to}55`,
              }}
            >
              {t.letter}
            </span>
            <span className="text-[0.7rem] font-medium text-zinc-400 group-hover:text-zinc-200">
              {t.label}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

function FloatCard({
  className,
  icon,
  title,
  subtitle,
  color,
  delay,
}: {
  className?: string;
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  color: string;
  delay?: string;
}) {
  return (
    <div
      className={`glass absolute z-10 hidden items-center gap-3 rounded-2xl px-4 py-3 shadow-xl shadow-black/40 animate-float xl:flex ${className ?? ""}`}
      style={delay ? { animationDelay: delay } : undefined}
    >
      <span
        className="flex h-10 w-10 items-center justify-center rounded-xl"
        style={{ backgroundColor: `${color}22`, color }}
      >
        {icon}
      </span>
      <div className="leading-tight">
        <p className="text-sm font-bold text-white">{title}</p>
        <p className="text-xs text-zinc-400">{subtitle}</p>
      </div>
    </div>
  );
}

function Underline({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 220 14"
      preserveAspectRatio="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="ul" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="var(--color-brand-from)" />
          <stop offset="100%" stopColor="var(--color-brand-to)" />
        </linearGradient>
      </defs>
      <path
        d="M3 9C46 3 88 11 128 6c30-3.6 58 1 89 4"
        fill="none"
        stroke="url(#ul)"
        strokeWidth="5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Hero() {
  return (
    <section id="top" className="relative pt-28 sm:pt-32 lg:pt-40">
      <Container>
        <div className="mx-auto max-w-4xl text-center">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-semibold text-zinc-300 backdrop-blur sm:text-sm">
              <SparklesIcon className="h-4 w-4 text-brand-via" />
              Pencil 3.0 — on-device AI, zero telemetry
            </span>
          </Reveal>

          <Reveal delay={90}>
            <h1 className="mt-6 text-balance text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-[4.25rem]">
              The browser that&rsquo;s{" "}
              <span className="relative inline-block">
                <span className="text-gradient-animate">fast</span>
                <Underline className="absolute -bottom-1 left-0 h-3 w-full sm:-bottom-2" />
              </span>
              , private, and{" "}
              <span className="font-serif font-normal italic text-white">
                unmistakably yours
              </span>
              .
            </h1>
          </Reveal>

          <Reveal delay={180}>
            <p className="mx-auto mt-7 max-w-2xl text-pretty text-base leading-relaxed text-zinc-400 sm:text-lg">
              Pencil blocks trackers before they ever load, returns search results
              in a blink, syncs across every screen, and bends to your style —
              right down to the app icon.
            </p>
          </Reveal>

          <Reveal delay={260}>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button href="#download" size="lg">
                <AppleIcon className="h-5 w-5" />
                Download Pencil — free
              </Button>
              <Button href="#showcase" variant="secondary" size="lg">
                <PlayIcon className="h-4 w-4 text-brand-via" />
                Take the 60-second tour
              </Button>
            </div>
          </Reveal>

          <Reveal delay={340}>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-zinc-400">
              <span className="flex items-center gap-1.5">
                <span className="flex text-brand-from">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <StarIcon key={i} className="h-4 w-4" />
                  ))}
                </span>
                <span className="ml-1 font-semibold text-white">4.9</span>
              </span>
              <span className="hidden h-4 w-px bg-white/15 sm:block" />
              <span>12M+ downloads</span>
              <span className="hidden h-4 w-px bg-white/15 sm:block" />
              <span>100% tracker blocking</span>
              <span className="hidden h-4 w-px bg-white/15 sm:block" />
              <span>No account needed</span>
            </div>
          </Reveal>
        </div>

        {/* Product mockup */}
        <Reveal delay={420} y={44} className="relative mt-16 sm:mt-20">
          <div className="relative mx-auto max-w-5xl">
            <div
              aria-hidden
              className="absolute inset-x-10 -bottom-10 -z-10 h-28 rounded-full bg-brand-via/30 blur-3xl"
            />
            <BrowserMockup url="pencil.new" tabLabel="New Tab" secondaryTab="pencil.app/security">
              <HeroNewTab />
            </BrowserMockup>

            <FloatCard
              className="left-[-3.5rem] top-24"
              icon={<ShieldIcon className="h-5 w-5" />}
              title="1,284 blocked"
              subtitle="trackers today"
              color="#38bdf8"
            />
            <FloatCard
              className="right-[-3.5rem] top-16 [animation-delay:-2.5s]"
              icon={<BoltIcon className="h-5 w-5" />}
              title="0.2s"
              subtitle="median load"
              color="#fbbf24"
              delay="-2.5s"
            />
            <FloatCard
              className="bottom-16 left-[-4rem] [animation-delay:-4s]"
              icon={<DevicesIcon className="h-5 w-5" />}
              title="Synced"
              subtitle="Mac · iPhone · iPad"
              color="#f43f5e"
              delay="-4s"
            />
            <FloatCard
              className="bottom-24 right-[-4rem] [animation-delay:-6s]"
              icon={<SparklesIcon className="h-5 w-5" />}
              title="Zero data sold"
              subtitle="ever, to anyone"
              color="#a78bfa"
              delay="-6s"
            />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
