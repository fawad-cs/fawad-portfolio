import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { AdditiveBlending, Color, Vector2 } from 'three';
import { nebulaFragment, nebulaVertex } from '../shaders/nebula.glsl';

/** Large soft violet cloud behind the astronaut. */
export function Nebula({ position = [0, 0, -18], scale = [70, 40, 1], center = [0.68, 0.52], opacity = 0.55, animate = true }) {
  const material = useRef(null);
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uDeep: { value: new Color('#3b1d8f') },
      uNeon: { value: new Color('#a855f7') },
      uCenter: { value: new Vector2(...center) },
      uOpacity: { value: opacity },
    }),
    [center, opacity],
  );

  useFrame((_, delta) => {
    if (animate && material.current) material.current.uniforms.uTime.value += Math.min(delta, 0.1);
  });

  return (
    <mesh position={position} scale={scale} frustumCulled={false}>
      <planeGeometry args={[1, 1]} />
      <shaderMaterial
        ref={material}
        vertexShader={nebulaVertex}
        fragmentShader={nebulaFragment}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={AdditiveBlending}
      />
    </mesh>
  );
}
