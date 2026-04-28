import { Link } from "react-router-dom";
import PageBanner from "../components/PageBanner";
import { mentors } from "../data/mentors";

export default function Pengajar() {
  const topSkills = ["Product Thinking", "Live Feedback", "Portfolio Review", "Career Insight"];

  return (
    <div className="mentors-page">
      <PageBanner
        className="page-banner--mentors"
        badge="Mentor Profesional"
        title="Belajar langsung dari praktisi industri"
        text="Dibimbing langsung oleh para ahli yang telah berpengalaman di startup dan perusahaan teknologi terkemuka."
      >
        <div className="mentors-banner-visual">
          <div className="mentors-banner-card mentors-banner-card--soft">
            <span className="mentors-banner-chip">Mentoring Session</span>
            <strong>Belajar dengan arahan langsung, feedback nyata, dan studi kasus industri.</strong>
          </div>

          <div className="mentors-banner-stack">
            <div className="mentors-banner-stat">
              <strong>{mentors.length}</strong>
              <span>Mentor aktif</span>
            </div>
            <div className="mentors-banner-stat">
              <strong>160+</strong>
              <span>Sesi berjalan</span>
            </div>
          </div>

          <div className="mentors-banner-card mentors-banner-card--glass">
            <div className="mentors-banner-orbit"></div>
            <strong>Setiap mentor membawa spesialisasi yang berbeda untuk mempercepat progres belajarmu.</strong>
          </div>
        </div>
      </PageBanner>

      <section className="section mentor-page-section">
        <div className="container mentors-intro-strip">
          <div className="mentors-intro-copy">
            <span className="mentors-intro-kicker">Belajar Lebih Dekat</span>
            <h2>Pilih mentor sesuai gaya belajar dan tujuan kariermu</h2>
            <p>
              Dari desain, coding, marketing, sampai data, setiap mentor di Learnify
              punya pendekatan mengajar yang aplikatif dan dekat dengan dunia kerja.
            </p>
          </div>

          <div className="mentors-intro-tags">
            {topSkills.map((skill) => (
              <span key={skill}>{skill}</span>
            ))}
          </div>
        </div>

        <div className="container mentor-grid-modern">
          {mentors.map((mentor) => (
            <div className="mentor-card-modern" key={mentor.name}>
              <div className="mentor-card-accent"></div>
              <div className="mentor-photo-wrapper">
                <img src={mentor.image} alt={mentor.name} className="mentor-photo-real" />
              </div>
              <div className="mentor-info">
                <h3>{mentor.name}</h3>
                <span className="mentor-role-badge">{mentor.role}</span>
                <p>{mentor.desc}</p>
                <div className="mentor-card-stats">
                  <span>{mentor.experience}</span>
                  <span>{mentor.sessions}</span>
                </div>
                <div className="mentor-skill-preview">
                  <span>{mentor.specialty}</span>
                  <span>{mentor.focus}</span>
                </div>
              </div>
              <div className="mentor-card-footer">
                <Link to={`/pengajar/${mentor.slug}`} className="btn btn-outline btn-full">
                  Lihat Profil
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
