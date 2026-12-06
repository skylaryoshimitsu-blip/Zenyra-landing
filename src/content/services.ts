import type { Cta } from './types';

export const services = {
  hero: {
    eyebrow: 'Services',
    headline: 'We build the system',
    headlineAccent: 'around how you already work.',
    subhead:
      'Custom platforms, automation and reporting for small and mid-size teams. Built fast, documented, and handed over with progress reports you can forward.',
    primary: { label: 'Book a call', to: '/book' } as Cta,
    secondary: { label: 'See our work', to: '/work' } as Cta,
  },

  items: [
    {
      title: 'Custom platforms',
      body: 'Dashboards and internal tools shaped around your data, like the vending operations platform built for Rippon Vending.',
    },
    {
      title: 'Automation and AI agents',
      body: 'Reports, alerts and lists pushed to Discord, Slack, SMS or email on a schedule, plus ask-anything chat answered from your real numbers.',
    },
    {
      title: 'Analytics and insight reports',
      body: 'One-time audits or recurring reports that turn your exports into the three moves that matter this week.',
    },
    {
      title: 'Websites and platform design',
      body: 'Fast custom sites and app redesigns, from mockup to live, like the DRSCC website rebuild.',
    },
    {
      title: 'Marketing automation and content',
      body: 'Our Content Studio drafts, schedules and posts to LinkedIn, Facebook and Instagram, with your approval before anything goes out.',
    },
  ],

  process: {
    heading: 'How an engagement works',
    steps: [
      { title: 'Call', body: '30 minutes on what you run and where it hurts.' },
      { title: 'Plan and mockups', body: 'You see and approve exactly what gets built before any code is written.' },
      { title: 'Build', body: 'Our own build system ships fast, with every change reviewed and progress reports you can forward.' },
      { title: 'Hand-off', body: 'You own what we build. We stay on for changes and new features.' },
    ],
  },

  closing: {
    heading: 'Tell us what you run.',
    body: "We'll tell you what we'd build first, and what it would take.",
    primary: { label: 'Book a call', to: '/book' } as Cta,
  },
};
