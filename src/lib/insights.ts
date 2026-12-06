import { useEffect, useState } from 'react';

export type InsightSummary = {
  slug: string;
  title: string;
  format: 'deep_dive' | 'single_stat' | null;
  date: string;
  excerpt: string;
};

export type InsightPost = InsightSummary & {
  body: string;
  postedUrl?: string | null;
  sources: { title: string; url: string }[];
};

export const formatLabel = (f: InsightSummary['format']) => (f === 'single_stat' ? 'One stat' : 'Deep dive');

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

/** Published founder posts, newest first. `null` while loading. */
export function useInsights() {
  const [posts, setPosts] = useState<InsightSummary[] | null>(null);
  useEffect(() => {
    let live = true;
    fetch('/api/insights')
      .then((r) => (r.ok ? r.json() : { posts: [] }))
      .then((d) => live && setPosts(d.posts ?? []))
      .catch(() => live && setPosts([]));
    return () => {
      live = false;
    };
  }, []);
  return posts;
}

/** One post by slug. `undefined` while loading, `null` if not found. */
export function useInsight(slug: string | undefined) {
  const [post, setPost] = useState<InsightPost | null | undefined>(undefined);
  useEffect(() => {
    if (!slug) return;
    let live = true;
    setPost(undefined);
    fetch(`/api/insights?slug=${encodeURIComponent(slug)}`)
      .then((r) => (r.ok ? r.json() : { post: null }))
      .then((d) => live && setPost(d.post ?? null))
      .catch(() => live && setPost(null));
    return () => {
      live = false;
    };
  }, [slug]);
  return post;
}

export type Block = { kind: 'p'; text: string } | { kind: 'label'; text: string } | { kind: 'list'; items: string[] };

/** Turns a LinkedIn post (blank-line paragraphs, "- " bullets, "Label:" lines) into blocks. */
export function toBlocks(body: string): Block[] {
  const blocks: Block[] = [];
  for (const chunk of body.split(/\n\s*\n/)) {
    let list: string[] = [];
    const flush = () => {
      if (list.length) blocks.push({ kind: 'list', items: list });
      list = [];
    };
    for (const raw of chunk.split('\n')) {
      const line = raw.trim();
      if (!line) continue;
      if (/^[-•]\s+/.test(line)) list.push(line.replace(/^[-•]\s+/, ''));
      else {
        flush();
        if (line.endsWith(':') && line.length <= 80) blocks.push({ kind: 'label', text: line.slice(0, -1) });
        else blocks.push({ kind: 'p', text: line });
      }
    }
    flush();
  }
  return blocks;
}
