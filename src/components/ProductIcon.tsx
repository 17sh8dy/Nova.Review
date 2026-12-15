/** One icon set for the product switcher and the product cards. Path data for 24px stroke icons. */
export const ICON = {
  cut: 'M6.5 4a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5Zm0 11a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM20 5 7 18M8.4 8.4 20 19',
  play: 'M6.5 7.5h11a4 4 0 0 1 4 4v2a4 4 0 0 1-4 4h-11a4 4 0 0 1-4-4v-2a4 4 0 0 1 4-4ZM7 10.5v4M5 12.5h4',
  spark: 'M12 3.5 13.9 9l5.6 1.9-5.6 1.9L12 18.4l-1.9-5.6L4.5 10.9 10.1 9 12 3.5ZM18.5 4v3M20 5.5h-3',
  help: 'M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18Zm0 5.5a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7ZM5.6 5.6l3.9 3.9M14.5 14.5l3.9 3.9M18.4 5.6l-3.9 3.9M9.5 14.5l-3.9 3.9',
  globe: 'M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18ZM3 12h18M12 3c2.5 2.5 3.8 5.7 3.8 9s-1.3 6.5-3.8 9c-2.5-2.5-3.8-5.7-3.8-9S9.5 5.5 12 3Z',
  doc: 'M6.5 3h7.2L19 8.3V20a1 1 0 0 1-1 1H6.5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1ZM13.5 3v5.5H19M8.5 13h7M8.5 16.5h5',
  home: 'M3.5 11 12 4l8.5 7M5.5 9.5V20h13V9.5M10 20v-5.5h4V20',
  star: 'm12 3.5 2.5 5.3 5.8.7-4.3 4 1.1 5.7L12 16.3 6.9 19.2 8 13.5l-4.3-4 5.8-.7L12 3.5Z'
};

export function Glyph({ d, size = 18 }: { d: string; size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

const LOOK: Record<string, { icon: string; color: string }> = {
  atlas: { icon: ICON.spark, color: '#8b7cff' },
  nova: { icon: ICON.home, color: '#5cc8ff' },
  'nova-cut': { icon: ICON.cut, color: '#ff8a65' },
  'nova-help': { icon: ICON.help, color: '#4fd6a0' },
  'nova-legal': { icon: ICON.doc, color: '#c3bdd6' },
  'replay-gg': { icon: ICON.play, color: '#ff6b9a' },
  vexa: { icon: ICON.globe, color: '#ffc857' }
};

/** A product's colour, for anything that should match its icon. */
export const productColor = (slug: string) => LOOK[slug]?.color ?? '#8b7cff';

/** The coloured tile that identifies a product. A website uses its app's slug here. */
export function ProductIcon({ slug, size = 44 }: { slug: string; size?: number }) {
  return (
    <span className="product-icon" style={{ color: productColor(slug), width: size, height: size }}>
      <Glyph d={LOOK[slug]?.icon ?? ICON.star} size={Math.round(size * 0.55)} />
    </span>
  );
}
