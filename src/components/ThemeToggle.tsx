import { cn } from "@/utils/cn";
import { useTheme } from "@/hooks/useTheme";
import { MoonIcon, SunIcon } from "./icons";

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";
  const label = isDark ? "Switch to light mode" : "Switch to dark mode";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      className={cn(
        "relative inline-flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-white/5 text-white transition-colors hover:border-white/20 hover:bg-white/10",
        className,
      )}
    >
      <SunIcon
        aria-hidden
        className={cn(
          "absolute h-5 w-5 transition-all duration-500",
          isDark ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-50 opacity-0",
        )}
      />
      <MoonIcon
        aria-hidden
        className={cn(
          "absolute h-5 w-5 transition-all duration-500",
          isDark ? "rotate-90 scale-50 opacity-0" : "rotate-0 scale-100 opacity-100",
        )}
      />
    </button>
  );
}
