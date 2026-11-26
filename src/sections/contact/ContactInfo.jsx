import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { SocialLinks, getVisibleSocialLinks } from '@/components/ui/SocialLinks';
import { contactConfig } from '@/config/contact.config';
import { useSound } from '@/context/SoundContext';
import { isFilled } from '@/utils/content';
import styles from './ContactInfo.module.css';

/** Direct contact details beside the form: email (with copy), availability, socials. */
export function ContactInfo() {
  const [copied, setCopied] = useState(false);
  const { play } = useSound();
  const hasSocial = getVisibleSocialLinks().some((s) => s.id !== 'email');

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(contactConfig.email);
      play('click');
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${contactConfig.email}`;
    }
  };

  return (
    <aside className={styles.info} aria-label="Contact details">
      <div className={styles.block}>
        <p className="mono-label">Direct line</p>
        <div className={styles.emailRow}>
          <a href={`mailto:${contactConfig.email}`} className={styles.email} data-cursor="hover">
            {contactConfig.email}
          </a>
          <button type="button" className={styles.copy} onClick={copy} aria-label={copied ? 'Email copied' : 'Copy email address'} data-cursor="hover">
            {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
          </button>
          <span className="sr-only" role="status">
            {copied ? 'Email address copied to clipboard' : ''}
          </span>
        </div>
      </div>

      <div className={styles.block}>
        <p className="mono-label">Status</p>
        <StatusBadge />
        {isFilled(contactConfig.responseNote) && <p className={styles.note}>{contactConfig.responseNote}</p>}
        {isFilled(contactConfig.locationLabel) && <p className={styles.note}>{contactConfig.locationLabel}</p>}
      </div>

      {hasSocial && (
        <div className={styles.block}>
          <p className="mono-label">Elsewhere</p>
          <SocialLinks variant="icons" exclude={['email']} />
        </div>
      )}

      <div className={styles.block}>
        <p className="mono-label">Good reasons to write</p>
        <ul role="list" className={styles.reasons}>
          <li>Internship opportunities</li>
          <li>Collaboration on a web project</li>
          <li>Frontend, React or Webflow work</li>
          <li>Feedback on my projects</li>
        </ul>
      </div>
    </aside>
  );
}
