import { PRIORITY_RANK } from './constants';
import { isOverdue } from './dates';

/** Which tasks belong to a given page, before search/filters are applied. */
export function viewPredicate(view, category, today) {
  switch (view) {
    case 'dashboard':
      return (t) => t.status !== 'completed';
    case 'today': // due today or earlier (so overdue work stays visible)
      return (t) => t.status !== 'completed' && t.dueDate <= today;
    case 'upcoming':
      return (t) => t.status !== 'completed' && t.dueDate > today;
    case 'completed':
      return (t) => t.status === 'completed';
    case 'category':
      return (t) => t.category === category;
    default:
      return () => true;
  }
}

const byDue = (a, b) => a.dueDate.localeCompare(b.dueDate) || PRIORITY_RANK[b.priority] - PRIORITY_RANK[a.priority];
const byPriority = (a, b) => PRIORITY_RANK[b.priority] - PRIORITY_RANK[a.priority] || a.dueDate.localeCompare(b.dueDate);
const byCreated = (a, b) => b.createdAt.localeCompare(a.createdAt);
const COMPARATORS = { due: byDue, priority: byPriority, created: byCreated };

/** Returns a new sorted array; completed tasks always sink to the bottom. */
export function sortTasks(list, sort) {
  const compare = COMPARATORS[sort] ?? byDue;
  return [...list].sort(
    (a, b) => Number(a.status === 'completed') - Number(b.status === 'completed') || compare(a, b),
  );
}

export function matchesQuery(task, query) {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  return task.title.toLowerCase().includes(q) || task.description.toLowerCase().includes(q);
}

export function matchesStatus(task, status, today) {
  if (status === 'all') return true;
  if (status === 'overdue') return isOverdue(task, today);
  return task.status === status;
}

export function computeCounts(tasks, today, categories) {
  const open = tasks.filter((t) => t.status !== 'completed');
  return {
    total: tasks.length,
    completed: tasks.length - open.length,
    inProgress: tasks.filter((t) => t.status === 'in-progress').length,
    overdue: open.filter((t) => t.dueDate < today).length,
    open: open.length,
    dueToday: open.filter((t) => t.dueDate === today).length,
    todayView: open.filter((t) => t.dueDate <= today).length,
    upcoming: open.filter((t) => t.dueDate > today).length,
    byCategory: Object.fromEntries(categories.map((c) => [c, tasks.filter((t) => t.category === c).length])),
  };
}
