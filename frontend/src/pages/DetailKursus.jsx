import { Link, useNavigate, useParams } from "react-router-dom";
import { courses } from "../data/courses";
import { useAuth } from "../context/AuthContext";
import { isCourseEnrolled } from "../utils/enrollments";

export default function DetailKursus() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const course = courses.find((item) => item.slug === slug);
  const enrolled = isCourseEnrolled(user?.email, slug);

  const courseThemes = {
    Desain: {
      className: "course-detail-page--design",
      bannerLabel: "Creative Learning Path",
      summary:
        "Cocok untuk kamu yang ingin membangun skill praktis dengan visual modern, studi kasus nyata, dan portofolio yang siap dipamerkan.",
      outcomes: [
        "Memahami alur kerja modern dari konsep sampai eksekusi",
        "Mengerjakan project berbasis studi kasus yang relevan",
        "Menyusun portofolio yang lebih siap dilihat recruiter",
      ],
      tools: ["Figma", "Wireframe", "Prototype"],
      visualTitle: "Belajar visual, sistematis, dan siap praktik.",
    },
    Pemrograman: {
      className: "course-detail-page--development",
      bannerLabel: "Build Intensive Program",
      summary:
        "Dibuat untuk kamu yang ingin membangun aplikasi modern dengan pendekatan hands-on, struktur yang rapi, dan best practice industri.",
      outcomes: [
        "Membangun project end-to-end dengan alur kerja modern",
        "Memahami arsitektur dasar yang scalable dan reusable",
        "Lebih percaya diri membaca dan menulis kode production-ready",
      ],
      tools: ["React", "API", "Clean Code"],
      visualTitle: "Code lebih terarah dengan project yang nyata.",
    },
    Marketing: {
      className: "course-detail-page--marketing",
      bannerLabel: "Growth Strategy Lab",
      summary:
        "Kursus ini menekankan strategi yang terukur, eksperimen campaign, dan pemahaman funnel agar hasil belajarmu langsung terasa relevan.",
      outcomes: [
        "Menyusun campaign yang lebih terstruktur dan terukur",
        "Memahami funnel konten, ads, dan evaluasi performa",
        "Menghubungkan kreativitas dengan target bisnis yang jelas",
      ],
      tools: ["Content Plan", "Campaign", "Analytics"],
      visualTitle: "Strategi growth yang kreatif, aktif, dan terukur.",
    },
    Karier: {
      className: "course-detail-page--career",
      bannerLabel: "Career Positioning Track",
      summary:
        "Fokus pada peningkatan positioning diri, personal branding, dan arah karier agar kamu tampil lebih siap di dunia profesional.",
      outcomes: [
        "Membangun identitas profesional yang lebih konsisten",
        "Menata portfolio, profil, dan komunikasi personal brand",
        "Meningkatkan kepercayaan diri dalam menampilkan value diri",
      ],
      tools: ["Portfolio", "Branding", "Positioning"],
      visualTitle: "Tampilkan value dirimu dengan arah yang lebih jelas.",
    },
    Data: {
      className: "course-detail-page--data",
      bannerLabel: "Insight Driven Program",
      summary:
        "Dirancang untuk membantu kamu membaca data dengan lebih tajam, membangun dashboard, dan menerjemahkan angka menjadi insight yang bisa dipakai.",
      outcomes: [
        "Mengolah data menjadi insight yang mudah dipahami",
        "Menyusun dashboard dan laporan yang lebih rapi",
        "Membuat keputusan berbasis data dengan lebih percaya diri",
      ],
      tools: ["Dashboard", "SQL", "Insight"],
      visualTitle: "Data yang rapi, insight yang lebih bisa dipakai.",
    },
  };

  const theme = courseThemes[course?.category] ?? {
    className: "course-detail-page--default",
    bannerLabel: "Learnify Course Track",
    summary:
      "Belajar dengan materi yang terstruktur, visual yang lebih hidup, dan fokus pada hasil nyata yang bisa kamu bawa ke dunia kerja.",
    outcomes: [
      "Memahami fondasi materi secara lebih terarah",
      "Mengerjakan studi kasus yang lebih relevan",
      "Membangun hasil belajar yang lebih siap dipakai",
    ],
    tools: ["Project", "Mentoring", "Portfolio"],
    visualTitle: "Belajar lebih fokus dengan materi yang aplikatif.",
  };

  const handleTakeCourse = () => {
    if (enrolled) {
      navigate("/dashboard", {
        replace: true,
        state: { enrolledCourseTitle: course.title },
      });
      return;
    }

    navigate(`/kursus/${slug}/pembayaran`);
  };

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

  return (
    <div className={`course-detail-page ${theme.className}`}>
      <section className="section course-detail-section">
        <div className="container detail-layout course-detail-layout">
          <div className="detail-main course-detail-main">
            <div className="course-detail-hero">
              <div className="course-detail-copy">
                <span className="badge">{course.category}</span>
                <span className="course-detail-label">{theme.bannerLabel}</span>
                <h1 className="detail-title course-detail-title">{course.title}</h1>
                <p className="detail-text">{course.description}</p>

                <div className="course-detail-toolset">
                  {theme.tools.map((tool) => (
                    <span key={tool}>{tool}</span>
                  ))}
                </div>
              </div>

              <div className="course-detail-visual">
                <div className="course-detail-visual-card">
                  <img src={course.image} alt={course.title} className="course-detail-cover" />
                  <div className="course-detail-visual-overlay">
                    <strong>{theme.visualTitle}</strong>
                    <span>{course.mentor}</span>
                  </div>
                </div>
                <div className="course-detail-floating course-detail-floating--top">
                  <strong>{course.level}</strong>
                  <span>Level kelas</span>
                </div>
                <div className="course-detail-floating course-detail-floating--bottom">
                  <strong>{course.nextSession}</strong>
                  <span>Sesi berikutnya</span>
                </div>
              </div>
            </div>

            <div className="detail-info course-detail-info">
              <div className="info-box">
                <strong>Level</strong>
                <span>{course.level}</span>
              </div>
              <div className="info-box">
                <strong>Durasi</strong>
                <span>{course.duration}</span>
              </div>
              <div className="info-box">
                <strong>Materi</strong>
                <span>{course.lessons}</span>
              </div>
              <div className="info-box">
                <strong>Rating</strong>
                <span>{course.rating}</span>
              </div>
            </div>

            <div className="course-cta-inline course-detail-cta">
              <div className="course-cta-copy">
                <strong>{course.price}</strong>
                <p>Akses kelas penuh, sertifikat, komunitas diskusi, dan materi yang bisa kamu pelajari ulang kapan saja.</p>
              </div>
              <div className="course-cta-actions">
                <button type="button" className="btn btn-primary" onClick={handleTakeCourse}>
                  {enrolled ? "Buka di Dashboard" : "Ambil Kursus Ini"}
                </button>
                <Link to="/kursus" className="btn btn-outline">
                  Lihat Kelas Lain
                </Link>
              </div>
            </div>

            <div className="course-detail-grid">
              <div className="content-box course-detail-box">
                <h3>Kenapa kelas ini menarik</h3>
                <p>{theme.summary}</p>
              </div>

              <div className="content-box course-detail-box">
                <h3>Yang akan kamu capai</h3>
                <ul>
                  {theme.outcomes.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="content-box course-detail-box">
              <h3>Yang akan kamu pelajari</h3>
              <ul>
                <li>Dasar konsep dan alur kerja modern</li>
                <li>Praktik berbasis studi kasus</li>
                <li>Penyusunan project portofolio</li>
                <li>Best practice yang relevan dengan industri</li>
              </ul>
            </div>
          </div>

          <aside className="detail-sidebar course-detail-sidebar">
            <div className="purchase-card course-purchase-card">
              <img src={course.image} alt={course.title} className="course-thumb detail-thumb" />
              <div className="course-purchase-meta">
                <span>{course.mentor}</span>
                <strong>{course.price}</strong>
              </div>
              <p>Akses kelas penuh, sertifikat, komunitas diskusi, dan panduan belajar yang lebih terstruktur.</p>

              <div className="course-purchase-points">
                <span>{course.lessons} materi terkurasi</span>
                <span>{course.duration} pembelajaran</span>
                <span>{course.nextSession}</span>
              </div>

              <button type="button" className="btn btn-primary full" onClick={handleTakeCourse}>
                {enrolled ? "Buka di Dashboard" : "Ambil Kursus Ini"}
              </button>
              <Link to="/kursus" className="btn btn-outline full">
                Lihat Kelas Lain
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
