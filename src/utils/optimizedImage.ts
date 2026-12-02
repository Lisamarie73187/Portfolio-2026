const WIDTHS = [640, 960, 1280, 1920];
const QUALITY = 75;

// Vercel's image optimizer only exists on deployed builds, and only for remote (https) sources.
const canOptimize = (src: string) =>
  !import.meta.env.DEV && src.startsWith("https://");

const optimizedUrl = (src: string, width: number) =>
  `/_vercel/image?url=${encodeURIComponent(src)}&w=${width}&q=${QUALITY}`;

/** Resized/converted URL for `src`, or `src` unchanged when it can't be optimized. */
export const optimizedSrc = (src: string, width = 1280) =>
  canOptimize(src) ? optimizedUrl(src, width) : src;

/** `srcSet` for `src`, or `undefined` when it can't be optimized. */
export const optimizedSrcSet = (src: string) =>
  canOptimize(src)
    ? WIDTHS.map((w) => `${optimizedUrl(src, w)} ${w}w`).join(", ")
    : undefined;
