import Modal from './Modal';
import TaskForm from './TaskForm';
import { useTasks } from '../context/TaskContext';
import { useUI } from '../context/UIContext';

export default function TaskModal() {
  const { editor, closeEditor } = useUI();
  const { addTask, updateTask } = useTasks();
  if (!editor.open) return null;

  const handleSubmit = (data) => {
    if (editor.task) updateTask(editor.task.id, data);
    else addTask(data);
    closeEditor();
  };

  return (
    <Modal title={editor.task ? 'Edit task' : 'New task'} onClose={closeEditor}>
      <TaskForm task={editor.task} defaults={editor.defaults} onSubmit={handleSubmit} onCancel={closeEditor} />
    </Modal>
  );
}
