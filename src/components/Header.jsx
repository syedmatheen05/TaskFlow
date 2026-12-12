import { Menu, Plus } from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import { useUI } from '../context/UIContext';
import { USER } from '../utils/constants';

export default function Header({ eyebrow, title, subtitle, newTaskDefaults }) {
  const { openNewTask, openSidebar } = useUI();
  return (
    <header className="page-header">
      <div className="topbar">
        <button type="button" className="icon-btn menu-btn" onClick={openSidebar} aria-label="Open navigation">
          <Menu size={19} />
        </button>
        <div className="topbar-tools">
          <ThemeToggle />
          <div className="avatar" role="img" aria-label={USER.name} title={USER.name}>
            {USER.initials}
          </div>
        </div>
      </div>
      <div className="page-heading">
        <div className="page-heading-text">
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          <h1>{title}</h1>
          {subtitle && <p className="subtitle">{subtitle}</p>}
        </div>
        <button type="button" className="btn btn-primary" onClick={() => openNewTask(newTaskDefaults)}>
          <Plus size={16} aria-hidden="true" />
          Add task
        </button>
      </div>
    </header>
  );
}
