import { useId } from "react";
import { cn } from "@/utils/cn";

type LogoProps = {
  className?: string;
  /** Gradient start color — customizable to demo the "change your logo" feature */
  from?: string;
  /** Gradient end color */
  to?: string;
  title?: string;
};

/**
 * The Pencil mark: a pencil set inside a rounded, gradient tile.
 * Colors are props so the app icon can be re-themed live.
 */
export function Logo({
  className,
  from = "var(--color-brand-from)",
  to = "var(--color-brand-to)",
  title = "Pencil",
}: LogoProps) {
  const raw = useId();
  const gid = `pencil-grad-${raw.replace(/[^a-zA-Z0-9]/g, "")}`;
  return (
    <svg
      viewBox="0 0 48 48"
      className={cn("h-9 w-9", className)}
      role="img"
      aria-label={title}
    >
      <defs>
        <linearGradient id={gid} x1="4" y1="4" x2="44" y2="44" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={from} />
          <stop offset="100%" stopColor={to} />
        </linearGradient>
      </defs>
      <rect x="1" y="1" width="46" height="46" rx="13" fill={`url(#${gid})`} />
      <rect
        x="1"
        y="1"
        width="46"
        height="46"
        rx="13"
        fill="none"
        stroke="rgba(255,255,255,0.28)"
        strokeWidth="1.5"
      />
      <g transform="translate(12 12) scale(1)">
        <path
          fill="#fff"
          d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1 1 0 0 0 0-1.41l-2.34-2.34a1 1 0 0 0-1.42 0l-1.83 1.83 3.75 3.75 1.83-1.83z"
        />
      </g>
    </svg>
  );
}

/** Wordmark lockup: logo + "Pencil" */
export function LogoLockup({
  className,
  from,
  to,
}: {
  className?: string;
  from?: string;
  to?: string;
}) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <Logo from={from} to={to} className="h-8 w-8" />
      <span className="text-lg font-extrabold tracking-tight text-white">
        Pencil
      </span>
    </span>
  );
}
