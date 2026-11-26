import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { AdditiveBlending, BufferAttribute, BufferGeometry, Color } from 'three';
import { pointsFragment, pointsVertex } from '../shaders/points.glsl';

/** Deterministic pseudo-random generator, so the sky looks the same on every visit. */
function seeded(seed) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

/**
 * Points in a spherical shell (`shell`: stars) or a box (`box`: floating dust).
 * GPU-animated: twinkle for stars, slow drift for dust. One draw call each.
 */
export function PointField({
  count = 1000,
  shell, // [innerRadius, outerRadius]
  box, // [width, height, depth]
  size = 1,
  drift = 0,
  opacity = 1,
  colorA = '#f4f2fa',
  colorB = '#c4b5fd',
  seed = 7,
  animate = true,
}) {
  const material = useRef(null);
  const gl = useThree((s) => s.gl);

  const geometry = useMemo(() => {
    const rand = seeded(seed);
    const positions = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const phases = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      if (shell) {
        const r = shell[0] + rand() * (shell[1] - shell[0]);
        const theta = rand() * Math.PI * 2;
        const phi = Math.acos(2 * rand() - 1);
        positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
        positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
        positions[i * 3 + 2] = -Math.abs(r * Math.cos(phi)); // keep stars in front hemisphere of view
      } else {
        positions[i * 3] = (rand() - 0.5) * box[0];
        positions[i * 3 + 1] = (rand() - 0.5) * box[1];
        positions[i * 3 + 2] = (rand() - 0.5) * box[2];
      }
      sizes[i] = rand() > 0.94 ? 2.2 : 0.6 + rand() * 0.9;
      phases[i] = rand();
    }
    const g = new BufferGeometry();
    g.setAttribute('position', new BufferAttribute(positions, 3));
    g.setAttribute('aSize', new BufferAttribute(sizes, 1));
    g.setAttribute('aPhase', new BufferAttribute(phases, 1));
    return g;
  }, [count, shell, box, seed]);

  useEffect(() => () => geometry.dispose(), [geometry]);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPixelRatio: { value: Math.min(window.devicePixelRatio, 2) },
      uDrift: { value: drift },
      uBoxHeight: { value: box ? box[1] : 1 },
      uSize: { value: size },
      uOpacity: { value: opacity },
      uColorA: { value: new Color(colorA) },
      uColorB: { value: new Color(colorB) },
    }),
    [drift, box, size, opacity, colorA, colorB],
  );

  useFrame((_, delta) => {
    if (!material.current) return;
    material.current.uniforms.uPixelRatio.value = gl.getPixelRatio();
    if (animate) material.current.uniforms.uTime.value += Math.min(delta, 0.1);
  });

  return (
    <points geometry={geometry} frustumCulled={false}>
      <shaderMaterial
        ref={material}
        vertexShader={pointsVertex}
        fragmentShader={pointsFragment}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={AdditiveBlending}
      />
    </points>
  );
}
