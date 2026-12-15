import { useMemo } from 'react';
import { marked } from 'marked';
import { LEGAL_EFFECTIVE, LEGAL_VERSION, legalDocs, type LegalDocKey } from '../content/legal';
import { usePageMeta } from '../lib/usePageMeta';

export function Legal({ doc }: { doc: LegalDocKey }) {
  const { title, body } = legalDocs[doc];
  usePageMeta({ title: `${title} — Zenyra Intelligence`, description: `Zenyra Intelligence ${title}.` });

  // The markdown is our own file in the repo, not visitor input.
  const html = useMemo(() => marked.parse(body, { async: false }) as string, [body]);

  return (
    <section className="bg-hero">
      <div className="mx-auto max-w-3xl px-5 pb-16 pt-10 md:px-8 md:pt-14">
        <h1 className="font-display text-4xl font-extrabold tracking-tight md:text-5xl">{title}</h1>
        <p className="mt-3 text-sm text-zen-muted">
          Version {LEGAL_VERSION} · Effective {LEGAL_EFFECTIVE}
        </p>
        <div
          className="legal mt-8 rounded-3xl border border-zen-border/70 bg-white p-7 shadow-card md:p-10"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      </div>
    </section>
  );
}
