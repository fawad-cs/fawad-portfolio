import { useEffect, useRef, useState } from 'react';
import { RotateCcw, Waves } from 'lucide-react';
import { Lab } from '@/components/playground/Lab';
import { ControlButton, ControlPanel, ControlRow, Segmented, Slider } from '@/components/playground/Controls';
import { createMagneticField } from './engines/magneticField';

const DEFAULTS = { radius: 150, strength: 1, spacing: 26, mode: 'repel' };
const COMPACT = { ...DEFAULTS, spacing: 30, radius: 170 };

/** Hook: mounts the field on a canvas, keeps it sized, and pauses it off screen. */
function useField(canvasRef, settings) {
  const engine = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const field = createMagneticField(canvas, settings);
    engine.current = field;
    field.resize();

    const ro = new ResizeObserver(() => field.resize());
    ro.observe(canvas);
    const io = new IntersectionObserver(([entry]) => (entry.isIntersecting ? field.start() : field.stop()));
    io.observe(canvas);
    const onVisibility = () => (document.hidden ? field.stop() : field.start());
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      field.stop();
      ro.disconnect();
      io.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      engine.current = null;
    };
    // settings are applied by the effect below; the engine is created once
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [canvasRef]);

  useEffect(() => {
    engine.current?.set(settings);
  }, [settings]);

  return engine;
}

function localPoint(e, el) {
  const r = el.getBoundingClientRect();
  return { x: e.clientX - r.left, y: e.clientY - r.top, inside: e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom };
}

/**
 * EXP-01 Magnetic Field.
 * `compact` → background version (no controls). It listens on the window, so it reacts even
 * when text sits on top of it, and it ignores clicks on links and buttons.
 */
export default function MagneticField({ compact = false }) {
  const canvasRef = useRef(null);
  const [settings, setSettings] = useState(DEFAULTS);
  const engine = useField(canvasRef, compact ? COMPACT : settings);

  // Compact: follow the pointer anywhere over the canvas area
  useEffect(() => {
    if (!compact) return undefined;
    const canvas = canvasRef.current;
    const onMove = (e) => {
      const p = localPoint(e, canvas);
      if (p.inside) engine.current?.setPointer(p.x, p.y);
      else engine.current?.leave();
    };
    const onDown = (e) => {
      if (e.target instanceof Element && e.target.closest('a, button, input, textarea, select')) return;
      const p = localPoint(e, canvas);
      if (p.inside) engine.current?.ripple(p.x, p.y, 5);
    };
    const onLeave = () => engine.current?.leave();
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      document.documentElement.removeEventListener('pointerleave', onLeave);
    };
  }, [compact, engine]);

  if (compact) return <canvas ref={canvasRef} data-fill aria-hidden="true" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} />;

  const update = (key) => (value) => setSettings((s) => ({ ...s, [key]: value }));

  const stageProps = {
    onPointerMove: (e) => {
      const p = localPoint(e, canvasRef.current);
      engine.current?.setPointer(p.x, p.y);
    },
    onPointerDown: (e) => {
      const p = localPoint(e, canvasRef.current);
      engine.current?.setPointer(p.x, p.y);
      engine.current?.ripple(p.x, p.y);
    },
    onPointerLeave: () => engine.current?.leave(),
    onPointerUp: (e) => {
      if (e.pointerType !== 'mouse') engine.current?.leave();
    },
  };

  return (
    <Lab
      label="EXP-01 · Magnetic field"
      hint="Move across the field · click or tap to send a ripple"
      stageProps={stageProps}
      stage={<canvas ref={canvasRef} aria-label="Interactive particle field" role="img" />}
      controls={
        <ControlPanel title="Field controls">
          <Slider label="Reach" value={settings.radius} min={60} max={280} step={5} unit="px" onChange={update('radius')} />
          <Slider label="Force" value={settings.strength} min={0.2} max={2.5} step={0.1} format={(v) => v.toFixed(1)} onChange={update('strength')} />
          <Slider label="Grid spacing" value={settings.spacing} min={16} max={44} step={2} unit="px" onChange={update('spacing')} />
          <Segmented
            label="Pointer"
            value={settings.mode}
            onChange={update('mode')}
            options={[
              { id: 'repel', label: 'Repel' },
              { id: 'attract', label: 'Attract' },
            ]}
          />
          <ControlRow>
            <ControlButton
              variant="primary"
              icon={Waves}
              onClick={() => {
                const { w, h } = engine.current?.size ?? { w: 0, h: 0 };
                engine.current?.ripple(w / 2, h / 2, 9);
              }}
            >
              Shockwave
            </ControlButton>
            <ControlButton
              icon={RotateCcw}
              onClick={() => {
                setSettings(DEFAULTS);
                engine.current?.reset();
              }}
            >
              Reset
            </ControlButton>
          </ControlRow>
        </ControlPanel>
      }
    />
  );
}
