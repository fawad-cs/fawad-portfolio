import { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import SceneCanvas from '../canvas/SceneCanvas';
import { CompiledRender } from '../canvas/CompiledRender';
import { Astronaut } from '../objects/Astronaut';
import { PointField } from '../objects/PointField';

const STARS = [16, 60];

/** 404: the astronaut tumbles slowly away into deep space. */
export default function LostScene({ budget, reduced, active }) {
  return (
    <SceneCanvas budget={budget} reduced={reduced} active={active} camera={{ position: [0, 0, 8], fov: 35 }}>
      <ambientLight intensity={0.25} color="#c4b5fd" />
      <hemisphereLight args={['#c4b5fd', '#2a1060', 0.5]} />
      <directionalLight position={[-4, 3, 5]} intensity={1.3} />
      <pointLight position={[3, 2, -2]} intensity={50} distance={14} color="#a855f7" />
      <PointField count={budget.stars} shell={STARS} size={1.1} seed={404} animate={!reduced} />
      <Drifter reduced={reduced} />
      <CompiledRender />
    </SceneCanvas>
  );
}

function Drifter({ reduced }) {
  const ref = useRef(null);
  const { size } = useThree();
  const narrow = size.width < 1024;
  const start = narrow ? [0.3, 1.4, -1] : [2.2, 0.2, 0];

  useFrame((state) => {
    const g = ref.current;
    if (!g) return;
    if (reduced) {
      g.position.set(...start);
      g.rotation.set(0.4, -0.6, 0.9);
      g.scale.setScalar(narrow ? 0.45 : 0.62);
      return;
    }
    const t = state.clock.elapsedTime;
    // drifts away over ~40s, then loops back gently
    const away = (t % 40) / 40;
    g.position.set(start[0] + away * 1.4, start[1] + Math.sin(t * 0.5) * 0.15 + away * 0.6, start[2] - away * 10);
    g.rotation.set(t * 0.18, t * 0.11, t * 0.07 + 0.6);
    g.scale.setScalar(narrow ? 0.45 : 0.62);
  });

  return (
    <group ref={ref} position={start}>
      <Astronaut />
    </group>
  );
}
