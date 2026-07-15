import type { ReactNode } from 'react';

// Translation strings use two lightweight, non-nesting inline tags instead of
// raw HTML: <accent>…</accent> (brand-pink italic) and <b>…</b> (bold white).
// Keeps dictionaries free of markup/styles while still allowing emphasis.
const TAG_RE = /<(accent|b)>(.*?)<\/\1>/g;

export function renderRich(text: string): ReactNode {
  const parts: ReactNode[] = [];
  let lastIndex = 0;
  let key = 0;
  let match: RegExpExecArray | null;
  TAG_RE.lastIndex = 0;
  while ((match = TAG_RE.exec(text))) {
    if (match.index > lastIndex) parts.push(text.slice(lastIndex, match.index));
    const [, tag, inner] = match;
    parts.push(
      tag === 'accent' ? (
        <span key={key++} style={{ color: 'var(--brand-primary)', fontStyle: 'italic' }}>
          {inner}
        </span>
      ) : (
        <b key={key++} style={{ color: '#fff' }}>
          {inner}
        </b>
      ),
    );
    lastIndex = TAG_RE.lastIndex;
  }
  if (lastIndex < text.length) parts.push(text.slice(lastIndex));
  return parts;
}
