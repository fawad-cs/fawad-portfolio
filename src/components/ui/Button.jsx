import { useRef } from 'react';
import { Link } from 'react-router';
import { useMagnetic } from '@/hooks/useMagnetic';
import { useSound } from '@/context/SoundContext';
import { cn } from '@/utils/cn';
import styles from './Button.module.css';

/**
 * Pill button from the design system.
 *
 *   <Button to="/projects">Explore My Work</Button>                 internal link
 *   <Button href="https://…" variant="secondary">GitHub</Button>    external link (new tab)
 *   <Button onClick={fn} type="submit">Send</Button>                real <button>
 *
 * variant: 'primary' (violet fill, once per view) | 'secondary' (outline) | 'ghost' (no outline)
 * size: 'md' | 'lg' · icon: a lucide icon component · magnetic: pull toward pointer (desktop)
 */
export function Button({
  to,
  href,
  variant = 'primary',
  size = 'md',
  icon: Icon,
  iconPosition = 'end',
  magnetic = false,
  full = false,
  className,
  children,
  onClick,
  ...rest
}) {
  const ref = useRef(null);
  const { play } = useSound();
  useMagnetic(ref, { enabled: magnetic });

  const classes = cn(styles.button, styles[variant], styles[size], full && styles.full, className);
  const content = (
    <>
      {Icon && iconPosition === 'start' && <Icon size={18} strokeWidth={1.9} aria-hidden="true" className={styles.icon} />}
      <span className={styles.label}>{children}</span>
      {Icon && iconPosition === 'end' && <Icon size={18} strokeWidth={1.9} aria-hidden="true" className={styles.icon} />}
    </>
  );
  const handleClick = (e) => {
    play('click');
    onClick?.(e);
  };

  if (to) {
    return (
      <Link ref={ref} to={to} className={classes} onClick={handleClick} data-cursor="hover" {...rest}>
        {content}
      </Link>
    );
  }

  if (href) {
    const external = /^https?:\/\//i.test(href);
    return (
      <a
        ref={ref}
        href={href}
        className={classes}
        onClick={handleClick}
        data-cursor="hover"
        {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
        {...rest}
      >
        {content}
        {external && <span className="sr-only"> (opens in a new tab)</span>}
      </a>
    );
  }

  return (
    <button ref={ref} type="button" className={classes} onClick={handleClick} data-cursor="hover" {...rest}>
      {content}
    </button>
  );
}
