import { Link, useParams } from 'react-router-dom';
import { usePageMeta } from '../lib/usePageMeta';
import { formatDate, formatLabel, toBlocks, useInsight } from '../lib/insights';
import { CtaBand } from '../components/ui/Blocks';

export function InsightPost() {
  const { slug } = useParams();
  const post = useInsight(slug);

  usePageMeta({
    title: post ? `${post.title} — Zenyra Insights` : 'Insights — Zenyra Intelligence',
    description: post?.excerpt ?? 'Data-driven notes for Medicare agency owners.',
  });

  return (
    <>
      <article className="bg-hero">
        <div className="mx-auto max-w-3xl px-5 pb-12 pt-12 md:px-8 md:pt-16">
          <Link to="/insights" className="text-sm font-semibold text-zen-violet-dark">← All insights</Link>

          {post === undefined && <p className="mt-10 text-zen-muted">Loading…</p>}
          {post === null && (
            <div className="mt-10">
              <h1 className="font-display text-3xl font-extrabold">This post isn't available.</h1>
              <p className="mt-3 text-zen-muted">It may have been moved. See all insights instead.</p>
            </div>
          )}

          {post && (
            <>
              <div className="mt-8 flex items-center gap-2.5 text-[13px]">
                <span className="rounded-full bg-white px-2.5 py-1 font-semibold text-[#2E2596] shadow-card">{formatLabel(post.format)}</span>
                <span className="text-[#6A7190]">{formatDate(post.date)} · Tahj Williams</span>
              </div>
              <h1 className="font-display mt-4 text-[34px] font-extrabold leading-[1.1] md:text-5xl">{post.title}</h1>

              <div className="mt-8 flex flex-col gap-4 rounded-3xl border border-zen-border/70 bg-white p-7 text-[17px] leading-relaxed shadow-card md:p-10">
                {toBlocks(post.body).map((b, i) =>
                  b.kind === 'list' ? (
                    <ul key={i} className="flex list-disc flex-col gap-2 pl-6 marker:text-zen-purple">
                      {b.items.map((it) => (
                        <li key={it}>{it}</li>
                      ))}
                    </ul>
                  ) : b.kind === 'label' ? (
                    <h2 key={i} className="font-display mt-3 text-xl font-extrabold">{b.text}</h2>
                  ) : (
                    <p key={i}>{b.text}</p>
                  ),
                )}

                {post.postedUrl && (
                  <a href={post.postedUrl} target="_blank" rel="noopener noreferrer" className="mt-2 font-semibold text-zen-violet-dark">
                    Discuss on LinkedIn →
                  </a>
                )}
              </div>

              {post.sources.length > 0 && (
                <div className="mt-8">
                  <h2 className="text-sm font-semibold uppercase tracking-[0.08em]">Sources</h2>
                  <ol className="mt-3 flex list-decimal flex-col gap-2 pl-5 text-[15px] text-zen-muted">
                    {post.sources.map((s) => (
                      <li key={s.url}>
                        <a href={s.url} target="_blank" rel="noopener noreferrer" className="underline decoration-zen-border underline-offset-2 hover:text-zen-ink">
                          {s.title}
                        </a>
                      </li>
                    ))}
                  </ol>
                </div>
              )}
            </>
          )}
        </div>
      </article>

      <div className="pt-12">
        <CtaBand
          heading="See what this means for your agency."
          body="Drop in one month of submissions and get your top three moves in seconds."
          primary={{ label: 'Start my free audit', to: '/audit' }}
          secondary={{ label: 'Book a call', to: '/book' }}
        />
      </div>
    </>
  );
}
