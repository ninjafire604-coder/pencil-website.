import { Container, SectionHeading } from "./ui";
import { Reveal } from "./Reveal";
import {
  BatteryIcon,
  CloudIcon,
  SparklesIcon,
  LockIcon,
  CheckIcon,
  CloseIcon,
} from "./icons";

const benefits = [
  {
    icon: BatteryIcon,
    title: "Longer battery life",
    metric: "Up to 40%",
    desc: "A lean engine and sleeping tabs sip power instead of guzzling it.",
    accent: "#34d399",
  },
  {
    icon: CloudIcon,
    title: "Less data used",
    metric: "Up to 60%",
    desc: "Strip the trackers and bloat, and pages shrink to just the content.",
    accent: "#38bdf8",
  },
  {
    icon: SparklesIcon,
    title: "Deeper focus",
    metric: "Zero",
    desc: "No ads, no cookie banners, no noise — just the page you came for.",
    accent: "#fbbf24",
  },
  {
    icon: LockIcon,
    title: "Real ownership",
    metric: "100%",
    desc: "Your history, passwords, and data stay encrypted and yours alone.",
    accent: "#f43f5e",
  },
];

type Row = { feature: string; pencil: "check" | "never"; other: "partial" | "often" | "cross" };
const rows: Row[] = [
  { feature: "Blocks trackers by default", pencil: "check", other: "partial" },
  { feature: "Sells or shares your data", pencil: "never", other: "often" },
  { feature: "Customizable icon & theme", pencil: "check", other: "cross" },
  { feature: "End-to-end encrypted sync", pencil: "check", other: "partial" },
  { feature: "Ad-free out of the box", pencil: "check", other: "cross" },
];

function PencilCell({ v }: { v: Row["pencil"] }) {
  if (v === "check")
    return (
      <span className="mx-auto flex h-6 w-6 items-center justify-center rounded-full bg-emerald-400/15 text-emerald-400">
        <CheckIcon className="h-4 w-4" strokeWidth={2.5} />
      </span>
    );
  return <span className="text-sm font-bold text-emerald-400">Never</span>;
}

function OtherCell({ v }: { v: Row["other"] }) {
  if (v === "cross")
    return (
      <span className="mx-auto flex h-6 w-6 items-center justify-center rounded-full bg-white/5 text-zinc-500">
        <CloseIcon className="h-4 w-4" strokeWidth={2.5} />
      </span>
    );
  const color = v === "partial" ? "text-amber-400" : "text-rose-400";
  const label = v === "partial" ? "Sometimes" : "Often";
  return <span className={`text-sm font-semibold ${color}`}>{label}</span>;
}

export function Benefits() {
  return (
    <section id="benefits" className="relative py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Why switch"
          title={
            <>
              Everything a browser should have{" "}
              <span className="text-gradient">— and nothing it shouldn&rsquo;t</span>
            </>
          }
          subtitle="Pencil removes the parts of the web that slow you down and spy on you, then gets out of the way."
        />

        <div className="mt-14 grid items-start gap-6 lg:grid-cols-2 lg:gap-10">
          {/* Benefits list */}
          <div className="grid gap-4 sm:grid-cols-2">
            {benefits.map((b, i) => (
              <Reveal key={b.title} delay={i * 90} className="h-full">
                <div className="ring-glow lift group h-full rounded-3xl border border-white/[0.08] bg-white/[0.02] p-6">
                  <div
                    className="flex h-11 w-11 items-center justify-center rounded-2xl transition-transform duration-500 group-hover:scale-110"
                    style={{
                      backgroundImage: `linear-gradient(135deg, ${b.accent}, ${b.accent}99)`,
                      boxShadow: `0 8px 24px ${b.accent}33`,
                    }}
                  >
                    <b.icon className="h-5 w-5 text-white" />
                  </div>
                  <p
                    className="mt-4 text-2xl font-extrabold tracking-tight"
                    style={{ color: b.accent }}
                  >
                    {b.metric}
                  </p>
                  <h3 className="mt-1 text-base font-bold text-white">{b.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">{b.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Comparison table */}
          <Reveal delay={120}>
            <div className="glass overflow-hidden rounded-3xl">
              <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
                <h3 className="text-lg font-bold text-white">How Pencil compares</h3>
                <span className="rounded-full bg-brand px-3 py-1 text-xs font-bold text-white">
                  Pencil wins
                </span>
              </div>

              <div className="grid grid-cols-[1fr_5rem_5rem] items-center gap-x-2 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-zinc-500">
                <span></span>
                <span className="text-center text-white">Pencil</span>
                <span className="text-center">Others</span>
              </div>

              <div className="divide-y divide-white/[0.06]">
                {rows.map((r) => (
                  <div
                    key={r.feature}
                    className="grid grid-cols-[1fr_5rem_5rem] items-center gap-x-2 px-6 py-4 transition-colors hover:bg-white/[0.02]"
                  >
                    <span className="text-sm text-zinc-300">{r.feature}</span>
                    <span className="flex justify-center">
                      <PencilCell v={r.pencil} />
                    </span>
                    <span className="flex justify-center">
                      <OtherCell v={r.other} />
                    </span>
                  </div>
                ))}
              </div>

              <div className="border-t border-white/10 px-6 py-5">
                <p className="text-sm text-zinc-400">
                  <span className="font-semibold text-white">The bottom line:</span> you
                  shouldn&rsquo;t have to trade speed for privacy. With Pencil, you get
                  both — and a browser that finally feels like yours.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
