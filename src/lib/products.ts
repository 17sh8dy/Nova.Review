export interface Product {
  slug: string;
  name: string;
  tagline: string;
  /** Where "Visit" sends people so they can look around and try it. */
  url: string;
  /** Only public products can be reviewed. Flip to true when a product ships. */
  public: boolean;
  /** It is an app with its own website too, so each can be reviewed separately. */
  hasSite?: boolean;
}

export const PRODUCTS: Product[] = [
  { slug: 'atlas', name: 'Atlas', tagline: 'The desktop assistant.', url: 'https://atlas-website.shadylabs.workers.dev', public: true, hasSite: true },
  { slug: 'nova', name: 'Nova', tagline: 'The front door to the Nova ecosystem.', url: 'https://nova-780.pages.dev', public: true },
  { slug: 'nova-cut', name: 'Nova Cut', tagline: 'A video and photo editor for Windows.', url: 'https://nova-cut-site.shadylabs.workers.dev', public: true, hasSite: true },
  { slug: 'nova-help', name: 'Nova.Help', tagline: 'Support for every Nova product.', url: 'https://nova-help.shadylabs.workers.dev', public: true },
  { slug: 'nova-legal', name: 'Nova Legal', tagline: 'Legal information for the Nova ecosystem.', url: 'https://nova-legal.shadylabs.workers.dev', public: true },
  { slug: 'replay-gg', name: 'Replay.gg', tagline: 'Record full sessions or save the moment you almost missed.', url: 'https://replay-gg-site.shadylabs.workers.dev', public: true, hasSite: true },
  { slug: 'vexa', name: 'Vexa', tagline: 'A web browser that keeps your browsing on your own computer.', url: 'https://vexa.shadylabs.workers.dev', public: true, hasSite: true }
];

/**
 * A product's website is reviewed under its own slug ('atlas-site'), so its ratings, suggestions and
 * one-review-per-person rule stay apart from the app's, which keeps the plain slug.
 */
export const siteSlug = (slug: string) => `${slug}-site`;

const websiteOf = (p: Product): Product => ({
  ...p,
  slug: siteSlug(p.slug),
  name: `${p.name} Website`,
  tagline: `The website for ${p.name}.`,
  hasSite: false
});

/** Everything that can hold a review: each product, plus the website of those that have both. */
export const TARGETS: Product[] = PRODUCTS.flatMap(p => (p.hasSite ? [p, websiteOf(p)] : [p]));

export const reviewable = (slug: string) => TARGETS.find(p => p.slug === slug && p.public);
export const productName = (slug: string) => TARGETS.find(p => p.slug === slug)?.name ?? slug;

/** The product with both an app and a website that this slug is one half of, if any. */
export const pairOf = (slug: string) => PRODUCTS.find(p => p.hasSite && (p.slug === slug || siteSlug(p.slug) === slug));

export const SUGGESTION_STATUSES = ['open', 'planned', 'in_progress', 'done', 'declined'] as const;
export type SuggestionStatus = (typeof SUGGESTION_STATUSES)[number];
export const STATUS_LABELS: Record<SuggestionStatus, string> = {
  open: 'Open',
  planned: 'Planned',
  in_progress: 'In progress',
  done: 'Implemented',
  declined: 'Declined'
};

/** Where a Nova Account is edited. Nova.Review never edits a profile itself. */
export const NOVA_PROFILE_URL = 'https://nova-780.pages.dev/account/profile';
