import { Suspense, useState } from 'react';
import { useInView } from '@/hooks/useInView';
import { useQualityTier } from '@/hooks/useQualityTier';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { cn } from '@/utils/cn';
import styles from './SceneMount.module.css';

function supportsWebGL() {
  try {
    const c = document.createElement('canvas');
    return Boolean(c.getContext('webgl2') || c.getContext('webgl'));
  } catch {
    return false;
  }
}

/**
 * Mounts a lazy-loaded 3D scene with everything a scene needs:
 * quality budget, reduced-motion flag, and `active` (false when scrolled off screen → paused).
 * Without WebGL, or until the scene's code arrives, the CSS `poster` glow is shown instead.
 *
 *   const AboutScene = lazy(() => import('@/three/scenes/AboutScene'));
 *   <SceneMount scene={AboutScene} poster="violet" />
 *
 * Extra props are passed through to the scene.
 */
export function SceneMount({ scene: Scene, poster = 'violet', fixed = false, className, ...sceneProps }) {
  const [ref, inView] = useInView({ rootMargin: '160px' });
  const { tier, budget } = useQualityTier();
  const reduced = useReducedMotion();
  const [webgl] = useState(supportsWebGL);

  return (
    <div ref={ref} className={cn(styles.mount, fixed && styles.fixed, styles[poster], className)} aria-hidden="true">
      {webgl && (
        <Suspense fallback={null}>
          <Scene budget={budget} tier={tier} reduced={reduced} active={inView} {...sceneProps} />
        </Suspense>
      )}
    </div>
  );
}
