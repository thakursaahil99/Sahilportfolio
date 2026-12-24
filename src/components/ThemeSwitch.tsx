"use client";

import { motion } from "framer-motion";
import { setTheme, useTheme, type ThemeName } from "@/lib/theme";

// the dot is the theme's own colour, so it reads the same whichever theme is on
const OPTIONS: { id: ThemeName; label: string; dot: string }[] = [
  { id: "doom", label: "Doom", dot: "#1fbf62" },
  { id: "ironman", label: "Iron Man", dot: "#ff2d20" },
];

/** Picks the hero armour and, with it, the colours of the whole site. */
export default function ThemeSwitch({ className = "" }: { className?: string }) {
  const theme = useTheme();
  return (
    <div
      role="group"
      aria-label="Hero armour and site colours"
      className={`pointer-events-auto inline-flex rounded-full border border-ink/15 bg-background/60 p-1 backdrop-blur-md ${className}`}
    >
      {OPTIONS.map((o) => {
        const on = theme === o.id;
        return (
          <button
            key={o.id}
            type="button"
            aria-pressed={on}
            onClick={() => setTheme(o.id)}
            className={`relative whitespace-nowrap rounded-full px-3 py-1.5 font-mono md:px-3.5 text-[10px] tracking-[0.2em] uppercase transition-colors duration-300 ${
              on ? "text-background" : "text-muted hover:text-ink"
            }`}
          >
            {on && (
              <motion.span
                layoutId="theme-switch-pill"
                className="absolute inset-0 rounded-full bg-ink"
                transition={{ type: "spring", stiffness: 420, damping: 34 }}
              />
            )}
            <span className="relative flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: o.dot }} />
              {o.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
