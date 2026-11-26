/**
 * PROJECTS — the single source for the Projects page, project cards and every project detail page.
 *
 * ── HOW TO EDIT ─────────────────────────────────────────────────────────────
 * • Replace any "TODO..." text with real content. Anything still TODO (or empty) is hidden.
 * • A project only appears on the site once BOTH `title` and `category` are filled in.
 * • `category`: one of 'html' | 'css' | 'javascript' | 'react', or a list for several,
 *   e.g. ['html', 'css', 'javascript'] — the project then shows under each of those filters.
 * • `featured: true` shows the project as a large showcase (keep 2–3 featured).
 * • `order` controls the order in lists (1 = first).
 * • `slug` becomes the URL: /projects/<slug>. Lowercase letters, numbers and hyphens only.
 *   Changing a slug changes the URL.
 * • Images: put files in /public/images/projects/<slug>/ and write paths like
 *   '/images/projects/<slug>/cover.webp'. Empty = designed placeholder.
 * • Links: `live` / `github` buttons only render when the URL is filled in.
 * • Lists (`tech`, `features`, `screenshots`): an empty list hides that section.
 *
 * TO ADD A 9TH PROJECT: copy one object, give it a new unique slug, fill it in. No other file changes.
 * ────────────────────────────────────────────────────────────────────────────
 */

export const projectCategories = [
  { id: 'all', label: 'All' },
  { id: 'html', label: 'HTML' },
  { id: 'css', label: 'CSS' },
  { id: 'javascript', label: 'JavaScript' },
  { id: 'react', label: 'React' },
];

