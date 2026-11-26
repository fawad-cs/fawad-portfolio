/**
 * JOURNEY — timeline chapters for the Journey page and the home-page preview.
 *
 * status: 'completed' | 'current' | 'upcoming'
 * `period` is shown as written — years only; do not add months unless you know them.
 * `note` is optional (hidden while TODO/empty).
 * Add a chapter by adding an object; order in this list = order on the timeline.
 */
export const journey = [
  {
    id: 'foundation',
    chapter: '01',
    period: '2025',
    title: 'Foundation',
    status: 'completed',
    items: ['HTML', 'CSS', 'Bootstrap', 'JavaScript'],
    note: 'TODO: optional — one or two sentences about this stage.',
  },
  {
    id: 'expanding',
    chapter: '02',
    period: '2026',
    title: 'Expanding My Skills',
    status: 'completed',
    items: ['React', 'Webflow'],
    note: 'TODO: optional — one or two sentences about this stage.',
  },
  {
    id: 'next-chapter',
    chapter: 'Next',
    period: 'Next Chapter',
    title: 'Future Learning',
    status: 'upcoming',
    items: ['PHP', 'Laravel'],
    note: 'The next step towards becoming a Full Stack Developer.',
  },
];
