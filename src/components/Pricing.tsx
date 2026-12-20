import { useState } from "react";
import { cn } from "@/utils/cn";
import { Container, SectionHeading, Button } from "./ui";
import { Reveal } from "./Reveal";
import { CheckIcon, SparklesIcon } from "./icons";

type Tier = {
  name: string;
  tagline: string;
  monthly: number;
  yearly: number;
  unit?: string;
  cta: string;
  href: string;
  popular?: boolean;
  features: string[];
};

const tiers: Tier[] = [
  {
    name: "Free",
    tagline: "Everything you need to browse fast and private.",
    monthly: 0,
    yearly: 0,
    cta: "Download free",
    href: "#download",
    features: [
      "Tracker & ad blocking",
      "Fast engine + private search",
      "Basic sync (2 devices)",
      "Built-in password manager",
      "Community support",
    ],
  },
  {
    name: "Pro",
    tagline: "For people who want the whole arsenal.",
    monthly: 5,
    yearly: 4,
    cta: "Start 14-day trial",
    href: "#download",
    popular: true,
    features: [
      "Everything in Free",
      "Encrypted sync (unlimited devices)",
      "Custom themes & app icons",
      "Built-in VPN + advanced shields",
      "On-device AI: summarize & translate",
      "Priority support",
    ],
  },
  {
    name: "Teams",
    tagline: "Deploy with confidence across your organization.",
    monthly: 10,
    yearly: 8,
    unit: "per user",
    cta: "Talk to sales",
    href: "#download",
    features: [
      "Everything in Pro",
      "Central admin console",
      "SSO & SCIM provisioning",
      "Policy controls & reporting",
      "Dedicated success manager",
      "99.9% uptime SLA",
    ],
  },
];

export function Pricing() {
  const [yearly, setYearly] = useState(true);

  return (
    <section id="pricing" className="relative py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Simple pricing"
          title={
            <>
              Start free. <span className="text-gradient">Upgrade when you&rsquo;re ready.</span>
            </>
          }
          subtitle="Core privacy and speed are free forever. Pencil Pro adds encrypted unlimited sync, a built-in VPN, and on-device AI."
        />

        {/* Billing toggle */}
        <Reveal delay={90} className="mt-10 flex flex-col items-center gap-3">
          <div className="glass inline-flex rounded-full p-1.5">
            <button
              onClick={() => setYearly(false)}
              className={cn(
                "rounded-full px-5 py-2 text-sm font-semibold transition-all",
                !yearly ? "bg-white text-ink-950" : "text-zinc-400 hover:text-white",
              )}
            >
              Monthly
            </button>
            <button
              onClick={() => setYearly(true)}
              className={cn(
                "inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-semibold transition-all",
                yearly ? "bg-white text-ink-950" : "text-zinc-400 hover:text-white",
              )}
            >
              Yearly
              <span
                className={cn(
                  "rounded-full px-2 py-0.5 text-[0.65rem] font-bold transition-colors",
                  yearly ? "bg-brand text-white" : "bg-brand/20 text-brand-via",
                )}
              >
                Save 20%
              </span>
            </button>
          </div>
        </Reveal>

        {/* Tiers */}
        <div className="mt-12 grid items-stretch gap-6 lg:grid-cols-3">
          {tiers.map((t, i) => {
            const price = yearly ? t.yearly : t.monthly;
            return (
              <Reveal key={t.name} delay={i * 110} className="h-full">
                <div
                  className={cn(
                    "ring-glow lift relative flex h-full flex-col rounded-3xl border p-7 sm:p-8",
                    t.popular
                      ? "border-transparent bg-gradient-to-b from-white/[0.08] to-white/[0.02] lg:-my-3 lg:py-11"
                      : "border-white/[0.08] bg-white/[0.02]",
                  )}
                >
                  {t.popular && (
                    <>
                      <div
                        aria-hidden
                        className="pointer-events-none absolute -inset-[2px] -z-10 rounded-[1.7rem] bg-brand opacity-70 blur-lg"
                      />
                      <span className="absolute -top-3.5 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-brand px-3.5 py-1.5 text-xs font-bold text-white shadow-lg shadow-rose-500/30">
                        <SparklesIcon className="h-3.5 w-3.5" />
                        Most popular
                      </span>
                    </>
                  )}

                  <h3 className="text-lg font-bold text-white">{t.name}</h3>
                  <p className="mt-1.5 min-h-[2.5rem] text-sm text-zinc-400">{t.tagline}</p>

                  <div className="mt-6 flex items-end gap-1.5">
                    <span key={price} className="animate-pop text-5xl font-extrabold tracking-tight text-white">
                      ${price}
                    </span>
                    {t.name !== "Free" && (
                      <span className="pb-1.5 text-sm text-zinc-400">
                        /mo{t.unit ? ` ${t.unit}` : ""}
                      </span>
                    )}
                  </div>
                  <p className="mt-1.5 text-xs text-zinc-500">
                    {t.name === "Free"
                      ? "Free forever · no card required"
                      : yearly
                        ? "billed annually · cancel anytime"
                        : "billed monthly · cancel anytime"}
                  </p>

                  <Button
                    href={t.href}
                    variant={t.popular ? "primary" : "secondary"}
                    size="lg"
                    className="mt-7 w-full"
                  >
                    {t.cta}
                  </Button>

                  <ul className="mt-7 space-y-3">
                    {t.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-sm text-zinc-300">
                        <span
                          className={cn(
                            "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full",
                            t.popular
                              ? "bg-brand/20 text-brand-via"
                              : "bg-white/[0.07] text-zinc-300",
                          )}
                        >
                          <CheckIcon className="h-3.5 w-3.5" strokeWidth={2.5} />
                        </span>
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={120} className="mt-10 text-center text-sm text-zinc-500">
          Every plan includes core privacy and speed. 30-day money-back guarantee on all
          paid plans.
        </Reveal>
      </Container>
    </section>
  );
}
