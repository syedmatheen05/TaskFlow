import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { makeId } from '../utils/id';

const ToastContext = createContext(null);
const DURATION = 3500;

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const removeToast = useCallback((id) => setToasts((prev) => prev.filter((t) => t.id !== id)), []);

  const addToast = useCallback(
    (message, type = 'success') => {
      const id = makeId();
      setToasts((prev) => [...prev.slice(-2), { id, message, type }]);
      window.setTimeout(() => removeToast(id), DURATION);
    },
    [removeToast],
  );

  const value = useMemo(() => ({ toasts, addToast, removeToast }), [toasts, addToast, removeToast]);
  return <ToastContext.Provider value={value}>{children}</ToastContext.Provider>;
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used within ToastProvider');
  return ctx;
}
