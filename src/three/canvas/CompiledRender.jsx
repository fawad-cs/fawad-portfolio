import { useEffect, useRef, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';

/**
 * Non-blocking first frame.
 * Compiling a scene's shaders can freeze the page for a moment on slower devices. This takes
 * over rendering (useFrame priority 1), compiles everything with renderer.compileAsync()
 * (parallel shader compilation where the browser supports it), and only then starts drawing.
 * `onReady` fires after the first real frame — the intro loader waits for it.
 *
 * Place it as the LAST child inside a SceneCanvas, so every object is mounted first.
 */
export function CompiledRender({ onReady }) {
  const { gl, scene, camera, invalidate } = useThree();
  const [compiled, setCompiled] = useState(false);
  const sent = useRef(false);

  useEffect(() => {
    let alive = true;
    const done = () => alive && setCompiled(true);
    // Only where the browser can compile in parallel (Chrome/Edge); elsewhere (e.g. Safari)
    // three.js would warn and compile synchronously anyway, so just render normally.
    const parallel = gl.extensions?.has?.('KHR_parallel_shader_compile');
    if (parallel && typeof gl.compileAsync === 'function') gl.compileAsync(scene, camera).then(done, done);
    else done();
    return () => {
      alive = false;
    };
  }, [gl, scene, camera]);

  // For on-demand rendering (reduced motion): request the first frame once compiled
  useEffect(() => {
    if (compiled) invalidate();
  }, [compiled, invalidate]);

  useFrame(() => {
    if (!compiled) return;
    gl.render(scene, camera);
    if (!sent.current) {
      sent.current = true;
      onReady?.();
    }
  }, 1);

  return null;
}
