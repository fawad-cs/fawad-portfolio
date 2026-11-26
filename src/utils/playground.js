import { experiments } from '@/data/playground';
import { isFilled, isUsableUrl } from './content';

const BUILT_IN = new Set(['MagneticField', 'OrbLab', 'TypeLab', 'WarpDrive', 'OrbitSandbox']);

/** An experiment is shown when it has a title and either a known built-in component or a real URL. */
function isReady(e) {
  if (!e.show || !isFilled(e.title) || !isFilled(e.slug)) return false;
  if (e.kind === 'external') return isUsableUrl(e.url);
  return BUILT_IN.has(e.component);
}

export function getExperiments() {
  return experiments.filter(isReady);
}

export function getExperiment(slug) {
  return getExperiments().find((e) => e.slug === slug) ?? null;
}

export function getAdjacentExperiments(slug) {
  const list = getExperiments();
  const i = list.findIndex((e) => e.slug === slug);
  if (i === -1 || list.length < 2) return { previous: null, next: null };
  return { previous: list[(i - 1 + list.length) % list.length], next: list[(i + 1) % list.length] };
}
