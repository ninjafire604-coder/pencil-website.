import { useEffect, useState } from "react";
import { cn } from "@/utils/cn";
import { Container, SectionHeading } from "./ui";
import { Reveal } from "./Reveal";
import { BrowserMockup } from "./BrowserMockup";
import {
  ShieldIcon,
  BoltIcon,
  PaletteIcon,
  SearchIcon,
  UsersIcon,
  SparklesIcon,
  StarIcon,
  LockIcon,
} from "./icons";

/* ----------------------------- data ----------------------------- */
const themes = [
  { name: "Graphite", from: "#fbbf24", to: "#f43f5e" },
  { name: "Aurora", from: "#38bdf8", to: "#6366f1" },
  { name: "Blossom", from: "#f472b6", to: "#8b5cf6" },
  { name: "Mint", from: "#34d399", to: "#0ea5e9" },
  { name: "Sunset", from: "#fb7185", to: "#f59e0b" },
  { name: "Mono", from: "#d4d4d8", to: "#52525b" },
];

const shapes = [
  { name: "Squircle", cls: "rounded-[30%]" },
  { name: "Rounded", cls: "rounded-2xl" },
  { name: "Circle", cls: "rounded-full" },
];

function PencilGlyph(props: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={props.className}>
      <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1 1 0 0 0 0-1.41l-2.34-2.34a1 1 0 0 0-1.42 0l-1.83 1.83 3.75 3.75 1.83-1.83z" />
    </svg>
  );
}

const glyphs = [
  { name: "Pencil", render: (cls: string) => <PencilGlyph className={cls} /> },
  { name: "Sparkles", render: (cls: string) => <SparklesIcon className={cls} /> },
  { name: "Bolt", render: (cls: string) => <BoltIcon className={cls} /> },
  { name: "Shield", render: (cls: string) => <ShieldIcon className={cls} /> },
  { name: "Star", render: (cls: string) => <StarIcon className={cls} /> },
];

const sideIcons = [ShieldIcon, BoltIcon, PaletteIcon, SearchIcon, UsersIcon];

/* --------------------------- app icon --------------------------- */
function AppIcon({
  from,
  to,
  glyph,
  shape,
  size = "h-20 w-20",
  iconSize = "h-9 w-9",
}: {
  from: string;
  to: string;
  glyph: number;
  shape: string;
  size?: string;
  iconSize?: string;
}) {
  return (
    <div
      className={cn(
        "flex items-center justify-center shadow-xl ring-1 ring-white/20 transition-all duration-500",
        shape,
        size,
      )}
      style={{
        backgroundImage: `linear-gradient(135deg, ${from}, ${to})`,
        boxShadow: `0 14px 40px ${to}55`,
      }}
    >
      {glyphs[glyph].render(cn("text-white", iconSize))}
    </div>
  );
}

/* ----------------------------- bar ------------------------------ */
function Bar({ pct, color, delay = 0 }: { pct: number; color: string; delay?: number }) {
  const [w, setW] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setW(pct), 120 + delay);
    return () => clearTimeout(t);
  }, [pct, delay]);
  return (
    <div className="h-2.5 overflow-hidden rounded-full bg-white/[0.07]">
      <div
        className="h-full rounded-full transition-[width] duration-[1100ms] ease-out"
        style={{ width: `${w}%`, backgroundImage: `linear-gradient(90deg, ${color}, ${color}99)` }}
      />
    </div>
  );
}

/* --------------------------- shell ------------------------------ */
function PanelShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-[24rem]">
      <aside className="hidden w-16 shrink-0 flex-col items-center gap-3 border-r border-white/[0.06] bg-white/[0.02] py-5 sm:flex">
        {sideIcons.map((Icon, i) => (
          <span
            key={i}
            className={cn(
              "flex h-10 w-10 items-center justify-center rounded-xl transition-colors",
              i === 0
                ? "bg-white/10 text-white"
                : "text-zinc-500 hover:bg-white/5 hover:text-zinc-300",
            )}
          >
            <Icon className="h-5 w-5" />
          </span>
        ))}
      </aside>
      <div className="flex-1">{children}</div>
    </div>
  );
}

