import { CATEGORIES, PRIORITIES, SORT_OPTIONS, STATUS_FILTERS } from '../utils/constants';
import Select from './Select';

export default function FilterBar({ filters, onChange, sort, onSort, statuses, showCategory, hasActive, onClear }) {
  const tabs = statuses ? STATUS_FILTERS.filter((s) => statuses.includes(s.value)) : null;
  return (
    <div className="filter-bar">
      {tabs && (
        <div className="segmented-tabs" role="group" aria-label="Filter by status">
          {tabs.map((s) => (
            <button
              key={s.value}
              type="button"
              className="tab"
              aria-pressed={filters.status === s.value}
              onClick={() => onChange({ status: s.value })}
            >
              {s.label}
            </button>
          ))}
        </div>
      )}
      <div className="filter-selects">
        {showCategory && (
          <Select aria-label="Filter by category" value={filters.category} onChange={(e) => onChange({ category: e.target.value })}>
            <option value="all">All categories</option>
            {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </Select>
        )}
        <Select aria-label="Filter by priority" value={filters.priority} onChange={(e) => onChange({ priority: e.target.value })}>
          <option value="all">All priorities</option>
          {PRIORITIES.map((p) => <option key={p} value={p}>{p}</option>)}
        </Select>
        <Select aria-label="Sort tasks" value={sort} onChange={(e) => onSort(e.target.value)}>
          {SORT_OPTIONS.map((o) => <option key={o.value} value={o.value}>Sort: {o.label}</option>)}
        </Select>
        {hasActive && (
          <button type="button" className="btn btn-ghost btn-sm" onClick={onClear}>
            Clear
          </button>
        )}
      </div>
    </div>
  );
}
