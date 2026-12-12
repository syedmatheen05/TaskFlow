const pad = (n) => String(n).padStart(2, '0');
const DAY_MS = 86_400_000;

/** Local date -> "YYYY-MM-DD" (never uses UTC, so "today" is correct in every timezone). */
export const toDateStr = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
export const todayStr = () => toDateStr(new Date());

export const addDays = (n, from = new Date()) =>
  toDateStr(new Date(from.getFullYear(), from.getMonth(), from.getDate() + n));

export const parseDate = (str) => {
  const [y, m, d] = str.split('-').map(Number);
  return new Date(y, m - 1, d);
};

export const isOverdue = (task, today) => task.status !== 'completed' && task.dueDate < today;

export function formatDue(dateStr, today) {
  const diff = Math.round((parseDate(dateStr) - parseDate(today)) / DAY_MS);
  if (diff === 0) return 'Today';
  if (diff === 1) return 'Tomorrow';
  if (diff === -1) return 'Yesterday';
  const date = parseDate(dateStr);
  const sameYear = date.getFullYear() === parseDate(today).getFullYear();
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    ...(sameYear ? {} : { year: 'numeric' }),
  });
}

export const formatLongDate = () =>
  new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });

export function greeting() {
  const h = new Date().getHours();
  if (h < 12) return 'Good morning';
  if (h < 18) return 'Good afternoon';
  return 'Good evening';
}
