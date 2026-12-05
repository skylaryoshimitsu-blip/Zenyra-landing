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
};

export type CaseStudy = {
  label: string;
  title: string;
  body: string;
  credit?: string;
  imageNote: string;
  /** Keep false until the client has said yes; unpublished cases are not rendered. */
  published: boolean;
};

export type Faq = { q: string; a: string };
