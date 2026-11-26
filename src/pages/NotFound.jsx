import { lazy } from 'react';
import { Link } from 'react-router';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { PageShell } from '@/layouts/PageShell';
import { PageHero } from '@/components/ui/PageHero';
import { SceneMount } from '@/components/media/SceneMount';
import { Button } from '@/components/ui/Button';
import { navigation } from '@/config/navigation.config';
import styles from './NotFound.module.css';

const LostScene = lazy(() => import('@/three/scenes/LostScene'));

/** 404 — "Lost in space". Also shown for unknown project and journal URLs. */
export default function NotFound() {
  return (
    <PageShell seo={{ title: 'Lost in space', description: 'This page drifted out of orbit.', noindex: true }}>
      <PageHero
        log="404"
        label="Signal lost"
        note="Off course"
        title={
          <>
            Lost in <span className="serif-accent">space</span>
          </>
        }
        lead="This page drifted out of orbit — the link may be old, or the address mistyped. Let's get you back on course."
        backdrop={<SceneMount scene={LostScene} />}
        className={styles.hero}
      >
        <div className={styles.actions}>
          <Button to="/" size="lg" icon={ArrowLeft} iconPosition="start" magnetic>
            Return to base
          </Button>
          <Button to="/projects" size="lg" variant="secondary" icon={ArrowRight}>
            Explore the work
          </Button>
        </div>
        <nav aria-label="Other pages" className={styles.links}>
          <p className="mono-label">Or set a new course</p>
          <ul role="list">
            {navigation
              .filter((n) => n.id !== 'home')
              .map((n) => (
                <li key={n.id}>
                  <Link to={n.path} data-cursor="hover">
                    {n.label}
                  </Link>
                </li>
              ))}
          </ul>
        </nav>
      </PageHero>
    </PageShell>
  );
}
