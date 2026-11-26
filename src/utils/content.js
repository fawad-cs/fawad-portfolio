/**
 * Content helpers — decide what is "real" content vs. a placeholder.
 * Rule used across the whole site: empty values and values starting with "TODO" are hidden.
 */

/** True when a value is real content (not empty, not a TODO placeholder). */
export function isFilled(value) {
  if (value === null || value === undefined) return false;
  if (Array.isArray(value)) return value.some(isFilled);
  if (typeof value === 'string') {
    const v = value.trim();
    return v.length > 0 && !/^todo\b/i.test(v);
  }
  return true;
}

/** Returns only the filled items of a list (strings or objects with a `src`/`text`/`title`). */
export function filledList(list) {
  if (!Array.isArray(list)) return [];
  return list.filter((item) => {
    if (typeof item === 'string') return isFilled(item);
    if (item && typeof item === 'object') {
      return isFilled(item.src ?? item.text ?? item.title ?? item.name ?? 'ok');
    }
    return false;
  });
}

/** Returns the value when filled, otherwise the fallback (default: null). */
export function valueOr(value, fallback = null) {
  return isFilled(value) ? value : fallback;
}

/** True for http(s) and mailto/tel URLs that are filled in. */
export function isUsableUrl(url) {
  return isFilled(url) && /^(https?:\/\/|mailto:|tel:|\/)/i.test(url.trim());
}
