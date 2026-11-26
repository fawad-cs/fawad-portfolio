import { ArrowUpRight } from 'lucide-react';
import { PageShell } from '@/layouts/PageShell';
import { PageHero } from '@/components/ui/PageHero';
import { ControlGrid } from '@/components/media/ControlGrid';
import { Button } from '@/components/ui/Button';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { ServiceList } from '@/sections/services/ServiceList';
import { Process } from '@/sections/services/Process';
import { CollabCTA } from '@/sections/home/CollabCTA';
import { services, servicesIntro } from '@/data/services';
import styles from './Services.module.css';

/** PAGE 07 — Services: development capabilities, process and a collaboration CTA. */
export default function Services() {
  const { before, accent, after } = servicesIntro.title;
  return (
    <PageShell seo={{ title: 'Services', description: servicesIntro.lead }}>
      <PageHero
        log="07"
        label="Services"
        note="Mission control"
        title={
          <>
            {before} <span className="serif-accent">{accent}</span> {after}
          </>
        }
        lead={servicesIntro.lead}
        backdrop={<ControlGrid count={services.filter((s) => s.show).length} />}
      >
        <div className={styles.row}>
          <StatusBadge />
          <Button to="/contact" icon={ArrowUpRight} magnetic>
            Start a conversation
          </Button>
        </div>
      </PageHero>
      <ServiceList />
      <Process />
      <CollabCTA />
    </PageShell>
  );
}
