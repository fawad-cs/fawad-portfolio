/**
 * Structured data (schema.org) for search engines.
 * <JsonLd data={{ '@context': 'https://schema.org', '@type': 'Person', ... }} />
 */
export function JsonLd({ data }) {
  if (!data) return null;
  // "<" is escaped so content can never close the script tag early.
  const json = JSON.stringify(data).replace(/</g, '\\u003c');
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
