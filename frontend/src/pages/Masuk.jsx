import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Masuk() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();
  const [form, setForm] = useState({
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState({});
  const [authError, setAuthError] = useState("");

  const validate = () => {
    const nextErrors = {};

    if (!form.email.trim()) {
      nextErrors.email = "Email wajib diisi.";
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      nextErrors.email = "Format email belum valid.";
    }

    if (!form.password.trim()) {
      nextErrors.password = "Password wajib diisi.";
    } else if (form.password.trim().length < 6) {
      nextErrors.password = "Password minimal 6 karakter.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((current) => ({
      ...current,
      [name]: value,
    }));

    setErrors((current) => ({
      ...current,
      [name]: "",
    }));
    setAuthError("");
  };

  const handleLogin = (e) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    const result = login(form);

    if (!result.success) {
      setAuthError(result.message);
      return;
    }

    navigate("/", { replace: true });
  };

  return (
    <section className="section auth-section">
      <div className="container auth-card">
        <h1>Masuk ke Learnify</h1>
        <p>Selamat datang kembali. Lanjutkan perjalanan belajarmu.</p>

        <form className="auth-form" onSubmit={handleLogin}>
          {location.state?.registered ? (
            <div className="auth-alert auth-alert-success">
              Akun berhasil dibuat. Silakan masuk dengan email dan password yang
              baru.
            </div>
          ) : null}

          {location.state?.from ? (
            <div className="auth-alert">
              Login dulu untuk membuka halaman <strong>{location.state.from}</strong>.
            </div>
          ) : null}

          {authError ? (
            <div className="auth-alert auth-alert-error">{authError}</div>
          ) : null}

          <div className="auth-field">
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={form.email}
              onChange={handleChange}
            />
            {errors.email ? <span className="auth-error">{errors.email}</span> : null}
          </div>

          <div className="auth-field">
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
            />
            {errors.password ? (
              <span className="auth-error">{errors.password}</span>
            ) : null}
          </div>

          <button type="submit" className="btn btn-primary full">
            Masuk
          </button>
        </form>

        <p className="auth-hint">
          Demo login: <strong>demo@learnify.id</strong> / <strong>learnify123</strong>
        </p>

        <p className="auth-switch">
          Belum punya akun? <Link to="/daftar">Daftar sekarang</Link>
        </p>
      </div>
    </section>
  );
}
