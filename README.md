# TaskFlow

A calm, minimal task manager built with **React + Vite**. Frontend-only: all data lives in your browser's `localStorage`.

Design goals: spacious, quiet, premium — compact task rows, thin borders, one indigo accent, light and dark themes.

## Features

- Create, edit and delete tasks (with a confirmation dialog)
- Title, description, due date, category and priority (Low / Medium / High)
- Complete / reopen tasks, and mark them *in progress*
- Search by title and description
- Filter by status (All, Pending, In progress, Completed, Overdue), category and priority
- Sort by due date, priority or creation date
- Views: Dashboard, All Tasks, Today, Upcoming, Completed and one per category, with live counts
- Live summary (Total, Completed, In progress, Overdue); overdue is calculated dynamically from the current date
- Light / dark theme (follows the system on first visit, then remembers your choice)
- Form validation, toast notifications, helpful empty states
- Accessible: semantic HTML, labelled controls, visible focus states, focus-trapped dialogs, Esc to close
- Responsive: the sidebar becomes a drawer and the task dialog a bottom sheet on small screens
- Sample tasks on first launch (delete them freely)

## Getting started

Requires Node.js 18+.

```bash
npm install
npm run dev
```

Open the URL printed in the terminal (usually http://localhost:5173).

```bash
npm run build     # production build in dist/
npm run preview   # serve the production build locally
```

## Project structure

```
src/
├── components/   Sidebar, Header, TaskList, TaskCard, TaskForm, TaskModal, Modal,
│                 SearchBar, FilterBar, StatCard, EmptyState, ConfirmDialog, Toast, ThemeToggle, Select
├── context/      TaskContext (tasks + actions), ThemeContext, ToastContext, UIContext (modals, drawer)
├── hooks/        useLocalStorage
├── pages/        TasksPage (one page component powering every route)
├── utils/        constants, dates, task filtering/sorting, sample data, ids
├── styles/       global.css (tokens, base, buttons, inputs) · layout.css · components.css
└── assets/
```

## Notes

- **Storage keys:** `taskflow.tasks` and `taskflow.theme`. Clear them in DevTools to reset to the sample data.
- **Dates** are stored as local `YYYY-MM-DD` strings, so "today" and "overdue" are always correct in the user's timezone.
- **Profile:** the avatar in the header is display-only; edit `USER` in `src/utils/constants.js` to change the name.
- **Categories** are defined in `src/utils/constants.js`.
- **Routing:** uses `BrowserRouter`. If you deploy to static hosting, configure a fallback to `index.html` for unknown paths.
