import { Navigate, Route, Routes, useParams } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { ToastProvider } from './context/ToastContext';
import { TaskProvider, useTasks } from './context/TaskContext';
import { UIProvider, useUI } from './context/UIContext';
import Sidebar from './components/Sidebar';
import TaskModal from './components/TaskModal';
import ConfirmDialog from './components/ConfirmDialog';
import ToastContainer from './components/Toast';
import TasksPage from './pages/TasksPage';
import { CATEGORIES } from './utils/constants';

function CategoryRoute() {
  const { name } = useParams();
  if (!CATEGORIES.includes(name)) return <Navigate to="/tasks" replace />;
  // key resets search/filters when switching between categories
  return <TasksPage key={`category-${name}`} view="category" category={name} />;
}

function DeleteTaskDialog() {
  const { deleteTarget, cancelDelete } = useUI();
  const { deleteTask } = useTasks();
  if (!deleteTarget) return null;
  return (
    <ConfirmDialog
      title="Delete this task?"
      message={`“${deleteTarget.title}” will be permanently removed. This can’t be undone.`}
      confirmLabel="Delete task"
      onCancel={cancelDelete}
      onConfirm={() => {
        deleteTask(deleteTarget.id);
        cancelDelete();
      }}
    />
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <TaskProvider>
          <UIProvider>
            <a className="skip-link" href="#main">Skip to content</a>
            <div className="app">
              <Sidebar />
              <main className="main" id="main" tabIndex={-1}>
                <Routes>
                  <Route path="/" element={<TasksPage key="dashboard" view="dashboard" />} />
                  <Route path="/tasks" element={<TasksPage key="all" view="all" />} />
                  <Route path="/today" element={<TasksPage key="today" view="today" />} />
                  <Route path="/upcoming" element={<TasksPage key="upcoming" view="upcoming" />} />
                  <Route path="/completed" element={<TasksPage key="completed" view="completed" />} />
                  <Route path="/category/:name" element={<CategoryRoute />} />
                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
              </main>
            </div>
            <TaskModal />
            <DeleteTaskDialog />
            <ToastContainer />
          </UIProvider>
        </TaskProvider>
      </ToastProvider>
    </ThemeProvider>
  );
}
