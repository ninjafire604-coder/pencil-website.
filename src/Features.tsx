import type { ReactNode } from "react";
import { cn } from "@/utils/cn";
import { Container, SectionHeading } from "./ui";
import { Reveal } from "./Reveal";
import {
  ShieldIcon,
  BoltIcon,
  UsersIcon,
  DevicesIcon,
  PaletteIcon,
  ToolboxIcon,
} from "./icons";

type Feature = {
  icon: typeof ShieldIcon;
  title: string;
  desc: string;
  span?: string;
  accent: string;
  featured?: boolean;
  extra?: ReactNode;
};

const features: Feature[] = [
  {
    icon: ShieldIcon,
    title: "Perfect security",
    desc: "Trackers, ads, and fingerprinting are blocked at the engine level — before a single byte loads. Every tab is encrypted, and your data is never collected, profiled, or sold. Ever.",
    accent: "#38bdf8",
    span: "lg:col-span-2",
    featured: true,
    extra: (
      <div className="mt-6 flex flex-wrap gap-2">
        {["Tracker blocking", "Anti-fingerprinting", "HTTPS-only", "Zero telemetry"].map(
          (t) => (
            <span
              key={t}
              className="rounded-full border border-cyber-400/25 bg-cyber-400/10 px-3 py-1 text-xs font-medium text-cyber-300"
            >
              {t}
            </span>
          ),
        )}
      </div>
    ),
  },
  {
    icon: BoltIcon,
    title: "Blazing-fast search",
    desc: "A predictive engine preloads your next click, so results and pages arrive before you finish typing.",
    accent: "#fbbf24",
  },
  {
    icon: UsersIcon,
    title: "Made for everyone",
    desc: "An interface so intuitive it needs no manual — full keyboard control, screen-reader support, and 40+ languages built in.",
    accent: "#f43f5e",
  },
  {
    icon: DevicesIcon,
    title: "Every screen, one browser",
    desc: "Phone, tablet, laptop, and desktop. Pick up exactly where you left off, instantly and securely.",
    accent: "#a78bfa",
  },
  {
    icon: PaletteIcon,
    title: "Make it yours",
    desc: "Themes, colors, and layouts — and yes, you can change the app icon. Your browser should look like you.",
    accent: "#fb7185",
  },
  {
    icon: ToolboxIcon,
    title: "Built-in power tools",
    desc: "Split view, tab groups, a password manager, and a syncing notes sidebar keep your whole workflow in one calm window.",
    accent: "#34d399",
    span: "lg:col-span-3",
    extra: (
      <div className="mt-6 flex flex-wrap gap-2">
        {["Split view", "Tab groups", "Password manager", "Notes sidebar", "Reader mode"].map(
          (t) => (
            <span
              key={t}
              className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-zinc-300"
            >
              {t}
            </span>
          ),
        )}
      </div>
    ),
  },
];

function FeatureCard({ f, i }: { f: Feature; i: number }) {
  return (
    <Reveal delay={i * 90} className={cn("h-full", f.span)}>
      <article
        className={cn(
          "ring-glow lift group relative h-full overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.02] p-7 sm:p-8",
          f.featured && "bg-white/[0.035]",
        )}
      >
        {/* corner glow */}
        <div
          aria-hidden
          className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full blur-3xl transition-opacity duration-500 group-hover:opacity-100"
          style={{ backgroundColor: `${f.accent}22`, opacity: 0.5 }}
        />
        <div
          className="relative flex h-12 w-12 items-center justify-center rounded-2xl shadow-lg transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6"
          style={{
            backgroundImage: `linear-gradient(135deg, ${f.accent}, ${f.accent}aa)`,
            boxShadow: `0 10px 30px ${f.accent}40`,
          }}
        >
          <f.icon className="h-6 w-6 text-white" />
        </div>
        <h3 className="relative mt-5 text-xl font-bold tracking-tight text-white">
          {f.title}
        </h3>
        <p className="relative mt-3 text-[0.95rem] leading-relaxed text-zinc-400">
          {f.desc}
        </p>
        {f.extra}
      </article>
    </Reveal>
  );
}

export function Features() {
  return (
    <section id="features" className="relative py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Everything you browse for"
          title={
            <>
              A browser that works as{" "}
              <span className="text-gradient">hard for you</span> as you do
            </>
          }
          subtitle="Six pillars that make Pencil the fastest, safest, most personal way to experience the web — on any device you own."
        />

        <div className="mt-14 grid gap-5 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <FeatureCard key={f.title} f={f} i={i} />
          ))}
        </div>
      </Container>
    </section>
  );
}
