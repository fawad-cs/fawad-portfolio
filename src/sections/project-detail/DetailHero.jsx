import { useRef } from 'react';
import { Link } from 'react-router';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { SplitReveal } from '@/components/text/SplitReveal';
import { SmartImage } from '@/components/media/SmartImage';
import { SocialIcon } from '@/components/ui/SocialIcon';
import { getProjectCategoryLabel, getProjects } from '@/utils/projects';
import { isFilled, isUsableUrl } from '@/utils/content';
import { useScrollReveal } from '@/animations/reveals';
import styles from './DetailHero.module.css';

/** Project title, tagline, live/code buttons and the large cover image. */
export function DetailHero({ project }) {
  const ref = useRef(null);
  useScrollReveal(ref, { start: 'top 98%' });
  const number = String(getProjects().indexOf(project) + 1).padStart(2, '0');
  const live = isUsableUrl(project.links?.live) ? project.links.live : null;
  const github = isUsableUrl(project.links?.github) ? project.links.github : null;

  return (
    <section ref={ref} className={styles.hero} aria-labelledby="project-title" style={{ '--accent': project.accent }}>
      <div className={styles.glow} aria-hidden="true" />
      <div className="container">
        <Link to="/projects" className={styles.back} data-cursor="hover" data-reveal>
          <ArrowLeft size={16} aria-hidden="true" /> All projects
        </Link>

        <div className={styles.head}>
          <div data-reveal>
            <SectionLabel log="04" title={`Project P/${number}`} note={getProjectCategoryLabel(project)} />
          </div>
          <SplitReveal as="h1" id="project-title" trigger="mount" className={styles.title}>
            {project.title}
          </SplitReveal>
          {isFilled(project.tagline) && (
            <p className={styles.tagline} data-reveal>
              {project.tagline}
            </p>
          )}
          {(live || github) && (
            <div className={styles.actions} data-reveal>
              {live && (
                <Button href={live} size="lg" icon={ArrowUpRight} magnetic>
                  View live demo
                </Button>
              )}
              {github && (
                <Button href={github} size="lg" variant="secondary">
                  <SocialIcon id="github" size={18} /> View code on GitHub
                </Button>
              )}
            </div>
          )}
        </div>

        <div className={styles.cover} data-reveal="fade">
          <SmartImage
            src={project.cover}
            alt={isFilled(project.coverAlt) ? project.coverAlt : `${project.title} cover`}
            label={project.title}
            accent={project.accent}
            ratio="16 / 9"
            priority
          />
        </div>
      </div>
    </section>
  );
}
