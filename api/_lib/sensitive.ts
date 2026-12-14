// Column names that look like beneficiary details. Shared by the audit page
// (which refuses such a file before reading it) and /api/audit (which
// refuses to save if the page reports such columns). Columns about agents
// are fine, so "Agent Name" or "Producer" pass.
const SENSITIVE =
  /\b(beneficiar\w*|insured|member|client|customer|policy ?holder|applicant|patient|enrollee|first name|last name|full name|dob|birth\w*|medicare|mbi|hicn|ssn|social security|ss number)\b/;
const AGENT = /\b(agent|producer|rep|writing|broker|advisor|team)\b/;

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();

export function sensitiveColumns(headers: readonly string[]): string[] {
  return headers.filter((h) => {
    const n = norm(h);
    if (!n || AGENT.test(n)) return false;
    return n === 'name' || SENSITIVE.test(n);
  });
}
