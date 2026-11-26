import { useMemo } from 'react';
import { useGLTF } from '@react-three/drei';

/**
 * Realistic astronaut from a licensed .glb file (set siteConfig.astronaut.modelPath).
 * Lives in its own file so the GLTF loader is only downloaded when a model is configured.
 */
export default function AstronautModel({ url, scale = 1, ...props }) {
  const { scene } = useGLTF(url);
  const model = useMemo(() => scene.clone(true), [scene]);
  return <primitive object={model} scale={scale} {...props} />;
}
