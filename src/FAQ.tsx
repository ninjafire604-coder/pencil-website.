import { useState } from "react";
import { cn } from "@/utils/cn";
import { Container, SectionHeading, ArrowLink } from "./ui";
import { Reveal } from "./Reveal";
import { ChevronDownIcon } from "./icons";

const faqs = [
  {
    q: "Is Pencil really free?",
    a: "Yes. The core browser — privacy shields, the fast engine, and basic sync — is free forever with no account required. Pencil Pro adds encrypted unlimited sync, a built-in VPN, and on-device AI for people who want the full arsenal.",
  },
  {
    q: "How does Pencil keep me secure?",
    a: "Pencil blocks trackers, ads, and fingerprinting at the engine level before they load, forces HTTPS everywhere, and encrypts your sync end-to-end. We don't collect, profile, or sell your data — we couldn't if we wanted to, because we don't have it.",
  },
  {
    q: "Which devices and operating systems are supported?",
    a: "Pencil runs on macOS, Windows, Linux, iOS, iPadOS, and Android with the same engine and shields everywhere. Your tabs, bookmarks, and passwords sync securely across every device you own.",
  },
  {
    q: "Can I really change the app icon and theme?",
    a: "Absolutely. Pick a gradient, choose an icon, and even change its shape — squircle, rounded, or circle. It's your browser, so it should look like you. Try it live in the showcase above.",
  },
  {
    q: "Does Pencil collect or sell my data?",
    a: "Never. There's no ad profile, no data broker, and no telemetry you didn't ask for. Pencil is built on a simple promise: what you browse is yours alone.",
  },
  {
    q: "How do I import my bookmarks and passwords?",
    a: "In one click. Pencil imports from Chrome, Safari, Edge, Firefox, and any browser that exports bookmarks — including passwords and history if you choose. Setup takes about 30 seconds.",
  },
];

function Item({ q, a, index }: { q: string; a: string; index: number }) {
  const [open, setOpen] = useState(index === 0);
  return (
    <Reveal delay={index * 70}>
      <div
        className={cn(
          "overflow-hidden rounded-2xl border transition-colors duration-300",
          open ? "border-white/[0.14] bg-white/[0.04]" : "border-white/[0.07] bg-white/[0.015]",
        )}
      >
        <h3>
          <button
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls={`faq-panel-${index}`}
            id={`faq-button-${index}`}
            className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-6"
          >
            <span className="text-base font-semibold text-white sm:text-[1.05rem]">{q}</span>
            <span
              className={cn(
                "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300",
                open
                  ? "rotate-180 border-transparent bg-brand text-white"
                  : "border-white/10 bg-white/5 text-zinc-400",
              )}
            >
              <ChevronDownIcon className="h-4 w-4" />
            </span>
          </button>
        </h3>
        <div
          id={`faq-panel-${index}`}
          role="region"
          aria-labelledby={`faq-button-${index}`}
          className={cn(
            "grid transition-[grid-template-rows,opacity] duration-400 ease-out",
            open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
          )}
        >
          <div className="overflow-hidden">
            <p className="px-5 pb-5 text-sm leading-relaxed text-zinc-400 sm:px-6 sm:text-[0.95rem]">
              {a}
            </p>
          </div>
        </div>
      </div>
    </Reveal>
  );
}

export function FAQ() {
  return (
    <section id="faq" className="relative py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Questions"
          title={
            <>
              Answers, <span className="text-gradient">before you ask</span>
            </>
          }
          subtitle="Everything you need to know about the browser. Can&rsquo;t find it here? Our team replies within a day."
        />

        <div className="mx-auto mt-12 max-w-3xl space-y-3">
          {faqs.map((f, i) => (
            <Item key={f.q} q={f.q} a={f.a} index={i} />
          ))}
        </div>

        <Reveal delay={120} className="mt-10 text-center">
          <p className="text-sm text-zinc-400">
            Still curious?{" "}
            <ArrowLink href="#download">Read the full docs</ArrowLink>
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
