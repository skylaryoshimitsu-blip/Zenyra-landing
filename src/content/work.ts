import type { Cta } from './types';

export type WorkCase = {
  label: string;
  title: string;
  situation: string;
  built: string;
  changed: string;
  credit?: string;
  images: { src: string; alt: string }[];
  note?: string;
};

export const work = {
  hero: {
    eyebrow: 'Work',
    headline: 'Real systems,',
    headlineAccent: 'running today.',
    subhead: 'Three builds across insurance, vending and contractor services. Each one started with a call and a plan you could see.',
  },

  cases: [
    {
      label: 'Medicare telesales floor',
      title: 'Found the product mix and the hours that were leaving money on the table',
      situation: 'A telesales floor tracked results in spreadsheets and saw problems a week late.',
      built: 'A live leaderboard with team goals, product breakdowns, week-over-week reports and a dialer view for the appointment setter.',
      changed: 'The first weeks of data surfaced an underused ancillary line, a midday close window and heavy reliance on one carrier.',
      images: [{ src: '/shots/board-leaderboard.webp', alt: 'Board leaderboard (demo data)' }],
      note: 'Screens show demo data.',
    },
    {
      label: 'Rippon Vending',
      title: '6 machines, 3 sites, and the shopping list writes itself',
      situation: 'A new vending business restocked by the owner, with no clear view of what to buy or what was selling.',
      built:
        'An operations platform with item and machine leaderboards against monthly goals, hourly sales sync, daily reports, and shopping and tote lists posted to the team chat automatically.',
      changed: "Shopping runs off an exact list of what's out or low, and the owner asks questions in chat instead of digging through the machine app.",
      credit: 'Jor-el R., owner',
      images: [
        { src: '/shots/vending-items.webp', alt: 'Item leaderboard (sales figures blurred)' },
        { src: '/shots/vending-discord.webp', alt: 'Shopping list in the team chat' },
      ],
    },
    {
      label: 'DRSCC',
      title: 'Website rebuild for a disaster-relief contractor',
      situation: 'A disaster-relief contractor consulting firm on a dated page-builder site.',
      built: 'A redesigned, fast custom site on modern hosting, built page by page from approved mockups.',
      changed: "A site that matches the firm's brand and is easy to update.",
      credit: 'Clyde O.',
      images: [{ src: '/shots/drscc-home.webp', alt: 'Rebuilt DRSCC homepage' }],
    },
  ] as WorkCase[],

  closing: {
    heading: 'Your operation could be next.',
    body: '30 minutes on what you run, and a plan you can see before anything is built.',
    primary: { label: 'Book a call', to: '/book' } as Cta,
  },
};
