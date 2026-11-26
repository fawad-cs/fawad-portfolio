/**
 * Rendered for a split second while the first page's code downloads.
 * A plain void-coloured screen (no flash of white, no layout shift).
 * The cinematic loader (Batch 3) is layered above this.
 */
export default function BootFallback() {
  return <div aria-hidden="true" style={{ minHeight: '100dvh', background: 'var(--bg-void)' }} />;
}
