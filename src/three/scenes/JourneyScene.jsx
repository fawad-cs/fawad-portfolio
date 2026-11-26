import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { AdditiveBlending, BufferAttribute, BufferGeometry, CatmullRomCurve3, Color, MathUtils, Vector3 } from 'three';
import SceneCanvas from '../canvas/SceneCanvas';
import { CompiledRender } from '../canvas/CompiledRender';
import { warpFragment, warpVertex } from '../shaders/warp.glsl';

const DEPTH = 60;

/**
 * Journey page background (fixed): a warp tunnel of stars streaming toward the viewer and a
 * glowing trajectory line winding into the distance. Scrolling speeds the warp up.
 */
export default function JourneyScene({ budget, reduced, active }) {
  return (
    <SceneCanvas budget={budget} reduced={reduced} active={active} camera={{ position: [0, 0, 6], fov: 60 }}>
      <Tunnel reduced={reduced} count={Math.round(budget.particles * 0.9)} />
      <Trajectory />
      <CompiledRender />
    </SceneCanvas>
  );
}

function Tunnel({ reduced, count }) {
  const material = useRef(null);
  const gl = useThree((s) => s.gl);
  const lastScroll = useRef(0);
  const speed = useRef(0);

  const geometry = useMemo(() => {
    let s = 17;
    const rand = () => {
      s = (s * 16807) % 2147483647;
      return (s - 1) / 2147483646;
    };
    const pos = new Float32Array(count * 3);
    const seed = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      const angle = rand() * Math.PI * 2;
      const radius = 2.5 + rand() * 7;
      pos[i * 3] = Math.cos(angle) * radius;
      pos[i * 3 + 1] = Math.sin(angle) * radius;
      pos[i * 3 + 2] = -rand() * DEPTH;
      seed[i] = rand();
    }
    const g = new BufferGeometry();
    g.setAttribute('position', new BufferAttribute(pos, 3));
    g.setAttribute('aSeed', new BufferAttribute(seed, 1));
    return g;
  }, [count]);
  useEffect(() => () => geometry.dispose(), [geometry]);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uDepth: { value: DEPTH },
      uPixelRatio: { value: 1 },
      uSpeed: { value: 0 },
      uColorA: { value: new Color('#f4f2fa') },
      uColorB: { value: new Color('#a855f7') },
    }),
    [],
  );

  useFrame((_, delta) => {
    const m = material.current;
    if (!m) return;
    m.uniforms.uPixelRatio.value = gl.getPixelRatio();
    if (reduced) return;
    const dt = Math.min(delta, 0.1);
    // scroll velocity (px per frame) → warp speed
    const y = window.scrollY;
    const v = Math.min(Math.abs(y - lastScroll.current) / 40, 4);
    lastScroll.current = y;
    speed.current = MathUtils.damp(speed.current, v, 3, dt);
    m.uniforms.uSpeed.value = speed.current;
    m.uniforms.uTime.value += dt * (2.2 + speed.current * 14);
  });

  return (
    <points geometry={geometry} frustumCulled={false}>
      <shaderMaterial
        ref={material}
        vertexShader={warpVertex}
        fragmentShader={warpFragment}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={AdditiveBlending}
      />
    </points>
  );
}

function Trajectory() {
  const geometry = useMemo(() => {
    const curve = new CatmullRomCurve3([
      new Vector3(-3.2, -2.4, 2),
      new Vector3(-1.2, -1.2, -6),
      new Vector3(1.6, -0.2, -16),
      new Vector3(-0.8, 0.8, -28),
      new Vector3(1.2, 1.4, -44),
    ]);
    const points = curve.getPoints(220);
    const g = new BufferGeometry().setFromPoints(points);
    return g;
  }, []);
  useEffect(() => () => geometry.dispose(), [geometry]);

  return (
    <line geometry={geometry} frustumCulled={false}>
      <lineBasicMaterial color="#8b5cf6" transparent opacity={0.55} />
    </line>
  );
}
