/**
 * ACHIEVEMENTS — real items only. Every category starts empty.
 *
 * Item shape:
 *   {
 *     id: 'unique-id',
 *     title: 'Responsive Web Design',
 *     issuer: 'Certificate provider (optional)',
 *     date: '2026',                      // as precise as you know — year is fine
 *     description: 'One sentence (optional)',
 *     image: '/images/achievements/xyz.webp', // optional
 *     url: 'https://…',                  // optional verification link
 *   }
 *
 * hidden: true  → removes the whole category from the page.
 * An empty, visible category shows a designed "empty slot" (it never shows fake content).
 */
export const achievementCategories = [
  {
    id: 'certificates',
    title: 'Certificates',
    emptyText: 'Certificates will appear here as they are earned.',
    hidden: false,
    items: [],
  },
  {
    id: 'learning',
    title: 'Learning Milestones',
    emptyText: 'Learning milestones will be logged here.',
    hidden: false,
    items: [],
  },
  {
    id: 'projects',
    title: 'Project Accomplishments',
    emptyText: 'Project accomplishments will be logged here.',
    hidden: false,
    items: [],
  },
  {
    id: 'personal',
    title: 'Personal Development',
    emptyText: 'Personal development milestones will be logged here.',
    hidden: false,
    items: [],
  },
  {
    id: 'future',
    title: 'Future Achievements',
    emptyText: 'The next chapter is still being written.',
    hidden: false,
    items: [],
  },
];
