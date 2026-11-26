import { useState } from 'react';
import { NavLink } from 'react-router';
import { motion, useMotionValueEvent, useScroll } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { Logo } from '@/components/brand/Logo';
import { Button } from '@/components/ui/Button';
import { SoundToggle } from '@/components/feedback/SoundToggle';
import { navigation, primaryNavIds } from '@/config/navigation.config';
import { useSound } from '@/context/SoundContext';
import { BEZIER } from '@/animations/presets';
import { cn } from '@/utils/cn';
import { MenuToggle } from './MenuToggle';
import styles from './Navbar.module.css';

const primaryLinks = navigation.filter((item) => primaryNavIds.includes(item.id));

/**
 * Floating glass navbar.
 *  ≥1024px  logo · page links (active dot) · sound · Let's Connect · menu
 *  640–1023 logo · sound · Let's Connect · menu        (links live in the fullscreen menu)
 *  <640     logo · menu                                (dedicated mobile menu)
 * Slides away when scrolling down, returns when scrolling up.
 */
export function Navbar({ menuOpen, onToggleMenu, menuId, inert, toggleRef }) {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { play } = useSound();

  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 24);
    if (menuOpen) return;
    if (y > 240 && y > prev + 4) setHidden(true);
    else if (y < prev - 4 || y < 240) setHidden(false);
  });

  return (
    <motion.header
      className={styles.wrap}
      initial={false}
      animate={{ y: hidden ? '-140%' : '0%' }}
      transition={{ duration: 0.6, ease: BEZIER.outExpo }}
      inert={inert}
    >
      <div className={cn(styles.bar, scrolled && styles.scrolled)}>
        <Logo animate className={styles.logo} />

        <nav aria-label="Primary" className={styles.links}>
          <ul role="list">
            {primaryLinks.map((item) => (
              <li key={item.id}>
                <NavLink
                  to={item.path}
                  end={item.path === '/'}
                  className={({ isActive }) => cn(styles.link, isActive && styles.active)}
                  onClick={() => play('click')}
                  data-cursor="hover"
                >
                  {({ isActive }) => (
                    <>
                      {item.label}
                      {isActive && (
                        <motion.span
                          layoutId="nav-active-dot"
                          className={styles.dot}
                          transition={{ duration: 0.6, ease: BEZIER.outExpo }}
                          aria-hidden="true"
                        />
                      )}
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.actions}>
          <SoundToggle className={styles.sound} />
          <Button to="/contact" variant="secondary" icon={ArrowUpRight} className={styles.cta}>
            Let&apos;s Connect
          </Button>
          <MenuToggle ref={toggleRef} open={menuOpen} onClick={onToggleMenu} controls={menuId} />
        </div>
      </div>
    </motion.header>
  );
}
