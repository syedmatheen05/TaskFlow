import { useMemo, useRef, useState } from 'react';
import Select from './Select';
import { useToast } from '../context/ToastContext';
import { CATEGORIES, PRIORITIES, STATUSES } from '../utils/constants';
import { todayStr } from '../utils/dates';

const LIMITS = { title: 100, description: 500 };

function validate(v) {
  const errors = {};
  const title = v.title.trim();
  if (!title) errors.title = 'Give your task a title.';
  else if (title.length > LIMITS.title) errors.title = `Keep the title under ${LIMITS.title} characters.`;

  if (v.description.length > LIMITS.description) {
    errors.description = `Keep the description under ${LIMITS.description} characters.`;
  }

  if (!v.dueDate) errors.dueDate = 'Choose a valid due date.';
  else {
    const year = Number(v.dueDate.slice(0, 4));
    if (year < 2000 || year > 2100) errors.dueDate = 'Enter a year between 2000 and 2100.';
  }
  return errors;
}

export default function TaskForm({ task, defaults = {}, onSubmit, onCancel }) {
  const { addToast } = useToast();
  const formRef = useRef(null);
  const [values, setValues] = useState(() => ({
    title: '',
    description: '',
    dueDate: todayStr(),
    category: CATEGORIES[0],
    priority: 'Medium',
    status: 'pending',
    ...defaults,
    ...(task ?? {}),
  }));
  const [touched, setTouched] = useState({});
  const errors = useMemo(() => validate(values), [values]);
  const isEdit = Boolean(task);

  const set = (name) => (e) => setValues((v) => ({ ...v, [name]: e.target.value }));
  const blur = (name) => () => setTouched((t) => ({ ...t, [name]: true }));
  const showError = (name) => touched[name] && errors[name];

  const handleSubmit = (e) => {
    e.preventDefault();
    const invalid = Object.keys(errors);
    if (invalid.length) {
      setTouched({ title: true, description: true, dueDate: true });
      addToast('Please fix the highlighted fields.', 'error');
      formRef.current?.elements[invalid[0]]?.focus();
      return;
    }
    onSubmit({
      title: values.title.trim(),
      description: values.description.trim(),
      dueDate: values.dueDate,
      category: values.category,
      priority: values.priority,
      status: values.status,
    });
  };

  const fieldProps = (name) => ({
    id: `task-${name}`,
    name,
    value: values[name],
    onChange: set(name),
    onBlur: blur(name),
    'aria-invalid': showError(name) ? 'true' : undefined,
    'aria-describedby': showError(name) ? `task-${name}-error` : undefined,
  });
  const error = (name) =>
    showError(name) ? (
      <p className="field-error" id={`task-${name}-error`} role="alert">{errors[name]}</p>
    ) : null;

  return (
    <form ref={formRef} className="modal-form" onSubmit={handleSubmit} noValidate>
      <div className="modal-body form-grid">
        <div className="field span-2">
          <label htmlFor="task-title">Title</label>
          <input type="text" className="input" placeholder="What needs to be done?" autoFocus autoComplete="off" {...fieldProps('title')} />
          {error('title')}
        </div>

        <div className="field span-2">
          <label htmlFor="task-description">
            Description <span className="optional">optional</span>
          </label>
          <textarea className="input" rows={3} placeholder="Add a few details…" {...fieldProps('description')} />
          {error('description')}
        </div>

        <div className="field">
          <label htmlFor="task-dueDate">Due date</label>
          <input type="date" className="input" {...fieldProps('dueDate')} />
          {error('dueDate')}
        </div>

        <div className="field">
          <label htmlFor="task-category">Category</label>
          <Select id="task-category" name="category" value={values.category} onChange={set('category')}>
            {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </Select>
        </div>

        <fieldset className="field">
          <legend>Priority</legend>
          <div className="segmented-radio">
            {PRIORITIES.map((p) => (
              <label key={p}>
                <input type="radio" name="priority" value={p} checked={values.priority === p} onChange={set('priority')} />
                <span>{p}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className="field">
          <label htmlFor="task-status">Status</label>
          <Select id="task-status" name="status" value={values.status} onChange={set('status')}>
            {STATUSES.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
          </Select>
        </div>
      </div>

      <div className="modal-footer">
        <button type="button" className="btn btn-ghost" onClick={onCancel}>Cancel</button>
        <button type="submit" className="btn btn-primary">{isEdit ? 'Save changes' : 'Create task'}</button>
      </div>
    </form>
  );
}
