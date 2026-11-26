import { useSound } from '@/context/SoundContext';
import { siteConfig } from '@/config/site.config';
import { cn } from '@/utils/cn';
import styles from './SoundToggle.module.css';

/**
 * Sound on/off. OFF by default. Four animated bars show the state (still when off).
 * `withLabel` adds the mono "SOUND ON/OFF" text.
 */
export function SoundToggle({ withLabel = false, className }) {
  const { enabled, toggle, play } = useSound();
  if (!siteConfig.features.soundToggle) return null;

  const handle = () => {
    toggle();
    // play after enabling: queue so the new state is applied
    if (!enabled) setTimeout(() => play('click'), 30);
  };

  return (
    <button
      type="button"
      className={cn(styles.toggle, enabled && styles.on, withLabel && styles.withLabel, className)}
      onClick={handle}
      aria-pressed={enabled}
      aria-label={withLabel ? undefined : enabled ? 'Turn interface sounds off' : 'Turn interface sounds on'}
      data-cursor="hover"
    >
      <span className={styles.bars} aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
      </span>
      {withLabel && <span className={styles.label}>Sound {enabled ? 'on' : 'off'}</span>}
    </button>
  );
}
