import type { Card, Cta, Faq } from './types';

export const insurance = {
  hero: {
    eyebrow: 'For Medicare, ancillary and life agencies',
    headline: "You're not just losing sales.",
    headlineAccent: "You're losing visibility into why.",
    subhead:
      'Zenyra Intelligence shows agency owners and sales managers where revenue leaks inside the sales process, and what to change this week.',
    primary: { label: 'Get a free Agency Revenue Leak Audit', to: '/audit' } as Cta,
    secondary: { label: 'Book a demo', to: '/book' } as Cta,
    lines: [
      'Medicare Advantage',
      'Hospital indemnity',
      'Home health',
      'Dental and vision',
      'Final expense and life',
      'Telesales and field',
    ],
  },

  jobs: {
    heading: 'Four jobs on every agency floor. One system for all of them.',
    lead: 'Stop guessing from close rate alone. See where revenue leaks inside the workflow itself.',
    items: [
      {
        eyebrow: 'Board',
        title: "See who's producing, and why",
        body: 'Live leaderboard, team goal pulse, week-over-week swings, product breakdowns, and an end-of-day summary you can send in one tap.',
        image: '/shots/board-leaderboard.webp',
      },
      {
        eyebrow: 'Call Scorer',
        title: "Hear what's happening on calls without listening to all of them",
        body: 'Every live conversation transcribed and graded on your rubric, with the exact moment the call turned and a coaching note.',
        image: '/shots/call-scorer-grade.webp',
      },
      {
        eyebrow: 'Pipeline',
        title: 'Fill the calendar',
        body: 'Prospect lists, lead scores, follow-up reminders and a daily digest, so no warm lead goes cold.',
        image: '/shots/pipeline-command-center.webp',
      },
      {
        eyebrow: 'Medicare Mastery',
        title: 'Get new agents licensed and on the phones',
        body: 'State exam prep, Medicare telesales training and career guidance in one program.',
        image: '/shots/medicare-mastery.webp',
        live: true,
        cta: { label: 'Enroll now', to: 'https://www.medicaremastery.app/' },
      },
    ] as Card[],
  },

  proof: {
    /** Anonymous by design: no agency name, no figures. */
    published: true,
    label: 'From a live pilot on a Medicare telesales floor',
    heading: 'What the data showed in the first weeks',
    items: [
      { title: 'Product mix', body: 'An underused ancillary line was the biggest revenue opportunity on the floor.' },
      { title: 'Peak hours', body: 'Closings clustered in one midday window, which changed when dialers should be on the phones.' },
      { title: 'Carrier risk', body: "Most submissions ran through a single carrier, an exposure the owner hadn't seen in one place." },
    ],
  },

  audit: {
    heading: 'Free Agency Revenue Leak Audit',
    body: 'Drop in one month of submissions as a CSV. Your report builds instantly: best hours, product mix, agent spread, carrier concentration and your top three moves.',
    fine: 'Your file stays in your browser. Leave out client names; we only need date, agent, product, carrier and premium.',
    cta: { label: 'Start my free audit', to: '/audit' } as Cta,
  },

  faq: [
    { q: 'Do I have to change dialers or CRMs?', a: 'No. Zenyra reads exports from the tools you already use.' },
    {
      q: 'Is my client data safe?',
      a: "The free audit never uploads your file. Paid platforms keep each agency's data separate and visible only to people you approve.",
    },
    { q: 'Is this only for telesales?', a: 'No. It works for call floors, field agents and hybrid teams.' },
    {
      q: 'Does it cover life and ancillary, not just Medicare?',
      a: 'Yes. Products are whatever your agency sells, so the breakdowns follow your book.',
    },
    {
      q: 'What does it cost?',
      a: "Founding pricing is available for early agencies. Book a call and we'll fit it to your team size.",
    },
  ] as Faq[],
};
