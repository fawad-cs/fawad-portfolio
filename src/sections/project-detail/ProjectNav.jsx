import { useRef } from 'react';
import { Link } from 'react-router';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { ProjectCard } from '@/components/cards/ProjectCard';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { getAdjacentProjects, getProjects, getRelatedProjects } from '@/utils/projects';
import { useScrollReveal } from '@/animations/reveals';
import styles from './ProjectNav.module.css';

/** Related projects + large previous / next links. */
export function ProjectNav({ project }) {
  const ref = useRef(null);
  useScrollReveal(ref);
  const all = getProjects();
  const related = getRelatedProjects(project.slug, 3);
  const { previous, next } = getAdjacentProjects(project.slug);

  return (
    <section ref={ref} className="section section--alt" aria-label="More projects">
      <div className="container">
        {related.length > 0 && (
          <>
            <SectionHeader
              log="04"
              label="Related"
              note="Keep exploring"
              title={
                <>
                  Related <span className="serif-accent">projects</span>
                </>
              }
              link={{ to: '/projects', label: 'All projects' }}
            />
            <ul role="list" className={styles.related}>
              {related.map((p) => (
                <li key={p.slug} data-reveal>
                  <ProjectCard project={p} index={all.indexOf(p)} />
                </li>
              ))}
            </ul>
          </>
        )}

        {previous && next && (
          <nav className={styles.pager} aria-label="Previous and next project">
            <Link to={`/projects/${previous.slug}`} className={styles.page} rel="prev" data-cursor="hover" data-reveal>
              <span className={styles.dir}>
                <ArrowLeft size={16} aria-hidden="true" /> Previous project
              </span>
              <span className={styles.name}>{previous.title}</span>
            </Link>
            <Link to={`/projects/${next.slug}`} className={`${styles.page} ${styles.nextPage}`} rel="next" data-cursor="hover" data-reveal>
              <span className={styles.dir}>
                Next project <ArrowRight size={16} aria-hidden="true" />
              </span>
              <span className={styles.name}>{next.title}</span>
            </Link>
          </nav>
        )}
      </div>
    </section>
  );
}
