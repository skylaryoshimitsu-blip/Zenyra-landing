import type { ReactNode } from 'react';
import type { Cta } from '../../content/types';
import { CtaLink } from './CtaLink';

/** Light, centered hero with a badge and a gradient second line, matching Home and Insurance. */
export function PageHero({
  eyebrow,
  headline,
  headlineAccent,
  subhead,
  primary,
  secondary,
}: {
  eyebrow: string;
  headline: string;
  headlineAccent: string;
  subhead?: string;
  primary?: Cta;
  secondary?: Cta;
}) {
  return (
    <section className="bg-hero">
      <div className="mx-auto flex max-w-6xl flex-col items-center px-5 pb-16 pt-14 text-center md:px-8 md:pb-20 md:pt-20">
        <p className="rounded-full border border-[#D9DEF7] bg-white/80 px-4 py-2 text-sm font-medium text-zen-blue">{eyebrow}</p>
        <h1 className="font-display mt-7 max-w-5xl text-[40px] font-extrabold leading-[1.05] md:text-7xl">
          {headline} <span className="text-gradient">{headlineAccent}</span>
        </h1>
        {subhead && <p className="mt-6 max-w-3xl text-lg leading-relaxed text-zen-muted md:text-2xl md:leading-relaxed">{subhead}</p>}
        {(primary || secondary) && (
          <div className="mt-9 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
            {primary && <CtaLink to={primary.to}>{primary.label} →</CtaLink>}
            {secondary && (
              <CtaLink to={secondary.to} variant="secondary">
                {secondary.label}
              </CtaLink>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

/** Blue-to-purple closing band. */
export function CtaBand({ heading, body, primary, secondary }: { heading: string; body: string; primary: Cta; secondary?: Cta }) {
  return (
    <section className="px-5 pb-16 md:px-8">
      <div className="bg-gradient-brand mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-8 rounded-3xl px-7 py-12 text-white md:px-12 md:py-14">
        <div className="flex min-w-0 flex-[1_1_480px] flex-col gap-3">
          <h2 className="font-display text-3xl font-extrabold leading-tight md:text-[40px]">{heading}</h2>
          <p className="text-lg leading-relaxed text-white/85">{body}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <CtaLink to={primary.to} variant="white">
            {primary.label}
          </CtaLink>
          {secondary && (
            <CtaLink to={secondary.to} variant="on-color">
              {secondary.label}
            </CtaLink>
          )}
        </div>
      </div>
    </section>
  );
}

/** A screenshot in a soft white frame. */
export function Shot({ src, alt, className = '' }: { src: string; alt: string; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-2xl border border-zen-border/70 bg-white shadow-card ${className}`}>
      <img src={src} alt={alt} loading="lazy" className="w-full" />
    </div>
  );
}

export function SectionHeading({ children, lead }: { children: ReactNode; lead?: string }) {
  return (
    <div className="flex max-w-3xl flex-col gap-3">
      <h2 className="font-display text-3xl font-extrabold leading-tight md:text-[44px]">{children}</h2>
      {lead && <p className="text-lg leading-relaxed text-zen-muted">{lead}</p>}
    </div>
  );
}

export function Check() {
  return (
    <svg className="mt-1 h-5 w-5 flex-none text-zen-purple" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  );
}
