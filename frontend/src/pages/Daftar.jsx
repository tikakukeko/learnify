import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Daftar() {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const nextErrors = {};

    if (!form.name.trim()) {
      nextErrors.name = "Nama lengkap wajib diisi.";
    } else if (form.name.trim().length < 3) {
      nextErrors.name = "Nama minimal 3 karakter.";
    }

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
  };

  const handleRegister = (e) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    register(form);
    navigate("/masuk", {
      replace: true,
      state: { registered: true },
    });
  };

  return (
    <section className="section auth-section">
      <div className="container auth-card">
        <h1>Buat Akun Baru</h1>
        <p>Gabung ke Learnify dan mulai belajar dengan pengalaman modern.</p>

        <form className="auth-form" onSubmit={handleRegister}>
          <div className="auth-field">
            <input
              type="text"
              name="name"
              placeholder="Nama Lengkap"
              value={form.name}
              onChange={handleChange}
            />
            {errors.name ? <span className="auth-error">{errors.name}</span> : null}
          </div>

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
            Daftar
          </button>
        </form>

        <p className="auth-switch">
          Sudah punya akun? <Link to="/masuk">Masuk</Link>
        </p>
      </div>
    </section>
  );
}
