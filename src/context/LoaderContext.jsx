import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { siteConfig } from '@/config/site.config';

/**
 * Intro loader state.
 * - showLoader: true on the first visit of a browser session (never on later navigations).
 * - introDone:  false until the loader has left the screen → hero animations wait for this.
 * - sceneReady: the hero's 3D scene has rendered its first frame (the loader waits for it on "/").
 */

const SESSION_KEY = 'fawad:intro-seen';
const LoaderContext = createContext(null);

function shouldShowLoader() {
  if (!siteConfig.features.loader) return false;
  try {
    return window.sessionStorage.getItem(SESSION_KEY) !== '1';
  } catch {
    return true;
  }
}

export function LoaderProvider({ children }) {
  const [showLoader] = useState(shouldShowLoader);
  const [introDone, setIntroDone] = useState(() => !showLoader);
  const [sceneReady, setSceneReady] = useState(false);

  const finishIntro = useCallback(() => {
    try {
      window.sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      /* ignore */
    }
    setIntroDone(true);
  }, []);

  const markSceneReady = useCallback(() => setSceneReady(true), []);

  const value = useMemo(
    () => ({ showLoader, introDone, finishIntro, sceneReady, markSceneReady }),
    [showLoader, introDone, finishIntro, sceneReady, markSceneReady],
  );
  return <LoaderContext.Provider value={value}>{children}</LoaderContext.Provider>;
}

export function useLoader() {
  const ctx = useContext(LoaderContext);
  if (!ctx) throw new Error('useLoader must be used inside <LoaderProvider>');
  return ctx;
}
