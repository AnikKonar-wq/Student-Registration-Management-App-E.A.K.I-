export default function ConfirmModal({ student, onCancel, onConfirm }) {
  if (!student) return null;

  return (
    <div className="modal-backdrop" onClick={onCancel} role="presentation">
      <div
        className="modal-card modal-card-sm"
        onClick={(e) => e.stopPropagation()}
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="confirm-modal-title"
      >
        <h2 id="confirm-modal-title" className="modal-title">
          Remove Student?
        </h2>
        <p className="modal-copy">
          Are you sure you want to delete <strong>{student.fullName}</strong> ({student.rollNumber})?
          This action cannot be undone.
        </p>
        <div className="modal-footer">
          <button type="button" className="btn btn-secondary" onClick={onCancel}>
            Cancel
          </button>
          <button type="button" className="btn btn-danger" onClick={onConfirm}>
            Delete Record
          </button>
        </div>
      </div>
    </div>
  );
}
