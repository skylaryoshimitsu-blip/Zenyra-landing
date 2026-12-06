import type { Cta } from './types';

export type Product = {
  name: string;
  job: string;
  outcomes: string[];
  image?: string;
  imageAlt?: string;
  live?: boolean;
  cta?: Cta;
};

export const products = {
  hero: {
    eyebrow: 'Products',
    headline: 'Tools built on the sales floor',
    headlineAccent: "they're meant for.",
    subhead:
      'Each one works on its own and gets stronger together. Pricing is set per team, and founding pricing is available for early agencies.',
    primary: { label: 'Book a demo', to: '/book' } as Cta,
    secondary: { label: 'Try the free audit', to: '/audit' } as Cta,
  },

  items: [
    {
      name: 'Board',
      job: 'Sales leaderboard and team performance',
      outcomes: [
        "Everyone sees the goal, the pace and who's ahead, live.",
        'Week-over-week swings and an AI team analysis flag who needs coaching before the month slips.',
        'End-of-day summaries and alerts go to your phone or Discord.',
      ],
      image: '/shots/board-leaderboard.webp',
      imageAlt: 'Board leaderboard with team goals and agent rankings (demo data)',
    },
    {
      name: 'Call Scorer',
      job: 'Call grading and coaching',
      outcomes: [
        'Every live call scored against 11 SalesPlates, including the compliance-critical steps.',
        'Coaching notes say exactly what to fix on the next call.',
        'A lead quality verdict tells you whether to pursue, nurture or let go.',
      ],
      image: '/shots/call-scorer-grade.webp',
      imageAlt: 'Call Scorer grade and SalesPlates breakdown (demo call)',
    },
    {
      name: 'Pipeline',
      job: 'Prospecting CRM',
      outcomes: [
        'A working queue ranks who to call next by lead score and follow-up date.',
        'Follow-up reminders and a daily digest keep warm leads from going cold.',
        'Outreach calls are scored, so setters get better too.',
      ],
      image: '/shots/pipeline-command-center.webp',
      imageAlt: 'Pipeline Command Center with prospect funnel and call scoring (demo data)',
    },
    {
      name: 'Medicare Mastery',
      job: 'Licensing prep and new-agent training',
      outcomes: [
        'State health license exam prep.',
        'Medicare telesales training built from real calls.',
        'Career guidance after you pass.',
      ],
      image: '/shots/medicare-mastery.webp',
      imageAlt: 'Medicare Mastery course dashboard',
      live: true,
      cta: { label: 'Enroll now', to: 'https://www.medicaremastery.app/' },
    },
  ] as Product[],

  closing: {
    heading: 'See it on your own numbers.',
    body: "Book a 30-minute demo and we'll walk through your floor, or run the free audit on last month's submissions first.",
    primary: { label: 'Book a demo', to: '/book' } as Cta,
    secondary: { label: 'Start my free audit', to: '/audit' } as Cta,
  },
};
