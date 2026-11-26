import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { Color } from 'three';
import SceneCanvas from '../canvas/SceneCanvas';
import { CompiledRender } from '../canvas/CompiledRender';
import { PointField } from '../objects/PointField';
import { orbFragment, orbVertex } from '../shaders/orb.glsl';

const STARS = [14, 50];

export const ORB_PALETTES = {
  violet: { core: '#0b0716', edge: '#8b5cf6', rim: '#e9e3ff' },
  ultraviolet: { core: '#12061f', edge: '#c026d3', rim: '#f5d0fe' },
  ghost: { core: '#0e0c18', edge: '#c4b5fd', rim: '#ffffff' },
};

/**
 * Energy Orb lab. Slider values arrive as `params` and are copied into the shader uniforms
 * every frame — the material is never rebuilt, so changes are instant and the motion is
 * continuous. Drag to rotate (OrbitControls, zoom and pan disabled).
 */
export default function OrbLabScene({ budget, reduced, active, params }) {
  return (
    <SceneCanvas budget={budget} reduced={false} active={active} camera={{ position: [0, 0, 6], fov: 35 }}>
      <PointField count={budget.stars / 2} shell={STARS} size={1} seed={61} animate={!reduced} />
      <LabOrb params={params} />
      <OrbitControls enableZoom={false} enablePan={false} rotateSpeed={0.6} enableDamping dampingFactor={0.08} />
      <CompiledRender />
    </SceneCanvas>
  );
}

function LabOrb({ params }) {
  const material = useRef(null);
  const shell = useRef(null);
  const target = useMemo(() => ({ core: new Color(), edge: new Color(), rim: new Color() }), []);
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uAmp: { value: 0.2 },
      uFreq: { value: 1.4 },
      uGlow: { value: 1 },
      uCore: { value: new Color(ORB_PALETTES.violet.core) },
      uEdge: { value: new Color(ORB_PALETTES.violet.edge) },
      uRim: { value: new Color(ORB_PALETTES.violet.rim) },
    }),
    [],
  );

  useFrame((_, delta) => {
    const m = material.current;
    if (!m) return;
    const dt = Math.min(delta, 0.1);
    const u = m.uniforms;
    const k = Math.min(1, dt * 6); // ease toward slider values
    u.uTime.value += dt * params.speed;
    u.uAmp.value += (params.amp - u.uAmp.value) * k;
    u.uFreq.value += (params.freq - u.uFreq.value) * k;
    u.uGlow.value += (params.glow - u.uGlow.value) * k;
    const p = ORB_PALETTES[params.palette] ?? ORB_PALETTES.violet;
    target.core.set(p.core);
    target.edge.set(p.edge);
    target.rim.set(p.rim);
    u.uCore.value.lerp(target.core, k);
    u.uEdge.value.lerp(target.edge, k);
    u.uRim.value.lerp(target.rim, k);
    if (shell.current) {
      shell.current.visible = params.wire;
      shell.current.rotation.y += dt * 0.15 * Math.max(params.speed, 0.2);
    }
  });

  return (
    <group>
      <mesh>
        <icosahedronGeometry args={[1.15, 64]} />
        <shaderMaterial ref={material} vertexShader={orbVertex} fragmentShader={orbFragment} uniforms={uniforms} />
      </mesh>
      <mesh ref={shell} scale={1.6}>
        <icosahedronGeometry args={[1, 1]} />
        <meshBasicMaterial color="#8b5cf6" wireframe transparent opacity={0.25} />
      </mesh>
    </group>
  );
}
