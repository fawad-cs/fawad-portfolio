/**
 * SITE CONFIG — global settings.
 *
 * Any value starting with "TODO" is treated as "not provided yet" and is hidden on the site
 * (see src/utils/content.js → isFilled). Search the project for "TODO" to find everything left to fill.
 */

const envUrl = import.meta.env.VITE_SITE_URL;

export const siteConfig = {
  name: 'FAWAD',
  personName: 'Fawad',

  /** Final domain, no trailing slash. TODO: set once deployment is decided (or use VITE_SITE_URL in .env). */
  url: envUrl || 'https://example.com',

  locale: 'en',

  /** Default SEO — each page can override title and description. */
  seo: {
    titleTemplate: '%s — FAWAD',
    defaultTitle: 'FAWAD — Aspiring Full Stack & Creative Web Developer',
    defaultDescription:
      'Portfolio of Fawad, an aspiring Full Stack Developer and Creative Web Developer building modern, interactive web experiences with React, JavaScript and Webflow.',
    ogImage: '/og/og-default.jpg',
  },

  availability: {
    isAvailable: true,
    label: 'Available for Internships & Collaboration',
  },

  /**
   * 3D astronaut. Leave `modelPath` empty to use the coded astronaut.
   * To switch to a licensed realistic model later: put the .glb file in /public/models/
   * and set modelPath: '/models/astronaut.glb'. Nothing else needs to change.
   */
  astronaut: {
    modelPath: '',
    modelScale: 1,
    modelCredit: '', // e.g. 'Astronaut model by NAME, licensed CC-BY 4.0' — shown in the footer when set
  },

  features: {
    /** Show the cinematic loader on the first visit of a session. */
    loader: true,
    /** Desktop custom cursor (never shown on touch devices). */
    customCursor: true,
    /** UI sound effects are always OFF until the visitor turns them on; this only hides the toggle. */
    soundToggle: true,
  },
};
