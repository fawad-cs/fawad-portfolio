import { lazy, useCallback, useEffect, useRef, useState } from 'react';
import { Pause, Play, Rocket } from 'lucide-react';
import { Lab } from '@/components/playground/Lab';
import { ControlButton, ControlPanel, ControlRow, Segmented, Slider } from '@/components/playground/Controls';
import { SceneMount } from '@/components/media/SceneMount';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import styles from './experiments.module.css';

const WarpScene = lazy(() => import('@/three/scenes/WarpScene'));

/**
 * EXP-04 Warp Drive. Hold the stage, the Boost button or the Space bar to accelerate.
 * Controls live in a ref so pressing Boost never re-renders the 3D canvas.
 */
export default function WarpDrive() {
  const reduced = useReducedMotion();
  const initialCruise = reduced ? 0.3 : 1;
  const control = useRef({ cruise: initialCruise, boost: false, paused: reduced, color: 'violet' });
  const [cruise, setCruise] = useState(initialCruise);
  const [paused, setPaused] = useState(reduced);
  const [color, setColor] = useState('violet');
  const [boost, setBoost] = useState(false);
  const [speed, setSpeed] = useState(0);

  const engage = useCallback((on) => {
    control.current.boost = on;
    if (on && control.current.paused) {
      control.current.paused = false;
      setPaused(false);
    }
    setBoost(on);
  }, []);

  useEffect(() => {
    control.current.cruise = cruise;
    control.current.paused = paused;
    control.current.color = color;
  }, [cruise, paused, color]);

  // Space bar = boost (ignored while typing in a field or pressing a button)
  useEffect(() => {
    const isTyping = (e) => e.target instanceof Element && e.target.closest('input, textarea, button, select, a');
    const down = (e) => {
      if (e.code !== 'Space' || isTyping(e)) return;
      e.preventDefault();
      if (!e.repeat) engage(true);
    };
    const up = (e) => {
      if (e.code === 'Space') engage(false);
    };
    window.addEventListener('keydown', down);
    window.addEventListener('keyup', up);
    return () => {
      window.removeEventListener('keydown', down);
      window.removeEventListener('keyup', up);
    };
  }, [engage]);

  const hold = {
    onPointerDown: (e) => {
      e.currentTarget.setPointerCapture?.(e.pointerId);
      engage(true);
    },
    onPointerUp: () => engage(false),
    onPointerCancel: () => engage(false),
    onLostPointerCapture: () => engage(false),
  };

  return (
    <Lab
      label="EXP-04 · Warp drive"
      hint="Hold the stage, the Boost button or the Space bar"
      stageClassName={styles.warpStage}
      stageProps={hold}
      stage={
        <>
          <SceneMount scene={WarpScene} poster="deep" control={control} onSpeed={setSpeed} />
          <span className={`${styles.flash} ${boost ? styles.flashOn : ''}`} aria-hidden="true" />
          <span className={styles.speedo} aria-hidden="true">
            WARP {speed.toFixed(1)}
          </span>
          <p className="sr-only" aria-live="polite">
            {boost ? 'Boost engaged' : paused ? 'Paused' : 'Cruising'}
          </p>
        </>
      }
      controls={
        <ControlPanel title="Flight controls">
          <ControlButton
            variant="primary"
            icon={Rocket}
            aria-pressed={boost}
            onPointerDown={(e) => {
              e.currentTarget.setPointerCapture?.(e.pointerId);
              engage(true);
            }}
            onPointerUp={() => engage(false)}
            onPointerCancel={() => engage(false)}
            onKeyDown={(e) => {
              if ((e.key === 'Enter' || e.key === ' ') && !e.repeat) {
                e.preventDefault();
                engage(true);
              }
            }}
            onKeyUp={(e) => {
              if (e.key === 'Enter' || e.key === ' ') engage(false);
            }}
          >
            Hold to boost
          </ControlButton>
          <Slider label="Cruise speed" value={cruise} min={0} max={3} step={0.1} format={(v) => v.toFixed(1)} onChange={setCruise} />
          <Segmented
            label="Starlight"
            value={color}
            onChange={setColor}
            options={[
              { id: 'violet', label: 'Violet', swatch: '#a855f7' },
              { id: 'ice', label: 'Ice', swatch: '#c4b5fd' },
              { id: 'ember', label: 'Ember', swatch: '#f472b6' },
            ]}
          />
          <ControlRow>
            <ControlButton icon={paused ? Play : Pause} pressed={paused} onClick={() => setPaused((p) => !p)}>
              {paused ? 'Engines on' : 'Stop engines'}
            </ControlButton>
          </ControlRow>
          <p className={styles.readout}>Current speed: warp {speed.toFixed(1)}</p>
        </ControlPanel>
      }
    />
  );
}
