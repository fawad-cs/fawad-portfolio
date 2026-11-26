/**
 * SKILLS — grouped by category. No ratings, percentages or years, by design.
 *
 * status: 'learned'  → shown as a solid, active technology
 *         'next'     → shown dimmed and dashed with an "Upcoming" label (never as a learned skill)
 * `note` is a short neutral description of what the technology is used for.
 */
export const skillCategories = [
  {
    id: 'frontend',
    title: 'Frontend Development',
    status: 'learned',
    intro: 'The foundations of every interface I build.',
    items: [
      { id: 'html', name: 'HTML', note: 'Semantic structure for every page.' },
      { id: 'css', name: 'CSS', note: 'Layout, typography, responsive design and animation.' },
      { id: 'bootstrap', name: 'Bootstrap', note: 'Responsive grids and ready-made components.' },
      { id: 'javascript', name: 'JavaScript', note: 'Interactivity and logic in the browser.' },
      { id: 'react', name: 'React', note: 'Component-based interfaces and single-page apps.' },
    ],
  },
  {
    id: 'visual',
    title: 'Visual Development',
    status: 'learned',
    intro: 'Designing and launching sites visually.',
    items: [{ id: 'webflow', name: 'Webflow', note: 'Visual website building with clean, responsive output.' }],
  },
  {
    id: 'future',
    title: 'Future Learning',
    status: 'next',
    intro: 'Next on the trajectory — the step from frontend to full stack.',
    items: [
      { id: 'php', name: 'PHP', note: 'Server-side programming.' },
      { id: 'laravel', name: 'Laravel', note: 'A PHP framework for full-stack web applications.' },
    ],
  },
];
