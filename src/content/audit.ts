export const audit = {
  eyebrow: 'Agency Revenue Leak Audit',
  intro: {
    heading: 'See where your revenue is leaking. Instantly.',
    body: 'Drop in one month of submissions as a CSV. Your report builds right here: best hours, product mix, agent spread, carrier concentration and your top three moves.',
    fine: 'Your file stays in your browser. Before you upload, remove beneficiary names, birth dates, Medicare IDs and SSNs. We only need date, agent, product, carrier and premium.',
  },
  drop: {
    title: 'Drop your CSV here',
    hint: 'or click to choose a file',
    sample: 'See a sample report',
  },
  /** Fields the audit needs, with header names it recognizes automatically. */
  fields: [
    { key: 'date', label: 'Date', required: true, guesses: ['date', 'submit date', 'submitted', 'app date', 'created'] },
    { key: 'agent', label: 'Agent', required: true, guesses: ['agent', 'agent name', 'producer', 'writing agent', 'rep'] },
    { key: 'product', label: 'Product', required: true, guesses: ['product', 'plan type', 'plan', 'line', 'policy type'] },
    { key: 'carrier', label: 'Carrier', required: true, guesses: ['carrier', 'company', 'insurer'] },
    { key: 'premium', label: 'Premium', required: true, guesses: ['premium', 'annual prem', 'annual premium', 'ap', 'annualized premium'] },
    { key: 'status', label: 'Status (optional)', required: false, guesses: ['status', 'policy status', 'app status'] },
  ] as const,
  sensitive: (columns: string[]) =>
    `This file has columns that look like beneficiary details: ${columns.join(', ')}. Remove beneficiary names, birth dates, Medicare IDs and SSNs, save the CSV and try again.`,
  missing: "This file is missing a column we need. Here's what we look for: date, agent, product, carrier and premium.",
  report: {
    ready: 'Your report is ready.',
    browserOnly: 'Read in your browser, nothing uploaded',
    movesHeading: 'Your top three moves',
    locked: 'Unlock to see the full recommendation',
  },
  unlock: {
    heading: 'Unlock the full report and PDF',
    name: 'Your name',
    agency: 'Agency',
    email: 'Work email',
    button: 'Unlock my report',
    fine: 'We save your contact details and these summary numbers only.',
  },
};
