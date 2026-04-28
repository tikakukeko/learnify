import { useParams, useNavigate } from "react-router-dom";
import { courses } from "../data/courses";
import { useAuth } from "../context/AuthContext";
import { useEffect, useState } from "react";

export default function Sertifikat() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [course, setCourse] = useState(null);

  useEffect(() => {
    const found = courses.find((c) => c.slug === slug);
    if (!found) {
      navigate("/dashboard");
    } else {
      setCourse(found);
    }
  }, [slug, navigate]);

  const handleDownload = () => {
    const certificateElement = document.getElementById("certificate-content");
    if (!certificateElement) return;

    window.html2canvas(certificateElement, {
      scale: 2,
      useCORS: true,
      logging: false,
      backgroundColor: "#ffffff"
    }).then((canvas) => {
      const link = document.createElement("a");
      link.download = `Sertifikat - ${course?.title || "Kursus"}.png`;
      link.href = canvas.toDataURL("image/png");
      link.click();
    });
  };

  if (!course) return null;

  return (
    <section className="section certificate-page">
      <div className="container">
        <div className="certificate-header">
          <h1>Sertifikat Kelulusan</h1>
          <p>Selamat! Kamu telah menyelesaikan kursus ini dengan nilai terbaik.</p>
          <button onClick={handleDownload} className="btn btn-primary">
            Unduh Sertifikat
          </button>
        </div>

        <div className="certificate-container" id="certificate-content">
          <div className="certificate-border">
            <div className="certificate-inner">
              <div className="certificate-badge">
                <svg viewBox="0 0 100 100" className="badge-svg">
                  <circle cx="50" cy="50" r="45" fill="none" stroke="gold" strokeWidth="2" />
                  <path d="M50 15 L60 40 L85 40 L65 55 L75 80 L50 65 L25 80 L35 55 L15 40 L40 40 Z" fill="gold" />
                </svg>
              </div>

              <div className="certificate-body">
                <span className="cert-label">Certificate of Excellence</span>
                <h2 className="cert-title">Sertifikat Kelulusan</h2>
                <p className="cert-presented">Diberikan kepada:</p>
                <h3 className="cert-name">{user?.name || "Pelajar Hebat"}</h3>
                <p className="cert-text">
                  Telah berhasil menyelesaikan program pelatihan intensif
                </p>
                <h4 className="cert-course">{course.title}</h4>
                <p className="cert-date">
                  Dikeluarkan pada {new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                </p>
              </div>

              <div className="certificate-footer">
                <div className="signature">
                  <div className="sig-line"></div>
                  <span>Ariel Tiansyahrullah</span>
                  <p>Lead Instructor</p>
                </div>
                <div className="cert-logo">
                  <strong>Learnify</strong>
                </div>
                <div className="signature">
                  <div className="sig-line"></div>
                  <span>Atikah Putri</span>
                  <p>Academic Director</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
