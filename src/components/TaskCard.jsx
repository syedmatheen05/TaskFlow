import { Calendar, Pause, Pencil, Play, Trash2 } from 'lucide-react';
import { formatDue, isOverdue } from '../utils/dates';

/** A single compact task row. */
export default function TaskCard({ task, today, onToggle, onToggleProgress, onEdit, onDelete }) {
  const done = task.status === 'completed';
  const inProgress = task.status === 'in-progress';
  const overdue = isOverdue(task, today);
  const dueTone = overdue ? 'is-overdue' : task.dueDate === today && !done ? 'is-today' : '';

  return (
    <li className={`task-row${done ? ' is-done' : ''}`}>
      <input
        type="checkbox"
        className="check"
        checked={done}
        onChange={() => onToggle(task)}
        aria-label={`${done ? 'Reopen' : 'Complete'} task: ${task.title}`}
      />

      <div className="task-body">
        <button type="button" className="task-title" onClick={() => onEdit(task)} title="Edit task">
          {task.title}
        </button>
        {task.description && <p className="task-desc">{task.description}</p>}
      </div>

      <div className="task-meta">
        {inProgress && <span className="chip chip-accent">In progress</span>}
        <span className={`due ${dueTone}`}>
          <Calendar size={13} aria-hidden="true" />
          {formatDue(task.dueDate, today)}
          {overdue && <span className="sr-only"> (overdue)</span>}
        </span>
        <span className="chip">{task.category}</span>
        <span className={`priority priority-${task.priority.toLowerCase()}`} title={`${task.priority} priority`}>
          <span className="priority-dot" aria-hidden="true" />
          <span className="sr-only">{task.priority} priority</span>
        </span>
      </div>

      <div className="task-actions">
        {!done && (
          <button
            type="button"
            className="icon-btn icon-btn-sm"
            onClick={() => onToggleProgress(task)}
            aria-label={inProgress ? `Move back to pending: ${task.title}` : `Start working on: ${task.title}`}
            title={inProgress ? 'Move back to pending' : 'Mark in progress'}
          >
            {inProgress ? <Pause size={15} /> : <Play size={15} />}
          </button>
        )}
        <button type="button" className="icon-btn icon-btn-sm" onClick={() => onEdit(task)} aria-label={`Edit task: ${task.title}`} title="Edit">
          <Pencil size={15} />
        </button>
        <button type="button" className="icon-btn icon-btn-sm icon-btn-danger" onClick={() => onDelete(task)} aria-label={`Delete task: ${task.title}`} title="Delete">
          <Trash2 size={15} />
        </button>
      </div>
    </li>
  );
}
