import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

type Variant = 'primary' | 'outline-dark' | 'light' | 'text';

const styles: Record<Variant, string> = {
  primary: 'rounded-xl bg-zen-violet px-6 py-4 font-semibold text-white hover:bg-[#6a5af0]',
  'outline-dark': 'rounded-xl border border-[#3A4270] px-6 py-4 font-semibold text-white hover:border-zen-mist',
  light: 'rounded-xl bg-zen-navy px-6 py-4 font-semibold text-white hover:bg-zen-navy-2',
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
