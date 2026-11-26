import { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { MathUtils } from 'three';
import SceneCanvas from '../canvas/SceneCanvas';
import { CompiledRender } from '../canvas/CompiledRender';
import { Orb } from '../objects/Orb';
import { PointField } from '../objects/PointField';

const DUST = [12, 8, 8];

/**
 * About page: an abstract violet energy form — a slowly morphing orb inside a wireframe shell,
 * circled by a thin ring — drifting on the right, tilting toward the pointer.
 */
export default function AboutScene({ budget, reduced, active }) {
  return (
    <SceneCanvas budget={budget} reduced={reduced} active={active} camera={{ position: [0, 0, 7], fov: 35 }}>
      <Form reduced={reduced} budget={budget} />
      <CompiledRender />
    </SceneCanvas>
  );
}

function Form({ reduced, budget }) {
  const { size } = useThree();
  const group = useRef(null);
  const shell = useRef(null);
  const ring = useRef(null);
  const narrow = size.width < 1024;
  const pos = narrow ? [0.6, 1.1, -1] : [2.55, 0.1, 0];

  useFrame((state, delta) => {
    if (reduced) return;
    const dt = Math.min(delta, 0.1);
    const t = state.clock.elapsedTime;
    if (group.current) {
      group.current.position.y = pos[1] + Math.sin(t * 0.6) * 0.12;
      group.current.rotation.y = MathUtils.damp(group.current.rotation.y, state.pointer.x * 0.4, 2, dt);
      group.current.rotation.x = MathUtils.damp(group.current.rotation.x, -state.pointer.y * 0.25, 2, dt);
    }
    if (shell.current) shell.current.rotation.y += dt * 0.12;
    if (ring.current) ring.current.rotation.z += dt * 0.25;
  });

  return (
    <>
      <PointField count={Math.round(budget.particles / 5)} box={DUST} size={0.5} drift={reduced ? 0 : 0.08} opacity={0.5} seed={41} animate={!reduced} />
      <group ref={group} position={pos} scale={narrow ? 0.7 : 1}>
        <Orb radius={1.15} detail={narrow ? 32 : 56} amp={0.22} freq={1.3} animate={!reduced} />
        <mesh ref={shell} scale={1.55}>
          <icosahedronGeometry args={[1, 1]} />
          <meshBasicMaterial color="#8b5cf6" wireframe transparent opacity={0.22} />
        </mesh>
        <mesh ref={ring} rotation={[Math.PI / 2.3, 0.2, 0]}>
          <torusGeometry args={[2.05, 0.006, 6, 160]} />
          <meshBasicMaterial color="#c4b5fd" transparent opacity={0.55} />
        </mesh>
        <mesh rotation={[Math.PI / 2.3, 0.2, 0]} position={[2.05, 0, 0]}>
          <sphereGeometry args={[0.05, 12, 12]} />
          <meshBasicMaterial color="#a855f7" />
        </mesh>
      </group>
    </>
  );
}
