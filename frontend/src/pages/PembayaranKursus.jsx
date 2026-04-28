import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { courses } from "../data/courses";
import { useAuth } from "../context/AuthContext";
import { enrollCourse, isCourseEnrolled } from "../utils/enrollments";

export default function PembayaranKursus() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const course = courses.find((item) => item.slug === slug);
  const enrolled = isCourseEnrolled(user?.email, slug);

  const [form, setForm] = useState({
    fullName: user?.name ?? "",
    email: user?.email ?? "",
    paymentMethod: "Transfer Bank",
  });
  const [errors, setErrors] = useState({});

  if (!course) {
    return (
      <section className="section">
        <div className="container">
          <h2>Kursus tidak ditemukan.</h2>
          <Link to="/kursus" className="btn btn-primary" style={{ marginTop: 20 }}>
            Kembali ke Kursus
          </Link>
        </div>
      </section>
    );
  }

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

  const validate = () => {
    const nextErrors = {};

    if (!form.fullName.trim()) {
      nextErrors.fullName = "Nama lengkap wajib diisi.";
    }

    if (!form.email.trim()) {
      nextErrors.email = "Email wajib diisi.";
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      nextErrors.email = "Format email belum valid.";
    }

    if (!form.paymentMethod.trim()) {
      nextErrors.paymentMethod = "Pilih metode pembayaran.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!validate()) {
      return;
    }

    enrollCourse(user?.email, slug);
    navigate("/dashboard", {
      replace: true,
      state: { enrolledCourseTitle: course.title },
    });
  };

  return (
    <section className="section">
      <div className="container payment-layout">
        <div className="payment-main">
          <div className="payment-glow payment-glow--pink" />
          <div className="payment-glow payment-glow--teal" />

          <div className="payment-hero">
            <div className="payment-hero-copy">
              <span className="badge">Pembayaran Kursus</span>
              <h1 className="detail-title payment-title">
                {enrolled ? "Kursus sudah aktif" : `Selesaikan pembayaran untuk ${course.title}`}
              </h1>
              <p className="detail-text">
                {enrolled
                  ? "Kursus ini sudah masuk ke kelas aktif kamu. Kamu bisa langsung membuka dashboard untuk lanjut belajar."
                  : "Konfirmasi data pembayaran di bawah ini, lalu kursus akan otomatis masuk ke daftar kelas aktif di dashboard."}
              </p>
            </div>

            {!enrolled ? (
              <div className="payment-hero-visual" aria-hidden="true">
                <div className="payment-orb payment-orb--large" />
                <div className="payment-orb payment-orb--small" />
                <div className="payment-hero-card">
                  <span>Secure Checkout</span>
                  <strong>{course.price}</strong>
                  <p>Akses kelas aktif langsung setelah konfirmasi demo selesai.</p>
                </div>
              </div>
            ) : null}
          </div>

          {enrolled ? (
            <div className="payment-complete-card">
              <h3>{course.title}</h3>
              <p>Kursus ini sudah terdaftar pada akunmu.</p>
              <div className="payment-actions">
                <Link to="/dashboard" className="btn btn-primary">
                  Buka Dashboard
                </Link>
                <Link to={`/kursus/${course.slug}`} className="btn btn-outline">
                  Kembali ke Detail Kursus
                </Link>
              </div>
            </div>
          ) : (
            <form className="payment-form" onSubmit={handleSubmit}>
              <div className="payment-form-shell">
                <div className="payment-info-strip">
                  <div className="payment-info-pill">
                    <strong>Instan aktif</strong>
                    <span>Kelas langsung masuk dashboard</span>
                  </div>
                  <div className="payment-info-pill">
                    <strong>Demo aman</strong>
                    <span>Tidak ada transaksi nyata</span>
                  </div>
                </div>

                <div className="payment-form-grid">
                  <div className="auth-field">
                    <label htmlFor="fullName">Nama Lengkap</label>
                    <input
                      id="fullName"
                      name="fullName"
                      value={form.fullName}
                      onChange={handleChange}
                      placeholder="Masukkan nama lengkap"
                    />
                    {errors.fullName ? <span className="auth-error">{errors.fullName}</span> : null}
                  </div>

                  <div className="auth-field">
                    <label htmlFor="email">Email</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="Masukkan email aktif"
                    />
                    {errors.email ? <span className="auth-error">{errors.email}</span> : null}
                  </div>
                </div>

                <div className="auth-field">
                  <label htmlFor="paymentMethod">Metode Pembayaran</label>
                  <select
                    id="paymentMethod"
                    name="paymentMethod"
                    value={form.paymentMethod}
                    onChange={handleChange}
                  >
                    <option>Transfer Bank</option>
                    <option>E-Wallet</option>
                    <option>Virtual Account</option>
                  </select>
                  {errors.paymentMethod ? (
                    <span className="auth-error">{errors.paymentMethod}</span>
                  ) : null}
                </div>

                <div className="payment-methods-showcase" aria-hidden="true">
                  <span>Transfer</span>
                  <span>E-Wallet</span>
                  <span>VA</span>
                </div>

                <div className="payment-note">
                  Pembayaran ini disimulasikan untuk demo. Setelah konfirmasi,
                  kursus langsung aktif di dashboard kamu.
                </div>
              </div>

              <div className="payment-actions">
                <button type="submit" className="btn btn-primary">
                  Bayar & Ambil Kursus
                </button>
                <Link to={`/kursus/${course.slug}`} className="btn btn-outline">
                  Kembali
                </Link>
              </div>
            </form>
          )}
        </div>

        <aside className="payment-sidebar">
          <div className="payment-summary-card">
            <div className="payment-summary-media">
              <img src={course.image} alt={course.title} className="course-thumb detail-thumb" />
              <div className="payment-summary-overlay" />
            </div>

            <div className="payment-summary-head">
              <span className="category">{course.category}</span>
              <span className="payment-summary-badge">Premium Access</span>
            </div>

            <h3>{course.title}</h3>
            <p>{course.description}</p>

            <div className="payment-summary-list">
              <div className="payment-summary-item">
                <strong>Mentor</strong>
                <span>{course.mentor}</span>
              </div>
              <div className="payment-summary-item">
                <strong>Durasi</strong>
                <span>{course.duration}</span>
              </div>
              <div className="payment-summary-item">
                <strong>Total Bayar</strong>
                <span>{course.price}</span>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
