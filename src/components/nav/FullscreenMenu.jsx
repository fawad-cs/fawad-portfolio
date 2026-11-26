import { useRef } from 'react';
import { NavLink } from 'react-router';
import { motion } from 'motion/react';
import { X } from 'lucide-react';
import { Logo } from '@/components/brand/Logo';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { SocialLinks, getVisibleSocialLinks } from '@/components/ui/SocialLinks';
import { SoundToggle } from '@/components/feedback/SoundToggle';
import { navigation } from '@/config/navigation.config';
import { contactConfig } from '@/config/contact.config';
import { useMenuBehavior } from '@/hooks/useMenuBehavior';
import { useSound } from '@/context/SoundContext';
import { BEZIER } from '@/animations/presets';
import { cn } from '@/utils/cn';
import styles from './FullscreenMenu.module.css';

const overlay = {
  hidden: { clipPath: 'circle(0% at calc(100% - 56px) 46px)' },
  visible: { clipPath: 'circle(150% at calc(100% - 56px) 46px)', transition: { duration: 0.9, ease: BEZIER.inOut } },
  exit: { clipPath: 'circle(0% at calc(100% - 56px) 46px)', transition: { duration: 0.6, ease: BEZIER.inOut, delay: 0.1 } },
};

const list = {
  visible: { transition: { staggerChildren: 0.05, delayChildren: 0.3 } },
  exit: { transition: { staggerChildren: 0.03, staggerDirection: -1 } },
};

const item = {
  hidden: { y: '110%' },
  visible: { y: '0%', transition: { duration: 0.9, ease: BEZIER.outExpo } },
  exit: { y: '110%', transition: { duration: 0.4, ease: BEZIER.inOut } },
};

const aside = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, delay: 0.55, ease: BEZIER.outExpo } },
  exit: { opacity: 0, transition: { duration: 0.2 } },
};

/**
 * Desktop + tablet fullscreen menu: huge page names on the left, contact details on the right.
 * Hovering a name turns it into the italic serif accent.
 */
export function FullscreenMenu({ id, onClose, returnFocusRef }) {
  const ref = useRef(null);
  const { play } = useSound();
  useMenuBehavior({ open: true, onClose, containerRef: ref, returnFocusRef });

  return (
    <motion.div
      ref={ref}
      id={id}
      className={styles.overlay}
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      variants={overlay}
      initial="hidden"
      animate="visible"
      exit="exit"
      data-lenis-prevent
    >
      <div className={styles.atmosphere} aria-hidden="true" />

      <div className={styles.top}>
        <Logo onClick={onClose} />
        <p className="mono-label">Navigation — choose a destination</p>
        <button type="button" className={styles.close} onClick={onClose} aria-label="Close menu" data-cursor="hover">
          <X size={20} strokeWidth={1.75} aria-hidden="true" />
        </button>
      </div>

      <div className={styles.body}>
        <nav aria-label="Site">
          <motion.ol role="list" className={styles.links} variants={list} initial="hidden" animate="visible" exit="exit">
            {navigation.map((nav, i) => (
              <li key={nav.id} className={styles.row}>
                <span className={styles.mask}>
                  <motion.span variants={item} className={styles.inner}>
                    <NavLink
                      to={nav.path}
                      end={nav.path === '/'}
                      className={({ isActive }) => cn(styles.link, isActive && styles.active)}
                      onClick={() => {
                        play('click');
                        onClose();
                      }}
                      data-cursor="hover"
                      {...(i === 0 && { 'data-menu-first': true })}
                    >
                      {({ isActive }) => (
                        <>
                          <span className={styles.log} aria-hidden="true">
                            {nav.log}
                          </span>
                          <span className={styles.name}>{nav.label}</span>
                          {isActive && <span className="sr-only">(current page)</span>}
                          {isActive && <span className={styles.here} aria-hidden="true" />}
                        </>
                      )}
                    </NavLink>
                  </motion.span>
                </span>
              </li>
            ))}
          </motion.ol>
        </nav>

        <motion.aside className={styles.aside} variants={aside} initial="hidden" animate="visible" exit="exit">
          <StatusBadge />
          <div>
            <p className="mono-label">Get in touch</p>
            <a href={`mailto:${contactConfig.email}`} className={styles.email} data-cursor="hover">
              {contactConfig.email}
            </a>
          </div>
          {getVisibleSocialLinks().some((l) => l.id !== 'email') && (
            <div>
              <p className="mono-label">Elsewhere</p>
              <SocialLinks variant="list" exclude={['email']} />
            </div>
          )}
          <SoundToggle withLabel />
        </motion.aside>
      </div>
    </motion.div>
  );
}
