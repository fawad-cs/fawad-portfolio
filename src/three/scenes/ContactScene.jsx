import { useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { AdditiveBlending, MathUtils } from 'three';
import SceneCanvas from '../canvas/SceneCanvas';
import { CompiledRender } from '../canvas/CompiledRender';
import { Orb } from '../objects/Orb';
import { PointField } from '../objects/PointField';

const STARS = [14, 50];
const RINGS = 4;

/**
 * Contact page: a transmission beacon — a glowing core sending out expanding signal rings.
 * `status` from the form changes the rhythm: 'sending' pulses fast, 'success' flares once.
 */
export default function ContactScene({ budget, reduced, active, status = 'idle' }) {
  return (
    <SceneCanvas budget={budget} reduced={reduced} active={active} camera={{ position: [0, 0, 8], fov: 35 }}>
      <Beacon reduced={reduced} status={status} budget={budget} />
      <CompiledRender />
    </SceneCanvas>
  );
}

function Beacon({ reduced, status, budget }) {
  const { size } = useThree();
  const narrow = size.width < 1024;
  const group = useRef(null);
  const rings = useRef([]);
  const speed = useRef(1);
  const offsets = useMemo(() => Array.from({ length: RINGS }, (_, i) => i / RINGS), []);
  const phase = useRef(0);

  useFrame((state, delta) => {
    if (reduced) return;
    const dt = Math.min(delta, 0.1);
    const target = status === 'sending' ? 3.2 : status === 'success' ? 1.8 : 1;
    speed.current = MathUtils.damp(speed.current, target, 3, dt);
    phase.current += dt * 0.28 * speed.current;

    rings.current.forEach((ring, i) => {
      if (!ring) return;
      const p = (phase.current + offsets[i]) % 1;
      const s = 0.9 + p * 3.4;
      ring.scale.set(s, s, s);
      ring.material.opacity = (1 - p) * 0.6;
    });

    if (group.current) {
      group.current.rotation.y = MathUtils.damp(group.current.rotation.y, state.pointer.x * 0.35, 2, dt);
      group.current.rotation.x = MathUtils.damp(group.current.rotation.x, 0.5 - state.pointer.y * 0.2, 2, dt);
    }
  });

  return (
    <>
      <PointField count={budget.stars / 2} shell={STARS} size={1} seed={29} animate={!reduced} />
      <group ref={group} position={narrow ? [0, 1.3, -2] : [2.75, 0, 0]} rotation={[0.5, 0, 0]} scale={narrow ? 0.75 : 1}>
        <Orb radius={0.7} detail={40} amp={0.1} freq={2.2} glow={1.3} speedRef={speed} animate={!reduced} />
        {offsets.map((o, i) => (
          <mesh
            key={o}
            ref={(el) => {
              rings.current[i] = el;
            }}
            rotation={[Math.PI / 2, 0, 0]}
            scale={0.9 + o * 3.4}
          >
            <torusGeometry args={[1, 0.012, 6, 120]} />
            <meshBasicMaterial color="#a855f7" transparent opacity={(1 - o) * 0.6} blending={AdditiveBlending} depthWrite={false} />
          </mesh>
        ))}
        {/* receiving dish arm */}
        <mesh position={[0, -1.25, 0]}>
          <cylinderGeometry args={[0.02, 0.06, 1.1, 12]} />
          <meshBasicMaterial color="#4b4560" />
        </mesh>
      </group>
    </>
  );
}
