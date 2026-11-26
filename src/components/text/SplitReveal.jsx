import { useRef } from 'react';
import { gsap, SplitText, useGSAP } from '@/animations/gsap';
import { cn } from '@/utils/cn';

/**
 * Headline that reveals line by line, each line rising from behind a mask.
 * Re-splits automatically when fonts load or the width changes (autoSplit).
 *
 * <SplitReveal as="h2" className="display-h2">Building the web, <em className="serif-accent">one experiment</em></SplitReveal>
 *
 * trigger: 'scroll' (default — when it enters the viewport) | 'mount' (immediately, after `delay`)
 * play: set false to hold the animation (e.g. until the intro loader is done)
 */
export function SplitReveal({ as: Tag = 'h2', className, children, trigger = 'scroll', delay = 0, play = true, ...rest }) {
  const ref = useRef(null);

  useGSAP(
    () => {
      if (!play || !ref.current) return;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      const split = SplitText.create(ref.current, {
        type: 'lines',
        mask: 'lines',
        linesClass: 'split-line',
        autoSplit: true,
        aria: 'auto',
        onSplit: (self) =>
          gsap.from(self.lines, {
            yPercent: 110,
            duration: 1.15,
            stagger: 0.08,
            ease: 'expo.out',
            delay,
            ...(trigger === 'scroll' && {
              scrollTrigger: { trigger: ref.current, start: 'top 88%', once: true },
            }),
          }),
      });
      return () => split.revert();
    },
    { dependencies: [play, trigger, delay], scope: ref },
  );

  return (
    <Tag ref={ref} className={cn('split-reveal', className)} style={!play ? { visibility: 'hidden' } : undefined} {...rest}>
      {children}
    </Tag>
  );
}
