import { useState } from 'react';
import { Link } from 'react-router';
import { useLenis } from 'lenis/react';
import { ArrowUp, ArrowUpRight, Check, Copy } from 'lucide-react';
import { Monogram } from '@/components/brand/Monogram';
import { Button } from '@/components/ui/Button';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { SocialLinks } from '@/components/ui/SocialLinks';
import { navigation } from '@/config/navigation.config';
import { contactConfig } from '@/config/contact.config';
import { siteConfig } from '@/config/site.config';
import { useSound } from '@/context/SoundContext';
import { isFilled } from '@/utils/content';
import styles from './Footer.module.css';

/**
 * Site footer: the big "LET'S WORK TOGETHER" sign-off, contact CTA, email (with copy),
 * page links, social links, availability, back-to-top and copyright.
 */
export function Footer() {
  const lenis = useLenis();
  const { play } = useSound();
  const [copied, setCopied] = useState(false);
  const year = new Date().getFullYear();

  const toTop = () => {
    play('whoosh');
    if (lenis) lenis.scrollTo(0, { duration: 1.6 });
    else window.scrollTo({ top: 0, behavior: 'smooth' });
    document.getElementById('main')?.focus({ preventScroll: true });
  };

  const copyEmail = async () => {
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
    <footer className={styles.footer}>
      <div className={styles.cosmos} aria-hidden="true">
        <svg className={styles.orbit} viewBox="0 0 1200 600" preserveAspectRatio="none">
          <path d="M-50 560 C 300 380, 820 300, 1250 40" />
          <path d="M-50 600 C 340 440, 860 380, 1250 150" />
        </svg>
        <span className={styles.horizon} />
      </div>

      <div className={`container ${styles.inner}`}>
        <div className={styles.signoff}>
          <p className="mono-label">
            LOG 10 / <span className={styles.violet}>Open channel</span>
          </p>
          <h2 className={styles.big}>
            <span className={styles.line}>Let&apos;s work</span>
            <span className={`${styles.line} ${styles.outline}`}>
              together<span className={styles.dot} aria-hidden="true" />
            </span>
          </h2>

          <div className={styles.ctaRow}>
            <Button to="/contact" size="lg" icon={ArrowUpRight} magnetic>
              Start a conversation
            </Button>
            <div className={styles.emailWrap}>
              <a href={`mailto:${contactConfig.email}`} className={styles.email} data-cursor="hover">
                {contactConfig.email}
              </a>
              <button
                type="button"
                className={styles.copy}
                onClick={copyEmail}
                aria-label={copied ? 'Email copied' : 'Copy email address'}
                data-cursor="hover"
              >
                {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
              </button>
              <span className="sr-only" role="status">
                {copied ? 'Email address copied to clipboard' : ''}
              </span>
            </div>
          </div>
        </div>

        <div className={styles.grid}>
          <div className={styles.col}>
            <p className="mono-label">Status</p>
            <StatusBadge />
            {isFilled(contactConfig.locationLabel) && <p className={styles.small}>{contactConfig.locationLabel}</p>}
          </div>

          <nav className={styles.col} aria-label="Footer">
            <p className="mono-label">Navigate</p>
            <ul role="list" className={styles.pages}>
              {navigation.map((nav) => (
                <li key={nav.id}>
                  <Link to={nav.path} className={styles.pageLink} data-cursor="hover">
                    {nav.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className={styles.col}>
            <p className="mono-label">Connect</p>
            <SocialLinks variant="list" />
          </div>
        </div>

        <div className={styles.bottom}>
          <Monogram size={28} className={styles.mark} />
          <p className={styles.small}>
            © {year} {siteConfig.personName}. All rights reserved.
            {isFilled(siteConfig.astronaut.modelCredit) && <> · {siteConfig.astronaut.modelCredit}</>}
          </p>
          <button type="button" className={styles.top} onClick={toTop} data-cursor="hover">
            Back to top <ArrowUp size={16} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
