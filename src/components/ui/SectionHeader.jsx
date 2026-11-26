import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';
import { SplitReveal } from '@/components/text/SplitReveal';
import { SectionLabel } from './SectionLabel';
import { cn } from '@/utils/cn';
import styles from './SectionHeader.module.css';

/**
 * Standard section opening: mono log label, a display headline that reveals line by line,
 * and an optional link on the right ("All projects →").
 *
 * <SectionHeader log="03" label="Work" title={<>Featured <span className="serif-accent">work</span></>}
 *                link={{ to: '/projects', label: 'All projects' }} />
 */
export function SectionHeader({ log, label, note, title, id, link, as = 'h2', className, children }) {
  return (
    <header className={cn(styles.header, className)}>
      <div className={styles.text}>
        <SectionLabel log={log} title={label} note={note} />
        <SplitReveal as={as} id={id} className={`display-h2 ${styles.title}`}>
          {title}
        </SplitReveal>
        {children}
      </div>
      {link && (
        <Link to={link.to} className={styles.link} data-cursor="hover">
          {link.label}
          <ArrowRight size={18} strokeWidth={1.8} aria-hidden="true" />
        </Link>
      )}
    </header>
  );
}
