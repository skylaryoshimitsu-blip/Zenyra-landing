import { Link } from 'react-router-dom';
import { formatDate, formatLabel, type InsightSummary } from '../lib/insights';

export function InsightCard({ post }: { post: InsightSummary }) {
  return (
    <Link
      to={`/insights/${post.slug}`}
      className="group flex flex-col gap-3 rounded-[18px] border border-zen-border/70 bg-white p-7 shadow-card transition hover:border-[#C9C3FF]"
    >
      <div className="flex items-center gap-2.5 text-[13px]">
        <span className="rounded-full bg-zen-violet-soft px-2.5 py-1 font-semibold text-[#2E2596]">{formatLabel(post.format)}</span>
        <span className="text-[#6A7190]">{formatDate(post.date)}</span>
      </div>
      <h3 className="font-display text-xl font-extrabold leading-snug text-zen-ink">{post.title}</h3>
      <p className="leading-relaxed text-zen-muted">{post.excerpt}</p>
      <span className="mt-auto pt-1 font-semibold text-zen-violet-dark group-hover:text-[#2E2596]">Read →</span>
    </Link>
  );
}
