export function SiteFooter() {
  return (
    <footer className="bg-zen-navy text-zen-dim">
      <div className="mx-auto flex max-w-6xl flex-wrap items-end justify-between gap-6 border-t border-zen-line/60 px-5 py-10 text-sm md:px-8">
        <img
          src="/brand/zenyra-lockup-on-dark.png"
          alt="Zenyra Intelligence"
          width="600"
          height="460"
          className="h-24 w-auto"
        />
        <div className="flex flex-col gap-2 md:items-end">
          <a href="mailto:team@zenyra.app" className="hover:text-white">team@zenyra.app</a>
          <p>© {new Date().getFullYear()} Zenyra Intelligence LLC</p>
        </div>
      </div>
    </footer>
  );
}
