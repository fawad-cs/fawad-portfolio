import { useEffect } from 'react';
import { useLocation } from 'react-router';
import { siteConfig } from '@/config/site.config';
import { absoluteUrl, buildTitle, upsertHeadTag } from '@/utils/seo';

/**
 * Per-page SEO. Updates the existing <head> tags from index.html (no duplicates):
 * title, description, canonical, Open Graph and Twitter tags, and robots.
 *
 * <Seo title="About" description="..." image="/og/about.jpg" type="article" noindex />
 */
export function Seo({ title, description, image, type = 'website', noindex = false }) {
  const { pathname } = useLocation();

  useEffect(() => {
    const fullTitle = buildTitle(title);
    const desc = description || siteConfig.seo.defaultDescription;
    const url = absoluteUrl(pathname);
    const img = absoluteUrl(image || siteConfig.seo.ogImage);

    document.title = fullTitle;
    upsertHeadTag('meta', 'name', 'description', { content: desc });
    upsertHeadTag('link', 'rel', 'canonical', { href: url });
    upsertHeadTag('meta', 'name', 'robots', { content: noindex ? 'noindex, follow' : 'index, follow' });

    upsertHeadTag('meta', 'property', 'og:title', { content: fullTitle });
    upsertHeadTag('meta', 'property', 'og:description', { content: desc });
    upsertHeadTag('meta', 'property', 'og:url', { content: url });
    upsertHeadTag('meta', 'property', 'og:type', { content: type });
    upsertHeadTag('meta', 'property', 'og:image', { content: img });

    upsertHeadTag('meta', 'name', 'twitter:title', { content: fullTitle });
    upsertHeadTag('meta', 'name', 'twitter:description', { content: desc });
    upsertHeadTag('meta', 'name', 'twitter:image', { content: img });
  }, [title, description, image, type, noindex, pathname]);

  return null;
}
