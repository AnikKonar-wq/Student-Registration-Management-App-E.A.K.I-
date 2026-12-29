const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_REGEX = /^[6-9]\d{9}$/;
const ROLL_REGEX = /^[A-Za-z0-9-]{4,15}$/;

export function validateStudentForm(values, existingStudents, editingId = null) {
  const errors = {};

  const fullName = values.fullName.trim();
  if (!fullName) {
    errors.fullName = 'Full name is required.';
  } else if (fullName.length < 2) {
    errors.fullName = 'Name must be at least 2 characters.';
  }

  const rollNumber = values.rollNumber.trim();
  if (!rollNumber) {
    errors.rollNumber = 'Roll number is required.';
  } else if (!ROLL_REGEX.test(rollNumber)) {
    errors.rollNumber = 'Use 4-15 letters, numbers, or hyphens.';
  } else {
    const duplicate = existingStudents.some(
      (student) =>
        student.rollNumber.toLowerCase() === rollNumber.toLowerCase() &&
        student.id !== editingId
    );
    if (duplicate) {
      errors.rollNumber = 'This roll number is already registered.';
    }
  }

  const email = values.email.trim();
  if (!email) {
    errors.email = 'Email address is required.';
  } else if (!EMAIL_REGEX.test(email)) {
    errors.email = 'Enter a valid email address.';
  }

  const phone = values.phone.replace(/\D/g, '');
  if (!phone) {
    errors.phone = 'Phone number is required.';
  } else if (phone.length !== 10 || !PHONE_REGEX.test(phone)) {
    errors.phone = 'Enter a valid 10-digit mobile number.';
  }

  if (!values.department) {
    errors.department = 'Select a department.';
  }

  if (!values.year) {
    errors.year = 'Select a year of study.';
  }

  if (values.cgpa !== '' && values.cgpa !== null && values.cgpa !== undefined) {
    const numericCgpa = Number(values.cgpa);
    if (Number.isNaN(numericCgpa) || numericCgpa < 0 || numericCgpa > 10) {
      errors.cgpa = 'CGPA must be between 0.0 and 10.0.';
    }
  }

  return errors;
}

export function getInitials(name = '') {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('');
}
