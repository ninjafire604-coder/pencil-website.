export function Background() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Ambient drifting orbs */}
      <div className="absolute -left-32 top-[-6rem] h-[32rem] w-[32rem] rounded-full bg-brand-from/[0.14] blur-[120px] animate-drift" />
      <div className="absolute -right-40 top-24 h-[36rem] w-[36rem] rounded-full bg-brand-to/[0.15] blur-[130px] animate-drift [animation-delay:-7s]" />
      <div className="absolute left-1/2 top-[42%] h-[30rem] w-[30rem] -translate-x-1/2 rounded-full bg-cyber-500/[0.10] blur-[130px] animate-drift [animation-delay:-13s]" />

      {/* Hero bloom */}
      <div
        className="absolute left-1/2 top-[-20rem] h-[48rem] w-[48rem] -translate-x-1/2 rounded-full blur-3xl animate-pulse-glow"
        style={{
          background:
            "radial-gradient(circle, rgba(244,63,94,0.20), rgba(251,191,36,0.10) 42%, transparent 70%)",
        }}
      />

      {/* Fine grid, faded from the top */}
      <div className="bg-grid mask-radial absolute inset-0 opacity-70" />

      {/* Film grain */}
      <div className="noise absolute inset-0 opacity-[0.04] mix-blend-soft-light" />

      {/* Bottom fade into the base */}
      <div
        className="absolute inset-x-0 bottom-0 h-1/2"
        style={{ background: "linear-gradient(to bottom, transparent, #05050a)" }}
      />
    </div>
  );
}
