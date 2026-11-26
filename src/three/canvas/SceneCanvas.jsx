import { Suspense, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { PerformanceMonitor } from '@react-three/drei';
import { ACESFilmicToneMapping, SRGBColorSpace } from 'three';

/**
 * The only place a WebGL <Canvas> is created. Every 3D scene renders inside this.
 *
 * - `budget` comes from useQualityTier(): caps pixel ratio and antialiasing per device tier.
 * - `active`  false → rendering pauses completely (scene scrolled off screen).
 * - `reduced` true  → renders on demand only (a still frame), for reduced-motion visitors.
 * - PerformanceMonitor lowers the pixel ratio if the frame rate drops, and raises it again when stable.
 * - Transparent canvas: the CSS backdrop behind it doubles as the loading poster.
 */
export default function SceneCanvas({ budget, active = true, reduced = false, camera, className, children, onCreated }) {
  const [minDpr, maxDpr] = budget.dpr;
  const [dpr, setDpr] = useState(maxDpr);

  return (
    <Canvas
      className={className}
      dpr={[minDpr, dpr]}
      frameloop={reduced ? 'demand' : active ? 'always' : 'never'}
      camera={camera}
      gl={{
        antialias: budget.antialias,
        alpha: true,
        powerPreference: 'high-performance',
        stencil: false,
      }}
      onCreated={(state) => {
        state.gl.toneMapping = ACESFilmicToneMapping;
        state.gl.toneMappingExposure = 1.05;
        state.gl.outputColorSpace = SRGBColorSpace;
        state.gl.setClearColor(0x000000, 0);
        onCreated?.(state);
      }}
      aria-hidden="true"
    >
      <PerformanceMonitor
        onDecline={() => setDpr((d) => Math.max(minDpr, +(d - 0.25).toFixed(2)))}
        onIncline={() => setDpr((d) => Math.min(maxDpr, +(d + 0.25).toFixed(2)))}
      >
        <Suspense fallback={null}>{children}</Suspense>
      </PerformanceMonitor>
    </Canvas>
  );
}
