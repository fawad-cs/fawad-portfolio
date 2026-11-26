import { Seo } from '@/components/seo/Seo';
import { cn } from '@/utils/cn';
import styles from './PageShell.module.css';

/**
 * Wraps every page: SEO tags, an optional page-specific background (e.g. a lazy 3D scene),
 * and the <main> landmark that the skip link and route-change focus target.
 *
 * <PageShell seo={{ title: 'About', description: '…' }} background={<AboutScene />}>
 *   …sections…
 * </PageShell>
 */
export function PageShell({ seo = {}, background = null, className, children }) {
  return (
    <>
      <Seo {...seo} />
      {background && (
        <div className={styles.background} aria-hidden="true">
          {background}
        </div>
      )}
      <main id="main" tabIndex={-1} className={cn(styles.main, className)}>
        {children}
      </main>
    </>
  );
}
