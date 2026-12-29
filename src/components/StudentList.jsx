import StudentCard from './StudentCard';
import { getInitials } from '../utils/validation';

function getStatusClass(status) {
  if (status === 'Active') return 'badge-active';
  if (status === 'Graduated') return 'badge-graduated';
  return 'badge-leave';
}

export default function StudentList({
  students,
  viewMode,
  onView,
  onEdit,
  onDelete,
  hasActiveFilters,
  onClearFilters,
}) {
  if (students.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
        </div>
        <h3>{hasActiveFilters ? 'No matching students found' : 'No students registered yet'}</h3>
        <p>
          {hasActiveFilters
            ? 'Try adjusting your search keywords or filter selections.'
            : 'Use the registration form to add your first student record.'}
        </p>
        {hasActiveFilters && (
          <button type="button" className="btn btn-secondary btn-sm" onClick={onClearFilters}>
            Clear Filters
          </button>
        )}
      </div>
    );
  }

  if (viewMode === 'cards') {
    return (
      <div className="cards-grid">
        {students.map((student) => (
          <StudentCard
            key={student.id}
            student={student}
            onView={onView}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </div>
    );
  }

  return (
    <div className="table-wrap">
      <table className="student-table">
        <thead>
          <tr>
            <th>Student</th>
            <th>Department</th>
            <th>Year</th>
            <th>CGPA</th>
            <th>Status</th>
            <th className="text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td>
                <div className="table-student">
                  <div className="avatar avatar-sm" aria-hidden="true">
                    {getInitials(student.fullName)}
                  </div>
                  <div>
                    <p className="table-name">{student.fullName}</p>
                    <p className="table-sub">
                      {student.rollNumber} · {student.email}
                    </p>
                  </div>
                </div>
              </td>
              <td>{student.department}</td>
              <td>{student.year}</td>
              <td className="font-medium">{student.cgpa || '—'}</td>
              <td>
                <span className={`status-badge ${getStatusClass(student.status)}`}>
                  {student.status}
                </span>
              </td>
              <td>
                <div className="table-actions">
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() => onView(student)}
                  >
                    View
                  </button>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => onEdit(student)}
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    className="btn btn-danger-outline btn-sm"
                    onClick={() => onDelete(student)}
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
