import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

type Variant = 'primary' | 'secondary' | 'on-color' | 'white' | 'text';

const styles: Record<Variant, string> = {
  // Gradient button, as on the original landing page
  primary:
    'rounded-xl bg-gradient-brand px-7 py-4 font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:brightness-110',
  // White button with a soft shadow, for light backgrounds
  secondary:
    'rounded-xl border border-zen-border bg-white px-7 py-4 font-semibold text-zen-ink shadow-card transition hover:border-[#C9C3FF]',
  // Outline button on the gradient band
  'on-color': 'rounded-xl border border-white/60 px-7 py-4 font-semibold text-white transition hover:bg-white/10',
  // Solid white button on the gradient band
  white: 'rounded-xl bg-white px-7 py-4 font-semibold text-[#4338CA] transition hover:bg-white/90',
  text: 'font-semibold text-zen-violet-dark hover:text-[#2E2596]',
};

/** Internal paths use the router; full URLs open in a new tab. */
export function CtaLink({
  to,
  variant = 'primary',
  className = '',
  children,
}: {
  to: string;
  variant?: Variant;
  className?: string;
  children: ReactNode;
}) {
  const cls = `inline-block text-center ${styles[variant]} ${className}`;
  if (/^https?:\/\//.test(to)) {
    return (
      <a href={to} target="_blank" rel="noopener noreferrer" className={cls}>
        {children}
      </a>
    );
  }
  return (
    <Link to={to} className={cls}>
      {children}
    </Link>
  );
}
