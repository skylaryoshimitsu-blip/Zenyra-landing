import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Nav } from './Nav';
import { SiteFooter } from './SiteFooter';

export function Layout() {
  const { pathname } = useLocation();

  // Start each page at the top when navigating between routes.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="min-h-screen bg-zen-page font-sans text-zen-ink">
      <Nav />
      <main>
        <Outlet />
      </main>
      <SiteFooter />
    </div>
  );
}
