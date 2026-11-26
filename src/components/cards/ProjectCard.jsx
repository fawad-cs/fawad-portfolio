import { Link } from 'react-router';
import { ArrowUpRight } from 'lucide-react';
import { SmartImage } from '@/components/media/SmartImage';
import { SocialIcon } from '@/components/ui/SocialIcon';
import { Tag } from '@/components/ui/Tag';
import { getProjectCategoryLabel } from '@/utils/projects';
import { isFilled, isUsableUrl } from '@/utils/content';
import styles from './ProjectCard.module.css';

/**
 * Grid card for a project. The whole card links to the project page; Live / GitHub
 * appear as small extra links only when real URLs exist.
 */
export function ProjectCard({ project, index, headingLevel = 3 }) {
  const Heading = `h${headingLevel}`;
  const detail = `/projects/${project.slug}`;
  const live = isUsableUrl(project.links?.live) ? project.links.live : null;
  const github = isUsableUrl(project.links?.github) ? project.links.github : null;

  return (
    <article className={styles.card}>
      <SmartImage
        src={project.cover}
        alt={isFilled(project.coverAlt) ? project.coverAlt : ''}
        label={project.title}
        accent={project.accent}
        ratio="4 / 3"
        className={styles.image}
      />
      <div className={styles.body}>
        <p className={styles.meta}>
          {typeof index === 'number' && <span>P/{String(index + 1).padStart(2, '0')}</span>}
          <span className={styles.cat}>{getProjectCategoryLabel(project)}</span>
          {isFilled(project.year) && <span>{project.year}</span>}
        </p>
        <Heading className={styles.title}>
          <Link to={detail} className={styles.stretch} data-cursor-label="View">
            {project.title}
          </Link>
        </Heading>
        {isFilled(project.tagline) && <p className={styles.tagline}>{project.tagline}</p>}
        {project.tech?.length > 0 && (
          <ul role="list" className={styles.tags} aria-label="Technologies">
            {project.tech.slice(0, 4).map((t) => (
              <li key={t}>
                <Tag>{t}</Tag>
              </li>
            ))}
          </ul>
        )}
        {(live || github) && (
          <div className={styles.links}>
            {live && (
              <a href={live} target="_blank" rel="noopener noreferrer" className={styles.extLink} data-cursor="hover">
                Live <ArrowUpRight size={14} aria-hidden="true" />
                <span className="sr-only"> demo of {project.title} (opens in a new tab)</span>
              </a>
            )}
            {github && (
              <a href={github} target="_blank" rel="noopener noreferrer" className={styles.extLink} data-cursor="hover">
                <SocialIcon id="github" size={14} /> Code
                <span className="sr-only"> of {project.title} on GitHub (opens in a new tab)</span>
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
