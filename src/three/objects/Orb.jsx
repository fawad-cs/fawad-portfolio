import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Color } from 'three';
import { orbFragment, orbVertex } from '../shaders/orb.glsl';

/**
 * Noise-displaced glowing orb (see shaders/orb.glsl.js).
 * amp: surface movement (0 = smooth sphere) · speed: animation speed multiplier (ref-friendly)
 */
export function Orb({ radius = 1, detail = 48, amp = 0.18, freq = 1.4, glow = 1, speed = 1, speedRef, animate = true, ...props }) {
  const material = useRef(null);
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uAmp: { value: amp },
      uFreq: { value: freq },
      uGlow: { value: glow },
      uCore: { value: new Color('#0b0716') },
      uEdge: { value: new Color('#8b5cf6') },
      uRim: { value: new Color('#e9e3ff') },
    }),
    [amp, freq, glow],
  );

  useFrame((_, delta) => {
    if (!animate || !material.current) return;
    const s = speedRef?.current ?? speed;
    material.current.uniforms.uTime.value += Math.min(delta, 0.1) * s;
  });

  return (
    <mesh {...props}>
      <icosahedronGeometry args={[radius, detail]} />
      <shaderMaterial ref={material} vertexShader={orbVertex} fragmentShader={orbFragment} uniforms={uniforms} />
    </mesh>
  );
}
