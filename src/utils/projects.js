import { projects, projectCategories } from '@/data/projects';
import { isFilled } from './content';

const VALID_CATEGORIES = new Set(projectCategories.filter((c) => c.id !== 'all').map((c) => c.id));

/** A project's categories as an array - `category` may be one id ('react') or a list (['html', 'css']). */
export function getProjectCategories(project) {
  const raw = Array.isArray(project.category) ? project.category : [project.category];
  return raw.filter((c) => VALID_CATEGORIES.has(c));
}

/** True when the project belongs to the given category id. */
export function inCategory(project, categoryId) {
  return getProjectCategories(project).includes(categoryId);
}

/** A project is published once it has a real title and at least one valid category. */
export function isPublished(project) {
  return isFilled(project.title) && getProjectCategories(project).length > 0;
}

/** All published projects, sorted by `order`. */
export function getProjects() {
  return projects.filter(isPublished).sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
}

export function getFeaturedProjects() {
  return getProjects().filter((p) => p.featured);
}

export function getProjectsByCategory(categoryId) {
  const list = getProjects();
  return categoryId === 'all' ? list : list.filter((p) => inCategory(p, categoryId));
}

/** Categories that actually have published projects (plus "All"). */
export function getActiveCategories() {
  const used = new Set(getProjects().flatMap(getProjectCategories));
  return projectCategories.filter((c) => c.id === 'all' || used.has(c.id));
}

export function getProject(slug) {
  return getProjects().find((p) => p.slug === slug) ?? null;
}

/** Previous / next published project, wrapping around. */
export function getAdjacentProjects(slug) {
  const list = getProjects();
  const index = list.findIndex((p) => p.slug === slug);
  if (index === -1 || list.length < 2) return { previous: null, next: null };
  return {
    previous: list[(index - 1 + list.length) % list.length],
    next: list[(index + 1) % list.length],
  };
}

/** Related = same category first, then others; excludes the current project. */
export function getRelatedProjects(slug, count = 3) {
  const current = getProject(slug);
  if (!current) return [];
  const others = getProjects().filter((p) => p.slug !== slug);
  const mine = getProjectCategories(current);
  const shares = (p) => getProjectCategories(p).some((c) => mine.includes(c));
  const same = others.filter(shares);
  const rest = others.filter((p) => !shares(p));
  return [...same, ...rest].slice(0, count);
}

export function getCategoryLabel(categoryId) {
  return projectCategories.find((c) => c.id === categoryId)?.label ?? categoryId;
}

/** Display label for a project: "React" or "HTML / CSS / JavaScript". */
export function getProjectCategoryLabel(project) {
  return getProjectCategories(project).map(getCategoryLabel).join(' \u00B7 ');
}
