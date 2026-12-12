import { useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { CalendarCheck, CalendarClock, CheckCircle2, Check, LayoutDashboard, ListChecks } from 'lucide-react';
import { useTasks } from '../context/TaskContext';
import { useUI } from '../context/UIContext';
import { CATEGORIES } from '../utils/constants';

export default function Sidebar() {
  const { counts } = useTasks();
  const { sidebarOpen, closeSidebar } = useUI();
  const { pathname } = useLocation();

  useEffect(() => {
    closeSidebar();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  useEffect(() => {
    if (!sidebarOpen) return undefined;
    const onKey = (e) => e.key === 'Escape' && closeSidebar();
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [sidebarOpen, closeSidebar]);

  const items = [
    { to: '/', label: 'Dashboard', icon: LayoutDashboard, end: true },
    { to: '/tasks', label: 'All Tasks', icon: ListChecks, count: counts.total },
    { to: '/today', label: 'Today', icon: CalendarCheck, count: counts.todayView },
    { to: '/upcoming', label: 'Upcoming', icon: CalendarClock, count: counts.upcoming },
    { to: '/completed', label: 'Completed', icon: CheckCircle2, count: counts.completed },
  ];

  return (
    <>
      {sidebarOpen && <div className="sidebar-backdrop" onClick={closeSidebar} aria-hidden="true" />}
      <aside className={`sidebar${sidebarOpen ? ' is-open' : ''}`}>
        <div className="brand">
          <span className="brand-mark" aria-hidden="true">
            <Check size={15} strokeWidth={3} />
          </span>
          <span className="brand-name">TaskFlow</span>
        </div>

        <nav aria-label="Main">
          <ul className="nav-list">
            {items.map(({ to, label, icon: Icon, end, count }) => (
              <li key={to}>
                <NavLink to={to} end={end} className="nav-link">
                  <Icon size={17} aria-hidden="true" />
                  <span>{label}</span>
                  {count !== undefined && <span className="nav-count">{count}</span>}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-labelledby="categories-heading">
          <h2 className="nav-heading" id="categories-heading">Categories</h2>
          <ul className="nav-list">
            {CATEGORIES.map((name) => (
              <li key={name}>
                <NavLink to={`/category/${encodeURIComponent(name)}`} className="nav-link">
                  <span className="nav-dot" aria-hidden="true" />
                  <span>{name}</span>
                  <span className="nav-count">{counts.byCategory[name]}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <p className="sidebar-note">Everything is saved in this browser.</p>
      </aside>
    </>
  );
}
