"use client";

import { useSyncExternalStore } from "react";
import { flushSync } from "react-dom";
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

/** Fired by the hero when its WebGL lens has loaded the new theme's images. */
export const HERO_READY = "heroready";

const load = (src: string) =>
  new Promise<void>((done) => {
    const img = new Image();
    img.onload = img.onerror = () => done();
    img.src = src;
  });
const within = (ms: number, work: Promise<unknown>) => Promise.race([work, new Promise((r) => setTimeout(r, ms))]);

/**
 * Changes theme with a circle that grows from `from` (the button) and uncovers the new colours.
 * `images` are fetched first so the new armour is in the picture the moment the circle opens.
 * Without View Transitions, or with reduced motion / lite mode, the theme just changes.
 */
export async function switchTheme(theme: ThemeName, from?: { x: number; y: number }, images: string[] = []) {
  if (theme === read()) return;
  const root = document.documentElement;
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches || root.dataset.perf === "lite";
  if (calm || !document.startViewTransition) {
    setTheme(theme);
    return;
  }
  await within(800, Promise.all(images.map(load)));
  root.style.setProperty("--vt-x", `${from?.x ?? window.innerWidth / 2}px`);
  root.style.setProperty("--vt-y", `${from?.y ?? 0}px`);
  root.dataset.vt = "theme";
  const stop = new AbortController();
  const heroReady = new Promise((r) => window.addEventListener(HERO_READY, r, { once: true, signal: stop.signal }));
  const vt = document.startViewTransition(async () => {
    flushSync(() => setTheme(theme));
    // the lens draws the new images on the frame after they load
    await within(400, heroReady.then(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)))));
    stop.abort();
  });
  vt.finished.finally(() => delete root.dataset.vt);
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
