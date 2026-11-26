import { useEffect, useRef } from 'react';
import { ReactLenis } from 'lenis/react';
import { gsap, ScrollTrigger } from '@/animations/gsap';
import { useReducedMotion } from '@/hooks/useReducedMotion';

/**
 * Lenis smooth scrolling, driven by GSAP's ticker so ScrollTrigger and Lenis share one frame loop.
 * With reduced motion, Lenis is not mounted at all and the browser scrolls natively.
 *
 * Inside components, access Lenis with:  import { useLenis } from 'lenis/react';
 */
export function SmoothScrollProvider({ children }) {
  const reducedMotion = useReducedMotion();
  const lenisRef = useRef(null);

  useEffect(() => {
    if (reducedMotion) return undefined;

    const update = (time) => {
      lenisRef.current?.lenis?.raf(time * 1000);
    };
    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);

    const lenis = lenisRef.current?.lenis;
    const onScroll = () => ScrollTrigger.update();
    lenis?.on('scroll', onScroll);

    return () => {
      gsap.ticker.remove(update);
      lenis?.off('scroll', onScroll);
    };
  }, [reducedMotion]);

  if (reducedMotion) return children;

  return (
    <ReactLenis
      root
      ref={lenisRef}
      autoRaf={false}
      options={{
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // expo out
        smoothWheel: true,
        syncTouch: false, // native touch scrolling on phones feels best
        anchors: true,
      }}
    >
      {children}
    </ReactLenis>
  );
}
