import { useRef } from 'react';
import { NavLink } from 'react-router';
import { motion } from 'motion/react';
import { ArrowUpRight, X } from 'lucide-react';
import { Logo } from '@/components/brand/Logo';
import { Button } from '@/components/ui/Button';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { SocialLinks } from '@/components/ui/SocialLinks';
import { SoundToggle } from '@/components/feedback/SoundToggle';
import { navigation } from '@/config/navigation.config';
import { useMenuBehavior } from '@/hooks/useMenuBehavior';
import { useSound } from '@/context/SoundContext';
import { BEZIER } from '@/animations/presets';
import { cn } from '@/utils/cn';
import styles from './MobileMenu.module.css';

const links = navigation.filter((n) => n.id !== 'contact'); // Contact is the big CTA at the bottom

const sheet = {
  hidden: { y: '100%' },
  visible: { y: '0%', transition: { duration: 0.7, ease: BEZIER.outExpo } },
  exit: { y: '100%', transition: { duration: 0.45, ease: BEZIER.inOut } },
};

const list = {
  visible: { transition: { staggerChildren: 0.04, delayChildren: 0.15 } },
};

const row = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: BEZIER.outExpo } },
};

/**
 * Dedicated phone menu (<640px): a full-height sheet that slides up from the bottom,
 * thumb-friendly rows (56px), and the main CTA pinned at the bottom within thumb reach.
 */
export function MobileMenu({ id, onClose, returnFocusRef }) {
  const ref = useRef(null);
  const { play } = useSound();
  useMenuBehavior({ open: true, onClose, containerRef: ref, returnFocusRef });

  return (
    <motion.div
      ref={ref}
      id={id}
      className={styles.sheet}
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      variants={sheet}
      initial="hidden"
      animate="visible"
      exit="exit"
      data-lenis-prevent
    >
      <div className={styles.glow} aria-hidden="true" />

      <div className={styles.head}>
        <Logo onClick={onClose} />
        <button type="button" className={styles.close} onClick={onClose} aria-label="Close menu">
          <X size={20} strokeWidth={1.75} aria-hidden="true" />
        </button>
      </div>

      <nav aria-label="Site" className={styles.nav}>
        <motion.ul role="list" className={styles.list} variants={list} initial="hidden" animate="visible">
          {links.map((nav, i) => (
            <motion.li key={nav.id} variants={row}>
              <NavLink
                to={nav.path}
                end={nav.path === '/'}
                className={({ isActive }) => cn(styles.link, isActive && styles.active)}
                onClick={() => {
                  play('click');
                  onClose();
                }}
                {...(i === 0 && { 'data-menu-first': true })}
              >
                {({ isActive }) => (
                  <>
                    <span className={styles.name}>{nav.label}</span>
                    <span className={styles.log} aria-hidden="true">
                      {isActive ? 'HERE' : nav.log}
                    </span>
                    {isActive && <span className="sr-only">(current page)</span>}
                  </>
                )}
              </NavLink>
            </motion.li>
          ))}
        </motion.ul>
      </nav>

      <div className={styles.foot}>
        <StatusBadge />
        <Button to="/contact" size="lg" icon={ArrowUpRight} full onClick={onClose}>
          Let&apos;s Connect
        </Button>
        <div className={styles.footRow}>
          <SocialLinks variant="icons" exclude={['email']} />
          <SoundToggle withLabel />
        </div>
      </div>
    </motion.div>
  );
}
