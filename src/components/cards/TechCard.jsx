import { useRef } from 'react';
import { TechGlyph } from '@/components/media/TechGlyph';
import { cn } from '@/utils/cn';
import styles from './TechCard.module.css';

/**
 * Technology card with a subtle 3D tilt and a light that follows the pointer (desktop only).
 * `upcoming` renders the dashed "next chapter" style with an Upcoming label.
 */
export function TechCard({ id, name, note, upcoming = false, index }) {
  const ref = useRef(null);

  const onMove = (e) => {
    const el = ref.current;
    if (!el || e.pointerType !== 'mouse') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty('--rx', `${(0.5 - y) * 8}deg`);
    el.style.setProperty('--ry', `${(x - 0.5) * 10}deg`);
    el.style.setProperty('--mx', `${x * 100}%`);
    el.style.setProperty('--my', `${y * 100}%`);
  };
  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
  };

  return (
    <article ref={ref} className={cn(styles.card, upcoming && styles.upcoming)} onPointerMove={onMove} onPointerLeave={onLeave}>
      <div className={styles.inner}>
        <div className={styles.top}>
          <span className={styles.index}>{typeof index === 'number' ? String(index + 1).padStart(2, '0') : ''}</span>
          <span className={upcoming ? styles.next : styles.state}>{upcoming ? 'Upcoming' : 'In use'}</span>
        </div>
        <TechGlyph id={id} size={56} className={styles.glyph} />
        <h3 className={styles.name}>{name}</h3>
        {note && <p className={styles.note}>{note}</p>}
      </div>
    </article>
  );
}
