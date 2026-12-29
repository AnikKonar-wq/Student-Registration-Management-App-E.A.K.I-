import { getInitials } from '../utils/validation';

function getStatusClass(status) {
  if (status === 'Active') return 'badge-active';
  if (status === 'Graduated') return 'badge-graduated';
  return 'badge-leave';
}

export default function StudentCard({ student, onView, onEdit, onDelete }) {
  return (
    <article className="student-card">
      <div className="card-top">
        <div className="student-identity">
          <div className="avatar" aria-hidden="true">
            {getInitials(student.fullName)}
          </div>
          <div>
            <h3 className="student-name">{student.fullName}</h3>
            <p className="roll-text">{student.rollNumber}</p>
          </div>
        </div>
        <span className={`status-badge ${getStatusClass(student.status)}`}>
          {student.status}
        </span>
      </div>

      <dl className="card-details">
        <div>
          <dt>Department</dt>
          <dd>{student.department}</dd>
        </div>
        <div>
          <dt>Year</dt>
          <dd>{student.year}</dd>
        </div>
        <div>
          <dt>Email</dt>
          <dd className="truncate">{student.email}</dd>
        </div>
        <div>
          <dt>CGPA</dt>
          <dd>{student.cgpa || '—'}</dd>
        </div>
      </dl>

      <div className="card-actions">
        <button type="button" className="btn btn-ghost btn-sm" onClick={() => onView(student)}>
          View
        </button>
        <button type="button" className="btn btn-secondary btn-sm" onClick={() => onEdit(student)}>
          Edit
        </button>
        <button type="button" className="btn btn-danger-outline btn-sm" onClick={() => onDelete(student)}>
          Delete
        </button>
      </div>
    </article>
  );
}
