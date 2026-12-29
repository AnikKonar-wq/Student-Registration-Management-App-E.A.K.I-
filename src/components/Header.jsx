export default function Header({
  isAdmin,
  onOpenAdminLogin,
  onLogoutAdmin,
  onResetDemo,
  totalStudents,
}) {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <div className="brand">
          <div className="brand-icon">
            <img
              src="/logo.jpeg"
              alt="Educational Anik Konar Institution Logo"
              className="brand-logo"
            />
          </div>
          <div className="brand-text">
            <h1 className="brand-title">Educational Anik Konar Institution</h1>
            <p className="brand-subtitle">
              {isAdmin ? 'Admin Management Dashboard' : 'Student Registration Portal'}
            </p>
          </div>
        </div>

        <div className="header-actions">
          {isAdmin ? (
            <>
              <span className="pill-badge">{totalStudents} Enrolled</span>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={onResetDemo}
                title="Restore sample student records"
              >
                Reset Demo
              </button>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={onLogoutAdmin}
              >
                Logout
              </button>
            </>
          ) : (
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={onOpenAdminLogin}
            >
              Admin Login
            </button>
          )}
        </div>
      </div>
    </header>
  );
}