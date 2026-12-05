import { Link } from 'react-router-dom';

// Temporary stand-in for Phase 1 pages that are built in later commits on this branch.
export function ComingSoon({ title }: { title: string }) {
  return (
    <section className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-24 md:px-8">
      <h1 className="font-display text-4xl font-bold">{title}</h1>
      <p className="text-zen-muted">This page is being built.</p>
      <Link to="/" className="font-semibold text-zen-violet-dark">Back to home</Link>
    </section>
  );
}
