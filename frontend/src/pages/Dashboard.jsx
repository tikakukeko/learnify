import { useMemo } from "react";
import { Link, useLocation } from "react-router-dom";
import { courses } from "../data/courses";
import { useAuth } from "../context/AuthContext";
import { getEnrolledCourseSlugs } from "../utils/enrollments";

export default function Dashboard() {
  const { user } = useAuth();
  const location = useLocation();

  const activeCourses = useMemo(() => {
    const enrolledSlugs = getEnrolledCourseSlugs(user?.email);

    return courses
      .filter((course) => enrolledSlugs.includes(course.slug))
      .map((course) => ({
        ...course,
        progress: course.defaultProgress,
        schedule: course.nextSession,
      }));
  }, [user?.email]);

  const focusedCourse = activeCourses[0] ?? null;
  const averageProgress = activeCourses.length
    ? Math.round(
        activeCourses.reduce((total, course) => total + course.progress, 0) /
          activeCourses.length
      )
    : 0;

  const stats = [
    {
      label: "Progress Minggu Ini",
      value: `${averageProgress}%`,
      note: activeCourses.length
        ? "Rata-rata progres dari kelas yang sudah kamu ambil"
        : "Mulai ambil kursus untuk melihat progres belajarmu",
      tone: "pink",
    },
    {
      label: "Kelas Aktif",
      value: String(activeCourses.length),
      note: activeCourses.length
        ? "Hanya kelas yang sudah kamu ambil muncul di sini"
        : "Belum ada kelas aktif saat ini",
      tone: "teal",
    },
    {
      label: "Sertifikat",
      value: "3",
      note: "1 sertifikat lagi menuju target bulanan",
      tone: "dark",
    },
  ];

  const weekGoals = [
    "Selesaikan 2 modul React yang tersisa",
    "Kirim revisi mini project landing page",
    "Ikuti 1 sesi mentoring dan 1 diskusi komunitas",
  ];

  const agenda = activeCourses.length
    ? activeCourses.slice(0, 3).map((course, index) => ({
        time: ["19.30", "16.00", "10.00"][index] ?? "18.00",
        title: course.nextSession.split(" - ")[0] ?? "Sesi belajar",
        meta: course.title,
      }))
    : [
        {
          time: "--.--",
          title: "Belum ada agenda aktif",
          meta: "Ambil kursus terlebih dulu untuk mengisi agenda belajarmu",
        },
      ];

  return (
    <section className="section dashboard-section">
      <div className="container dashboard-shell">
        <div className="dashboard-hero">
          <div className="dashboard-hero-copy">
            <span className="dashboard-pill">Student Control Center</span>
            <h1>Dashboard yang bantu kamu tetap fokus, konsisten, dan selesai tepat waktu.</h1>
            <p>
              Lihat progres belajar, kelas yang sedang aktif, target mingguan,
              dan agenda penting dalam satu tampilan yang lebih rapi.
            </p>

            <div className="dashboard-hero-actions">
              <a href="#kelas-aktif" className="btn btn-primary">
                Lanjut Belajar
              </a>
              <a href="#agenda" className="btn btn-outline">
                Lihat Agenda
              </a>
            </div>

            {location.state?.enrolledCourseTitle ? (
              <div className="dashboard-banner-success">
                <strong>{location.state.enrolledCourseTitle}</strong> berhasil masuk ke
                daftar kelas aktif kamu.
              </div>
            ) : null}
          </div>
        </div>

        <div className="dashboard-stats-grid">
          {stats.map((stat) => (
            <article className={`dashboard-stat-card ${stat.tone}`} key={stat.label}>
              <span>{stat.label}</span>
              <strong>{stat.value}</strong>
              <p>{stat.note}</p>
            </article>
          ))}
        </div>

        <div className="dashboard-main-grid">
          <div className="dashboard-panel dashboard-panel-large" id="kelas-aktif">
            <div className="dashboard-panel-head">
              <div>
                <span className="dashboard-kicker">Kelas Aktif</span>
                <h2>Pembelajaran yang sedang berjalan</h2>
              </div>
              <span className="dashboard-chip">{activeCourses.length} kelas</span>
            </div>

            {activeCourses.length ? (
              <div className="dashboard-course-list">
                {activeCourses.map((course) => (
                  <article className="dashboard-course-card" key={course.slug}>
                    <div className="dashboard-course-top">
                      <div>
                        <h3>{course.title}</h3>
                        <p>{course.mentor}</p>
                      </div>
                      <strong>{course.progress}%</strong>
                    </div>

                    <div className="dashboard-progress-track">
                      <span style={{ width: `${course.progress}%` }} />
                    </div>

                    <div className="dashboard-course-bottom">
                      <span>{course.schedule}</span>
                      <div className="dashboard-course-actions">
                        <a
                          href={course.moduleUrl}
                          className="btn btn-ghost"
                          target="_blank"
                          rel="noreferrer"
                        >
                          Buka Kelas
                        </a>
                        {course.progress === 100 && (
                          <Link
                            to={`/sertifikat/${course.slug}`}
                            className="btn btn-primary btn-sm"
                          >
                            Unduh Sertifikat
                          </Link>
                        )}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="dashboard-empty-state">
                <h3>Belum ada kelas aktif</h3>
                <p>
                  Kursus yang kamu ambil akan otomatis masuk ke sini. Mulai dari
                  halaman kursus lalu klik <strong>Ambil Kursus Ini</strong>.
                </p>
                <Link to="/kursus" className="btn btn-primary">
                  Jelajahi Kursus
                </Link>
              </div>
            )}
          </div>

          <div className="dashboard-side-stack">
            <div className="dashboard-focus-card">
              <span className="dashboard-focus-label">Fokus Hari Ini</span>
              <h3>{focusedCourse?.title ?? "Belum ada kelas aktif"}</h3>
              <p>
                {focusedCourse
                  ? `Lanjutkan kelas bersama ${focusedCourse.mentor} dan dorong progresmu minggu ini.`
                  : "Ambil kursus terlebih dulu agar dashboard menampilkan kelas aktif dan target belajarmu."}
              </p>
              <div className="dashboard-focus-progress">
                <div className="dashboard-progress-track">
                  <span style={{ width: `${focusedCourse?.progress ?? 0}%` }} />
                </div>
                <strong>
                  {focusedCourse ? `${focusedCourse.progress}% selesai` : "0% selesai"}
                </strong>
              </div>
            </div>

            <div className="dashboard-panel">
              <div className="dashboard-panel-head">
                <div>
                  <span className="dashboard-kicker">Target Mingguan</span>
                  <h2>3 prioritas utama</h2>
                </div>
              </div>

              <div className="dashboard-goals">
                {weekGoals.map((goal) => (
                  <div className="dashboard-goal-item" key={goal}>
                    <span className="dashboard-goal-check">OK</span>
                    <p>{goal}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="dashboard-panel" id="agenda">
              <div className="dashboard-panel-head">
                <div>
                  <span className="dashboard-kicker">Agenda Belajar</span>
                  <h2>Jadwal berikutnya</h2>
                </div>
              </div>

              <div className="dashboard-agenda-list">
                {agenda.map((item) => (
                  <article className="dashboard-agenda-item" key={`${item.time}-${item.title}`}>
                    <strong>{item.time}</strong>
                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.meta}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
