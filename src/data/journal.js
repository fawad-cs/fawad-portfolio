/**
 * JOURNAL — articles written by Fawad.
 *
 * Posts with draft: true are NEVER shown on the live site (production build).
 * In development (npm run dev) drafts are shown with a "Draft" badge so you can preview them.
 *
 * Post shape:
 *   slug       URL part: /journal/<slug>
 *   title      Article title
 *   date       'YYYY-MM-DD' (used for sorting and display)
 *   type       'learning-note' | 'thought' | 'experiment' | 'tutorial' | 'reflection'
 *   excerpt    One or two sentences for the card
 *   cover      Optional image path '/images/journal/<file>.webp'
 *   tags       ['React', ...]
 *   body       Array of blocks:
 *                { type: 'p', text: '...' }
 *                { type: 'h2', text: '...' }             section heading
 *                { type: 'h3', text: '...' }             sub-heading
 *                { type: 'quote', text: '...', cite: '...' }   cite is optional
 *                { type: 'code', lang: 'js', text: '...' }     shown with a Copy button
 *                { type: 'image', src: '/images/journal/x.webp', alt: '...', caption: '...' }
 *                { type: 'list', items: ['...', '...'] }       add ordered: true for 1. 2. 3.
 */
export const journalTypes = {
  'learning-note': 'Learning Note',
  thought: 'Development Thought',
  experiment: 'Experiment',
  tutorial: 'Tutorial',
  reflection: 'Reflection',
};

export const posts = [
  {
    slug: 'sample-post',
    title: 'Sample post — replace me',
    date: '2026-01-01',
    type: 'learning-note',
    excerpt: 'This is placeholder text showing how a journal entry looks. It is a draft and never appears on the live site.',
    cover: '',
    tags: ['Sample'],
    draft: true,
    body: [
      { type: 'p', text: 'This sample shows each block type. Delete it, or set its fields to your own article and change draft to false.' },
      { type: 'h2', text: 'A section heading' },
      { type: 'p', text: 'Paragraph text goes here.' },
      { type: 'quote', text: 'A short pull quote.' },
      { type: 'code', lang: 'js', text: "const greeting = 'Hello, world';\nconsole.log(greeting);" },
      { type: 'list', items: ['First point', 'Second point'] },
    ],
  },
];
