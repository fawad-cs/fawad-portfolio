import { siteConfig } from '@/config/site.config';
import { profile } from '@/data/profile';
import { socialLinks } from '@/config/social.config';
import { absoluteUrl } from './seo';
import { isFilled, isUsableUrl } from './content';

export function personSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name,
    jobTitle: profile.title,
    url: absoluteUrl('/'),
    email: 'mailto:fawadk.shalmani@gmail.com',
    knowsAbout: ['HTML', 'CSS', 'Bootstrap', 'JavaScript', 'React', 'Webflow'],
    sameAs: socialLinks
      .filter((s) => s.show && s.id !== 'email' && isUsableUrl(s.url))
      .map((s) => s.url),
  };
}

export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: siteConfig.name,
    url: absoluteUrl('/'),
  };
}

export function projectSchema(project) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: project.title,
    description: isFilled(project.summary) ? project.summary : undefined,
    url: absoluteUrl(`/projects/${project.slug}`),
    creator: { '@type': 'Person', name: profile.name },
    keywords: project.tech?.join(', '),
    image: isFilled(project.cover) ? absoluteUrl(project.cover) : undefined,
  };
}

export function articleSchema(post) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    datePublished: post.date,
    author: { '@type': 'Person', name: profile.name },
    url: absoluteUrl(`/journal/${post.slug}`),
    image: isFilled(post.cover) ? absoluteUrl(post.cover) : undefined,
  };
}
