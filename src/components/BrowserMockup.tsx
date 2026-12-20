import type { ReactNode } from "react";
import { cn } from "@/utils/cn";
import { Logo } from "./Logo";
import { LockIcon } from "./icons";

/** A realistic browser window frame used across the hero and showcase. */
export function BrowserMockup({
  url = "pencil.new",
  tabLabel = "New Tab",
  secondaryTab,
  children,
  className,
}: {
  url?: string;
  tabLabel?: string;
  secondaryTab?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-2xl border border-white/10 bg-ink-900/70 shadow-2xl shadow-black/60 backdrop-blur-xl",
        className,
      )}
    >
      {/* Chrome */}
      <div className="flex items-center gap-3 border-b border-white/[0.07] bg-white/[0.03] px-4 py-2.5">
        <div className="flex items-center gap-1.5">
          <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
          <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
          <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        </div>

        <div className="ml-1.5 hidden items-center gap-1 sm:flex">
          <div className="flex items-center gap-2 rounded-lg bg-white/[0.07] px-3 py-1 text-xs font-medium text-zinc-200">
            <Logo className="h-3.5 w-3.5" />
            <span className="max-w-[9rem] truncate">{tabLabel}</span>
          </div>
          {secondaryTab && (
            <div className="flex items-center gap-2 rounded-lg px-3 py-1 text-xs font-medium text-zinc-500">
              <span className="max-w-[8rem] truncate">{secondaryTab}</span>
            </div>
          )}
        </div>

        <div className="ml-auto flex w-full max-w-[15rem] items-center gap-2 rounded-full border border-white/10 bg-ink-950/60 px-3.5 py-1.5 text-[0.7rem] text-zinc-400 sm:max-w-xs sm:text-xs">
          <LockIcon className="h-3.5 w-3.5 shrink-0 text-cyber-400" />
          <span className="truncate">{url}</span>
        </div>

        <div className="hidden items-center gap-1 sm:flex">
          <span className="h-1 w-1 rounded-full bg-zinc-500" />
          <span className="h-1 w-1 rounded-full bg-zinc-500" />
          <span className="h-1 w-1 rounded-full bg-zinc-500" />
        </div>
      </div>

      <div className="relative">{children}</div>
    </div>
  );
}