/* -------------------------- panels ------------------------------ */
function PrivacyPanel() {
  const cats = [
    { label: "Ad trackers", n: 642, pct: 82, color: "#38bdf8" },
    { label: "Fingerprinters", n: 318, pct: 58, color: "#a78bfa" },
    { label: "Third-party cookies", n: 312, pct: 54, color: "#f43f5e" },
    { label: "Cryptominers", n: 12, pct: 14, color: "#34d399" },
  ];
  const toggles = [
    { label: "Block trackers & ads", on: true },
    { label: "HTTPS-only mode", on: true },
    { label: "Send Do Not Track", on: false },
  ];
  return (
    <PanelShell>
      <div className="p-6 sm:p-8">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyber-400">
              Privacy Shield
            </p>
            <h3 className="mt-1.5 text-2xl font-bold tracking-tight text-white">
              You&rsquo;re protected
            </h3>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1 text-xs font-semibold text-emerald-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Live
          </span>
        </div>

        <div className="mt-7 grid items-center gap-8 sm:grid-cols-[auto_1fr]">
          <div className="flex flex-col items-center">
            <div className="relative flex h-32 w-32 items-center justify-center">
              <span
                className="absolute inset-0 animate-ping rounded-full border border-cyber-400/30"
                style={{ animationDuration: "3s" }}
              />
              <span
                className="absolute inset-5 animate-ping rounded-full border border-cyber-400/20"
                style={{ animationDuration: "3s", animationDelay: "1s" }}
              />
              <span className="flex h-20 w-20 items-center justify-center rounded-full bg-cyber-400/15 text-cyber-300">
                <ShieldIcon className="h-9 w-9" />
              </span>
            </div>
            <p className="mt-4 text-3xl font-extrabold text-white">1,284</p>
            <p className="text-xs text-zinc-400">blocked today</p>
          </div>

          <div className="space-y-4">
            {cats.map((c, i) => (
              <div key={c.label}>
                <div className="mb-1.5 flex items-center justify-between text-sm">
                  <span className="text-zinc-300">{c.label}</span>
                  <span className="font-semibold tabular-nums text-white">{c.n}</span>
                </div>
                <Bar pct={c.pct} color={c.color} delay={i * 120} />
              </div>
            ))}
          </div>
        </div>

        <div className="mt-7 space-y-2">
          {toggles.map((t) => (
            <div
              key={t.label}
              className="flex items-center justify-between rounded-xl border border-white/[0.06] bg-white/[0.02] px-4 py-3"
            >
              <span className="text-sm text-zinc-300">{t.label}</span>
              <span
                className={cn(
                  "relative h-6 w-11 rounded-full transition-colors",
                  t.on ? "bg-brand" : "bg-white/10",
                )}
              >
                <span
                  className={cn(
                    "absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all",
                    t.on ? "left-[1.375rem]" : "left-0.5",
                  )}
                />
              </span>
            </div>
          ))}
        </div>
      </div>
    </PanelShell>
  );
}

