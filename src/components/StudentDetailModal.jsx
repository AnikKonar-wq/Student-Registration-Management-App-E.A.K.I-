import { getInitials } from '../utils/validation';

export default function StudentDetailModal({ student, onClose, onEdit }) {
  if (!student) return null;

  return (
    <div className="modal-backdrop" onClick={onClose} role="presentation">
      <div
        className="modal-card"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="detail-modal-title"
      >
        <div className="modal-header">
          <div className="student-identity">
            <div className="avatar avatar-lg" aria-hidden="true">
              {getInitials(student.fullName)}
            </div>
            <div>
              <h2 id="detail-modal-title" className="modal-title">
                {student.fullName}
              </h2>
              <p className="roll-text">{student.rollNumber}</p>
            </div>
          </div>
          <button
            type="button"
            className="icon-close"
            onClick={onClose}
            aria-label="Close details"
          >
            &times;
          </button>
        </div>

        <dl className="detail-grid">
          <div>
            <dt>Email Address</dt>
            <dd>{student.email}</dd>
          </div>
          <div>
            <dt>Phone Number</dt>
            <dd>+91 {student.phone}</dd>
          </div>
          <div>
            <dt>Department</dt>
            <dd>{student.department}</dd>
          </div>
          <div>
            <dt>Year of Study</dt>
            <dd>{student.year}</dd>
          </div>
          <div>
            <dt>CGPA</dt>
            <dd>{student.cgpa || 'Not provided'}</dd>
          </div>
          <div>
            <dt>Status</dt>
            <dd>{student.status}</dd>
          </div>
        </dl>

        <div className="modal-footer">
          <button type="button" className="btn btn-secondary" onClick={onClose}>
            Close
          </button>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => {
              onEdit(student);
              onClose();
            }}
          >
            Edit Student
          </button>
        </div>
      </div>
    </div>
  );
}
