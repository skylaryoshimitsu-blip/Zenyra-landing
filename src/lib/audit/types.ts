export type FieldKey = 'date' | 'agent' | 'product' | 'carrier' | 'premium' | 'status';

export type Mapping = Partial<Record<FieldKey, string>>;

export type AuditRow = {
  date: Date | null;
  hasTime: boolean;
  agent: string;
  product: string;
  carrier: string;
  premium: number;
  status: string;
};

export type Bucket = { name: string; premium: number; count: number };

/**
 * Everything the report and the server need. Totals and shares only: no client rows,
 * and agents are sent to the server without names.
 */
export type AuditSummary = {
  rows: number;
  totalPremium: number;
  start: string | null;
  end: string | null;
  hasTimes: boolean;
  /** Submission counts by hour of day as recorded in the file (0–23). */
  hourly: number[];
  products: Bucket[];
  carriers: Bucket[];
  agents: Bucket[];
  /** Premium per week, oldest first. */
  weekly: { week: string; premium: number }[];
  /** Share of rows whose status reads cancelled, chargeback, lapsed, etc. Null without a status column. */
  cancelRate: number | null;
};

export type Move = { title: string; detail: string };
