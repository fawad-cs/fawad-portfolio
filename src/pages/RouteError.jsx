import { isRouteErrorResponse, Link, useRouteError } from 'react-router';
import styles from './RouteError.module.css';

/**
 * Shown if a page crashes or fails to load (for example, a lost connection while
 * downloading a page's code). Keeps the visitor oriented instead of a blank screen.
 */
export default function RouteError() {
  const error = useRouteError();
  const is404 = isRouteErrorResponse(error) && error.status === 404;

  if (import.meta.env.DEV) console.error(error);

  return (
    <main id="main" className={styles.wrap}>
      <p className="mono-label">{is404 ? 'LOG 404 / SIGNAL LOST' : 'SYSTEM / TRANSMISSION ERROR'}</p>
      <h1 className="display-h2">
        {is404 ? 'Lost in' : 'Something went'} <span className="serif-accent">{is404 ? 'space' : 'off course'}</span>
      </h1>
      <p className="body text-muted">
        {is404 ? 'This page drifted out of orbit.' : 'The page could not be loaded. Check your connection and try again.'}
      </p>
      <div className={styles.actions}>
        <button type="button" className={styles.button} onClick={() => window.location.reload()}>
          Try again
        </button>
        <Link to="/" className={styles.link}>
          Return to base
        </Link>
      </div>
    </main>
  );
}
