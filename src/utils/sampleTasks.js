import { addDays } from './dates';
import { makeId } from './id';

/** Realistic starter data, generated relative to today so the demo always looks alive. */
export function createSampleTasks() {
  const rows = [
    ['Review pull request for onboarding flow', 'Check edge cases around the empty state and keyboard navigation.', 0, 'Work', 'High', 'in-progress'],
    ['Prepare roadmap presentation', 'Outline three themes for next quarter and gather supporting metrics.', 2, 'Work', 'High', 'pending'],
    ['Reply to client feedback email', 'Summarise the agreed changes and confirm the revised timeline.', -1, 'Work', 'Medium', 'pending'],
    ['Pay electricity bill', '', -2, 'Finance', 'High', 'pending'],
    ['30-minute morning run', 'Easy pace, along the lake loop.', 0, 'Health', 'Medium', 'pending'],
    ['Book annual health check-up', '', 5, 'Health', 'Low', 'pending'],
    ['Read two chapters of Designing Data-Intensive Applications', 'Focus on replication and partitioning.', 7, 'Learning', 'Low', 'in-progress'],
    ['Organise monthly budget spreadsheet', 'Categorise last month’s expenses and set next month’s limits.', 3, 'Finance', 'Medium', 'pending'],
    ['Plan weekend trip itinerary', 'Shortlist two places to stay and a few things to do.', 10, 'Personal', 'Low', 'pending'],
    ['Finish React Router tutorial', '', -1, 'Learning', 'Medium', 'completed'],
    ['Update portfolio case study', 'Add screenshots and a short write-up of the technical decisions.', -3, 'Work', 'Medium', 'completed'],
  ];
  const now = Date.now();
  return rows.map(([title, description, offset, category, priority, status], i) => ({
    id: makeId(),
    title,
    description,
    dueDate: addDays(offset),
    category,
    priority,
    status,
    createdAt: new Date(now - (i + 1) * 5 * 3_600_000).toISOString(),
    completedAt: status === 'completed' ? new Date(now - i * 3_600_000).toISOString() : null,
  }));
}