export const projects = [
  // ── 01 ──────────────────────────────────────────────────────────────────
  {
    slug: 'nexora-store',
    title: 'Nexora Store',
    category: 'react',
    featured: true,
    order: 1,
    year: '2026',
    tagline: 'An electronics e-commerce practice project.',
    summary: 'An electronics e-commerce store, built solo as a practice project with React and CSS animations.',
    objective: 'Practise building an e-commerce front end in React for an electronics store.',
    designApproach: 'TODO: how you approached the design (layout, colours, animation).',
    process: 'Built solo with React components and CSS animations, then deployed on Netlify.',
    role: 'Solo project: design and development',
    tech: ['React', 'CSS Animations'],
    features: [
      // 'TODO: e.g. Product listing with categories',
    ],
    cover: '/images/projects/nexora-store/cover.webp',
    coverAlt: 'Nexora Store home page',
    screenshots: [
      { src: '/images/projects/nexora-store/shot-1.webp', alt: 'Home page' },
      { src: '/images/projects/nexora-store/shot-2.webp', alt: 'Product page' },
      { src: '/images/projects/nexora-store/shot-3.webp', alt: 'Cart page' },
    ],
    links: {
      live: 'https://preeminent-gnome-844ae4.netlify.app/',
      github: 'https://github.com/fawad-cs/Nexora',
    },
    accent: '#8b5cf6',
  },

  // ── 02 ──────────────────────────────────────────────────────────────────
  {
    slug: 'nebulon',
    title: 'NEBULON',
    category: 'react',
    featured: true,
    order: 2,
    year: '2026',
    tagline: 'A 3D space experience for the web.',
    summary: 'A 3D space experience, built solo in React with Three.js, GSAP and Motion.',
    objective: 'Build an immersive 3D space experience for the web with React and Three.js.',
    designApproach: 'A dark, cinematic look: oversized display type, violet gradients and a glowing planet as the focal point.',
    process: 'Built solo with React, using Three.js for the 3D scene and GSAP and Motion for animation, then deployed on Vercel.',
    role: 'Solo project: design and development',
    tech: ['React', 'Three.js', 'GSAP', 'Motion'],
    features: [],
    cover: '/images/projects/nebulon/cover.webp',
    coverAlt: 'NEBULON home screen with a glowing violet planet',
    screenshots: [
      { src: '/images/projects/nebulon/shot-1.webp', alt: 'NEBULON screenshot 1' },
      { src: '/images/projects/nebulon/shot-2.webp', alt: 'NEBULON screenshot 2' },
    ],
    links: {
      live: 'https://nebulon-jade.vercel.app/',
      github: 'https://github.com/fawad-cs/nebulon',
    },
    accent: '#a855f7',
  },

  // ── 03 ──────────────────────────────────────────────────────────────────
  {
    slug: 'cineflix',
    title: 'Cineflix',
    category: 'react',
    featured: true,
    order: 3,
    year: '2026',
    tagline: 'A movie discovery website.',
    summary: 'A movie discovery website built with React.',
    objective: 'Build a movie discovery website in React.',
    designApproach: 'TODO: how you approached the design.',
    process: 'Built with React and deployed on Netlify.',
    role: 'TODO: e.g. Solo project',
    tech: ['React'],
    features: [],
    cover: '/images/projects/cineflix/cover.webp',
    coverAlt: 'Cineflix home page',
    screenshots: [
      { src: '/images/projects/cineflix/shot-1.webp', alt: 'Cineflix screenshot 1' },
      { src: '/images/projects/cineflix/shot-2.webp', alt: 'Cineflix screenshot 2' },
      { src: '/images/projects/cineflix/shot-3.webp', alt: 'Cineflix screenshot 3' },
    ],
    links: {
      live: 'https://precious-puppy-440d71.netlify.app/',
      github: 'https://github.com/fawad-cs/cineflix',
    },
    accent: '#c4b5fd',
  },

  // ── 04 ──────────────────────────────────────────────────────────────────
  {
    slug: 'travel-vista',
    title: 'Travel Vista',
    category: 'react',
    featured: false,
    order: 4,
    year: '2026',
    tagline: 'A travel website.',
    summary: 'A travel website built with React.',
    objective: 'Build a multi-page travel website in React.',
    designApproach: 'TODO: how you approached the design.',
    process: 'Built with React and React Router for navigation between pages, then deployed on Netlify.',
    role: 'TODO: e.g. Solo project',
    tech: ['React', 'Router'],
    features: [],
    cover: '/images/projects/travel-vista/cover.webp',
    coverAlt: 'Travel Vista home page',
    screenshots: [
      { src: '/images/projects/travel-vista/shot-1.webp', alt: 'Travel Vista screenshot 1' },
      { src: '/images/projects/travel-vista/shot-2.webp', alt: 'Travel Vista screenshot 2' },
      { src: '/images/projects/travel-vista/shot-3.webp', alt: 'Travel Vista screenshot 3' },
    ],
    links: {
      live: 'https://rad-taffy-347b15.netlify.app/',
      github: 'https://github.com/fawad-cs/travel-vista',
    },
    accent: '#8b5cf6',
  },

  // ── 05 ──────────────────────────────────────────────────────────────────
  {
    slug: 'savora',
    title: 'SAVORA',
    category: ['html', 'css', 'javascript'],
    featured: false,
    order: 5,
    year: '2026',
    tagline: 'A 3D restaurant website built with HTML, CSS and JavaScript.',
    summary: 'A restaurant website for a fire-led kitchen, with real-time 3D food you can explore. Built with HTML, CSS and JavaScript.',
    objective: 'Build a premium restaurant website with real-time 3D food, using plain HTML, CSS and JavaScript.',
    designApproach: 'TODO: how you approached the design.',
    process: 'Built solo with HTML, CSS and JavaScript, then deployed on Vercel.',
    role: 'Solo project: design and development',
    tech: ['HTML', 'CSS', 'JavaScript'],
    features: [
      'Six-layer burger breakdown',
      'Interactive 3D plate viewer',
      'Chef\'s selection and signature dishes',
      'Reservations section',
    ],
    cover: '/images/projects/savora/cover.webp',
    coverAlt: 'SAVORA home page',
    screenshots: [
      { src: '/images/projects/savora/shot-1.webp', alt: 'Six-layer burger breakdown' },
      { src: '/images/projects/savora/shot-2.webp', alt: 'Interactive 3D plate viewer' },
      { src: '/images/projects/savora/shot-3.webp', alt: 'Reservations section' },
    ],
    links: {
      live: 'https://savora-six-gray.vercel.app/',
      github: 'https://github.com/fawad-cs/savora',
    },
    accent: '#8b5cf6',
  },

  // ── 06 ──────────────────────────────────────────────────────────────────
  {
    slug: 'aurix',
    title: 'AURIX',
    category: ['html', 'css', 'javascript'],
    featured: false,
    order: 6,
    year: '2026',
    tagline: 'A concept sports car website with a real-time 3D studio.',
    summary: 'A website for concept sports cars, where you can explore the collection and view the Vanta GT in a real-time 3D studio. Built with HTML, CSS and JavaScript.',
    objective: 'Build a premium concept car website with a real-time 3D car viewer, using plain HTML, CSS and JavaScript.',
    designApproach: 'TODO: how you approached the design.',
    process: 'Built solo with HTML, CSS and JavaScript, then deployed on Vercel.',
    role: 'Solo project: design and development',
    tech: ['HTML', 'CSS', 'JavaScript'],
    features: [
      'Real-time 3D car viewer in the browser',
      'Performance highlights section',
      'Collection of six concept cars',
      'Design and engineering section',
    ],
    cover: '/images/projects/aurix/cover.webp',
    coverAlt: 'AURIX home page with the Vanta GT',
    screenshots: [
      { src: '/images/projects/aurix/shot-1.webp', alt: 'Real-time 3D studio' },
      { src: '/images/projects/aurix/shot-2.webp', alt: 'The collection of concept cars' },
      { src: '/images/projects/aurix/shot-3.webp', alt: 'Design and engineering section' },
    ],
    links: {
      live: 'https://aurix-jade-omega.vercel.app/',
      github: 'https://github.com/fawad-cs/aurix',
    },
    accent: '#a855f7',
  },

  // ── 07 ──────────────────────────────────────────────────────────────────
  {
    slug: 'password-generator',
    title: 'Random Password Generator',
    category: ['html', 'css', 'javascript'],
    featured: false,
    order: 7,
    year: '2026',
    tagline: 'Generate a random password in one click.',
    summary: 'A small web tool that creates a random password with a single click. Built with HTML, CSS and JavaScript.',
    objective: 'Build a simple tool that creates a random password with one click.',
    designApproach: 'TODO: how you approached the design.',
    process: 'Built solo with HTML, CSS and JavaScript, then deployed on Vercel.',
    role: 'Solo project: design and development',
    tech: ['HTML', 'CSS', 'JavaScript'],
    features: ['Random password in one click'],
    cover: '/images/projects/password-generator/cover.webp',
    coverAlt: 'Random Password Generator with a generated password',
    screenshots: [],
    links: {
      live: 'https://random-password-generator-cyan-delta.vercel.app/',
      github: 'TODO: GitHub link',
    },
    accent: '#c4b5fd',
  },

  // ── 08 ──────────────────────────────────────────────────────────────────
  {
    slug: 'text-to-speech',
    title: 'Text to Speech Converter',
    category: ['html', 'css', 'javascript'],
    featured: false,
    order: 8,
    year: '2026',
    tagline: 'Type any text and listen to it read aloud.',
    summary: 'A small web tool that turns written text into speech in the browser. Built with HTML, CSS and JavaScript.',
    objective: 'Build a simple tool that reads text aloud in the browser.',
    designApproach: 'TODO: how you approached the design.',
    process: 'Built solo with HTML, CSS and JavaScript, then deployed on Vercel.',
    role: 'Solo project: design and development',
    tech: ['HTML', 'CSS', 'JavaScript'],
    features: ['Reads typed text aloud with one click'],
    cover: '/images/projects/text-to-speech/cover.webp',
    coverAlt: 'Text to Speech Converter with text ready to play',
    screenshots: [],
    links: {
      live: 'https://text-to-voice-converter-self.vercel.app/',
      github: 'https://github.com/fawad-cs/text-to-voice-converter',
    },
    accent: '#a855f7',
  },
];