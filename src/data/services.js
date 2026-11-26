/**
 * SERVICES — presented as development capabilities, not past client work.
 * Edit freely; a service with show: false is hidden.
 */
export const servicesIntro = {
  title: { before: 'What I can', accent: 'build', after: 'with you.' },
  lead: 'Capabilities I bring to internships, collaborations and small projects — built with the technologies I use every day.',
};

export const services = [
  {
    id: 'frontend',
    title: 'Frontend Development',
    summary: 'Clean, semantic and maintainable interfaces built with HTML, CSS and JavaScript.',
    capabilities: ['Semantic HTML structure', 'Modern CSS layouts', 'Interactive JavaScript features', 'Cross-browser checks'],
    tech: ['HTML', 'CSS', 'JavaScript'],
    show: true,
  },
  {
    id: 'responsive',
    title: 'Responsive Website Development',
    summary: 'Layouts designed separately for phones, tablets and desktops — not just scaled down.',
    capabilities: ['Mobile-first layouts', 'Touch-friendly controls', 'Fluid typography', 'No horizontal overflow'],
    tech: ['CSS', 'Bootstrap'],
    show: true,
  },
  {
    id: 'react',
    title: 'React Website Development',
    summary: 'Component-based single-page websites with routing, reusable UI and data-driven content.',
    capabilities: ['Reusable components', 'Client-side routing', 'Data-driven pages', 'Animated interactions'],
    tech: ['React', 'JavaScript'],
    show: true,
  },
  {
    id: 'ui-implementation',
    title: 'UI Implementation',
    summary: 'Turning a design file or reference into a faithful, accessible, working interface.',
    capabilities: ['Pixel-careful layouts', 'Design tokens', 'Keyboard accessibility', 'Visible focus states'],
    tech: ['HTML', 'CSS', 'React'],
    show: true,
  },
  {
    id: 'creative',
    title: 'Creative Web Experiences',
    summary: 'Motion, scroll storytelling and 3D on the web — used with purpose, kept performant.',
    capabilities: ['Scroll-based animation', 'Page transitions', '3D scenes in the browser', 'Reduced-motion support'],
    tech: ['React', 'Three.js', 'GSAP', 'Motion'],
    show: true,
  },
  {
    id: 'webflow',
    title: 'Webflow Development',
    summary: 'Visually built, responsive websites in Webflow that are easy for owners to update.',
    capabilities: ['Responsive Webflow layouts', 'Interactions', 'CMS-ready structure', 'Clean class naming'],
    tech: ['Webflow'],
    show: true,
  },
];

export const process = [
  { id: 'discover', step: '01', title: 'Discover', body: 'Understand the goal, the audience and what success looks like.' },
  { id: 'design', step: '02', title: 'Design', body: 'Plan structure, layout and interactions before writing code.' },
  { id: 'build', step: '03', title: 'Build', body: 'Develop in small, tested steps with clean, reusable code.' },
  { id: 'launch', step: '04', title: 'Launch', body: 'Check responsiveness, accessibility and performance, then ship.' },
];
