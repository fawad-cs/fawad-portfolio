import { socialLinks } from '@/config/social.config';
import { isUsableUrl } from '@/utils/content';
import { useSound } from '@/context/SoundContext';
import { cn } from '@/utils/cn';
import { SocialIcon } from './SocialIcon';
import styles from './SocialLinks.module.css';

/** Only links with a real URL (not TODO) and show: true. */
export const getVisibleSocialLinks = () => socialLinks.filter((s) => s.show && isUsableUrl(s.url));

/**
 * Social links from src/config/social.config.js.
 * variant: 'icons' (round icon buttons) | 'list' (icon + label rows)
 */
export function SocialLinks({ variant = 'icons', exclude = [], className }) {
  const { play } = useSound();
  const links = getVisibleSocialLinks().filter((s) => !exclude.includes(s.id));
  if (links.length === 0) return null;

  return (
    <ul role="list" className={cn(styles.root, variant === 'icons' ? styles.icons : styles.rows, className)}>
      {links.map((s) => {
        const external = /^https?:\/\//i.test(s.url);
        return (
          <li key={s.id}>
            <a
              href={s.url}
              className={styles.link}
              aria-label={variant === 'icons' ? s.label : undefined}
              onClick={() => play('click')}
              data-cursor="hover"
              {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
            >
              <SocialIcon id={s.id} size={variant === 'icons' ? 18 : 16} />
              {variant === 'list' && <span>{s.label}</span>}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
