import { DEPARTMENTS, YEARS } from '../data/sampleStudents';

export default function FilterBar({
  searchQuery,
  onSearchChange,
  departmentFilter,
  onDepartmentChange,
  yearFilter,
  onYearChange,
  sortBy,
  onSortChange,
  viewMode,
  onViewModeChange,
  resultCount,
}) {
  return (
    <div className="filter-bar">
      <div className="search-input-wrap">
        <svg
          className="search-icon"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
        <input
          type="search"
          placeholder="Search by name, roll no, email, or department..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          aria-label="Search students"
        />
      </div>

      <div className="filter-controls">
        <select
          value={departmentFilter}
          onChange={(e) => onDepartmentChange(e.target.value)}
          aria-label="Filter by department"
        >
          <option value="All">All Departments</option>
          {DEPARTMENTS.map((dept) => (
            <option key={dept} value={dept}>
              {dept}
            </option>
          ))}
        </select>

        <select
          value={yearFilter}
          onChange={(e) => onYearChange(e.target.value)}
          aria-label="Filter by year"
        >
          <option value="All">All Years</option>
          {YEARS.map((yr) => (
            <option key={yr} value={yr}>
              {yr}
            </option>
          ))}
        </select>

        <select
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value)}
          aria-label="Sort students"
        >
          <option value="newest">Newest First</option>
          <option value="name">Name (A–Z)</option>
          <option value="roll">Roll Number</option>
          <option value="cgpa">Highest CGPA</option>
        </select>

        <div className="view-toggle" role="group" aria-label="Toggle view mode">
          <button
            type="button"
            className={`toggle-btn ${viewMode === 'table' ? 'active' : ''}`}
            onClick={() => onViewModeChange('table')}
            title="Table view"
          >
            Table
          </button>
          <button
            type="button"
            className={`toggle-btn ${viewMode === 'cards' ? 'active' : ''}`}
            onClick={() => onViewModeChange('cards')}
            title="Card view"
          >
            Cards
          </button>
        </div>
      </div>

      <p className="result-count">
        Showing <strong>{resultCount}</strong> {resultCount === 1 ? 'student' : 'students'}
      </p>
    </div>
  );
}
