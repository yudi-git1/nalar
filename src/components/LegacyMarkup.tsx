import type { HTMLAttributes } from 'react';

type LegacyMarkupProps = HTMLAttributes<HTMLDivElement> & { html: string };

/** Mounts an original NALAR HTML section without redesigning its existing markup. */
export default function LegacyMarkup({ html, ...props }: LegacyMarkupProps) {
  return <div {...props} dangerouslySetInnerHTML={{ __html: html }} />;
}
