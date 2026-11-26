import { gsap, ScrollTrigger, useGSAP } from './gsap';
import { DURATION, STAGGER } from './presets';

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function useScrollReveal(scopeRef, { start = 'top 88%', y = 32 } = {}) {
  useGSAP(
    () => {
      if (reducedMotion()) return;
      const items = gsap.utils.toArray('[data-reveal]', scopeRef.current);
      if (items.length === 0) return;

      items.forEach((el) => gsap.set(el, { opacity: 0, y: el.dataset.reveal === 'fade' ? 0 : y }));

      ScrollTrigger.batch(items, {
        start,
        once: true,
        onEnter: (batch) =>
          gsap.to(batch, {
            opacity: 1,
            y: 0,
            duration: DURATION.reveal,
            stagger: STAGGER.items,
            ease: 'expo.out',
            overwrite: true,
          }),
      });
    },
    { scope: scopeRef },
  );
}
