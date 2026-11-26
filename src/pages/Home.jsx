import { PageShell } from '@/layouts/PageShell';
import { Hero } from '@/sections/home/Hero';
import { Intro } from '@/sections/home/Intro';
import { FeaturedProjects } from '@/sections/home/FeaturedProjects';
import { SkillsPreview } from '@/sections/home/SkillsPreview';
import { JourneyPreview } from '@/sections/home/JourneyPreview';
import { ServicesPreview } from '@/sections/home/ServicesPreview';
import { CollabCTA } from '@/sections/home/CollabCTA';
import { siteConfig } from '@/config/site.config';

/** PAGE 01 — Home. The footer is added by the layout. */
export default function Home() {
  return (
    <PageShell seo={{ title: '', description: siteConfig.seo.defaultDescription }}>
      <Hero />
      <Intro />
      <FeaturedProjects />
      <SkillsPreview />
      <JourneyPreview />
      <ServicesPreview />
      <CollabCTA />
    </PageShell>
  );
}
