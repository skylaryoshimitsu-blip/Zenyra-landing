import type { PageMeta } from './types';

export const site = {
  name: 'Zenyra Intelligence',
  email: 'team@zenyra.app',
  originLine: 'Built inside Medicare. Built for what actually happens.',
  bookingUrl: 'https://cal.com/zenyra/30min',
  medicareMasteryUrl: 'https://www.medicaremastery.app/',
};

export const meta: Record<'home' | 'insurance' | 'audit' | 'book' | 'operators' | 'products' | 'services' | 'work' | 'about' | 'insights', PageMeta> = {
  home: {
    title: 'Zenyra Intelligence — Decision systems for teams that run on numbers',
    description:
      'Sales, call and operations data turned into the next right move. Built by a former Medicare agent. Get a free revenue audit.',
  },
  insurance: {
    title: 'Zenyra for Medicare, Ancillary and Life Agencies',
    description:
      "See where revenue leaks in your agency's sales process. Leaderboards, call scoring, prospecting and an instant free audit.",
  },
  audit: {
    title: 'Free Agency Revenue Leak Audit — Zenyra Intelligence',
    description:
      'Drop in a CSV of submissions and see best hours, product mix, carrier concentration and your top three moves instantly.',
  },
  operators: {
    title: 'Zenyra for Vending and Route Operators',
    description: 'Exact shopping and restock lists, item and machine leaderboards, and daily reports from your machine sales. No typing sales in by hand.',
  },
  products: {
    title: 'Products — Board, Call Scorer, Pipeline, Medicare Mastery',
    description: 'Sales leaderboards, call grading, a prospecting CRM and Medicare licensing prep, built on the sales floor they are meant for.',
  },
  services: {
    title: 'Services — Custom Platforms, Automation and Reporting',
    description: 'Custom platforms, AI agents, insight reports, websites and content automation for small and mid-size teams.',
  },
  work: {
    title: 'Work — Zenyra Intelligence',
    description: 'Real systems running today across insurance, vending and contractor services.',
  },
  about: {
    title: 'About — Zenyra Intelligence',
    description: 'Built inside Medicare by a founder who spent nine years on the phones. Built for what actually happens.',
  },
  insights: {
    title: 'Insights — Medicare Agency Data and Analysis | Zenyra Intelligence',
    description: 'Data-driven notes for Medicare agency owners on commissions, carriers and enrollment, with sources on every post.',
  },
  book: {
    title: 'Book a call — Zenyra Intelligence',
    description: 'Pick a time to talk through your agency or operation with Zenyra Intelligence.',
  },
};
