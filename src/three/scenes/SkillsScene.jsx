import { useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { MathUtils } from 'three';
import SceneCanvas from '../canvas/SceneCanvas';
import { CompiledRender } from '../canvas/CompiledRender';
import { Orb } from '../objects/Orb';
import { PointField } from '../objects/PointField';
import { skillCategories } from '@/data/skills';

const STARS = [16, 50];

/**
 * Skills page: a small solar system built from the skills data.
 * Each category is an orbit; each technology is a planet on it. Learned categories glow;
 * Future Learning sits on the outer orbit as hollow, dim wireframe planets.
 */
export default function SkillsScene({ budget, reduced, active }) {
  return (
    <SceneCanvas budget={budget} reduced={reduced} active={active} camera={{ position: [0, 2.2, 9], fov: 35 }}>
      <System reduced={reduced} budget={budget} />
      <CompiledRender />
    </SceneCanvas>
  );
}

function System({ reduced, budget }) {
  const { size } = useThree();
  const root = useRef(null);
  const orbitRefs = useRef([]);
  const narrow = size.width < 1024;

  const orbits = useMemo(
    () =>
      skillCategories.map((cat, i) => ({
        id: cat.id,
        radius: 1.7 + i * 0.95,
        upcoming: cat.status === 'next',
        speed: 0.22 / (i + 1),
        tilt: 0.08 * (i - 1),
        planets: cat.items.map((item, j) => ({ id: item.id, angle: (j / cat.items.length) * Math.PI * 2 + i })),
      })),
    [],
  );

  useFrame((state, delta) => {
    if (reduced) return;
    const dt = Math.min(delta, 0.1);
    orbitRefs.current.forEach((o, i) => {
      if (o) o.rotation.y += dt * orbits[i].speed;
    });
    if (root.current) {
      root.current.rotation.x = MathUtils.damp(root.current.rotation.x, 0.42 - state.pointer.y * 0.12, 2, dt);
      root.current.rotation.z = MathUtils.damp(root.current.rotation.z, state.pointer.x * 0.08, 2, dt);
    }
  });

  return (
    <>
      <PointField count={budget.stars / 2} shell={STARS} size={1} seed={5} animate={!reduced} />
      <group ref={root} position={narrow ? [0, 0.6, -2] : [2.4, -0.2, 0]} rotation={[0.42, 0, 0]} scale={narrow ? 0.72 : 1}>
        <Orb radius={0.75} detail={40} amp={0.08} freq={2} animate={!reduced} />
        <pointLight intensity={18} distance={10} color="#a855f7" />
        <ambientLight intensity={0.35} />

        {orbits.map((o, i) => (
          <group key={o.id} rotation={[o.tilt, 0, 0]}>
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[o.radius, o.upcoming ? 0.004 : 0.007, 6, 200]} />
              <meshBasicMaterial color={o.upcoming ? '#6e6a7c' : '#8b5cf6'} transparent opacity={o.upcoming ? 0.35 : 0.5} />
            </mesh>
            <group
              ref={(el) => {
                orbitRefs.current[i] = el;
              }}
            >
              {o.planets.map((p) => (
                <mesh key={p.id} position={[Math.cos(p.angle) * o.radius, 0, Math.sin(p.angle) * o.radius]}>
                  <sphereGeometry args={[o.upcoming ? 0.14 : 0.12, 20, 20]} />
                  {o.upcoming ? (
                    <meshBasicMaterial color="#c4b5fd" wireframe transparent opacity={0.5} />
                  ) : (
                    <meshStandardMaterial color="#c4b5fd" emissive="#7c3aed" emissiveIntensity={0.9} roughness={0.4} />
                  )}
                </mesh>
              ))}
            </group>
          </group>
        ))}
      </group>
    </>
  );
}
