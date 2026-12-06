/** `to` is a site path (/audit) or a full URL (https://…), which opens in a new tab. */
export type Cta = { label: string; to: string };

export type PageMeta = { title: string; description: string };

export type Card = {
  eyebrow?: string;
  title: string;
  body: string;
  cta?: Cta;
  /** Shows a small "Live" tag next to the eyebrow. */
  live?: boolean;
  /** Screenshot path under /public. */
  image?: string;
};

export type CaseStudy = {
  label: string;
  title: string;
  body: string;
  credit?: string;
  /** Screenshot path under /public; the card shows no image area until one is added. */
  image?: string;
  /** Unpublished cases are not rendered. */
  published: boolean;
};

export type Faq = { q: string; a: string };
