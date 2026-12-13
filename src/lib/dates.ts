import { plural } from "./plural";

const MONTHS = [
  "январь",
  "февраль",
  "март",
  "апрель",
  "май",
  "июнь",
  "июль",
  "август",
  "сентябрь",
  "октябрь",
  "ноябрь",
  "декабрь",
];

interface YearMonth {
  year: number;
  // 0–11
  month: number;
}

// API dates are "YYYY-MM-DD": read the parts directly, so no time zone can
// move a date into the previous month.
const parseDate = (iso: string): YearMonth | null => {
  const match = /^(\d{4})-(\d{2})/.exec(iso);
  if (!match) return null;
  const month = Number(match[2]) - 1;
  return month >= 0 && month < 12 ? { year: Number(match[1]), month } : null;
};

// «январь 2026»
export const monthYear = (iso: string): string => {
  const date = parseDate(iso);
  return date ? `${MONTHS[date.month]} ${date.year}` : iso;
};

// «январь 2026 — март 2027», or «январь 2026 — сейчас» while it lasts.
export const monthRange = (start: string, end: string | null): string =>
  `${monthYear(start)} — ${end ? monthYear(end) : "сейчас"}`;

// Both months count: January to March is 3 months. Only for finished
// periods: the pages are cached, so «now» would go stale.
export const durationLabel = (start: string, end: string): string | null => {
  const from = parseDate(start);
  const to = parseDate(end);
  if (!from || !to) return null;
  const total = (to.year - from.year) * 12 + (to.month - from.month) + 1;
  if (total < 1) return null;
  const years = Math.floor(total / 12);
  const months = total % 12;
  return [
    years > 0 && `${years} ${plural(years, "год", "года", "лет")}`,
    months > 0 && `${months} ${plural(months, "месяц", "месяца", "месяцев")}`,
  ]
    .filter(Boolean)
    .join(" ");
};
