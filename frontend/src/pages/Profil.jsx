import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Profil() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/masuk", { replace: true });
  };

  return (
    <section className="section">
      <div className="container profile-card profile-card-auth">
        <div className="profile-avatar">
          <span>{user?.name?.slice(0, 1) ?? "U"}</span>
        </div>
        <div className="profile-copy">
          <span className="badge">Akun Aktif</span>
          <h1>{user?.name ?? "Profil Pengguna"}</h1>
          <p>
            Kelola data akun, preferensi belajar, dan progres kursus kamu di
            sini.
          </p>
        </div>

        <div className="profile-meta">
          <div className="profile-meta-item">
            <strong>Email</strong>
            <span>{user?.email}</span>
          </div>
          <div className="profile-meta-item">
            <strong>Status</strong>
            <span>Sudah login</span>
          </div>
        </div>

        <div className="profile-actions">
          <button type="button" className="btn btn-ghost" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>
    </section>
  );
}
