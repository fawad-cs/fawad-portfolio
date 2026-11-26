import { useParams } from 'react-router';
import { PageShell } from '@/layouts/PageShell';
import { JsonLd } from '@/components/seo/JsonLd';
import { DetailHero } from '@/sections/project-detail/DetailHero';
import { CaseStudy } from '@/sections/project-detail/CaseStudy';
import { ProjectNav } from '@/sections/project-detail/ProjectNav';
import { getProject } from '@/utils/projects';
import { isFilled } from '@/utils/content';
import { projectSchema } from '@/utils/structuredData';
import NotFound from './NotFound';

/**
 * PAGE 04 — Project detail. One component renders every project, driven by the slug
 * in the URL (/projects/:slug) and the data in src/data/projects.js.
 * Unknown or unpublished slugs show the 404 page.
 */
export default function ProjectDetail() {
  const { slug } = useParams();
  const project = getProject(slug);
  if (!project) return <NotFound />;

  return (
    <PageShell
      seo={{
        title: `${project.title} — Project`,
        description: isFilled(project.summary)
          ? project.summary
          : `${project.title}, a web project by Fawad.`,
        image: isFilled(project.cover) ? project.cover : undefined,
        type: 'article',
      }}
    >
      <JsonLd data={projectSchema(project)} />
      <DetailHero project={project} />
      <CaseStudy project={project} />
      <ProjectNav project={project} />
    </PageShell>
  );
}
