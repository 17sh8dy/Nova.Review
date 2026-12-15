import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { api } from '../auth.tsx';
import { siteSlug } from '../lib/products.ts';
import { ProductIcon, productColor } from '../components/ProductIcon.tsx';
import { Stars } from '../ui.tsx';

interface Summary {
  slug: string;
  name: string;
  tagline: string;
  url: string;
  count: number;
  average: number;
  openSuggestions: number;
  website: { count: number; average: number } | null;
}

/** The ⋯ menu on a card. A product with an app and a website asks which one you are reviewing. */
function CardMenu({ product, go }: { product: Summary; go: (to: string) => void }) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => { if (!root.current?.contains(e.target as Node)) setOpen(false); };
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpen(false); trigger.current?.focus(); } };
    document.addEventListener('click', onClick);
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('click', onClick); document.removeEventListener('keydown', onKey); };
  }, [open]);

  const item = (label: string, slug: string) => (
    <button type="button" role="menuitem" onClick={() => go(`/p/${slug}`)}>{label}</button>
  );

  return (
    <div className="more card__more" ref={root}>
      <button ref={trigger} type="button" className="link more__btn" aria-label={`Options for ${product.name}`} aria-haspopup="menu" aria-expanded={open} onClick={() => setOpen(v => !v)}>⋯</button>
      {open && (
        <div className="more__menu" role="menu">
          {product.website ? (
            <>
              {item('Review the app', product.slug)}
              {item('Review the website', siteSlug(product.slug))}
            </>
          ) : (
            item('Write a review', product.slug)
          )}
        </div>
      )}
    </div>
  );
}

export default function Home({ go }: { go: (to: string) => void }) {
  const [products, setProducts] = useState<Summary[] | null>(null);
  const [error, setError] = useState('');
  useEffect(() => {
    api<Summary[]>('/api/products').then(setProducts).catch(() => setError('Could not load products.'));
  }, []);
  return (
    <>
      <h1>What people think of Nova</h1>
      <p className="lede">Honest reviews and ideas for every public Nova product. No account needed.</p>
      {error && <p className="error">{error}</p>}
      <div className="grid">
        {products?.map(p => (
          <div key={p.slug} className="card" style={{ '--tint': productColor(p.slug) } as CSSProperties}>
            <CardMenu product={p} go={go} />
            <a className="card__link" href={`/p/${p.slug}`} onClick={e => (e.preventDefault(), go(`/p/${p.slug}`))}>
              <ProductIcon slug={p.slug} />
              <h2>{p.name}</h2>
              <p className="muted">{p.tagline}</p>
              {p.count ? (
                <span className="summary"><Stars value={p.average} size={16} /><b>{p.average.toFixed(1)}</b> <span className="muted">({p.count})</span></span>
              ) : (
                <span className="muted">No reviews yet</span>
              )}
              <p className="muted small">{p.openSuggestions} open suggestion{p.openSuggestions === 1 ? '' : 's'}</p>
            </a>
            {p.website?.count ? (
              <a className="muted small" href={`/p/${siteSlug(p.slug)}`} onClick={e => (e.preventDefault(), go(`/p/${siteSlug(p.slug)}`))}>
                Website: {p.website.average.toFixed(1)} ★ ({p.website.count})
              </a>
            ) : null}
            <a className="button small" href={p.url} target="_blank" rel="noopener noreferrer">Visit ↗</a>
          </div>
        ))}
      </div>
    </>
  );
}
