/**
 * NAVIGATION — page list used by the navbar, fullscreen menu, mobile menu and footer.
 * `log` is the Mission Log chapter number shown in labels (e.g. "LOG 03 / PROJECTS").
 */
export const navigation = [
  { id: 'home', label: 'Home', path: '/', log: '01' },
  { id: 'about', label: 'About', path: '/about', log: '02' },
  { id: 'projects', label: 'Work', path: '/projects', log: '03' },
  { id: 'skills', label: 'Skills', path: '/skills', log: '05' },
  { id: 'journey', label: 'Journey', path: '/journey', log: '06' },
  { id: 'services', label: 'Services', path: '/services', log: '07' },
  { id: 'achievements', label: 'Achievements', path: '/achievements', log: '08' },
  { id: 'journal', label: 'Journal', path: '/journal', log: '09' },
  { id: 'playground', label: 'Playground', path: '/playground', log: '11' },
  { id: 'contact', label: 'Contact', path: '/contact', log: '10' },
];

/** Shown directly in the desktop navbar; the rest live in the fullscreen menu. */
export const primaryNavIds = ['home', 'about', 'projects', 'skills', 'journey', 'journal', 'playground'];

/** Mission Log labels for routes that are not in the menu. */
export const extraLogs = {
  projectDetail: '04',
  experiment: '11',
  notFound: '404',
};

export const getNavItem = (id) => navigation.find((item) => item.id === id);
