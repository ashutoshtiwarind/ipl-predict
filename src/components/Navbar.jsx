export default function Navbar({ user, onLogout, onLoginClick }) {
  return (
    <nav className="navbar">
      <div className="navbar__inner">
        <div className="navbar__brand">
          <span className="navbar__brand-icon">🏏</span>
          <div className="navbar__brand-text">
            IPL <span>PREDICT</span>
          </div>
        </div>
        <div className="navbar__actions">
          {user ? (
            <div className="user-profile">
              <span className="user-profile__name">Hi, {user.firstName || "User"}</span>
              <button className="btn-signin" onClick={onLogout}>
                Logout
              </button>
            </div>
          ) : (
            <button className="navbar__status btn-link" onClick={onLoginClick} style={{ color: 'inherit', textDecoration: 'none' }}>
              <span className="badge badge-upcoming">Join the League</span>
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}
