import { createBrowserRouter } from 'react-router';
import RootLayout from '@/layouts/RootLayout';
import RouteError from '@/pages/RouteError';
import BootFallback from '@/layouts/BootFallback';

/**
 * Routes. Every page is lazy-loaded, so each page's code (and its 3D scene) is a separate file
 * that downloads only when that page is visited.
 */
const page = (importer) => ({
  Component: async () => (await importer()).default,
});

export const router = createBrowserRouter([
  {
    path: '/',
    Component: RootLayout,
    ErrorBoundary: RouteError,
    HydrateFallback: BootFallback,
    children: [
      { index: true, lazy: page(() => import('@/pages/Home')) },
      { path: 'about', lazy: page(() => import('@/pages/About')) },
      { path: 'projects', lazy: page(() => import('@/pages/Projects')) },
      { path: 'projects/:slug', lazy: page(() => import('@/pages/ProjectDetail')) },
      { path: 'skills', lazy: page(() => import('@/pages/Skills')) },
      { path: 'journey', lazy: page(() => import('@/pages/Journey')) },
      { path: 'services', lazy: page(() => import('@/pages/Services')) },
      { path: 'achievements', lazy: page(() => import('@/pages/Achievements')) },
      { path: 'journal', lazy: page(() => import('@/pages/Journal')) },
      { path: 'journal/:slug', lazy: page(() => import('@/pages/JournalArticle')) },
      { path: 'contact', lazy: page(() => import('@/pages/Contact')) },
      { path: 'playground', lazy: page(() => import('@/pages/Playground')) },
      { path: 'playground/:slug', lazy: page(() => import('@/pages/Experiment')) },
      { path: '*', lazy: page(() => import('@/pages/NotFound')) },
    ],
  },
]);
