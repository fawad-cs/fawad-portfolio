import { ArrowUpRight } from 'lucide-react';
import { SmartImage } from '@/components/media/SmartImage';
import { formatDate } from '@/utils/formatDate';
import { isFilled, isUsableUrl } from '@/utils/content';
import styles from './AchievementCard.module.css';

/** One real achievement (certificate, milestone…) from src/data/achievements.js. */
export function AchievementCard({ item }) {
  return (
    <article className={styles.card}>
      {isFilled(item.image) && (
        <SmartImage src={item.image} alt={item.title} ratio="4 / 3" className={styles.image} />
      )}
      <div className={styles.body}>
        <p className={styles.meta}>
          <span className={styles.star} aria-hidden="true" />
          {isFilled(item.date) && <time dateTime={item.date}>{formatDate(item.date)}</time>}
          {isFilled(item.issuer) && <span>{item.issuer}</span>}
        </p>
        <h3 className={styles.title}>{item.title}</h3>
        {isFilled(item.description) && <p className={styles.text}>{item.description}</p>}
        {isUsableUrl(item.url) && (
          <a href={item.url} target="_blank" rel="noopener noreferrer" className={styles.link} data-cursor="hover">
            Verify <ArrowUpRight size={14} aria-hidden="true" />
            <span className="sr-only"> {item.title} (opens in a new tab)</span>
          </a>
        )}
      </div>
    </article>
  );
}
