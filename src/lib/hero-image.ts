/** The full-size WebP of a hero image (made by scripts/optimize-images.mjs), for the WebGL lens and CSS backgrounds. */
export const fullWebp = (src: string) => `/optimized${src.replace(/\.jpg$/, "")}-full.webp`;
