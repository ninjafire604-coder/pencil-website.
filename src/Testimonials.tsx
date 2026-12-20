import { Container, SectionHeading } from "./ui";
import { Reveal } from "./Reveal";
import { StarIcon, QuoteIcon } from "./icons";

const testimonials = [
  {
    quote:
      "Pencil is the first browser that feels like it's actually on my side. The speed is absurd, and I sleep better knowing nothing is tracking me.",
    name: "Maya Chen",
    role: "Product Designer",
    from: "#fbbf24",
    to: "#f43f5e",
  },
  {
    quote:
      "We deployed Pencil across 300 devices and cut data usage in half overnight. Our IT queue has never been so quiet.",
    name: "Marcus Webb",
    role: "IT Lead, Northwind",
    from: "#38bdf8",
    to: "#6366f1",
  },
  {
    quote:
      "I changed the app icon to match my setup and honestly? I smile every time I open it. Small thing, big joy.",
    name: "Tom Rivera",
    role: "Creator",
    from: "#a78bfa",
    to: "#ec4899",
  },
  {
    quote:
      "Pages just… arrive. I stopped noticing the browser, which is the highest compliment I know how to give.",
    name: "Priya Nair",
    role: "Software Engineer",
    from: "#34d399",
    to: "#0ea5e9",
  },
  {
    quote:
      "The privacy dashboard is the first one my non-technical parents actually understood. That says everything.",
    name: "Daniel Okafor",
    role: "Support Lead",
    from: "#fb7185",
    to: "#f59e0b",
  },
  {
    quote:
      "Switching took 30 seconds and I've never looked back. It's faster, calmer, and genuinely mine.",
    name: "Sofia Marino",
    role: "Freelance Writer",
    from: "#f472b6",
    to: "#8b5cf6",
  },
];

function initials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2);
}

export function Testimonials() {
  return (
    <section id="testimonials" className="relative py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Wall of love"
          title={
            <>
              People don&rsquo;t just use Pencil —{" "}
              <span className="text-gradient">they recommend it</span>
            </>
          }
          subtitle="Rated 4.9/5 by over 12 million people who swapped speed and privacy for nothing."
        />

        <div className="mt-14 grid gap-5 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={(i % 3) * 110} className="h-full">
              <figure className="ring-glow lift group relative flex h-full flex-col rounded-3xl border border-white/[0.08] bg-white/[0.02] p-7">
                <QuoteIcon
                  className="absolute right-6 top-6 h-10 w-10 text-white/[0.06] transition-transform duration-500 group-hover:scale-110"
                  aria-hidden
                />
                <div className="flex text-brand-from">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <StarIcon key={s} className="h-4 w-4" />
                  ))}
                </div>
                <blockquote className="mt-4 flex-1 text-[0.95rem] leading-relaxed text-zinc-300">
                  {t.quote}
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-white/[0.06] pt-5">
                  <span
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white"
                    style={{ backgroundImage: `linear-gradient(135deg, ${t.from}, ${t.to})` }}
                  >
                    {initials(t.name)}
                  </span>
                  <div className="leading-tight">
                    <p className="text-sm font-semibold text-white">{t.name}</p>
                    <p className="text-xs text-zinc-500">{t.role}</p>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
