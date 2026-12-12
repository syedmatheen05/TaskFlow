export const CATEGORIES = ['Work', 'Personal', 'Health', 'Learning', 'Finance'];
export const PRIORITIES = ['Low', 'Medium', 'High'];
export const PRIORITY_RANK = { Low: 1, Medium: 2, High: 3 };

export const STATUSES = [
  { value: 'pending', label: 'Pending' },
  { value: 'in-progress', label: 'In progress' },
  { value: 'completed', label: 'Completed' },
];

export const STATUS_FILTERS = [
  { value: 'all', label: 'All' },
  { value: 'pending', label: 'Pending' },
  { value: 'in-progress', label: 'In progress' },
  { value: 'completed', label: 'Completed' },
  { value: 'overdue', label: 'Overdue' },
];

export const SORT_OPTIONS = [
  { value: 'due', label: 'Due date' },
  { value: 'priority', label: 'Priority' },
  { value: 'created', label: 'Newest first' },
];

export const STORAGE_KEYS = {
  tasks: 'taskflow.tasks',
  theme: 'taskflow.theme',
};

// Display-only profile shown in the header. Change to personalise.
export const USER = { name: 'Alex Morgan', firstName: 'Alex', initials: 'AM' };
