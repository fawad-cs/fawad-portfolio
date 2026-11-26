import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { gsap, ScrollTrigger, SplitText, useGSAP } from '@/animations/gsap';
import { Button } from '@/components/ui/Button';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { RoleRotator } from '@/components/text/RoleRotator';
import { profile } from '@/data/profile';
import { useLoader } from '@/context/LoaderContext';
import { useQualityTier } from '@/hooks/useQualityTier';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useInView } from '@/hooks/useInView';
import { preloadHeroScene } from '@/three/preload';
import styles from './Hero.module.css';

const HeroScene = lazy(preloadHeroScene);

function supportsWebGL() {
  try {
    const c = document.createElement('canvas');
    return Boolean(c.getContext('webgl2') || c.getContext('webgl'));
  } catch {
    return false;
  }
}

/**
 * Homepage hero: 3D astronaut + FAWAD headline.
 * Text is always real HTML (readable, indexable); the 3D canvas sits behind it.
 * Entrance waits for the intro loader; scrolling pulls the camera back and lifts the text away.
 */
export function Hero() {
  const [sectionRef, inView] = useInView({ rootMargin: '120px' });
  const contentRef = useRef(null);
  const scrollRef = useRef(0);
  const { introDone, markSceneReady } = useLoader();
  const reduced = useReducedMotion();
  const { tier, budget } = useQualityTier();
  const [webgl] = useState(supportsWebGL);

  // No WebGL → nothing to wait for
  useEffect(() => {
    if (!webgl) markSceneReady();
  }, [webgl, markSceneReady]);

  // Entrance + scroll behaviour
  useGSAP(
    () => {
      const items = gsap.utils.toArray('[data-hero]');
      const name = contentRef.current?.querySelector('[data-hero-name]');

      if (!introDone) {
        gsap.set([...items, name], { autoAlpha: 0 });
        return;
      }
      if (reduced) return;

      const split = SplitText.create(name, { type: 'chars', mask: 'chars' });
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
      tl.from(split.chars, { yPercent: 110, duration: 1.3, stagger: 0.06 }, 0.1).from(
        items,
        { autoAlpha: 0, y: 28, duration: 1.1, stagger: 0.08 },
        0.35,
      );

      // Scroll: lift and dim the text, report progress to the 3D camera
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
        onUpdate: (self) => {
          scrollRef.current = self.progress;
        },
      });
      gsap.to(contentRef.current, {
        yPercent: -14,
        autoAlpha: 0.1,
        ease: 'none',
        scrollTrigger: { trigger: sectionRef.current, start: 'top top', end: 'bottom top', scrub: true },
      });
    },
    { dependencies: [introDone, reduced], scope: sectionRef, revertOnUpdate: true },
  );

  const scrollToIntro = () => document.getElementById('intro')?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });

  return (
    <section ref={sectionRef} className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.backdrop} aria-hidden="true" />

      {webgl && (
        <div className={styles.canvas} aria-hidden="true">
          <Suspense fallback={null}>
            <HeroScene
              budget={budget}
              tier={tier}
              reduced={reduced}
              active={inView}
              revealed={introDone}
              scrollRef={scrollRef}
              onReady={markSceneReady}
            />
          </Suspense>
        </div>
      )}

      <div className={styles.shade} aria-hidden="true" />

      <div ref={contentRef} className={`container ${styles.content}`}>
        <div data-hero>
          <SectionLabel log="01" title="Home" note="Mission brief" />
        </div>
        <div data-hero className={styles.status}>
          <StatusBadge />
        </div>

        <h1 id="hero-title" className={styles.title}>
          <span className={styles.name} data-hero-name>
            {profile.brand}
          </span>
          <span className="sr-only"> — {profile.title}</span>
        </h1>

        <p className={styles.headline} data-hero>
          {profile.headline.before} <span className="serif-accent">{profile.headline.accent}</span>{' '}
          {profile.headline.after}
        </p>

        <div data-hero>
          <RoleRotator roles={profile.roles} className={styles.roles} />
        </div>

        <p className={styles.intro} data-hero>
          {profile.intro}
        </p>

        <div className={styles.ctas} data-hero>
          <Button to="/projects" size="lg" icon={ArrowRight} magnetic>
            Explore My Work
          </Button>
          <Button to="/contact" size="lg" variant="secondary" icon={ArrowUpRight}>
            Let&apos;s Connect
          </Button>
        </div>
      </div>

      <div className={`container ${styles.foot}`} data-hero>
        <button type="button" className={styles.scroll} onClick={scrollToIntro} data-cursor="hover">
          <span className={styles.scrollLine} aria-hidden="true" />
          Scroll to explore
        </button>
        <span className={styles.footMid}>React · JavaScript · Webflow</span>
        <span className={styles.footEnd}>Mission start · 2025</span>
      </div>
    </section>
  );
}
