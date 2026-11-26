import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useLenis } from 'lenis/react';
import { SmartImage } from '@/components/media/SmartImage';
import { BEZIER } from '@/animations/presets';
import styles from './Gallery.module.css';

/**
 * Screenshot grid. Clicking a screenshot opens an accessible lightbox:
 * Escape closes, ← / → move between images, focus returns to the thumbnail.
 */
export function Gallery({ images, title }) {
  const [open, setOpen] = useState(null);
  const [opener, setOpener] = useState(0);
  const thumbs = useRef([]);
  const close = useCallback(() => setOpen(null), []);

  return (
    <>
      <ul role="list" className={styles.grid}>
        {images.map((img, i) => (
          <li key={img.src} className={i === 0 && images.length % 2 === 1 ? styles.wide : undefined}>
            <button
              ref={(el) => {
                thumbs.current[i] = el;
              }}
              type="button"
              className={styles.thumb}
              onClick={() => {
                setOpener(i);
                setOpen(i);
              }}
              aria-label={`Enlarge screenshot ${i + 1}${img.alt ? `: ${img.alt}` : ''}`}
              data-cursor-label="Zoom"
            >
              <SmartImage src={img.src} alt={img.alt ?? `${title} screenshot ${i + 1}`} label={title} ratio="16 / 10" />
            </button>
            {img.caption && <p className={styles.caption}>{img.caption}</p>}
          </li>
        ))}
      </ul>
      <AnimatePresence>
        {open !== null && (
          <Lightbox images={images} index={open} setIndex={setOpen} onClose={close} thumbsRef={thumbs} opener={opener} />
        )}
      </AnimatePresence>
    </>
  );
}

function Lightbox({ images, index, setIndex, onClose, thumbsRef, opener }) {
  const lenis = useLenis();
  const closeRef = useRef(null);
  const img = images[index];
  const many = images.length > 1;

  useEffect(() => {
    const returnTo = thumbsRef.current[opener];
    lenis?.stop();
    closeRef.current?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && many) setIndex((i) => (i + 1) % images.length);
      if (e.key === 'ArrowLeft' && many) setIndex((i) => (i - 1 + images.length) % images.length);
      if (e.key === 'Tab') {
        // keep focus inside the dialog
        const items = [...document.querySelectorAll('[data-lightbox] button')];
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      lenis?.start();
      returnTo?.focus({ preventScroll: true });
    };
  }, [lenis, onClose, setIndex, many, images.length, thumbsRef, opener]);

  return (
    <motion.div
      className={styles.lightbox}
      role="dialog"
      aria-modal="true"
      aria-label={`Screenshot ${index + 1} of ${images.length}`}
      data-lightbox
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <button ref={closeRef} type="button" className={styles.close} onClick={onClose} aria-label="Close">
        <X size={22} aria-hidden="true" />
      </button>
      {many && (
        <button
          type="button"
          className={`${styles.nav} ${styles.prev}`}
          onClick={() => setIndex((i) => (i - 1 + images.length) % images.length)}
          aria-label="Previous screenshot"
        >
          <ChevronLeft size={26} aria-hidden="true" />
        </button>
      )}
      <motion.figure
        key={img.src}
        className={styles.figure}
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.45, ease: BEZIER.outExpo }}
      >
        <img src={img.src} alt={img.alt ?? ''} className={styles.full} />
        <figcaption className={styles.figcap}>
          <span className="mono-label">
            {String(index + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
          </span>
          {img.caption && <span>{img.caption}</span>}
        </figcaption>
      </motion.figure>
      {many && (
        <button
          type="button"
          className={`${styles.nav} ${styles.next}`}
          onClick={() => setIndex((i) => (i + 1) % images.length)}
          aria-label="Next screenshot"
        >
          <ChevronRight size={26} aria-hidden="true" />
        </button>
      )}
    </motion.div>
  );
}
