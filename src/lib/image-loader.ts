"use client";

/**
 * Points next/image at the WebP sizes made by scripts/optimize-images.mjs.
 * Widths come from image-widths.json, which next.config.ts and the script share.
 */
export default function imageLoader({ src, width }: { src: string; width: number; quality?: number }) {
  if (!src.startsWith("/") || !src.endsWith(".jpg")) return src;
  return `/optimized${src.slice(0, -".jpg".length)}-${width}.webp`;
}
