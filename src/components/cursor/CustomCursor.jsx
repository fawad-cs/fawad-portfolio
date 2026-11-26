import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router';
import { siteConfig } from '@/config/site.config';
import { useMediaQuery, MEDIA } from '@/hooks/useMediaQuery';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import styles from './CustomCursor.module.css';

const INTERACTIVE = 'a, button, [role="button"], [data-cursor], label, summary, select';
const TEXT_INPUT = 'input, textarea, [contenteditable="true"]';

/**
 * Desktop cursor: a neon dot that follows instantly and a ring that trails with easing.
 * The ring grows over interactive elements; `data-cursor-label="View"` shows a word inside it.
 * Never rendered on touch devices or with reduced motion. Text fields keep the native caret.
 */
export function CustomCursor() {
  const finePointer = useMediaQuery(MEDIA.finePointer);
  const reduced = useReducedMotion();
  const enabled = siteConfig.features.customCursor && finePointer && !reduced;
  if (!enabled) return null;
  return <CursorLayer />;
}

function CursorLayer() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const { pathname } = useLocation();
  const [state, setState] = useState({ hover: false, label: '', hidden: true, text: false, down: false });
  const [lastPath, setLastPath] = useState(pathname);

  // New page under a still pointer: drop the previous hover state / label ("View", "Read"…)
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setState((s) => ({ ...s, hover: false, label: '', down: false }));
  }

  useEffect(() => {
    document.documentElement.classList.add('has-custom-cursor');

    const pos = { x: -100, y: -100 };
    const ring = { x: -100, y: -100 };
    let raf = 0;

    const loop = () => {
      ring.x += (pos.x - ring.x) * 0.18;
      ring.y += (pos.y - ring.y) * 0.18;
      if (dotRef.current) dotRef.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      if (ringRef.current) ringRef.current.style.transform = `translate3d(${ring.x}px, ${ring.y}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const onMove = (e) => {
      pos.x = e.clientX;
      pos.y = e.clientY;
      const target = e.target instanceof Element ? e.target : null;
      const interactive = target?.closest(INTERACTIVE);
      const text = Boolean(target?.closest(TEXT_INPUT));
      const label = interactive?.getAttribute?.('data-cursor-label') ?? '';
      setState((s) =>
        s.hover === Boolean(interactive) && s.label === label && !s.hidden && s.text === text
          ? s
          : { ...s, hover: Boolean(interactive), label, hidden: false, text },
      );
    };
    const onLeave = () => setState((s) => ({ ...s, hidden: true }));
    const onDown = () => setState((s) => ({ ...s, down: true }));
    const onUp = () => setState((s) => ({ ...s, down: false }));

    window.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    window.addEventListener('pointerdown', onDown);
    window.addEventListener('pointerup', onUp);

    return () => {
      cancelAnimationFrame(raf);
      document.documentElement.classList.remove('has-custom-cursor');
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
    };
  }, []);

  const cls = [
    styles.layer,
    state.hover && styles.hover,
    state.label && styles.labelled,
    state.hidden && styles.hidden,
    state.text && styles.text,
    state.down && styles.down,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={cls} aria-hidden="true">
      <div ref={ringRef} className={styles.ringPos}>
        <div className={styles.ring}>{state.label && <span className={styles.label}>{state.label}</span>}</div>
      </div>
      <div ref={dotRef} className={styles.dotPos}>
        <div className={styles.dot} />
      </div>
    </div>
  );
}
