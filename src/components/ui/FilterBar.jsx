import { motion } from 'motion/react';
import { useSound } from '@/context/SoundContext';
import { BEZIER } from '@/animations/presets';
import { cn } from '@/utils/cn';
import styles from './FilterBar.module.css';

/**
 * Pill filters with a sliding highlight.
 * options: [{ id, label, count? }] · value: active id · onChange(id)
 * Uses aria-pressed buttons inside a labelled group (works with keyboard and screen readers).
 */
export function FilterBar({ options, value, onChange, label = 'Filter', layoutId = 'filter-pill', className }) {
  const { play } = useSound();
  return (
    <div role="group" aria-label={label} className={cn(styles.bar, className)}>
      {options.map((o) => {
        const active = o.id === value;
        return (
          <button
            key={o.id}
            type="button"
            className={cn(styles.chip, active && styles.active)}
            aria-pressed={active}
            onClick={() => {
              play('click');
              onChange(o.id);
            }}
            data-cursor="hover"
          >
            {active && (
              <motion.span layoutId={layoutId} className={styles.pill} transition={{ duration: 0.5, ease: BEZIER.outExpo }} />
            )}
            <span className={styles.text}>{o.label}</span>
            {typeof o.count === 'number' && <span className={styles.count}>{o.count}</span>}
          </button>
        );
      })}
    </div>
  );
}
