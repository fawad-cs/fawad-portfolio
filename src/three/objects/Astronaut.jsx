import { lazy, useMemo } from 'react';
import { RoundedBox } from '@react-three/drei';
import { MeshBasicMaterial, MeshPhysicalMaterial, MeshStandardMaterial } from 'three';
import { siteConfig } from '@/config/site.config';

// Loaded only when a .glb is configured, so the GLTF loader never ships otherwise.
const AstronautModel = lazy(() => import('./AstronautModel'));

/**
 * The astronaut. By default an original stylised model built from primitives (no download,
 * no licence needed). If `siteConfig.astronaut.modelPath` points to a .glb file, that model
 * is loaded instead — nothing else in the scene changes.
 */
export function Astronaut(props) {
  const { modelPath, modelScale } = siteConfig.astronaut;
  if (modelPath) return <AstronautModel url={modelPath} scale={modelScale} {...props} />;
  return <CodedAstronaut {...props} />;
}

/**
 * Shared materials (created once). Only the visor uses the costlier physical material (glass
 * clearcoat); everything else shares one standard shader, which keeps first-load compile time low.
 */
function useSuitMaterials() {
  return useMemo(
    () => ({
      shell: new MeshStandardMaterial({ color: '#ece9f5', roughness: 0.3, metalness: 0.05 }),
      suit: new MeshStandardMaterial({ color: '#d6d1e3', roughness: 0.72, metalness: 0.02 }),
      suitDark: new MeshStandardMaterial({ color: '#8f89a3', roughness: 0.65 }),
      pack: new MeshStandardMaterial({ color: '#2a2638', roughness: 0.55, metalness: 0.15 }),
      panel: new MeshStandardMaterial({ color: '#13111c', roughness: 0.4, metalness: 0.3 }),
      visor: new MeshPhysicalMaterial({
        color: '#1a1035',
        roughness: 0.12,
        metalness: 0.3,
        clearcoat: 1,
        clearcoatRoughness: 0.04,
      }),
      highlight: new MeshBasicMaterial({ color: '#f4f2fa', transparent: true, opacity: 0.55, depthWrite: false }),
      sheen: new MeshBasicMaterial({ color: '#a855f7', transparent: true, opacity: 0.75, depthWrite: false }),
      gold: new MeshStandardMaterial({ color: '#c4b5fd', roughness: 0.35, metalness: 0.6 }),
      ledNeon: new MeshStandardMaterial({ color: '#a855f7', emissive: '#a855f7', emissiveIntensity: 3 }),
      ledLav: new MeshStandardMaterial({ color: '#c4b5fd', emissive: '#c4b5fd', emissiveIntensity: 2 }),
      ledDim: new MeshStandardMaterial({ color: '#4b4560', emissive: '#4b4560', emissiveIntensity: 0.4 }),
    }),
    [],
  );
}

function Limb({ position, rotation, length, radius, material, end, endMaterial, endSize }) {
  return (
    <group position={position} rotation={rotation}>
      <mesh material={material} position={[0, -length / 2, 0]}>
        <capsuleGeometry args={[radius, length, 8, 16]} />
      </mesh>
      {end === 'glove' && (
        <mesh material={endMaterial} position={[0, -length - radius * 0.6, 0]}>
          <sphereGeometry args={[endSize, 20, 20]} />
        </mesh>
      )}
      {end === 'boot' && (
        <RoundedBox
          args={[endSize * 1.6, endSize * 1.1, endSize * 2.1]}
          radius={endSize * 0.45}
          smoothness={4}
          material={endMaterial}
          position={[0, -length - radius * 0.7, endSize * 0.35]}
        />
      )}
    </group>
  );
}

