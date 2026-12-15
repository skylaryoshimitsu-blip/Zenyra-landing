import { Link } from 'react-router-dom';

export function SiteFooter() {
  return (
    <footer className="border-t border-zen-border bg-white text-zen-muted">
      <div className="mx-auto flex max-w-6xl flex-wrap items-end justify-between gap-6 px-5 py-10 text-sm md:px-8">
        <img
          src="/brand/zenyra-lockup.png"
          alt="Zenyra Intelligence"
          width="600"
          height="460"
          className="h-24 w-auto"
        />
        <div className="flex flex-col gap-2 md:items-end">
          <div className="flex gap-5">
            <Link to="/terms" className="hover:text-zen-ink">Terms</Link>
            <Link to="/privacy" className="hover:text-zen-ink">Privacy</Link>
            <a href="mailto:team@zenyra.app" className="hover:text-zen-ink">team@zenyra.app</a>
          </div>
          <p>© {new Date().getFullYear()} Zenyra Intelligence LLC</p>
        </div>
      </div>
    </footer>
  );
}
