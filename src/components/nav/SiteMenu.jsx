import { AnimatePresence } from 'motion/react';
import { useMediaQuery, MEDIA } from '@/hooks/useMediaQuery';
import { FullscreenMenu } from './FullscreenMenu';
import { MobileMenu } from './MobileMenu';

/** Picks the dedicated phone menu under 640px, the fullscreen menu otherwise. */
export function SiteMenu({ open, onClose, id, returnFocusRef }) {
  const isMobile = useMediaQuery(MEDIA.mobile);
  return (
    <AnimatePresence>
      {open &&
        (isMobile ? (
          <MobileMenu key="mobile" id={id} onClose={onClose} returnFocusRef={returnFocusRef} />
        ) : (
          <FullscreenMenu key="full" id={id} onClose={onClose} returnFocusRef={returnFocusRef} />
        ))}
    </AnimatePresence>
  );
}
