import { useEffect, useState } from 'react';
import { DEPARTMENTS, STATUSES, YEARS } from '../data/sampleStudents';
import { validateStudentForm } from '../utils/validation';

const EMPTY_FORM = {
  fullName: '',
  rollNumber: '',
  email: '',
  phone: '',
  department: DEPARTMENTS[0],
  year: YEARS[0],
  cgpa: '',
  status: 'Active',
};

export default function StudentForm({
  onSubmitStudent,
  editingStudent,
  onCancelEdit,
  existingStudents,
}) {
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editingStudent) {
      setFormData({
        fullName: editingStudent.fullName,
        rollNumber: editingStudent.rollNumber,
        email: editingStudent.email,
        phone: editingStudent.phone,
        department: editingStudent.department,
        year: editingStudent.year,
        cgpa: editingStudent.cgpa ?? '',
        status: editingStudent.status || 'Active',
      });
      setErrors({});
    } else {
      setFormData(EMPTY_FORM);
      setErrors({});
    }
  }, [editingStudent]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validateStudentForm(
      formData,
      existingStudents,
      editingStudent?.id ?? null
    );

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    onSubmitStudent({
      ...formData,
      fullName: formData.fullName.trim(),
      rollNumber: formData.rollNumber.trim().toUpperCase(),
      email: formData.email.trim().toLowerCase(),
      phone: formData.phone.replace(/\D/g, ''),
      cgpa: formData.cgpa === '' ? '' : Number(formData.cgpa).toFixed(1),
    });

    if (!editingStudent) {
      setFormData(EMPTY_FORM);
    }
    setErrors({});
  };

  const handleReset = () => {
    setFormData(EMPTY_FORM);
    setErrors({});
    if (editingStudent) {
      onCancelEdit();
    }
  };

  return (
    <section className="panel form-panel" aria-labelledby="form-heading">
      <div className="panel-header">
        <div>
          <h2 id="form-heading" className="panel-title">
            {editingStudent ? 'Edit Student Record' : 'Register New Student'}
          </h2>
          <p className="panel-subtitle">
            {editingStudent
              ? `Updating details for ${editingStudent.rollNumber}`
              : 'Fill out the form below to enroll a student.'}
          </p>
        </div>
        {editingStudent && (
          <span className="editing-badge">Editing</span>
        )}
      </div>

      <form onSubmit={handleSubmit} className="student-form" noValidate>
        <div className="form-group">
          <label htmlFor="fullName">Full Name *</label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            placeholder="e.g. Axxxxx Bxxxx"
            value={formData.fullName}
            onChange={handleChange}
            className={errors.fullName ? 'input-error' : ''}
            aria-invalid={Boolean(errors.fullName)}
          />
          {errors.fullName && <p className="error-text">{errors.fullName}</p>}
        </div>

        <div className="form-group">
          <label htmlFor="rollNumber">Roll Number *</label>
          <input
            id="rollNumber"
            name="rollNumber"
            type="text"
            placeholder="e.g. CS2XXX25XXX"
            value={formData.rollNumber}
            onChange={handleChange}
            className={errors.rollNumber ? 'input-error' : ''}
            aria-invalid={Boolean(errors.rollNumber)}
          />
          {errors.rollNumber && <p className="error-text">{errors.rollNumber}</p>}
        </div>

        <div className="form-group">
          <label htmlFor="email">Email Address *</label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="e.g. anxxxxx@gmail.com"
            value={formData.email}
            onChange={handleChange}
            className={errors.email ? 'input-error' : ''}
            aria-invalid={Boolean(errors.email)}
          />
          {errors.email && <p className="error-text">{errors.email}</p>}
        </div>

        <div className="form-group">
          <label htmlFor="phone">Phone Number *</label>
          <input
            id="phone"
            name="phone"
            type="tel"
            maxLength={10}
            placeholder="10-digit mobile number"
            value={formData.phone}
            onChange={handleChange}
            className={errors.phone ? 'input-error' : ''}
            aria-invalid={Boolean(errors.phone)}
          />
          {errors.phone && <p className="error-text">{errors.phone}</p>}
        </div>

        <div className="form-group">
          <label htmlFor="department">Department *</label>
          <select
            id="department"
            name="department"
            value={formData.department}
            onChange={handleChange}
            className={errors.department ? 'input-error' : ''}
          >
            {DEPARTMENTS.map((dept) => (
              <option key={dept} value={dept}>
                {dept}
              </option>
            ))}
          </select>
          {errors.department && <p className="error-text">{errors.department}</p>}
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="year">Year *</label>
            <select
              id="year"
              name="year"
              value={formData.year}
              onChange={handleChange}
            >
              {YEARS.map((yr) => (
                <option key={yr} value={yr}>
                  {yr}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="cgpa">CGPA (0–10)</label>
            <input
              id="cgpa"
              name="cgpa"
              type="number"
              step="0.1"
              min="0"
              max="10"
              placeholder="e.g. 8.5"
              value={formData.cgpa}
              onChange={handleChange}
              className={errors.cgpa ? 'input-error' : ''}
              aria-invalid={Boolean(errors.cgpa)}
            />
            {errors.cgpa && <p className="error-text">{errors.cgpa}</p>}
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="status">Enrollment Status</label>
          <select
            id="status"
            name="status"
            value={formData.status}
            onChange={handleChange}
          >
            {STATUSES.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </select>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            {editingStudent ? 'Save Changes' : 'Register Student'}
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={handleReset}
          >
            {editingStudent ? 'Cancel' : 'Clear Form'}
          </button>
        </div>
      </form>
    </section>
  );
}
