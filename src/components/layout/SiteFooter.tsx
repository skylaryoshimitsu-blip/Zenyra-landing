export function SiteFooter() {
  return (
    <footer className="bg-zen-navy text-zen-dim">
      <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-4 border-t border-zen-line/60 px-5 py-8 text-sm md:px-8">
        <p>© {new Date().getFullYear()} Zenyra Intelligence LLC</p>
        <div className="flex gap-5">
          <a href="mailto:team@zenyra.app" className="hover:text-white">team@zenyra.app</a>
        </div>
      </div>
    </footer>
  );
}
