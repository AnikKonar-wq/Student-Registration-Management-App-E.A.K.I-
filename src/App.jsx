import { useEffect, useMemo, useState } from 'react';
import Header from './components/Header';
import StatsCards from './components/StatsCards';
import StudentForm from './components/StudentForm';
import FilterBar from './components/FilterBar';
import StudentList from './components/StudentList';
import StudentDetailModal from './components/StudentDetailModal';
import ConfirmModal from './components/ConfirmModal';
import Toast from './components/Toast';
import { INITIAL_STUDENTS } from './data/sampleStudents';

const STORAGE_KEY = 'eaki_students_v1';
const ADMIN_PASSCODE = 'eaki27'; // Change this to your preferred demo passcode

function loadInitialStudents() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // Fallback to initial sample data if storage is corrupted
  }
  return INITIAL_STUDENTS;
}

export default function App() {
  const [students, setStudents] = useState(loadInitialStudents);
  const [isAdmin, setIsAdmin] = useState(false);
  const [showAdminModal, setShowAdminModal] = useState(false);
  const [passcodeInput, setPasscodeInput] = useState('');
  const [authError, setAuthError] = useState('');

  const [editingStudent, setEditingStudent] = useState(null);
  const [viewingStudent, setViewingStudent] = useState(null);
  const [studentToDelete, setStudentToDelete] = useState(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState('All');
  const [yearFilter, setYearFilter] = useState('All');
  const [sortBy, setSortBy] = useState('newest');
  const [viewMode, setViewMode] = useState('table');
  const [toast, setToast] = useState(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
  }, [students]);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3200);
    return () => clearTimeout(timer);
  }, [toast]);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
  };

  const handleAdminLogin = (event) => {
    event.preventDefault();
    if (passcodeInput.trim() === ADMIN_PASSCODE) {
      setIsAdmin(true);
      setShowAdminModal(false);
      setPasscodeInput('');
      setAuthError('');
      showToast('Admin dashboard unlocked.');
    } else {
      setAuthError('Incorrect passcode. Please try again.');
    }
  };

  const handleLogoutAdmin = () => {
    setIsAdmin(false);
    setEditingStudent(null);
    setViewingStudent(null);
    setStudentToDelete(null);
    showToast('Switched back to Student View.', 'info');
  };

  const handleSubmitStudent = (studentData) => {
    if (editingStudent) {
      setStudents((prev) =>
        prev.map((item) =>
          item.id === editingStudent.id ? { ...item, ...studentData } : item
        )
      );
      setEditingStudent(null);
      showToast(`Updated ${studentData.fullName}'s record.`);
    } else {
      const newStudent = {
        ...studentData,
        id: `stu-${Date.now()}`,
        createdAt: new Date().toISOString(),
      };
      setStudents((prev) => [newStudent, ...prev]);
      showToast(
        isAdmin
          ? `Registered ${newStudent.fullName} successfully.`
          : 'Registration submitted successfully!'
      );
    }
  };

  const handleEditRequest = (student) => {
    setEditingStudent(student);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleConfirmDelete = () => {
    if (!studentToDelete) return;
    setStudents((prev) => prev.filter((item) => item.id !== studentToDelete.id));
    if (editingStudent?.id === studentToDelete.id) {
      setEditingStudent(null);
    }
    showToast(`Deleted ${studentToDelete.fullName}'s record.`, 'info');
    setStudentToDelete(null);
  };

  const handleResetDemo = () => {
    setStudents(INITIAL_STUDENTS);
    setEditingStudent(null);
    setSearchQuery('');
    setDepartmentFilter('All');
    setYearFilter('All');
    setSortBy('newest');
    showToast('Sample student records restored.', 'info');
  };

  const handleClearFilters = () => {
    setSearchQuery('');
    setDepartmentFilter('All');
    setYearFilter('All');
  };

  const filteredStudents = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const filtered = students.filter((student) => {
      const matchesQuery =
        !query ||
        student.fullName.toLowerCase().includes(query) ||
        student.rollNumber.toLowerCase().includes(query) ||
        student.email.toLowerCase().includes(query) ||
        student.department.toLowerCase().includes(query);

      const matchesDepartment =
        departmentFilter === 'All' || student.department === departmentFilter;

      const matchesYear = yearFilter === 'All' || student.year === yearFilter;

      return matchesQuery && matchesDepartment && matchesYear;
    });

    return [...filtered].sort((a, b) => {
      if (sortBy === 'name') return a.fullName.localeCompare(b.fullName);
      if (sortBy === 'roll') return a.rollNumber.localeCompare(b.rollNumber);
      if (sortBy === 'cgpa') {
        const scoreA = parseFloat(a.cgpa) || 0;
        const scoreB = parseFloat(b.cgpa) || 0;
        return scoreB - scoreA;
      }
      return new Date(b.createdAt) - new Date(a.createdAt);
    });
  }, [students, searchQuery, departmentFilter, yearFilter, sortBy]);

  const hasActiveFilters =
    searchQuery.trim() !== '' || departmentFilter !== 'All' || yearFilter !== 'All';

  return (
    <div className="app-shell">
      <Header
        isAdmin={isAdmin}
        onOpenAdminLogin={() => {
          setShowAdminModal(true);
          setAuthError('');
          setPasscodeInput('');
        }}
        onLogoutAdmin={handleLogoutAdmin}
        onResetDemo={handleResetDemo}
        totalStudents={students.length}
      />

      <main className="container main-content">
        {isAdmin ? (
          <>
            <StatsCards students={students} />

            <div className="workspace-grid">
              <StudentForm
                onSubmitStudent={handleSubmitStudent}
                editingStudent={editingStudent}
                onCancelEdit={() => setEditingStudent(null)}
                existingStudents={students}
              />

              <section className="panel directory-panel" aria-labelledby="directory-heading">
                <div className="panel-header">
                  <div>
                    <h2 id="directory-heading" className="panel-title">
                      Student Directory
                    </h2>
                    <p className="panel-subtitle">
                      Search, filter, inspect, edit, or remove student profiles.
                    </p>
                  </div>
                </div>

                <FilterBar
                  searchQuery={searchQuery}
                  onSearchChange={setSearchQuery}
                  departmentFilter={departmentFilter}
                  onDepartmentChange={setDepartmentFilter}
                  yearFilter={yearFilter}
                  onYearChange={setYearFilter}
                  sortBy={sortBy}
                  onSortChange={setSortBy}
                  viewMode={viewMode}
                  onViewModeChange={setViewMode}
                  resultCount={filteredStudents.length}
                />

                <StudentList
                  students={filteredStudents}
                  viewMode={viewMode}
                  onView={setViewingStudent}
                  onEdit={handleEditRequest}
                  onDelete={setStudentToDelete}
                  hasActiveFilters={hasActiveFilters}
                  onClearFilters={handleClearFilters}
                />
              </section>
            </div>
          </>
        ) : (
          <div className="student-public-wrap">
            <StudentForm
              onSubmitStudent={handleSubmitStudent}
              editingStudent={null}
              onCancelEdit={() => {}}
              existingStudents={students}
            />
          </div>
        )}
      </main>

      <section
        className="container ad-banner-wrap"
        aria-label="Educational Anik Konar Institution Banner"
      >
        <div className="ad-banner-card">
          <video
            src="/eaki-ad.mp4"
            className="ad-banner"
            autoPlay
            loop
            muted
            playsInline
          />
        </div>
      </section>

      <footer className="site-footer">
        <div className="container">
          <p>
            (Educational Anik Konar Institution) This APP is built by Anik Konar ·
          </p>
          <p className="footer-support">
            For any query/technician/registration related problem, email us at{' '}
            <a href="mailto:eaki270207@gmail.com" className="footer-email-link">
              eaki270207@gmail.com
            </a>
          </p>
        </div>
      </footer>

      {showAdminModal && (
        <div
          className="modal-backdrop"
          onClick={() => setShowAdminModal(false)}
          role="presentation"
        >
          <div
            className="modal-card modal-card-sm"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="admin-login-title"
          >
            <div className="modal-header">
              <h2 id="admin-login-title" className="modal-title">
                Admin Access
              </h2>
              <button
                type="button"
                className="icon-close"
                onClick={() => setShowAdminModal(false)}
                aria-label="Close login dialog"
              >
                &times;
              </button>
            </div>
            <p className="modal-copy">
              Enter the admin passcode to view and manage registered students.
            </p>
            <form onSubmit={handleAdminLogin} className="student-form">
              <div className="form-group">
                <label htmlFor="admin-passcode">Passcode</label>
                <input
                  id="admin-passcode"
                  type="password"
                  placeholder="Enter admin passcode"
                  value={passcodeInput}
                  onChange={(e) => {
                    setPasscodeInput(e.target.value);
                    if (authError) setAuthError('');
                  }}
                  autoFocus
                />
                {authError && <p className="error-text">{authError}</p>}
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setShowAdminModal(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  Unlock Dashboard
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {isAdmin && (
        <>
          <StudentDetailModal
            student={viewingStudent}
            onClose={() => setViewingStudent(null)}
            onEdit={handleEditRequest}
          />
          <ConfirmModal
            student={studentToDelete}
            onCancel={() => setStudentToDelete(null)}
            onConfirm={handleConfirmDelete}
          />
        </>
      )}

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
}