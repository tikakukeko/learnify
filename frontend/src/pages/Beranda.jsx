import { Link } from "react-router-dom";
import { courses as allCourses } from "../data/courses";
import { mentors } from "../data/mentors";

function Beranda() {
  const featuredCourseConfigs = [
    {
      slug: "ui-ux-design-pemula",
      theme: "design",
      label: "Creative Track",
      highlights: ["Wireframe", "Prototype", "Design System"],
    },
    {
      slug: "frontend-react-modern",
      theme: "development",
      label: "Build Track",
      highlights: ["React", "API", "Node.js"],
    },
    {
      slug: "digital-marketing-essentials",
      theme: "marketing",
      label: "Growth Track",
      highlights: ["Content Plan", "Campaign", "Analytics"],
    },
    {
      slug: "data-analysis-business",
      theme: "data",
      label: "Insight Track",
      highlights: ["Dashboard", "SQL", "Insight"],
    },
  ];

  const categoryLinks = [
    {
      id: 1,
      label: "UI/UX Design",
      to: "/detailnkursus/ui-ux-design-pemula",
      isActive: true,
    },
    {
      id: 2,
      label: "Web Development",
      to: "/detailnkursus/frontend-react-modern",
    },
    {
      id: 3,
      label: "Digital Marketing",
      to: "/detailnkursus/digital-marketing-essentials",
    },
    {
      id: 4,
      label: "Data Analysis",
      to: "/detailnkursus/data-analysis-business",
    },
  ];

  const courses = featuredCourseConfigs
    .map((config) => {
      const course = allCourses.find((item) => item.slug === config.slug);

      if (!course) return null;

      return {
        ...course,
        theme: config.theme,
        label: config.label,
        highlights: config.highlights,
        desc: course.description,
      };
    })
    .filter(Boolean);

  const topicShowcase = [
    {
      id: 1,
      theme: "design",
      eyebrow: "UI/UX Design",
      title: "Eksplorasi warna, layout, dan pengalaman pengguna.",
      desc: "Background lembut dengan nuansa kreatif untuk membedakan kelas desain dari topik lainnya.",
      stat: "24 Modul Visual",
      cue: "Prototype Journey",
    },
    {
      id: 2,
      theme: "development",
      eyebrow: "Web Development",
      title: "Ruang belajar yang terasa teknis, modern, dan fokus membangun.",
      desc: "Aksen grid dan glow dibuat lebih tegas supaya topik coding terasa punya identitas sendiri.",
      stat: "18 Project Build",
      cue: "Code Lab Active",
    },
    {
      id: 3,
      theme: "marketing",
      eyebrow: "Digital Marketing",
      title: "Visual energik untuk strategi growth, konten, dan campaign.",
      desc: "Nuansa hangat dan dinamis membantu area marketing tampil lebih aktif dan komunikatif.",
      stat: "12 Campaign Sprint",
      cue: "Growth Signal",
    },
    {
      id: 4,
      theme: "data",
      eyebrow: "Data Analysis",
      title: "Tampilan lebih presisi untuk analisis, dashboard, dan insight.",
      desc: "Pattern dan sorotan biru dibuat agar topik data terasa rapi, informatif, dan profesional.",
      stat: "9 Insight Board",
      cue: "Live Metrics",
    },
  ];

  return (
    <div className="home-page">
      <section className="hero-clean">
        <div className="container hero-clean-grid">
          <div className="hero-clean-left">
            <div className="hero-badge">Platform E-Learning Modern</div>

            <h1 className="hero-clean-title">
              Belajar Lebih <span>Smart</span> & Siap Kerja
            </h1>

            <p className="hero-clean-desc">
              Learnify membantu kamu menguasai skill modern dengan kursus
              interaktif, mentor berpengalaman, dan project nyata untuk
              meningkatkan karier.
            </p>

            <div className="hero-clean-buttons">
              <Link to="/kursus" className="btn btn-primary hero-main-btn">
                Mulai Belajar
              </Link>

              <Link to="/kursus" className="btn btn-white hero-second-btn">
                Lihat Kursus
              </Link>
            </div>

            <div className="hero-stats-grid">
              <div className="hero-stat-box">
                <div className="hero-stat-icon">+</div>
                <h3>120+</h3>
                <h4>Kursus Aktif</h4>
                <p>Materi terstruktur dengan pendekatan modern dan interaktif.</p>
              </div>

              <div className="hero-stat-box">
                <div className="hero-stat-icon">+</div>
                <h3>50+</h3>
                <h4>Mentor Ahli</h4>
                <p>Dibimbing mentor profesional dari industri nyata.</p>
              </div>

              <div className="hero-stat-box">
                <div className="hero-stat-icon">+</div>
                <h3>10K+</h3>
                <h4>Pelajar Aktif</h4>
                <p>Ribuan siswa belajar, berkembang, dan membangun portofolio.</p>
              </div>

              <div className="hero-stat-box">
                <div className="hero-stat-icon">+</div>
                <h3>4.9</h3>
                <h4>Rating Tinggi</h4>
                <p>Dipercaya banyak pelajar karena kualitas materi terbaik.</p>
              </div>
            </div>
          </div>

          <div className="hero-clean-right">
            <div className="hero-visual-wrapper">
              <div className="hero-visual-bg-shape"></div>
              <div className="hero-learning-bubble hero-learning-bubble-top">
                <strong>Live Study Session</strong>
                <span>Belajar bareng mentor dan catatan interaktif</span>
              </div>
              <div className="hero-learning-bubble hero-learning-bubble-bottom">
                <strong>87%</strong>
                <span>Pelajar menyelesaikan modul pertama minggu ini</span>
              </div>

              <div className="hero-student-card">
                <img
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80"
                  alt="Orang sedang belajar bersama"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="category-section">
        <div className="container">
          <div className="section-title">
            <h2>Kategori Populer</h2>
            <p>Pilih bidang belajar sesuai minat dan tujuan karier kamu.</p>
          </div>

          <div className="category-pills">
            {categoryLinks.map((category) => (
              <Link
                key={category.id}
                to={category.to}
                className={`category-pill${category.isActive ? " active" : ""}`}
              >
                {category.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="topic-showcase-section">
        <div className="container">
          <div className="section-title">
            <h2>Setiap Topik Punya Suasana Belajar Berbeda</h2>
            <p>
              Tiap bidang dibuat dengan background visual yang berbeda agar
              pengalaman menjelajah beranda terasa lebih hidup dan tidak monoton.
            </p>
          </div>

          <div className="topic-showcase-stage">
            <div className="topic-showcase-ambient topic-showcase-ambient--one"></div>
            <div className="topic-showcase-ambient topic-showcase-ambient--two"></div>
            <div className="topic-showcase-grid">
              {topicShowcase.map((topic) => (
                <article
                  className={`topic-showcase-card topic-showcase-card--${topic.theme}`}
                  key={topic.id}
                >
                  <div className="topic-showcase-visual">
                    <span className="topic-showcase-visual-chip">{topic.cue}</span>
                    <div className="topic-showcase-visual-bars">
                      <span></span>
                      <span></span>
                      <span></span>
                    </div>
                  </div>
                  <span className="topic-showcase-eyebrow">{topic.eyebrow}</span>
                  <h3>{topic.title}</h3>
                  <p>{topic.desc}</p>
                  <div className="topic-showcase-meta">
                    <strong>{topic.stat}</strong>
                    <span>Hover untuk rasakan nuansa topiknya</span>
                  </div>
                  <div className="topic-showcase-hoverline">
                    <span></span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="featured-section">
        <div className="container">
          <div className="section-title">
            <h2>Kursus Unggulan</h2>
            <p>Kursus terbaik dengan materi nyata dan visual yang lebih hidup.</p>
          </div>

          <div className="featured-grid">
            {courses.map((course) => (
              <div
                className={`featured-card featured-card--${course.theme}`}
                key={course.id}
              >
                <div className="featured-card-media">
                  <img src={course.image} alt={course.title} />
                  <span className="featured-card-label">{course.label}</span>
                </div>
                <div className="featured-card-content">
                  <h3>{course.title}</h3>
                  <p>{course.desc}</p>
                  <div className="featured-card-tags">
                    {course.highlights.map((highlight) => (
                      <span key={highlight}>{highlight}</span>
                    ))}
                  </div>
                  <Link to={`/detailnkursus/${course.slug}`} className="featured-link">
                    Lihat Detail
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mentor-section">
        <div className="container">
          <div className="section-title">
            <h2>Mentor Profesional</h2>
            <p>Belajar langsung dari mentor berpengalaman di bidangnya.</p>
          </div>

          <div className="mentor-grid">
            {mentors.map((mentor) => (
              <div className="mentor-card" key={mentor.id}>
                <img src={mentor.image} alt={mentor.name} />
                <div className="mentor-card-content">
                  <h3>{mentor.name}</h3>
                  <p>{mentor.shortRole}</p>
                  <Link to={`/pengajar/${mentor.slug}`} className="featured-link">
                    Lihat Profil
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container cta-box">
          <div>
            <h2>Mulai perjalanan belajarmu hari ini</h2>
            <p>
              Akses kursus berkualitas, mentor profesional, dan pengalaman
              belajar yang modern di Learnify.
            </p>
          </div>

          <div className="cta-buttons">
            <Link to="/daftar" className="btn btn-primary hero-main-btn">
              Daftar Sekarang
            </Link>
            <Link to="/kontak" className="btn btn-white hero-second-btn">
              Hubungi Kami
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Beranda;
