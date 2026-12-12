import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';
import { useToast } from './ToastContext';
import { CATEGORIES, STORAGE_KEYS } from '../utils/constants';
import { todayStr } from '../utils/dates';
import { makeId } from '../utils/id';
import { createSampleTasks } from '../utils/sampleTasks';
import { computeCounts } from '../utils/tasks';

const TaskContext = createContext(null);

export function TaskProvider({ children }) {
  const [storedTasks, setTasks] = useLocalStorage(STORAGE_KEYS.tasks, createSampleTasks);
  const tasks = Array.isArray(storedTasks) ? storedTasks : [];
  const { addToast } = useToast();

  // "Today" is state so overdue/today views refresh if the app stays open past midnight.
  const [today, setToday] = useState(todayStr);
  useEffect(() => {
    const id = window.setInterval(() => setToday(todayStr()), 60_000);
    return () => window.clearInterval(id);
  }, []);

  const counts = useMemo(() => computeCounts(tasks, today, CATEGORIES), [tasks, today]);

  const addTask = (data) => {
    const task = {
      ...data,
      id: makeId(),
      createdAt: new Date().toISOString(),
      completedAt: data.status === 'completed' ? new Date().toISOString() : null,
    };
    setTasks((prev) => [task, ...(Array.isArray(prev) ? prev : [])]);
    addToast('Task created');
  };

  const updateTask = (id, changes, message = 'Task updated') => {
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id !== id) return t;
        const next = { ...t, ...changes };
        if ('status' in changes) {
          next.completedAt = changes.status === 'completed' ? t.completedAt ?? new Date().toISOString() : null;
        }
        return next;
      }),
    );
    if (message) addToast(message);
  };

  const toggleComplete = (task) => {
    const completing = task.status !== 'completed';
    updateTask(task.id, { status: completing ? 'completed' : 'pending' }, completing ? 'Task completed' : 'Task reopened');
  };

  const toggleProgress = (task) => {
    const starting = task.status !== 'in-progress';
    updateTask(task.id, { status: starting ? 'in-progress' : 'pending' }, starting ? 'Marked as in progress' : 'Moved back to pending');
  };

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
    addToast('Task deleted');
  };

  const value = { tasks, today, counts, addTask, updateTask, toggleComplete, toggleProgress, deleteTask };
  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
}

export function useTasks() {
  const ctx = useContext(TaskContext);
  if (!ctx) throw new Error('useTasks must be used within TaskProvider');
  return ctx;
}
