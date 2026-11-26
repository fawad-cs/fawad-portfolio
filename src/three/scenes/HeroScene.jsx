import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { MathUtils } from 'three';
import SceneCanvas from '../canvas/SceneCanvas';
import { CompiledRender } from '../canvas/CompiledRender';
import { Astronaut } from '../objects/Astronaut';
import { PointField } from '../objects/PointField';
import { Nebula } from '../objects/Nebula';

// Stable array props (new arrays every render would rebuild the GPU buffers).
const STAR_SHELL = [18, 60];
const DUST_BOX = [16, 10, 10];
const NEBULA_CENTER = [0.66, 0.5];
const NEBULA_CENTER_MOBILE = [0.5, 0.62];

/**
 * Homepage hero: the astronaut floating in deep space.
 * Props come from the Hero section:
 *  - budget/tier/reduced: quality settings
 *  - active: pause when the hero is off screen
 *  - revealed: plays the astronaut entrance (after the loader)
 *  - scrollRef: { current: 0..1 } hero scroll progress (camera pulls back)
 *  - onReady: called after the first rendered frame
 */
export default function HeroScene({ budget, tier, reduced, active, revealed, scrollRef, onReady }) {
  return (
    <SceneCanvas budget={budget} reduced={reduced} active={active} camera={{ position: [0, 0.25, 8], fov: 35, near: 0.1, far: 120 }}>
      <SceneContent tier={tier} budget={budget} reduced={reduced} revealed={revealed} scrollRef={scrollRef} />
      <CompiledRender onReady={onReady} />
    </SceneCanvas>
  );
}

function SceneContent({ tier, budget, reduced, revealed, scrollRef }) {
  const { size, invalidate } = useThree();
  const mobile = size.width < 640;
  const tablet = size.width >= 640 && size.width < 1024;

  const rig = useRef(null); // position / entrance
  const body = useRef(null); // float + mouse tilt
  const revealStart = useRef(null);

  // Layout: right side on desktop, centred behind the name on phones
  // Phones and portrait tablets: astronaut in the upper part, text below. Desktop: astronaut on the right.
  const stacked = mobile || (tablet && size.height > size.width);
  const home = mobile
    ? { x: 0.1, y: 1.3, s: 0.46 }
    : stacked
      ? { x: 0.7, y: 1.1, s: 0.62 }
      : tablet
        ? { x: 1.7, y: -0.05, s: 0.75 }
        : { x: 2.15, y: -0.05, s: 1 };

  // Reduced motion: draw one still frame in the final pose
  useEffect(() => {
    if (reduced) invalidate();
  }, [reduced, revealed, size.width, invalidate]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.1);
    const t = state.clock.elapsedTime;

    // Entrance: drift in from deep space and settle (1.8s). Before the reveal the astronaut waits
    // far back and off to the side (still "visible" so its shaders compile during the loader).
    let enter = 1;
    if (!reduced) {
      if (revealed && revealStart.current === null) revealStart.current = t;
      enter = revealed && revealStart.current !== null ? Math.min(1, (t - revealStart.current) / 1.8) : 0;
    }
    const e = 1 - Math.pow(1 - enter, 4); // ease-out quart

    const scroll = scrollRef?.current ?? 0;

    if (rig.current) {
      rig.current.position.set(
        home.x + (1 - e) * 9,
        home.y + (1 - e) * -0.6 + scroll * 1.2,
        (1 - e) * -8,
      );
      rig.current.scale.setScalar(home.s * (0.85 + 0.15 * e));
      rig.current.rotation.z = (1 - e) * 0.8;
    }

    if (body.current && !reduced) {
      // zero-gravity float
      body.current.position.y = Math.sin(t * 0.78) * 0.12;
      const baseZ = Math.sin(t * 0.4) * 0.06 - 0.22;
      // pointer tilt (max ~6°), damped
      const px = mobile ? 0 : state.pointer.x;
      const py = mobile ? 0 : state.pointer.y;
      body.current.rotation.y = MathUtils.damp(body.current.rotation.y, -0.35 + px * 0.22, 2.2, dt);
      body.current.rotation.x = MathUtils.damp(body.current.rotation.x, 0.05 - py * 0.1, 2.2, dt);
      body.current.rotation.z = MathUtils.damp(body.current.rotation.z, baseZ, 2.2, dt);
    } else if (body.current) {
      body.current.rotation.set(0.05, -0.35, -0.22);
    }

    // Camera: tiny parallax with the pointer + pull back while scrolling
    if (!reduced) {
      const cam = state.camera;
      cam.position.x = MathUtils.damp(cam.position.x, stacked ? 0 : state.pointer.x * 0.25, 1.5, dt);
      cam.position.y = MathUtils.damp(cam.position.y, 0.25 + (stacked ? 0 : state.pointer.y * 0.15), 1.5, dt);
      cam.position.z = MathUtils.damp(cam.position.z, 8 + scroll * 3, 3, dt);
      cam.lookAt(stacked ? 0 : 0.6, (stacked ? 0.2 : 0.1) + scroll * 0.6, 0);
    }
  });

  return (
    <>
      {/* Lighting: dim fill, soft key, two violet rim lights behind the astronaut */}
      <ambientLight intensity={0.18} color="#c4b5fd" />
      <directionalLight position={[-4, 3, 5]} intensity={1.6} color="#f4f2fa" />
      <pointLight position={[3.5, 2.2, -2.5]} intensity={60} distance={14} color="#a855f7" />
      <pointLight position={[-1.5, 3, -3]} intensity={35} distance={12} color="#7c3aed" />
      <pointLight position={[2.5, -2.5, 2]} intensity={8} distance={10} color="#8b5cf6" />

      {/* Soft sky/ground fill instead of an environment map (an env map costs seconds to build on weak GPUs) */}
      <hemisphereLight args={['#c4b5fd', '#2a1060', 0.55]} />

      <PointField count={budget.stars} shell={STAR_SHELL} size={1.15} seed={11} animate={!reduced} />
      <PointField
        count={Math.round(budget.particles / 6)}
        box={DUST_BOX}
        size={0.55}
        drift={reduced ? 0 : 0.12}
        opacity={0.55}
        colorA="#c4b5fd"
        colorB="#a855f7"
        seed={23}
        animate={!reduced}
      />
      {tier !== 'low' && (
        <Nebula center={mobile ? NEBULA_CENTER_MOBILE : NEBULA_CENTER} animate={!reduced} />
      )}

      <group ref={rig}>
        <group ref={body}>
          <Astronaut />
        </group>
      </group>
    </>
  );
}
