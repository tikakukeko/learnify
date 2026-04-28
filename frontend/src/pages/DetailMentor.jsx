import { Link, useParams } from "react-router-dom";
import PageBanner from "../components/PageBanner";
import { getMentorBySlug } from "../data/mentors";

export default function DetailMentor() {
  const { slug } = useParams();
  const mentor = getMentorBySlug(slug);

  if (!mentor) {
    return (
      <section className="section">
        <div className="container">
          <h2>Profil mentor tidak ditemukan.</h2>
          <Link to="/pengajar" className="btn btn-primary" style={{ marginTop: 20 }}>
            Kembali ke Mentor
          </Link>
        </div>
      </section>
    );
  }

  return (
    <>
      <PageBanner
        badge="Profil Mentor"
        title={mentor.name}
        text={`Kenali lebih dekat ${mentor.name}, mentor ${mentor.role.toLowerCase()} yang membimbing pembelajaran berbasis praktik di Learnify.`}
      />

      <section className="section">
        <div className="container detail-layout mentor-detail-layout">
          <div className="detail-main mentor-detail-main">
            <div className="mentor-hero">
              <div className="mentor-hero-avatar">
                <img src={mentor.image} alt={mentor.name} className="mentor-hero-image" />
              </div>

              <div className="mentor-hero-copy">
                <span className="badge">{mentor.role}</span>
                <h1 className="detail-title mentor-detail-title">{mentor.name}</h1>
                <p className="detail-text">{mentor.bio}</p>
              </div>
            </div>

            <div className="detail-info">
              <div className="info-box">
                <strong>Pengalaman</strong>
                <span>{mentor.experience}</span>
              </div>
              <div className="info-box">
                <strong>Spesialisasi</strong>
                <span>{mentor.specialty}</span>
              </div>
              <div className="info-box">
                <strong>Fokus</strong>
                <span>{mentor.focus}</span>
              </div>
              <div className="info-box">
                <strong>Sesi Mentor</strong>
                <span>{mentor.sessions}</span>
              </div>
            </div>

            <div className="content-box">
              <h3>Keahlian Utama</h3>
              <ul>
                {mentor.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </div>
          </div>

          <aside className="detail-sidebar mentor-detail-sidebar">
            <div className="mentor-summary-card">
              <img src={mentor.image} alt={mentor.name} className="mentor-summary-image" />
              <h3>{mentor.name}</h3>
              <p>{mentor.desc}</p>
              <Link to="/kontak" className="btn btn-primary full">
                Hubungi Learnify
              </Link>
              <Link to="/pengajar" className="btn btn-outline full">
                Lihat Mentor Lain
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
