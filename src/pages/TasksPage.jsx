import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCheck, Inbox, Plus, SearchX } from 'lucide-react';
import Header from '../components/Header';
import SearchBar from '../components/SearchBar';
import FilterBar from '../components/FilterBar';
import StatCard from '../components/StatCard';
import TaskList from '../components/TaskList';
import EmptyState from '../components/EmptyState';
import { useTasks } from '../context/TaskContext';
import { useUI } from '../context/UIContext';
import { formatLongDate, greeting } from '../utils/dates';
import { matchesQuery, matchesStatus, sortTasks, viewPredicate } from '../utils/tasks';
import { USER } from '../utils/constants';

const DASHBOARD_LIMIT = 8;
const DEFAULT_FILTERS = { status: 'all', category: 'all', priority: 'all' };

const VIEW_COPY = {
  all: { title: 'All tasks' },
  today: { title: 'Today', subtitle: 'Due today, plus anything overdue.' },
  upcoming: { title: 'Upcoming', subtitle: 'Everything scheduled after today.' },
  completed: { title: 'Completed', subtitle: 'The work you’ve finished.' },
};

const EMPTY_COPY = {
  dashboard: { icon: CheckCheck, title: 'You’re all caught up', text: 'Nothing left to do right now. Add a task when something comes to mind.' },
  all: { icon: Inbox, title: 'No tasks yet', text: 'Create your first task to start organizing your day.' },
  today: { icon: CheckCheck, title: 'Nothing due today', text: 'Enjoy the breathing room, or plan something new.' },
  upcoming: { icon: Inbox, title: 'Nothing upcoming', text: 'Tasks with a future due date will show up here.' },
  completed: { icon: Inbox, title: 'No completed tasks yet', text: 'Tick off a task and it will appear here.' },
  category: { icon: Inbox, title: 'No tasks in this category', text: 'Add a task to start filling it up.' },
};

export default function TasksPage({ view, category }) {
  const { tasks, today, counts } = useTasks();
  const { openNewTask } = useUI();
  const [query, setQuery] = useState('');
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [sort, setSort] = useState('due');

  const isDashboard = view === 'dashboard';
  const showFilters = !isDashboard;
  const statuses =
    view === 'completed' ? null
    : view === 'today' || view === 'upcoming' ? ['all', 'pending', 'in-progress', 'overdue']
    : ['all', 'pending', 'in-progress', 'completed', 'overdue'];
  const showCategory = view !== 'category';

  const baseTasks = useMemo(
    () => tasks.filter(viewPredicate(view, category, today)),
    [tasks, view, category, today],
  );

  const visible = useMemo(() => {
    const list = baseTasks.filter(
      (t) =>
        matchesQuery(t, query) &&
        matchesStatus(t, filters.status, today) &&
        (filters.category === 'all' || t.category === filters.category) &&
        (filters.priority === 'all' || t.priority === filters.priority),
    );
    return sortTasks(list, sort);
  }, [baseTasks, query, filters, sort, today]);

  const hasActiveFilters =
    filters.status !== 'all' || filters.category !== 'all' || filters.priority !== 'all' || sort !== 'due';
  const isFiltering = query.trim() !== '' || hasActiveFilters;
  const resetAll = () => {
    setQuery('');
    setFilters(DEFAULT_FILTERS);
    setSort('due');
  };

  // ----- header copy -----
  let header;
  if (isDashboard) {
    const parts = [];
    if (counts.dueToday) parts.push(`${counts.dueToday} due today`);
    if (counts.overdue) parts.push(`${counts.overdue} overdue`);
    header = {
      eyebrow: formatLongDate(),
      title: `${greeting()}, ${USER.firstName}`,
      subtitle: parts.length
        ? `You have ${parts.join(' and ')}.`
        : counts.open ? 'Nothing due today. Enjoy the breathing room.' : 'You’re all caught up.',
    };
  } else if (view === 'category') {
    header = { title: category, subtitle: `${baseTasks.length} ${baseTasks.length === 1 ? 'task' : 'tasks'} in this category.` };
  } else if (view === 'all') {
    header = { title: VIEW_COPY.all.title, subtitle: `${baseTasks.length} ${baseTasks.length === 1 ? 'task' : 'tasks'} in total.` };
  } else {
    header = VIEW_COPY[view];
  }

  const shown = isDashboard ? visible.slice(0, DASHBOARD_LIMIT) : visible;
  const hiddenOnDashboard = isDashboard ? visible.length - shown.length : 0;

  // ----- empty states -----
  let empty = null;
  if (!visible.length) {
    if (baseTasks.length && isFiltering) {
      empty = (
        <EmptyState
          icon={SearchX}
          title="No matching tasks"
          text="Try a different search or clear your filters."
          action={<button type="button" className="btn btn-ghost" onClick={resetAll}>Clear search & filters</button>}
        />
      );
    } else {
      const copy = tasks.length === 0 ? EMPTY_COPY.all : EMPTY_COPY[view];
      empty = (
        <EmptyState
          icon={copy.icon}
          title={copy.title}
          text={copy.text}
          action={
            view !== 'completed' && (
              <button type="button" className="btn btn-primary" onClick={() => openNewTask(view === 'category' ? { category } : {})}>
                <Plus size={16} aria-hidden="true" /> {tasks.length === 0 ? 'Add your first task' : 'Add task'}
              </button>
            )
          }
        />
      );
    }
  }

  return (
    <div className="page">
      <Header {...header} newTaskDefaults={view === 'category' ? { category } : undefined} />

      {isDashboard && (
        <dl className="stats" aria-label="Task summary">
          <StatCard label="Total" value={counts.total} />
          <StatCard label="Completed" value={counts.completed} />
          <StatCard label="In progress" value={counts.inProgress} />
          <StatCard label="Overdue" value={counts.overdue} tone={counts.overdue ? 'danger' : undefined} />
        </dl>
      )}

      <section className="toolbar" aria-label="Search and filters">
        <SearchBar value={query} onChange={setQuery} />
        {showFilters && (
          <FilterBar
            filters={filters}
            onChange={(patch) => setFilters((f) => ({ ...f, ...patch }))}
            sort={sort}
            onSort={setSort}
            statuses={statuses}
            showCategory={showCategory}
            hasActive={hasActiveFilters}
            onClear={() => { setFilters(DEFAULT_FILTERS); setSort('due'); }}
          />
        )}
      </section>

      <section className="list-section" aria-live="polite">
        {isDashboard && shown.length > 0 && <h2 className="section-title">Up next</h2>}
        {empty ?? <TaskList tasks={shown} label={isDashboard ? 'Up next' : header.title} />}
        {hiddenOnDashboard > 0 && (
          <Link to="/tasks" className="view-all">View all {counts.open} open tasks →</Link>
        )}
      </section>
    </div>
  );
}
