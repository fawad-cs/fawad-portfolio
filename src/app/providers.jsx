import { MotionConfig } from 'motion/react';
import { SmoothScrollProvider } from '@/context/SmoothScrollContext';
import { SoundProvider } from '@/context/SoundContext';
import { LoaderProvider } from '@/context/LoaderContext';

/**
 * App-wide providers. MotionConfig reducedMotion="user" makes every Motion animation
 * respect the visitor's reduced-motion setting automatically.
 */
export function Providers({ children }) {
  return (
    <MotionConfig reducedMotion="user">
      <LoaderProvider>
        <SoundProvider>
          <SmoothScrollProvider>{children}</SmoothScrollProvider>
        </SoundProvider>
      </LoaderProvider>
    </MotionConfig>
  );
}
