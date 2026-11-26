/**
 * Original monoline illustrations for each technology (generic symbols, not brand logos).
 * Keyed by the `id` used in src/data/skills.js. Unknown ids get a neutral "chip" glyph.
 */
const GLYPHS = {
  html: (
    <>
      <path d="M17 15 8 24l9 9" />
      <path d="M31 15l9 9-9 9" />
      <path d="M27 11 21 37" />
    </>
  ),
  css: (
    <>
      <path d="M18 10c-4 0-5 2-5 5v4c0 3-1 5-4 5 3 0 4 2 4 5v4c0 3 1 5 5 5" />
      <path d="M30 10c4 0 5 2 5 5v4c0 3 1 5 4 5-3 0-4 2-4 5v4c0 3-1 5-5 5" />
      <circle cx="24" cy="24" r="2.4" />
    </>
  ),
  bootstrap: (
    <>
      <rect x="9" y="9" width="12" height="12" rx="2" />
      <rect x="27" y="9" width="12" height="12" rx="2" />
      <rect x="9" y="27" width="12" height="12" rx="2" />
      <rect x="27" y="27" width="12" height="12" rx="2" />
    </>
  ),
  javascript: (
    <>
      <rect x="8" y="8" width="32" height="32" rx="5" />
      <path d="M22 19v11c0 3-2 4-4.5 4" />
      <path d="M34 21c-1-2-2.5-2.5-4-2.5-2 0-3.5 1.2-3.5 3 0 4.5 8 2.5 8 7.5 0 2-1.8 3.5-4.2 3.5-2 0-3.6-1-4.3-2.6" />
    </>
  ),
  react: (
    <>
      <ellipse cx="24" cy="24" rx="17" ry="6.5" />
      <ellipse cx="24" cy="24" rx="17" ry="6.5" transform="rotate(60 24 24)" />
      <ellipse cx="24" cy="24" rx="17" ry="6.5" transform="rotate(-60 24 24)" />
      <circle cx="24" cy="24" r="2.6" />
    </>
  ),
  webflow: (
    <>
      <path d="M6 15l7 19 6-14 5 14 6-19" />
      <path d="M34 15h8" />
      <path d="M34 22h6" />
      <circle cx="38" cy="33" r="2" />
    </>
  ),
  php: (
    <>
      <ellipse cx="24" cy="24" rx="17" ry="11" />
      <path d="M15 29l2-10h3.2c2 0 3 1 2.6 2.8-.4 1.9-1.8 2.8-3.8 2.8h-2.6" />
      <path d="M24 19l-2 10" />
      <path d="M23 24h5" />
      <path d="M30 29l2-10h3.2c2 0 3 1 2.6 2.8-.4 1.9-1.8 2.8-3.8 2.8h-2.6" />
    </>
  ),
  laravel: (
    <>
      <path d="M24 8 38 16v16l-14 8-14-8V16z" />
      <path d="M10 16l14 8 14-8" />
      <path d="M24 24v16" />
    </>
  ),
};

const FALLBACK = (
  <>
    <rect x="12" y="12" width="24" height="24" rx="4" />
    <path d="M18 6v6M30 6v6M18 36v6M30 36v6M6 18h6M6 30h6M36 18h6M36 30h6" />
  </>
);

export function TechGlyph({ id, size = 48, className }) {
  return (
    <svg
      viewBox="0 0 48 48"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      {GLYPHS[id] ?? FALLBACK}
    </svg>
  );
}
