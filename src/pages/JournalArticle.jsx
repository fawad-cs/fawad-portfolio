import { useRef } from 'react';
import { Link, useParams } from 'react-router';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { PageShell } from '@/layouts/PageShell';
import { JsonLd } from '@/components/seo/JsonLd';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { SplitReveal } from '@/components/text/SplitReveal';
import { SmartImage } from '@/components/media/SmartImage';
import { ArticleBody } from '@/components/text/ArticleBody';
import { journalTypes } from '@/data/journal';
import { getPost, getPosts, getReadingMinutes } from '@/utils/journal';
import { formatDate } from '@/utils/formatDate';
import { isFilled } from '@/utils/content';
import { articleSchema } from '@/utils/structuredData';
import { useScrollReveal } from '@/animations/reveals';
import NotFound from './NotFound';
import styles from './JournalArticle.module.css';

/** Individual journal article: /journal/:slug (unknown or draft-in-production slugs → 404). */
export default function JournalArticle() {
  const { slug } = useParams();
  const post = getPost(slug);
  if (!post) return <NotFound />;
  return <ArticleView key={post.slug} post={post} />;
}

function ArticleView({ post }) {
  const ref = useRef(null);
  useScrollReveal(ref, { start: 'top 98%' });
  const posts = getPosts();
  const i = posts.indexOf(post);
  const newer = i > 0 ? posts[i - 1] : null;
  const older = i < posts.length - 1 ? posts[i + 1] : null;

  return (
    <PageShell seo={{ title: post.title, description: post.excerpt, image: isFilled(post.cover) ? post.cover : undefined, type: 'article', noindex: Boolean(post.draft) }}>
      {!post.draft && <JsonLd data={articleSchema(post)} />}
      <article ref={ref} className={styles.article} aria-labelledby="article-title">
        <header className={`container ${styles.header}`}>
          <Link to="/journal" className={styles.back} data-cursor="hover" data-reveal>
            <ArrowLeft size={16} aria-hidden="true" /> Journal
          </Link>
          <div data-reveal>
            <SectionLabel log="09" title={journalTypes[post.type] ?? 'Journal'} note={`${formatDate(post.date)} · ${getReadingMinutes(post)} min read`} />
          </div>
          {post.draft && (
            <p className={styles.draft} data-reveal>
              Draft — visible only in development. It will not appear on the live site.
            </p>
          )}
          <SplitReveal as="h1" id="article-title" trigger="mount" className={styles.title}>
            {post.title}
          </SplitReveal>
          {isFilled(post.excerpt) && (
            <p className={styles.excerpt} data-reveal>
              {post.excerpt}
            </p>
          )}
          {post.tags?.length > 0 && (
            <p className={styles.tags} data-reveal>
              {post.tags.map((t) => (
                <span key={t}>#{t}</span>
              ))}
            </p>
          )}
        </header>

        {isFilled(post.cover) && (
          <div className={`container ${styles.cover}`} data-reveal="fade">
            <SmartImage src={post.cover} alt="" ratio="16 / 8" priority />
          </div>
        )}

        <div className={`container ${styles.content}`} data-reveal>
          <ArticleBody blocks={post.body} />
        </div>

        <nav className={`container ${styles.pager}`} aria-label="More journal entries">
          {older ? (
            <Link to={`/journal/${older.slug}`} className={styles.page} data-cursor="hover">
              <span className={styles.dir}>
                <ArrowLeft size={14} aria-hidden="true" /> Older entry
              </span>
              <span className={styles.name}>{older.title}</span>
            </Link>
          ) : (
            <span />
          )}
          {newer ? (
            <Link to={`/journal/${newer.slug}`} className={`${styles.page} ${styles.right}`} data-cursor="hover">
              <span className={styles.dir}>
                Newer entry <ArrowRight size={14} aria-hidden="true" />
              </span>
              <span className={styles.name}>{newer.title}</span>
            </Link>
          ) : (
            <Link to="/journal" className={`${styles.page} ${styles.right}`} data-cursor="hover">
              <span className={styles.dir}>
                Back <ArrowRight size={14} aria-hidden="true" />
              </span>
              <span className={styles.name}>All entries</span>
            </Link>
          )}
        </nav>
      </article>
    </PageShell>
  );
}
