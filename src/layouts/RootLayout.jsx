import { useCallback, useRef, useState } from 'react';
import { useLocation } from 'react-router';
import { Navbar } from '@/components/nav/Navbar';
import { SiteMenu } from '@/components/nav/SiteMenu';
import { PageTransition } from '@/components/transition/PageTransition';
import { CustomCursor } from '@/components/cursor/CustomCursor';
import { ScrollProgress } from '@/components/feedback/ScrollProgress';
import { BackToTop } from '@/components/feedback/BackToTop';
import { Loader } from '@/components/feedback/Loader';
import { JsonLd } from '@/components/seo/JsonLd';
import { useSound } from '@/context/SoundContext';
import { personSchema, websiteSchema } from '@/utils/structuredData';

const MENU_ID = 'site-menu';

/**
 * The frame around every page: skip link, navbar + menus, page transitions (page + footer),
 * custom cursor, scroll progress, back-to-top and the first-visit intro loader. While the menu is open the rest of the
 * page is `inert` (not focusable, hidden from screen readers).
 */
export default function RootLayout() {
  const { pathname } = useLocation();
  const { play } = useSound();
  const toggleRef = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuPath, setMenuPath] = useState(pathname);

  // Close the menu whenever the route changes (including browser back/forward).
  if (menuPath !== pathname) {
    setMenuPath(pathname);
    if (menuOpen) setMenuOpen(false);
  }

  const toggleMenu = useCallback(() => {
    play(menuOpen ? 'close' : 'open');
    setMenuOpen(!menuOpen);
  }, [menuOpen, play]);

  const closeMenu = useCallback(() => {
    setMenuOpen(false);
    play('close');
  }, [play]);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <JsonLd data={[personSchema(), websiteSchema()]} />

      <ScrollProgress />
      <Navbar
        menuOpen={menuOpen}
        onToggleMenu={toggleMenu}
        menuId={MENU_ID}
        toggleRef={toggleRef}
        inert={menuOpen}
      />
      <SiteMenu open={menuOpen} onClose={closeMenu} id={MENU_ID} returnFocusRef={toggleRef} />

      <div inert={menuOpen}>
        <PageTransition />
      </div>

      <BackToTop />
      <CustomCursor />
      <Loader />
    </>
  );
}
