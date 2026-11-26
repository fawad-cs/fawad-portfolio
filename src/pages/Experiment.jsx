import { Suspense, useRef } from 'react';
import { Link, useParams } from 'react-router';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { PageShell } from '@/layouts/PageShell';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { SplitReveal } from '@/components/text/SplitReveal';
import { Button } from '@/components/ui/Button';
import { ExperimentPoster } from '@/components/media/ExperimentPoster';
import { getAdjacentExperiments, getExperiment } from '@/utils/playground';
import { experimentComponents } from '@/experiments';
import { isFilled } from '@/utils/content';
import { useScrollReveal } from '@/animations/reveals';
import NotFound from './NotFound';
import styles from './Experiment.module.css';

/** Individual experiment: /playground/:slug (unknown or hidden slugs → 404). */
export default function Experiment() {
  const { slug } = useParams();
  const experiment = getExperiment(slug);
  if (!experiment) return <NotFound />;
  return <ExperimentView key={experiment.slug} experiment={experiment} />;
}

function LabLoading() {
  return (
    <div className={styles.loading} role="status">
      <span className={styles.spinner} aria-hidden="true" />
      Loading experiment…
    </div>
  );
}

function ExperimentView({ experiment: e }) {
  const ref = useRef(null);
  useScrollReveal(ref, { start: 'top 98%' });
  const { previous, next } = getAdjacentExperiments(e.slug);
  const Live = e.kind === 'external' ? null : experimentComponents[e.component];
  const steps = isFilled(e.howTo) ? e.howTo.split('·').map((s) => s.trim()).filter(Boolean) : [];

  return (
    <PageShell seo={{ title: `${e.title} — Playground`, description: e.tagline }}>
      <article ref={ref} className={styles.page} aria-labelledby="experiment-title" style={{ '--accent': e.accent }}>
        <header className={`container ${styles.header}`}>
          <Link to="/playground" className={styles.back} data-cursor="hover" data-reveal>
            <ArrowLeft size={16} aria-hidden="true" /> Playground
          </Link>
          <div data-reveal>
            <SectionLabel log="11" title={e.code} note={e.kind === 'external' ? 'External demo' : 'Live in your browser'} />
          </div>
          <SplitReveal as="h1" id="experiment-title" trigger="mount" className={styles.title}>
            {e.title}
          </SplitReveal>
          {isFilled(e.tagline) && (
            <p className={styles.tagline} data-reveal>
              {e.tagline}
            </p>
          )}
        </header>

        <div className={`container ${styles.lab}`} data-reveal="fade">
          {Live ? (
            <Suspense fallback={<LabLoading />}>
              <Live />
            </Suspense>
          ) : (
            <div className={styles.external}>
              <ExperimentPoster title={e.title} accent={e.accent} />
              <div className={styles.externalCta}>
                <p>This experiment is hosted separately and opens in a new tab.</p>
                <Button href={e.url} icon={ArrowUpRight} magnetic>
                  Launch experiment
                </Button>
              </div>
            </div>
          )}
        </div>

        <section className={`container ${styles.about}`} aria-labelledby="experiment-about">
          <div data-reveal>
            <SectionLabel log="11" title="Lab report" />
            <h2 id="experiment-about" className={styles.aboutTitle}>
              How it <span className="serif-accent">works</span>
            </h2>
          </div>
          <div className={styles.aboutBody}>
            {e.description?.filter(isFilled).map((p) => (
              <p key={p.slice(0, 32)} data-reveal>
                {p}
              </p>
            ))}
            {steps.length > 0 && (
              <div className={styles.block} data-reveal>
                <h3 className={styles.blockTitle}>Try this</h3>
                <ol className={styles.steps}>
                  {steps.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ol>
              </div>
            )}
            {e.tags?.length > 0 && (
              <div className={styles.block} data-reveal>
                <h3 className={styles.blockTitle}>Built with</h3>
                <ul role="list" className={styles.tags}>
                  {e.tags.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>

        {previous && next && (
          <nav className={`container ${styles.pager}`} aria-label="Previous and next experiment">
            <Link to={`/playground/${previous.slug}`} className={styles.pagerLink} rel="prev" data-cursor="hover" data-reveal>
              <span className={styles.dir}>
                <ArrowLeft size={16} aria-hidden="true" /> {previous.code}
              </span>
              <span className={styles.name}>{previous.title}</span>
            </Link>
            <Link to={`/playground/${next.slug}`} className={`${styles.pagerLink} ${styles.nextLink}`} rel="next" data-cursor="hover" data-reveal>
              <span className={styles.dir}>
                {next.code} <ArrowRight size={16} aria-hidden="true" />
              </span>
              <span className={styles.name}>{next.title}</span>
            </Link>
          </nav>
        )}
      </article>
    </PageShell>
  );
}
