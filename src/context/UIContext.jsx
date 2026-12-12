import { createContext, useContext, useMemo, useState } from 'react';

const UIContext = createContext(null);

/** Shared UI state: mobile sidebar, the add/edit modal and the delete confirmation. */
export function UIProvider({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [editor, setEditor] = useState({ open: false, task: null, defaults: {} });
  const [deleteTarget, setDeleteTarget] = useState(null);

  const value = useMemo(
    () => ({
      sidebarOpen,
      openSidebar: () => setSidebarOpen(true),
      closeSidebar: () => setSidebarOpen(false),
      editor,
      openNewTask: (defaults = {}) => setEditor({ open: true, task: null, defaults }),
      openEditTask: (task) => setEditor({ open: true, task, defaults: {} }),
      closeEditor: () => setEditor((e) => ({ ...e, open: false })),
      deleteTarget,
      requestDelete: setDeleteTarget,
      cancelDelete: () => setDeleteTarget(null),
    }),
    [sidebarOpen, editor, deleteTarget],
  );
  return <UIContext.Provider value={value}>{children}</UIContext.Provider>;
}

export function useUI() {
  const ctx = useContext(UIContext);
  if (!ctx) throw new Error('useUI must be used within UIProvider');
  return ctx;
}
