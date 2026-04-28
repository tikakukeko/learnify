import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import PageBanner from "../components/PageBanner";
import { courses } from "../data/courses";

export default function Kursus() {
  const [filter, setFilter] = useState("Semua");

  const categoryThemes = {
    Desain: "design",
    Pemrograman: "development",
    Marketing: "marketing",
    Karier: "career",
    Data: "data",
  };

  const categories = ["Semua", "Desain", "Pemrograman", "Marketing", "Karier", "Data"];

  const filterDescriptions = {
    Semua: "Semua jalur belajar populer yang siap bantu kamu naik level.",
    Desain: "Fokus ke UI, UX, wireframe, dan design system yang modern.",
    Pemrograman: "Bangun produk nyata dengan frontend, backend, dan workflow modern.",
    Marketing: "Pelajari strategi growth, campaign, branding, dan analytics.",
    Karier: "Persiapkan personal branding dan arah profesionalmu dengan lebih matang.",
    Data: "Ubah data jadi insight yang bisa dipakai untuk keputusan bisnis.",
  };

  const filteredCourses = useMemo(() => {
    if (filter === "Semua") return courses;
    return courses.filter((course) => course.category === filter);
  }, [filter]);

  return (
    <div className="courses-page">
      <PageBanner
        className="page-banner--courses"
        badge="Explore Kelas"
        title="Temukan kursus yang sesuai dengan tujuanmu"
        text="Pilih kelas berdasarkan bidang yang kamu minati. Semua halaman sekarang berdiri sendiri, bukan section tempelan."
      >
        <div className="courses-banner-visual">
          <div className="courses-banner-panel courses-banner-panel--left">
            <span className="courses-banner-label">Trending Track</span>
            <strong>UI/UX, Web Dev, dan Data kini paling banyak dipilih.</strong>
          </div>

          <div className="courses-banner-center">
            <span className="courses-banner-pill">120+ kelas aktif</span>
            <span className="courses-banner-pill">50+ mentor industri</span>
            <span className="courses-banner-pill">Project nyata</span>
          </div>

          <div className="courses-banner-panel courses-banner-panel--right">
            <span className="courses-banner-spark"></span>
            <strong>Belajar dengan tampilan yang lebih hidup dan fokus.</strong>
          </div>
        </div>
      </PageBanner>

      <section className="section">
        <div className="container">
          <div className="courses-filter-shell">
            <div className="courses-filter-glow courses-filter-glow--left"></div>
            <div className="courses-filter-glow courses-filter-glow--right"></div>
            <div className="filter-row">
              {categories.map((item) => (
                <button
                  key={item}
                  className={`filter-btn ${filter === item ? "active" : ""}`}
                  onClick={() => setFilter(item)}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="grid-3">
            {filteredCourses.map((course) => (
              <Link
                to={`/kursus/${course.slug}`}
                className={`course-card course-card--${categoryThemes[course.category] ?? "default"}`}
                key={course.id}
              >
                <div className="course-card-topline">
                  <span className="course-card-track">{course.level}</span>
                  <span className="course-card-next">{course.nextSession}</span>
                </div>
                <img src={course.image} alt={course.title} className="course-thumb" />
                <span className="category">{course.category}</span>
                <h3>{course.title}</h3>
                <p>{course.description}</p>
                <div className="course-meta">
                  <span>* {course.rating}</span>
                  <span>{course.lessons} Materi</span>
                  <span>{course.duration}</span>
                </div>
                <div className="course-card-footer">
                  <div className="price">{course.price}</div>
                  <span className="course-card-cta">Lihat Detail</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
