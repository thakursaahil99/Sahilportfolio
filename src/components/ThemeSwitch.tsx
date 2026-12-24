"use client";

import { motion } from "framer-motion";
import { profile } from "@/data/profile";
import { fullWebp } from "@/lib/hero-image";
import { switchTheme, useTheme, type ThemeName } from "@/lib/theme";

// the dot is the theme's own colour, so it reads the same whichever theme is on
// `short` is the label on phones, where four full names don't fit
const OPTIONS: { id: ThemeName; label: string; short: string; dot: string }[] = [
  { id: "doom", label: "Doom", short: "Doom", dot: "#1fbf62" },
  { id: "thor", label: "Thor", short: "Thor", dot: "#2f8cff" },
  { id: "spiderman", label: "Spider-Man", short: "Spidey", dot: "#e8212e" },
  { id: "ironman", label: "Iron Man", short: "Iron", dot: "#ff2d20" },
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
            onClick={(e) => {
              const box = e.currentTarget.getBoundingClientRect();
              const { armour, photo } = profile.heroImages[o.id];
              switchTheme(o.id, { x: box.left + box.width / 2, y: box.top + box.height / 2 }, [fullWebp(armour.src), fullWebp(photo.src)]);
            }}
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
              <span className="sm:hidden">{o.short}</span>
              <span className="hidden sm:inline">{o.label}</span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
