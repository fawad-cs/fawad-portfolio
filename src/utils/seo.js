import { siteConfig } from '@/config/site.config';

/** Absolute URL for a path, using the configured site URL. */
export function absoluteUrl(path = '/') {
  const base = siteConfig.url.replace(/\/$/, '');
  if (/^https?:\/\//i.test(path)) return path;
  return `${base}${path.startsWith('/') ? path : `/${path}`}`;
}

/** "About" → "About — FAWAD"; empty → default title. */
export function buildTitle(title) {
  if (!title) return siteConfig.seo.defaultTitle;
  return siteConfig.seo.titleTemplate.replace('%s', title);
}

/** Creates or updates a <meta>/<link> tag in <head>. */
export function upsertHeadTag(tagName, matchAttr, matchValue, attrs) {
  let el = document.head.querySelector(`${tagName}[${matchAttr}="${matchValue}"]`);
  if (!el) {
    el = document.createElement(tagName);
    el.setAttribute(matchAttr, matchValue);
    document.head.appendChild(el);
  }
  Object.entries(attrs).forEach(([key, value]) => el.setAttribute(key, value));
  return el;
}
