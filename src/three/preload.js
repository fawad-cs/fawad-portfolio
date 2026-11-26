/**
 * Lazy entry points for 3D scenes. Each import() becomes its own file, so Three.js
 * is downloaded only when a page with a 3D scene is visited.
 * The loader calls preloadHeroScene() early so the download overlaps the intro.
 */
let heroPromise;
export const preloadHeroScene = () => {
  heroPromise ??= import('./scenes/HeroScene');
  return heroPromise;
};
