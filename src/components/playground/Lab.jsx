import { useEffect, useRef, useState } from 'react';
import { Maximize2, Minimize2 } from 'lucide-react';
import { cn } from '@/utils/cn';
import styles from './Lab.module.css';

/**
 * Standard experiment layout: a framed interactive stage + a controls panel.
 * The stage has HUD corner marks, a hint line and a fullscreen button.
 *
 * <Lab stage={<canvas/>} controls={<ControlPanel>…</ControlPanel>} hint="Move your cursor" />
 * stageProps are spread onto the stage element (pointer handlers etc.).
 */
export function Lab({ stage, controls, hint, label, stageProps = {}, stageClassName }) {
  const stageRef = useRef(null);
  const [full, setFull] = useState(false);
  const [canFull] = useState(() => typeof document !== 'undefined' && Boolean(document.fullscreenEnabled));

  // Keep the button in sync when fullscreen is left with Escape
  useEffect(() => {
    const onChange = () => setFull(document.fullscreenElement === stageRef.current);
    document.addEventListener('fullscreenchange', onChange);
    return () => document.removeEventListener('fullscreenchange', onChange);
  }, []);

  const toggleFull = async () => {
    try {
      if (!document.fullscreenElement) await stageRef.current?.requestFullscreen?.();
      else await document.exitFullscreen();
    } catch {
      /* fullscreen not allowed — ignore */
    }
  };

  return (
    <div className={cn(styles.lab, !controls && styles.solo)}>
      <div
        ref={stageRef}
        className={cn(styles.stage, stageClassName)}
        {...stageProps}
      >
        {stage}
        <span className={`${styles.corner} ${styles.tl}`} aria-hidden="true" />
        <span className={`${styles.corner} ${styles.tr}`} aria-hidden="true" />
        <span className={`${styles.corner} ${styles.bl}`} aria-hidden="true" />
        <span className={`${styles.corner} ${styles.br}`} aria-hidden="true" />
        {label && <span className={styles.label}>{label}</span>}
        {hint && <p className={styles.hint}>{hint}</p>}
        {canFull && (
          <button
            type="button"
            className={styles.full}
            onClick={toggleFull}
            aria-label={full ? 'Exit fullscreen' : 'View fullscreen'}
            data-cursor="hover"
          >
            {full ? <Minimize2 size={16} aria-hidden="true" /> : <Maximize2 size={16} aria-hidden="true" />}
          </button>
        )}
      </div>
      {controls}
    </div>
  );
}
