import TaskCard from './TaskCard';
import { useTasks } from '../context/TaskContext';
import { useUI } from '../context/UIContext';

export default function TaskList({ tasks, label = 'Tasks' }) {
  const { today, toggleComplete, toggleProgress } = useTasks();
  const { openEditTask, requestDelete } = useUI();
  return (
    <ul className="task-list" aria-label={label}>
      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          today={today}
          onToggle={toggleComplete}
          onToggleProgress={toggleProgress}
          onEdit={openEditTask}
          onDelete={requestDelete}
        />
      ))}
    </ul>
  );
}