function SpeedPanel() {
  const bars = [
    { label: "Pencil", time: "0.2s", pct: 12, color: "#fbbf24", highlight: true },
    { label: "Typical browser", time: "1.6s", pct: 70, color: "#52525b" },
    { label: "Heavy suite", time: "2.4s", pct: 100, color: "#3f3f46" },
  ];
  return (
    <PanelShell>
      <div className="p-6 sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-from">
          Instant Speed
        </p>
        <h3 className="mt-1.5 text-2xl font-bold tracking-tight text-white">
          Pages arrive before you do
        </h3>

        <div className="mt-7 flex flex-wrap items-end gap-8">
          <div>
            <p className="text-gradient text-6xl font-extrabold tracking-tight">0.2s</p>
            <p className="mt-1 text-sm text-zinc-400">median page load</p>
          </div>
          <div className="flex gap-6">
            <div>
              <p className="text-2xl font-bold text-white">3.4×</p>
              <p className="text-xs text-zinc-400">faster loads</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-white">60%</p>
              <p className="text-xs text-zinc-400">less data</p>
            </div>
          </div>
        </div>

        <div className="mt-8 space-y-5">
          {bars.map((b, i) => (
            <div key={b.label}>
              <div className="mb-1.5 flex items-center justify-between text-sm">
                <span className={cn("font-medium", b.highlight ? "text-white" : "text-zinc-400")}>
                  {b.label}
                </span>
                <span className={cn("tabular-nums", b.highlight ? "font-bold text-white" : "text-zinc-500")}>
                  {b.time}
                </span>
              </div>
              <Bar pct={b.pct} color={b.color} delay={i * 140} />
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          {["Predictive preloading", "Lazy tab sleeping", "Lean engine"].map((t) => (
            <span
              key={t}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-zinc-300"
            >
              <BoltIcon className="h-3.5 w-3.5 text-brand-from" />
              {t}
            </span>
          ))}
        </div>
      </div>
    </PanelShell>
  );
}

function StylePanel({
  theme,
  setTheme,
  glyph,
  setGlyph,
  shape,
  setShape,
}: {
  theme: number;
  setTheme: (n: number) => void;
  glyph: number;
  setGlyph: (n: number) => void;
  shape: number;
  setShape: (n: number) => void;
}) {
  const t = themes[theme];
  return (
    <PanelShell>
      <div className="p-6 sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-via">
          Your Style
        </p>
        <h3 className="mt-1.5 text-2xl font-bold tracking-tight text-white">
          Make it unmistakably yours
        </h3>

        <div className="mt-7 grid gap-8 sm:grid-cols-[auto_1fr]">
          {/* Live preview */}
          <div className="flex flex-col items-center justify-center rounded-2xl border border-white/[0.06] bg-gradient-to-b from-white/[0.04] to-transparent p-8">
            <AppIcon
              from={t.from}
              to={t.to}
              glyph={glyph}
              shape={shapes[shape].cls}
              size="h-24 w-24"
              iconSize="h-11 w-11"
            />
            <p className="mt-4 text-sm font-semibold text-white">Pencil</p>
            <p className="text-xs text-zinc-500">{themes[theme].name}</p>
          </div>

          {/* Controls */}
          <div className="space-y-6">
            <div>
              <p className="mb-2.5 text-sm font-medium text-zinc-300">App icon color</p>
              <div className="flex flex-wrap gap-2.5">
                {themes.map((th, i) => (
                  <button
                    key={th.name}
                    onClick={() => setTheme(i)}
                    aria-label={`${th.name} theme`}
                    className={cn(
                      "h-9 w-9 rounded-full ring-2 ring-offset-2 ring-offset-ink-900 transition-all hover:scale-110",
                      theme === i ? "ring-white" : "ring-transparent",
                    )}
                    style={{ backgroundImage: `linear-gradient(135deg, ${th.from}, ${th.to})` }}
                  />
                ))}
              </div>
            </div>

            <div>
              <p className="mb-2.5 text-sm font-medium text-zinc-300">Icon</p>
              <div className="flex flex-wrap gap-2.5">
                {glyphs.map((g, i) => (
                  <button
                    key={g.name}
                    onClick={() => setGlyph(i)}
                    aria-label={`${g.name} icon`}
                    className={cn(
                      "flex h-10 w-10 items-center justify-center rounded-xl border transition-all hover:scale-105",
                      glyph === i
                        ? "border-white/30 bg-white/10 text-white"
                        : "border-white/10 bg-white/[0.03] text-zinc-400",
                    )}
                  >
                    {g.render("h-5 w-5")}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-2.5 text-sm font-medium text-zinc-300">Shape</p>
              <div className="flex flex-wrap gap-2.5">
                {shapes.map((s, i) => (
                  <button
                    key={s.name}
                    onClick={() => setShape(i)}
                    className={cn(
                      "flex items-center gap-2 rounded-xl border px-3.5 py-2 text-sm font-medium transition-all",
                      shape === i
                        ? "border-white/25 bg-white/10 text-white"
                        : "border-white/10 bg-white/[0.02] text-zinc-400 hover:text-white",
                    )}
                  >
                    <span className={cn("h-4 w-4 bg-brand", s.cls)} />
                    {s.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </PanelShell>
  );
}

/* --------------------------- section ---------------------------- */
const tabs = [
  { id: "privacy", label: "Privacy Shield", icon: ShieldIcon },
  { id: "speed", label: "Instant Speed", icon: BoltIcon },
  { id: "style", label: "Your Style", icon: PaletteIcon },
] as const;

const tabMeta: Record<string, { url: string; tabLabel: string }> = {
  privacy: { url: "pencil.app/privacy", tabLabel: "Privacy Shield" },
  speed: { url: "pencil.app/speed", tabLabel: "Instant Speed" },
  style: { url: "pencil.app/style", tabLabel: "Your Style" },
};

export function Showcase() {
  const [active, setActive] = useState<(typeof tabs)[number]["id"]>("privacy");
  const [theme, setTheme] = useState(0);
  const [glyph, setGlyph] = useState(0);
  const [shape, setShape] = useState(0);

  return (
    <section id="showcase" className="relative py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="See it in action"
          title={
            <>
              One browser. <span className="text-gradient">Three superpowers.</span>
            </>
          }
          subtitle="Privacy, speed, and personalization — working together, quietly, on every page you open."
        />

        {/* Tab switcher */}
        <Reveal delay={90} className="mt-10 flex justify-center">
          <div
            role="group"
            aria-label="Product showcase"
            className="glass inline-flex flex-wrap justify-center gap-1 rounded-full p-1.5"
          >
            {tabs.map((tab) => (
              <button
                key={tab.id}
                aria-pressed={active === tab.id}
                onClick={() => setActive(tab.id)}
                className={cn(
                  "inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition-all duration-300 sm:px-5",
                  active === tab.id
                    ? "bg-brand text-white shadow-lg shadow-rose-500/25"
                    : "text-zinc-400 hover:bg-white/5 hover:text-white",
                )}
              >
                <tab.icon className="h-4 w-4" />
                {tab.label}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Mockup */}
        <Reveal delay={170} className="mt-10">
          <div className="relative mx-auto max-w-5xl">
            <div
              aria-hidden
              className="absolute inset-x-10 -bottom-8 -z-10 h-24 rounded-full bg-brand-via/25 blur-3xl"
            />
            <BrowserMockup url={tabMeta[active].url} tabLabel={tabMeta[active].tabLabel}>
              <div
                key={active}
                className="animate-pop"
                role="region"
                aria-label={`${tabMeta[active].tabLabel} preview`}
              >
                {active === "privacy" && <PrivacyPanel />}
                {active === "speed" && <SpeedPanel />}
                {active === "style" && (
                  <StylePanel
                    theme={theme}
                    setTheme={setTheme}
                    glyph={glyph}
                    setGlyph={setGlyph}
                    shape={shape}
                    setShape={setShape}
                  />
                )}
              </div>
            </BrowserMockup>
          </div>
        </Reveal>

        <Reveal delay={120} className="mt-8 flex items-center justify-center gap-2 text-sm text-zinc-500">
          <LockIcon className="h-4 w-4 text-cyber-400" />
          Interactive preview — everything you see is the real Pencil interface.
        </Reveal>
      </Container>
    </section>
  );
}
