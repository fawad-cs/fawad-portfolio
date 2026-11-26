import { useEffect, useRef, useState } from 'react';
import { Pause, Play, Plus, RotateCcw, Trash2 } from 'lucide-react';
import { Lab } from '@/components/playground/Lab';
import { ControlButton, ControlPanel, ControlRow, Slider } from '@/components/playground/Controls';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { createOrbitSandbox } from './engines/orbitSandbox';
import styles from './experiments.module.css';

/** EXP-05 Orbit Sandbox — click to add a planet in orbit, drag to launch one. */
export default function OrbitSandbox() {
  const canvasRef = useRef(null);
  const engine = useRef(null);
  const reduced = useReducedMotion();
  const [count, setCount] = useState(0);
  const [gravity, setGravity] = useState(1);
  const [trails, setTrails] = useState(true);
  const [paused, setPaused] = useState(reduced);

  useEffect(() => {
    const canvas = canvasRef.current;
    const sandbox = createOrbitSandbox(canvas, { onCount: setCount });
    engine.current = sandbox;
    sandbox.resize();
    const ro = new ResizeObserver(() => sandbox.resize());
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? sandbox.start() : sandbox.stop()));
    io.observe(canvas);
    return () => {
      sandbox.stop();
      ro.disconnect();
      io.disconnect();
      engine.current = null;
    };
  }, []);

  useEffect(() => {
    engine.current?.set({ gravity, trails, paused });
  }, [gravity, trails, paused]);

  const point = (e) => {
    const r = canvasRef.current.getBoundingClientRect();
    return [e.clientX - r.left, e.clientY - r.top];
  };

  const stageProps = {
    onPointerDown: (e) => {
      e.currentTarget.setPointerCapture?.(e.pointerId);
      engine.current?.beginAim(...point(e));
    },
    onPointerMove: (e) => engine.current?.moveAim(...point(e)),
    onPointerUp: () => engine.current?.endAim(),
    onPointerCancel: () => engine.current?.cancelAim(),
  };

  return (
    <Lab
      label={`EXP-05 · Orbit sandbox · ${count} ${count === 1 ? 'planet' : 'planets'}`}
      hint="Click to add a planet · drag to launch one with your own speed"
      stageProps={stageProps}
      stageClassName={styles.crosshair}
      stage={<canvas ref={canvasRef} aria-label={`Gravity simulation with ${count} planets`} role="img" />}
      controls={
        <ControlPanel title="Simulation">
          <Slider label="Gravity" value={gravity} min={0.3} max={3} step={0.1} format={(v) => `${v.toFixed(1)}×`} onChange={setGravity} />
          <ControlRow>
            <ControlButton pressed={trails} onClick={() => setTrails((t) => !t)}>
              Trails
            </ControlButton>
            <ControlButton icon={paused ? Play : Pause} pressed={paused} onClick={() => setPaused((p) => !p)}>
              {paused ? 'Play' : 'Pause'}
            </ControlButton>
          </ControlRow>
          <ControlRow>
            <ControlButton variant="primary" icon={Plus} onClick={() => engine.current?.addRandom()}>
              Add planet
            </ControlButton>
            <ControlButton icon={Trash2} onClick={() => engine.current?.clear()}>
              Clear
            </ControlButton>
            <ControlButton icon={RotateCcw} onClick={() => engine.current?.reseed()}>
              Reset
            </ControlButton>
          </ControlRow>
          <p className={styles.readout} aria-live="polite">
            {count} {count === 1 ? 'planet' : 'planets'} in the system
          </p>
        </ControlPanel>
      }
    />
  );
}
