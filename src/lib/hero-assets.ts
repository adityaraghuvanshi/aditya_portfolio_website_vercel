export const PORTRAIT = {
  src: "/images/aditya-cutout-864.webp",
  srcSet: "/images/aditya-cutout-480.webp 480w, /images/aditya-cutout-640.webp 640w, /images/aditya-cutout-864.webp 864w",
  sizes: "(min-width: 640px) and (min-aspect-ratio: 1/1) 45vw, 80vw",
  width: 864,
  height: 1152,
};

/** The faces the hero paints with (fonts.ready alone resolves before unused fonts are fetched). */
const HERO_FONTS = ['800 1em "Coda"', '700 1em "Space Mono"', '500 1em "Inter"', '800 1em "Inter"', '900 1em "Inter"'];

// Both are started once, as early as main.tsx runs, and shared with the loader.
let portrait: Promise<void> | null = null;
let fonts: Promise<void> | null = null;

/** Resolves once the hero portrait is downloaded and decoded (never rejects). */
export function preloadPortrait(): Promise<void> {
  return (portrait ??= new Promise((resolve) => {
    const img = new Image();
    img.sizes = PORTRAIT.sizes;
    img.srcset = PORTRAIT.srcSet;
    img.src = PORTRAIT.src;
    const done = () => resolve();
    if (img.decode) img.decode().then(done, done);
    else {
      img.onload = done;
      img.onerror = done;
    }
  }));
}

/**
 * Resolves once the hero's web fonts are usable (never rejects). Laying text out before then shapes it with system
 * fallback fonts first, which costs slow phones up to a second, so the hero renders only after this.
 */
export function heroFontsReady(): Promise<void> {
  if (!document.fonts) return Promise.resolve();
  return (fonts ??= Promise.all(HERO_FONTS.map((f) => document.fonts.load(f).catch(() => []))).then(() => undefined));
}
