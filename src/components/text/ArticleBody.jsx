import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { SmartImage } from '@/components/media/SmartImage';
import { isFilled } from '@/utils/content';
import styles from './ArticleBody.module.css';

/**
 * Renders a journal article from simple content blocks (see src/data/journal.js):
 * p · h2 · h3 · quote · code · image · list
 */
export function ArticleBody({ blocks = [] }) {
  return (
    <div className={styles.body}>
      {blocks.map((b, i) => {
        const key = `${b.type}-${i}`;
        switch (b.type) {
          case 'h2':
            return <h2 key={key}>{b.text}</h2>;
          case 'h3':
            return <h3 key={key}>{b.text}</h3>;
          case 'quote':
            return (
              <blockquote key={key}>
                <p>{b.text}</p>
                {isFilled(b.cite) && <cite>— {b.cite}</cite>}
              </blockquote>
            );
          case 'code':
            return <CodeBlock key={key} lang={b.lang} code={b.text} />;
          case 'image':
            return (
              <figure key={key} className={styles.figure}>
                <SmartImage src={b.src} alt={b.alt ?? ''} ratio={b.ratio ?? '16 / 9'} />
                {isFilled(b.caption) && <figcaption>{b.caption}</figcaption>}
              </figure>
            );
          case 'list':
            return b.ordered ? (
              <ol key={key}>
                {b.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ol>
            ) : (
              <ul key={key}>
                {b.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            );
          case 'p':
          default:
            return <p key={key}>{b.text}</p>;
        }
      })}
    </div>
  );
}

function CodeBlock({ lang, code }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard unavailable — nothing to do */
    }
  };
  return (
    <div className={styles.code}>
      <div className={styles.codeBar}>
        <span className="mono-label">{lang || 'code'}</span>
        <button type="button" onClick={copy} className={styles.copy} aria-label={copied ? 'Code copied' : 'Copy code'}>
          {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
      <pre tabIndex={0}>
        <code>{code}</code>
      </pre>
    </div>
  );
}
