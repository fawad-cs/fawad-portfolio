/**
 * Geometry of the approved FAWAD marks (same as src/assets/brand/*.svg).
 * Kept here so the logo can be drawn and animated inline.
 */

/** Monogram, 64×64 grid */
export const MONOGRAM = {
  viewBox: '0 0 64 64',
  letter: 'M16 55V11h30v8H24v9.5h17v8H24V55z',
  trajectory: 'M5 51C20 45 47 38 58 11',
  satellite: { cx: 58, cy: 11, r: 4 },
};

/** Wordmark FΛWΛD, 336×64 grid, stroke-based letters */
export const WORDMARK = {
  viewBox: '0 0 336 64',
  strokeWidth: 9,
  letters: [
    'M8.5 56V12.5H44M8.5 33H34', // F
    'M54 56L78 10.5L102 56', // Λ
    'M112 12L130 56L148 22L166 56L184 12', // W
    'M194 56L218 10.5L242 56', // Λ
    'M256.5 56V12.5H274a21.75 21.75 0 0 1 0 43.5H256.5z', // D
  ],
  dot: { cx: 320, cy: 51.5, r: 5.5 },
};
