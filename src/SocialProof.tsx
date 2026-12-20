import { Container, Eyebrow } from "./ui";
import { Reveal } from "./Reveal";
import { Counter } from "./Counter";
import { StarIcon } from "./icons";

const logos = [
  { name: "Northwind", from: "#fbbf24", to: "#f43f5e" },
  { name: "Lumen", from: "#38bdf8", to: "#6366f1" },
  { name: "Cobalt", from: "#34d399", to: "#0ea5e9" },
  { name: "Vertex", from: "#a78bfa", to: "#ec4899" },
  { name: "Hyperion", from: "#fb7185", to: "#f59e0b" },
  { name: "Quanta", from: "#22d3ee", to: "#3b82f6" },
  { name: "Aster", from: "#f472b6", to: "#8b5cf6" },
  { name: "Nimbus", from: "#facc15", to: "#fb923c" },
];

const stats = [
  { to: 12, suffix: "M+", label: "Active downloads" },
  { to: 190, suffix: "", label: "Countries" },
  { to: 4.9, decimals: 1, label: "Average rating" },
  { to: 1.2, decimals: 1, suffix: "B", label: "Trackers blocked / mo" },
];

function Marquee() {
  return (
    <div
      className="relative overflow-hidden"
      style={{
        maskImage:
          "linear-gradient(to right, transparent, #000 12%, #000 88%, transparent)",
        WebkitMaskImage:
          "linear-gradient(to right, transparent, #000 12%, #000 88%, transparent)",
      }}
    >
      <div className="flex w-max animate-marquee items-center gap-10 pr-10 hover:[animation-play-state:paused] sm:gap-14 sm:pr-14">
        {[...logos, ...logos].map((l, i) => (
          <div
            key={`${l.name}-${i}`}
            className="flex shrink-0 items-center gap-2.5 opacity-60 transition-opacity duration-300 hover:opacity-100"
          >
            <span
              className="flex h-8 w-8 items-center justify-center rounded-lg text-sm font-bold text-white"
              style={{ backgroundImage: `linear-gradient(135deg, ${l.from}, ${l.to})` }}
            >
              {l.name[0]}
            </span>
            <span className="text-lg font-semibold tracking-tight text-zinc-300">
              {l.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function SocialProof() {
  return (
    <section aria-label="Social proof" className="relative py-20 sm:py-24">
      <Container>
        <Reveal className="text-center">
          <Eyebrow>Loved worldwide</Eyebrow>
          <p className="mx-auto mt-5 max-w-2xl text-balance text-xl font-medium text-zinc-300 sm:text-2xl">
            Pencil protects and speeds up the web for people and teams at
            <span className="text-white"> 12M+ downloads </span>
            across 190 countries.
          </p>
        </Reveal>

        <Reveal delay={120} className="mt-12">
          <Marquee />
        </Reveal>

        <div className="mt-14 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 90}>
              <div className="glass lift h-full rounded-2xl p-6 text-center">
                <div className="text-gradient text-4xl font-extrabold tracking-tight sm:text-5xl">
                  <Counter to={s.to} decimals={s.decimals ?? 0} suffix={s.suffix} />
                </div>
                <p className="mt-2 text-sm font-medium text-zinc-400">{s.label}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120} className="mt-8 flex items-center justify-center gap-3 text-sm text-zinc-400">
          <span className="flex text-brand-from">
            {Array.from({ length: 5 }).map((_, i) => (
              <StarIcon key={i} className="h-4 w-4" />
            ))}
          </span>
          <span>
            <span className="font-semibold text-white">4.9/5</span> across the App
            Store, Google Play &amp; Chrome Web Store
          </span>
        </Reveal>
      </Container>
    </section>
  );
}