function CodedAstronaut(props) {
  const m = useSuitMaterials();

  return (
    <group {...props}>
      {/* Backpack (life support) */}
      <RoundedBox args={[1.0, 1.18, 0.5]} radius={0.16} smoothness={4} material={m.pack} position={[0, 0.12, -0.58]} />
      <mesh material={m.suitDark} position={[0.32, 0.72, -0.62]}>
        <cylinderGeometry args={[0.07, 0.07, 0.3, 16]} />
      </mesh>

      {/* Torso */}
      <RoundedBox args={[1.12, 1.18, 0.8]} radius={0.32} smoothness={6} material={m.suit} position={[0, 0.05, 0]} />
      {/* Chest control panel + LEDs */}
      <RoundedBox args={[0.5, 0.3, 0.08]} radius={0.04} smoothness={3} material={m.panel} position={[0, 0.18, 0.41]} />
      <mesh material={m.ledNeon} position={[-0.13, 0.18, 0.46]}>
        <sphereGeometry args={[0.035, 12, 12]} />
      </mesh>
      <mesh material={m.ledLav} position={[0, 0.18, 0.46]}>
        <sphereGeometry args={[0.035, 12, 12]} />
      </mesh>
      <mesh material={m.ledDim} position={[0.13, 0.18, 0.46]}>
        <sphereGeometry args={[0.035, 12, 12]} />
      </mesh>
      {/* Belt */}
      <mesh material={m.suitDark} position={[0, -0.46, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.47, 0.06, 12, 40]} />
      </mesh>

      {/* Neck ring */}
      <mesh material={m.gold} position={[0, 0.66, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.36, 0.07, 16, 40]} />
      </mesh>

      {/* Helmet + visor */}
      <mesh material={m.shell} position={[0, 1.14, 0]}>
        <sphereGeometry args={[0.6, 48, 48]} />
      </mesh>
      <mesh material={m.visor} position={[0, 1.12, 0.36]} scale={[1, 0.8, 0.56]}>
        <sphereGeometry args={[0.5, 48, 48]} />
      </mesh>
      {/* Painted reflections on the glass: a white streak top-left, a violet sheen bottom-right */}
      <mesh material={m.highlight} position={[0, 1.12, 0.62]} rotation={[0, 0, 2.05]}>
        <torusGeometry args={[0.32, 0.022, 8, 32, Math.PI / 3.2]} />
      </mesh>
      <mesh material={m.sheen} position={[0, 1.12, 0.6]} rotation={[0, 0, -0.95]}>
        <torusGeometry args={[0.36, 0.016, 8, 32, Math.PI / 4]} />
      </mesh>
      {/* Visor rim */}
      <mesh material={m.suitDark} position={[0, 1.12, 0.36]} scale={[1, 0.8, 0.56]} rotation={[0, 0, 0]}>
        <torusGeometry args={[0.5, 0.035, 12, 48]} />
      </mesh>
      {/* Helmet side lights */}
      <mesh material={m.ledNeon} position={[0.6, 1.14, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.07, 0.07, 0.06, 20]} />
      </mesh>
      <mesh material={m.suitDark} position={[-0.6, 1.14, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.07, 0.07, 0.06, 20]} />
      </mesh>

      {/* Arms: left relaxed outward, right raised in a wave */}
      <Limb position={[-0.62, 0.42, 0]} rotation={[0.15, 0, -0.55]} length={0.62} radius={0.17} material={m.suit} end="glove" endMaterial={m.shell} endSize={0.19} />
      <Limb position={[0.62, 0.42, 0]} rotation={[-0.25, 0, 2.3]} length={0.62} radius={0.17} material={m.suit} end="glove" endMaterial={m.shell} endSize={0.19} />

      {/* Legs: slightly apart, floating pose */}
      <Limb position={[-0.27, -0.55, 0]} rotation={[0.25, 0, -0.12]} length={0.66} radius={0.2} material={m.suit} end="boot" endMaterial={m.suitDark} endSize={0.2} />
      <Limb position={[0.27, -0.55, 0]} rotation={[-0.35, 0, 0.18]} length={0.6} radius={0.2} material={m.suit} end="boot" endMaterial={m.suitDark} endSize={0.2} />
    </group>
  );
}
