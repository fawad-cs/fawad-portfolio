import { Link } from 'react-router';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { SmartImage } from '@/components/media/SmartImage';
import { Tag } from '@/components/ui/Tag';
import { SocialIcon } from '@/components/ui/SocialIcon';
import { getProjectCategoryLabel } from '@/utils/projects';
import { isFilled, isUsableUrl } from '@/utils/content';
import { cn } from '@/utils/cn';
import styles from './FeaturedProject.module.css';

/**
 * Large project showcase (Home + top of the Projects page).
 * Everything comes from src/data/projects.js; empty/TODO fields are simply not rendered.
 * `reverse` flips image and text for an alternating rhythm.
 */
export function FeaturedProject({ project, index, reverse = false, headingLevel = 3 }) {
  const Heading = `h${headingLevel}`;
  const detail = `/projects/${project.slug}`;
  const number = String(index + 1).padStart(2, '0');

  return (
    <article className={cn(styles.item, reverse && styles.reverse)} data-reveal>
      <Link
        to={detail}
        className={styles.media}
        data-cursor-label="View"
        aria-label={`${project.title} — view project`}
        tabIndex={-1}
      >
        <SmartImage
          src={project.cover}
          alt={isFilled(project.coverAlt) ? project.coverAlt : ''}
          label={project.title}
          accent={project.accent}
          ratio="16 / 10"
        />
      </Link>

      <div className={styles.body}>
        <p className={styles.meta}>
          <span>P/{number}</span>
          <span className={styles.cat}>{getProjectCategoryLabel(project)}</span>
          {isFilled(project.year) && <span>{project.year}</span>}
        </p>

        <Heading className={styles.title}>
          <Link to={detail} className={styles.titleLink}>
            {project.title}
          </Link>
        </Heading>

        {isFilled(project.summary) && <p className={styles.summary}>{project.summary}</p>}

        {project.tech?.length > 0 && (
          <ul role="list" className={styles.tags} aria-label="Technologies">
            {project.tech.map((t) => (
              <li key={t}>
                <Tag>{t}</Tag>
              </li>
            ))}
          </ul>
        )}

        <div className={styles.actions}>
          <Link to={detail} className={styles.primary} data-cursor="hover">
            View project <ArrowRight size={18} strokeWidth={1.8} aria-hidden="true" />
          </Link>
          {isUsableUrl(project.links?.live) && (
            <a href={project.links.live} target="_blank" rel="noopener noreferrer" className={styles.secondary} data-cursor="hover">
              Live demo <ArrowUpRight size={16} aria-hidden="true" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          )}
          {isUsableUrl(project.links?.github) && (
            <a href={project.links.github} target="_blank" rel="noopener noreferrer" className={styles.secondary} data-cursor="hover">
              <SocialIcon id="github" size={16} /> GitHub
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
