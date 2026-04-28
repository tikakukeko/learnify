import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { isAuthenticated, user } = useAuth();

  return (
    <header className="site-header">
      <nav className="navbar container">
        <Link to="/" className="logo">
          <span className="logo-mark" aria-hidden="true">
            <span className="logo-mark-core"></span>
          </span>
          <span className="logo-text">Learnify</span>
        </Link>

        <div className="nav-links">
          <NavLink to="/" end>Beranda</NavLink>
          <NavLink to="/kursus">Kursus</NavLink>
          <NavLink to="/pengajar">Mentor</NavLink>
          <NavLink to="/kontak">Kontak</NavLink>
        </div>

        <div className="nav-actions">
          {isAuthenticated ? (
            <>
              <div className="nav-user-chip">
                <span className="nav-user-label">Masuk sebagai</span>
                <strong>{user?.name}</strong>
              </div>
              <Link to="/dashboard" className="btn btn-outline">
                Dashboard
              </Link>
              <Link to="/profil" className="btn btn-primary">
                Profil
              </Link>
            </>
          ) : (
            <>
              <Link to="/masuk" className="btn btn-outline">
                Masuk
              </Link>
              <Link to="/daftar" className="btn btn-primary">
                Daftar Sekarang
              </Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
