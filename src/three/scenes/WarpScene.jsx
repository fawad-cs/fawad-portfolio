import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { AdditiveBlending, BufferAttribute, BufferGeometry, Color, MathUtils } from 'three';
import SceneCanvas from '../canvas/SceneCanvas';
import { CompiledRender } from '../canvas/CompiledRender';
import { warpFragment, warpVertex } from '../shaders/warp.glsl';

const DEPTH = 70;

export const WARP_COLORS = {
  violet: ['#f4f2fa', '#a855f7'],
  ice: ['#e0f2fe', '#c4b5fd'],
  ember: ['#fde68a', '#f472b6'],
};

/**
 * Warp Drive lab. `control` is a ref object { cruise, boost, paused, color } updated by the
 * page without re-rendering the canvas; this scene eases its speed toward it every frame and
 * reports the current speed through `onSpeed`.
 */
export default function WarpScene({ budget, active, control, onSpeed }) {
  return (
    <SceneCanvas budget={budget} reduced={false} active={active} camera={{ position: [0, 0, 6], fov: 65 }}>
      <Tunnel count={Math.round(budget.particles * 1.3)} control={control} onSpeed={onSpeed} />
      <CompiledRender />
    </SceneCanvas>
  );
}

function Tunnel({ count, control, onSpeed }) {
  const material = useRef(null);
  const points = useRef(null);
  const speed = useRef(0.6);
  const gl = useThree((st) => st.gl);
  const colorA = useMemo(() => new Color(), []);
  const colorB = useMemo(() => new Color(), []);
  const lastReport = useRef(0);

  const geometry = useMemo(() => {
    let s = 31;
    const rand = () => {
      s = (s * 16807) % 2147483647;
      return (s - 1) / 2147483646;
    };
    const pos = new Float32Array(count * 3);
    const seed = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      const a = rand() * Math.PI * 2;
      const r = 1.6 + rand() * 9;
      pos[i * 3] = Math.cos(a) * r;
      pos[i * 3 + 1] = Math.sin(a) * r;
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
      uColorA: { value: new Color(WARP_COLORS.violet[0]) },
      uColorB: { value: new Color(WARP_COLORS.violet[1]) },
    }),
    [],
  );

  useFrame((state, delta) => {
    const m = material.current;
    if (!m) return;
    const dt = Math.min(delta, 0.1);
    const c = control.current;
    const target = c.paused ? 0 : c.boost ? 9 : c.cruise;
    speed.current = MathUtils.damp(speed.current, target, c.boost ? 1.6 : 2.4, dt);

    const u = m.uniforms;
    u.uPixelRatio.value = gl.getPixelRatio();
    u.uSpeed.value = Math.min(speed.current / 3, 3);
    u.uTime.value += dt * speed.current * 6;
    const [a, b] = WARP_COLORS[c.color] ?? WARP_COLORS.violet;
    u.uColorA.value.lerp(colorA.set(a), dt * 3);
    u.uColorB.value.lerp(colorB.set(b), dt * 3);

    // camera: widen the field of view and roll a little at high speed
    const camera = state.camera;
    const fov = 65 + Math.min(speed.current, 9) * 2.4;
    if (Math.abs(camera.fov - fov) > 0.01) {
      camera.fov = MathUtils.damp(camera.fov, fov, 3, dt);
      camera.updateProjectionMatrix();
    }
    if (points.current) points.current.rotation.z += dt * 0.04 * (1 + speed.current * 0.3);
    camera.position.x = MathUtils.damp(camera.position.x, state.pointer.x * 0.4, 2, dt);
    camera.position.y = MathUtils.damp(camera.position.y, state.pointer.y * 0.3, 2, dt);

    if (state.clock.elapsedTime - lastReport.current > 0.1) {
      lastReport.current = state.clock.elapsedTime;
      onSpeed?.(speed.current);
    }
  });

  return (
    <points ref={points} geometry={geometry} frustumCulled={false}>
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
