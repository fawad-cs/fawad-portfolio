import { useRef } from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { FeaturedProject } from '@/components/cards/FeaturedProject';
import { getFeaturedProjects, getProjects } from '@/utils/projects';
import { useScrollReveal } from '@/animations/reveals';
import styles from './FeaturedProjects.module.css';

/** Featured projects (featured: true in src/data/projects.js), alternating layout. */
export function FeaturedProjects() {
  const ref = useRef(null);
  useScrollReveal(ref);
  const featured = getFeaturedProjects();
  const total = getProjects().length;
  if (featured.length === 0) return null;

  return (
    <section ref={ref} className="section section--alt" aria-labelledby="featured-title">
      <div className="container">
        <SectionHeader
          log="03"
          label="Work"
          note="Selected projects"
          id="featured-title"
          title={
            <>
              Featured <span className="serif-accent">work</span>
            </>
          }
          link={{ to: '/projects', label: `All projects (${total})` }}
        />
        <div className={styles.list}>
          {featured.map((project, i) => (
            <FeaturedProject key={project.slug} project={project} index={i} reverse={i % 2 === 1} />
          ))}
        </div>
      </div>
    </section>
  );
}
