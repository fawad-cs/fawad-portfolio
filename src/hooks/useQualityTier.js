import { useEffect, useState } from 'react';
import { getQualityTier, QUALITY } from '@/utils/device';

/**
 * Returns { tier, budget } for the 3D scenes. Re-evaluates on resize (debounced),
 * e.g. when a tablet rotates or a window is resized across a breakpoint.
 */
export function useQualityTier() {
  const [tier, setTier] = useState(getQualityTier);

  useEffect(() => {
    let timer;
    const onResize = () => {
      clearTimeout(timer);
      timer = setTimeout(() => setTier(getQualityTier()), 250);
    };
    window.addEventListener('resize', onResize);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return { tier, budget: QUALITY[tier] };
}
