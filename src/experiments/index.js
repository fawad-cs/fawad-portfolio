import { lazy } from 'react';

/**
 * Built-in experiments, by the `component` name used in src/data/playground.js.
 * Each one is its own file, downloaded only when its page is opened.
 */
export const experimentComponents = {
  MagneticField: lazy(() => import('./MagneticField')),
  OrbLab: lazy(() => import('./OrbLab')),
  TypeLab: lazy(() => import('./TypeLab')),
  WarpDrive: lazy(() => import('./WarpDrive')),
  OrbitSandbox: lazy(() => import('./OrbitSandbox')),
};
