/**
 * Formats 'YYYY', 'YYYY-MM' or 'YYYY-MM-DD' without inventing precision:
 * '2026' → '2026', '2026-03' → 'Mar 2026', '2026-03-14' → '14 Mar 2026'.
 */
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export function formatDate(value) {
  if (!value) return '';
  const [year, month, day] = String(value).split('-');
  if (!month) return year;
  const m = MONTHS[Number(month) - 1];
  if (!m) return String(value);
  return day ? `${Number(day)} ${m} ${year}` : `${m} ${year}`;
}
