import { posts } from '@/data/journal';
import { isFilled } from './content';

const SHOW_DRAFTS = import.meta.env.DEV;

/** Published posts, newest first. Drafts appear only in development. */
export function getPosts() {
  return posts
    .filter((p) => isFilled(p.title) && isFilled(p.slug) && (SHOW_DRAFTS || !p.draft))
    .sort((a, b) => String(b.date).localeCompare(String(a.date)));
}

export function getPost(slug) {
  return getPosts().find((p) => p.slug === slug) ?? null;
}

/** Rough reading time from the body blocks (200 words per minute). */
export function getReadingMinutes(post) {
  const words = (post.body ?? [])
    .map((b) => [b.text, ...(b.items ?? [])].filter(Boolean).join(' '))
    .join(' ')
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}
