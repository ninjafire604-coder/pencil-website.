import { Container, Button, Eyebrow } from "./ui";
import { Reveal } from "./Reveal";
import { AppleIcon, WindowsIcon, LinuxIcon, CheckIcon } from "./icons";

export function CTA() {
  return (
    <section id="download" className="relative py-24 sm:py-32">
      <Container>
        <Reveal y={40}>
          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 px-6 py-16 text-center sm:px-12 sm:py-20">
            {/* Backgrounds */}
            <div
              aria-hidden
              className="absolute inset-0 -z-20"
              style={{
                background:
                  "linear-gradient(135deg, rgba(251,191,36,0.16), rgba(251,113,133,0.12) 45%, rgba(244,63,94,0.18))",
              }}
            />
            <div aria-hidden className="absolute inset-0 -z-20 bg-ink-950/55" />
            <div
              aria-hidden
              className="absolute -left-24 -top-24 -z-10 h-72 w-72 rounded-full bg-brand-from/30 blur-[90px] animate-drift"
            />
            <div
              aria-hidden
              className="absolute -bottom-28 -right-16 -z-10 h-80 w-80 rounded-full bg-brand-to/30 blur-[100px] animate-drift [animation-delay:-6s]"
            />
            <div aria-hidden className="bg-grid mask-radial absolute inset-0 -z-10 opacity-40" />

            {/* Watermark glyph */}
            <svg
              aria-hidden
              viewBox="0 0 24 24"
              fill="currentColor"
              className="pointer-events-none absolute -bottom-10 right-6 h-64 w-64 text-white/[0.03]"
            >
              <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1 1 0 0 0 0-1.41l-2.34-2.34a1 1 0 0 0-1.42 0l-1.83 1.83 3.75 3.75 1.83-1.83z" />
            </svg>

            <div className="relative">
              <Eyebrow className="border-white/15 bg-white/10">Get started free</Eyebrow>
              <h2 className="mx-auto mt-6 max-w-3xl text-balance text-4xl font-extrabold leading-[1.06] tracking-tight text-white sm:text-6xl">
                Ready to browse{" "}
                <span className="font-serif font-normal italic text-gradient-animate">
                  better
                </span>
                ?
              </h2>
              <p className="mx-auto mt-6 max-w-xl text-pretty text-base leading-relaxed text-zinc-300 sm:text-lg">
                Join 12 million people who switched to a browser that&rsquo;s fast,
                private, and unmistakably theirs. Setup takes about 30 seconds.
              </p>

              <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Button href="#download" size="lg">
                  <AppleIcon className="h-5 w-5" />
                  Download for macOS
                </Button>
                <Button href="#download" variant="secondary" size="lg">
                  <WindowsIcon className="h-4 w-4" />
                  Download for Windows
                </Button>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-zinc-400">
                <span className="inline-flex items-center gap-1.5">
                  <LinuxIcon className="h-4 w-4" /> Linux
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <AppleIcon className="h-4 w-4" /> iOS &amp; iPadOS
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="flex h-4 w-4 items-center justify-center rounded-[4px] bg-white/15 text-[0.6rem] font-bold">
                    ▶
                  </span>{" "}
                  Android
                </span>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-zinc-400">
                {["Free forever", "No credit card", "Import in 1 click", "Cancel anytime"].map(
                  (t) => (
                    <span key={t} className="inline-flex items-center gap-1.5">
                      <CheckIcon className="h-3.5 w-3.5 text-emerald-400" strokeWidth={2.5} />
                      {t}
                    </span>
                  ),
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
