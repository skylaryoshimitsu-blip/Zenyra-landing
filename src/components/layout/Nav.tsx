import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const links = [
  { to: '/insurance', label: 'Insurance' },
  { to: '/operators', label: 'Operators' },
  { to: '/products', label: 'Products' },
  { to: '/services', label: 'Services' },
  { to: '/work', label: 'Work' },
  { to: '/insights', label: 'Insights' },
  { to: '/about', label: 'About' },
];

export function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-40 border-b border-zen-border/70 bg-white/85 text-zen-ink backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 md:px-8 md:py-5">
        <Link to="/" aria-label="Zenyra Intelligence home" className="flex items-center gap-3">
          <img src="/brand/zenyra-mark.png" alt="" width="256" height="183" className="h-8 w-auto md:h-9" />
          {/* Lettering cut from the logo artwork so it matches exactly; one line on desktop, ZENYRA only on phones. */}
          <img src="/brand/zenyra-word.png" alt="" width="726" height="96" className="h-4 w-auto md:hidden" />
          <img src="/brand/zenyra-wordline.png" alt="" width="1776" height="96" className="hidden h-[18px] w-auto md:block" />
        </Link>

        <div className="hidden items-center gap-5 text-[15px] xl:flex">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) => (isActive ? 'font-semibold text-zen-ink' : 'text-zen-muted hover:text-zen-ink')}
            >
              {l.label}
            </NavLink>
          ))}
          <Link to="/book" className="rounded-[10px] bg-gradient-brand px-5 py-3 font-semibold text-white shadow-md shadow-indigo-500/20 hover:brightness-110">
            Book a call
          </Link>
        </div>

        <button
          type="button"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="flex h-11 w-11 items-center justify-center rounded-[10px] border border-zen-border xl:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="flex flex-col gap-1 border-t border-zen-border px-5 pb-5 pt-3 xl:hidden">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} onClick={() => setOpen(false)} className="py-3 text-zen-muted">
              {l.label}
            </NavLink>
          ))}
          <Link
            to="/book"
            onClick={() => setOpen(false)}
            className="mt-2 rounded-xl bg-gradient-brand py-3.5 text-center font-semibold text-white"
          >
            Book a call
          </Link>
        </div>
      )}
    </nav>
  );
}
