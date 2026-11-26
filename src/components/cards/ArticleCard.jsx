import { Link } from 'react-router';
import { SmartImage } from '@/components/media/SmartImage';
import { journalTypes } from '@/data/journal';
import { formatDate } from '@/utils/formatDate';
import { getReadingMinutes } from '@/utils/journal';
import { isFilled } from '@/utils/content';
import { cn } from '@/utils/cn';
import styles from './ArticleCard.module.css';

/** Journal entry card. `featured` = large horizontal layout for the newest entry. */
export function ArticleCard({ post, featured = false, headingLevel = 3 }) {
  const Heading = `h${headingLevel}`;
  return (
    <article className={cn(styles.card, featured && styles.featured)}>
      <SmartImage
        src={post.cover}
        alt=""
        label={journalTypes[post.type] ?? 'Journal'}
        ratio={featured ? '16 / 10' : '16 / 9'}
        note="Field note"
        className={styles.image}
      />
      <div className={styles.body}>
        <p className={styles.meta}>
          <span className={styles.type}>{journalTypes[post.type] ?? 'Note'}</span>
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          <span>{getReadingMinutes(post)} min read</span>
          {post.draft && <span className={styles.draft}>Draft · dev only</span>}
        </p>
        <Heading className={styles.title}>
          <Link to={`/journal/${post.slug}`} className={styles.stretch} data-cursor-label="Read">
            {post.title}
          </Link>
        </Heading>
        {isFilled(post.excerpt) && <p className={styles.excerpt}>{post.excerpt}</p>}
        {post.tags?.length > 0 && (
          <p className={styles.tags}>
            {post.tags.map((t) => (
              <span key={t}>#{t}</span>
            ))}
          </p>
        )}
      </div>
    </article>
  );
}
