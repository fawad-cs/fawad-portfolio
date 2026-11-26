import { lazy, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { Lab } from '@/components/playground/Lab';
import { ControlButton, ControlPanel, ControlRow, Segmented, Slider } from '@/components/playground/Controls';
import { SceneMount } from '@/components/media/SceneMount';
import { useReducedMotion } from '@/hooks/useReducedMotion';

const OrbLabScene = lazy(() => import('@/three/scenes/OrbLabScene'));

const DEFAULTS = { amp: 0.22, freq: 1.4, speed: 1, glow: 1, palette: 'violet', wire: true };

/** EXP-02 Energy Orb — a GLSL noise orb shaped live with sliders. */
export default function OrbLab() {
  const reduced = useReducedMotion();
  const [params, setParams] = useState(() => ({ ...DEFAULTS, speed: reduced ? 0 : DEFAULTS.speed }));
  const set = (key) => (value) => setParams((p) => ({ ...p, [key]: value }));

  return (
    <Lab
      label="EXP-02 · Energy orb"
      hint="Drag to rotate · shape it with the controls"
      stage={<SceneMount scene={OrbLabScene} poster="violet" params={params} />}
      controls={
        <ControlPanel title="Orb controls">
          <Slider label="Surface noise" value={params.amp} min={0} max={0.6} step={0.01} format={(v) => v.toFixed(2)} onChange={set('amp')} />
          <Slider label="Noise detail" value={params.freq} min={0.5} max={4} step={0.1} format={(v) => v.toFixed(1)} onChange={set('freq')} />
          <Slider label="Speed" value={params.speed} min={0} max={3} step={0.1} format={(v) => (v === 0 ? 'paused' : `${v.toFixed(1)}×`)} onChange={set('speed')} />
          <Slider label="Rim glow" value={params.glow} min={0} max={2.5} step={0.1} format={(v) => v.toFixed(1)} onChange={set('glow')} />
          <Segmented
            label="Palette"
            value={params.palette}
            onChange={set('palette')}
            options={[
              { id: 'violet', label: 'Violet', swatch: '#8b5cf6' },
              { id: 'ultraviolet', label: 'Ultraviolet', swatch: '#c026d3' },
              { id: 'ghost', label: 'Ghost', swatch: '#c4b5fd' },
            ]}
          />
          <ControlRow>
            <ControlButton pressed={params.wire} onClick={() => set('wire')(!params.wire)}>
              Wire shell
            </ControlButton>
            <ControlButton icon={RotateCcw} onClick={() => setParams(DEFAULTS)}>
              Reset
            </ControlButton>
          </ControlRow>
        </ControlPanel>
      }
    />
  );
}
