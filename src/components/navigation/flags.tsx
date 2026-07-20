/**
 * Inline SVG flags for the language switcher — emoji flags render as plain
 * "ES"/"US" text on Windows (no color-flag glyphs in most fonts), so these
 * guarantee the flag actually shows up everywhere.
 */
interface FlagProps {
  size?: number;
}

const wrapperStyle = (size: number): React.CSSProperties => ({
  display: 'inline-block',
  width: size,
  height: size * 0.72,
  borderRadius: 3,
  overflow: 'hidden',
  flexShrink: 0,
  boxShadow: '0 0 0 1px rgba(255,255,255,0.25)',
});

export function FlagES({ size = 18 }: FlagProps) {
  return (
    <span style={wrapperStyle(size)}>
      <svg viewBox="0 0 30 20" width="100%" height="100%" preserveAspectRatio="none">
        <rect width="30" height="20" fill="#AA151B" />
        <rect y="5" width="30" height="10" fill="#F1BF00" />
      </svg>
    </span>
  );
}

export function FlagUS({ size = 18 }: FlagProps) {
  const stripeH = 20 / 13;
  const stripes = Array.from({ length: 6 }, (_, i) => (i * 2 + 1) * stripeH);
  return (
    <span style={wrapperStyle(size)}>
      <svg viewBox="0 0 30 20" width="100%" height="100%" preserveAspectRatio="none">
        <rect width="30" height="20" fill="#B22234" />
        {stripes.map((y) => (
          <rect key={y} y={y} width="30" height={stripeH} fill="#fff" />
        ))}
        <rect width="12" height="10.77" fill="#3C3B6E" />
      </svg>
    </span>
  );
}
