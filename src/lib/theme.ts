"use client";

import { useSyncExternalStore } from "react";
import { DEFAULT_THEME, THEME_KEY, THEMES, type ThemeName } from "./theme-script";

export { THEMES, DEFAULT_THEME, LENS_RIM, type ThemeName, type RimColors } from "./theme-script";

const EVENT = "themechange";

const read = (): ThemeName => {
  const t = document.documentElement.getAttribute("data-theme") as ThemeName;
  return THEMES.includes(t) ? t : DEFAULT_THEME;
};

const subscribe = (onChange: () => void) => {
  window.addEventListener(EVENT, onChange);
  return () => window.removeEventListener(EVENT, onChange);
};

export function setTheme(theme: ThemeName) {
  document.documentElement.setAttribute("data-theme", theme);
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // private mode: the switch still works for this visit
  }
  window.dispatchEvent(new Event(EVENT));
}

const noop = () => () => {};
/** False on the server and during hydration, true after — for things that must start with the saved theme. */
export function useHydrated(): boolean {
  return useSyncExternalStore(noop, () => true, () => false);
}

/** The current theme; the server (and the hydration render) use the default. */
export function useTheme(): ThemeName {
  return useSyncExternalStore(subscribe, read, () => DEFAULT_THEME);
}
