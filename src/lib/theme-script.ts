/**
 * The site has four looks, picked with the switch in the hero:
 *  - "doom"    — Doctor Doom in the hero, the whole site in green (the default)
 *  - "thor"    — Thor in full armour; colours from Ragnarok / Infinity War: electric blue, ice, neon purple
 *  - "spiderman" — Spider-Man in the Iron Spider suit (Infinity War): red and blue
 *  - "ironman" — Iron Man in the hero, the original red and gold
 * Colours live in globals.css under html[data-theme]; the hero images in data/profile.ts.
 * Kept free of React so the root layout (a Server Component) can import it.
 */
export type ThemeName = "doom" | "thor" | "spiderman" | "ironman";

export const THEMES: ThemeName[] = ["doom", "thor", "spiderman", "ironman"];
export const DEFAULT_THEME: ThemeName = "doom";
export const THEME_KEY = "theme";

/** Two 0–1 RGB colours the glowing rim of the hero lens blends between. */
export type RimColors = [[number, number, number], [number, number, number]];
export const LENS_RIM: Record<ThemeName, RimColors> = {
  doom: [[0.12, 0.75, 0.38], [0.62, 0.98, 0.72]],
  thor: [[0.2, 0.55, 1.0], [0.72, 0.5, 1.0]],
  spiderman: [[1.0, 0.13, 0.18], [0.35, 0.6, 1.0]],
  ironman: [[1.0, 0.18, 0.1], [1.0, 0.72, 0.28]],
};

/** Runs in <head> before the first paint: applies the saved theme to html[data-theme]. */
export const THEME_SCRIPT = `(function(){try{var t=localStorage.getItem("${THEME_KEY}");if(t==="doom"||t==="thor"||t==="spiderman"||t==="ironman")document.documentElement.setAttribute("data-theme",t)}catch(e){}})()`;
