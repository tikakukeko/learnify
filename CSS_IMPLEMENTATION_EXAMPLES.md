# 💡 CSS Implementation Examples

## Real-World Component Examples dengan CSS Baru

Dokumentasi ini menunjukkan cara menggunakan CSS yang sudah diperbaiki dalam komponen React actual.

---

## 1. Hero Section (Beranda.jsx)

### HTML Structure
```jsx
<section className="hero-clean">
  <div className="container hero-clean-grid">
    <div className="hero-clean-left">
      <div className="hero-badge">🚀 Platform E-Learning Modern</div>
      
      <h1 className="hero-clean-title">
        Belajar Lebih <span>Smart</span> & Siap Kerja
      </h1>
      
      <p className="hero-clean-desc">
        Learnify membantu kamu menguasai skill modern dengan kursus
        interaktif, mentor berpengalaman, dan project nyata.
      </p>
      
      <div className="hero-clean-buttons">
        <Link to="/kursus" className="hero-main-btn btn-primary">
          Mulai Belajar
        </Link>
        <Link to="/kursus" className="hero-second-btn btn-white">
          Lihat Kursus
        </Link>
      </div>
      
      <div className="hero-stats-grid">
        <div className="hero-stat-box">
          <div className="hero-stat-icon">📚</div>
          <h3>120+</h3>
          <h4>Kursus Aktif</h4>
          <p>Materi terstruktur dengan pendekatan modern.</p>
        </div>
        {/* More stat boxes... */}
      </div>
    </div>
    
    <div className="hero-clean-right">
      <div className="hero-visual-wrapper">
        <div className="hero-visual-bg-shape"></div>
        <div className="hero-student-card">
          <img src="hero-image.jpg" alt="Student" />
        </div>
        {/* Course badges */}
      </div>
    </div>
  </div>
</section>
```

### CSS Applied
```css
/* Hero section dengan blobs */
.hero-clean {
  position: relative;
  padding: 44px 0 56px;
  background: radial-gradient(...), linear-gradient(...);
  overflow: hidden;
}

/* Animated blobs */
.hero-clean::before {
  animation: floatBlob 8s ease-in-out infinite;
}

.hero-clean::after {
  animation: floatBlob 10s ease-in-out infinite reverse;
}

/* Grid layout */
.hero-clean-grid {
  display: grid;
  grid-template-columns: 1.05fr 0.95fr;
  gap: 40px;
  align-items: center;
}

/* Title dengan gradient text */
.hero-clean-title {
  font-size: 78px;
  color: var(--dark);
  animation: titleReveal 0.9s ease;
}

.hero-clean-title span {
  background: var(--gradient-main);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

/* Stats grid */
.hero-stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 18px;
}

.hero-stat-box {
  background: rgba(255, 255, 255, 0.78);
  border-radius: var(--radius-xl);
  padding: var(--spacing-md);
  transition: all var(--transition-base);
  will-change: transform, box-shadow;
}

.hero-stat-box:hover {
  transform: translateY(-10px) scale(1.02);
  box-shadow: var(--shadow-md);
}
```

---

## 2. Navigation Bar (Navbar.jsx)

### HTML Structure
```jsx
<header className="site-header">
  <nav className="navbar container">
    <Link to="/" className="logo">
      Learnify
    </Link>
    
    <div className="nav-links">
      <NavLink to="/" end>Beranda</NavLink>
      <NavLink to="/kursus">Kursus</NavLink>
      <NavLink to="/pengajar">Mentor</NavLink>
      <NavLink to="/kontak">Kontak</NavLink>
    </div>
  </nav>
</header>
```

### CSS Applied
```css
.site-header {
  position: sticky;
  top: 0;
  z-index: 999;
  background: rgba(255, 255, 255, 0.82);
  backdrop-filter: blur(16px);
  border-bottom: 1px solid rgba(148, 163, 184, 0.12);
  transition: all var(--transition-base);
}

.navbar {
  min-height: 92px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.nav-links a {
  padding: var(--spacing-sm) 0;
  color: var(--text);
  font-weight: 600;
  position: relative;
}

/* Animated underline */
.nav-links a::after {
  content: "";
  position: absolute;
  left: 0;
  bottom: 2px;
  width: 0;
  height: 3px;
  background: var(--gradient-main);
  transition: width var(--transition-base);
}

.nav-links a:hover::after,
.nav-links a.active::after {
  width: 100%;
}
```

---

## 3. Kursus Page dengan Filter (Kursus.jsx)

### HTML Structure
```jsx
<>
  <PageBanner
    badge="Explore Kelas"
    title="Temukan kursus yang sesuai"
    text="Pilih kelas berdasarkan bidang yang kamu minati"
  />
  
  <section className="section">
    <div className="container">
      <div className="filter-row">
        {categories.map(item => (
          <button
            key={item}
            className={`filter-btn ${filter === item ? "active" : ""}`}
            onClick={() => setFilter(item)}
          >
            {item}
          </button>
        ))}
      </div>
      
      <div className="grid-3">
        {filteredCourses.map(course => (
          <Link to={`/kursus/${course.slug}`} className="course-card" key={course.id}>
            <div className="course-thumb" />
            <span className="category">{course.category}</span>
            <h3>{course.title}</h3>
            <p>{course.description}</p>
            <div className="course-meta">
              <span>⭐ {course.rating}</span>
              <span>{course.lessons} Materi</span>
              <span>{course.duration}</span>
            </div>
            <div className="price">{course.price}</div>
          </Link>
        ))}
      </div>
    </div>
  </section>
</>
```

### CSS Applied
```css
/* Page banner */
.page-banner {
  background: linear-gradient(135deg, rgba(236, 72, 153, 0.05), rgba(20, 184, 166, 0.05));
  padding: 60px 0;
  text-align: center;
  border-bottom: 1px solid var(--border);
}

/* Filter buttons */
.filter-row {
  display: flex;
  justify-content: center;
  gap: 12px;
  margin: var(--spacing-2xl) 0;
  flex-wrap: wrap;
}

.filter-btn {
  padding: 10px 24px;
  border-radius: var(--radius-full);
  border: 1px solid var(--border);
  background: white;
  color: var(--text-light);
  cursor: pointer;
  transition: all var(--transition-base);
  position: relative;
  overflow: hidden;
}

.filter-btn.active {
  background: var(--gradient-main);
  color: white;
  border-color: transparent;
  box-shadow: 0 14px 28px rgba(236, 72, 153, 0.18);
}

/* Course grid */
.grid-3 {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}

.course-card {
  background: white;
  border: 1px solid var(--border);
  border-radius: var(--radius-xl);
  padding: 20px;
  box-shadow: var(--shadow-xs);
  transition: all var(--transition-base);
  display: flex;
  flex-direction: column;
  text-decoration: none;
  color: inherit;
}

.course-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 20px 40px rgba(20, 184, 166, 0.1);
}

.course-thumb {
  height: 200px;
  border-radius: var(--radius-lg);
  background: linear-gradient(135deg, #fce7f3, #ccfbf1);
  margin-bottom: 20px;
}

.course-card p {
  flex: 1;
  margin-bottom: var(--spacing-md);
}

.price {
  font-size: 20px;
  font-weight: 800;
  color: var(--secondary);
  margin-top: auto;
}
```

---

## 4. Login/Register Page (Masuk.jsx, Daftar.jsx)

### HTML Structure
```jsx
<section className="auth-section">
  <div className="container auth-card">
    <h1>Masuk ke Learnify</h1>
    <p>Selamat datang kembali. Lanjutkan perjalanan belajarmu.</p>
    
    <form className="auth-form" onSubmit={handleLogin}>
      <input 
        type="email" 
        placeholder="Email" 
        required 
      />
      <input 
        type="password" 
        placeholder="Password" 
        required 
      />
      <button type="submit" className="btn btn-primary full">
        Masuk
      </button>
    </form>
    
    <p className="auth-switch">
      Belum punya akun? <Link to="/daftar">Daftar sekarang</Link>
    </p>
  </div>
</section>
```

### CSS Applied
```css
.auth-section {
  min-height: 60vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--spacing-3xl) 0;
}

.auth-card {
  background: white;
  border: 1px solid var(--border);
  border-radius: var(--radius-xl);
  padding: var(--spacing-3xl);
  box-shadow: var(--shadow-md);
  max-width: 500px;
  width: 100%;
}

.auth-card h1 {
  font-size: 32px;
  color: var(--dark);
  font-weight: 800;
  margin-bottom: var(--spacing-md);
}

.auth-form {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
  margin-bottom: var(--spacing-xl);
}

.auth-form input {
  padding: var(--spacing-md) var(--spacing-lg);
  border-radius: var(--radius-lg);
  border: 1px solid var(--border);
  background: var(--light);
  font-size: 15px;
  transition: all var(--transition-base);
}

.auth-form input:focus {
  outline: none;
  border-color: var(--primary);
  background: white;
  box-shadow: 0 0 0 4px rgba(236, 72, 153, 0.1);
}

.btn.full {
  width: 100%;
}

.auth-switch {
  text-align: center;
  color: var(--text-light);
}

.auth-switch a {
  color: var(--primary);
  font-weight: 700;
}
```

---

## 5. Mentor Grid (Pengajar.jsx)

### HTML Structure
```jsx
<>
  <PageBanner
    badge="Mentor Profesional"
    title="Belajar langsung dari praktisi industri"
    text="Mentor berpengalaman dari berbagai industri"
  />
  
  <section className="section">
    <div className="container grid-3">
      {mentors.map(mentor => (
        <div className="mentor-card" key={mentor.name}>
          <div className="mentor-avatar" />
          <h3>{mentor.name}</h3>
          <span className="mentor-role">{mentor.role}</span>
          <p>{mentor.desc}</p>
        </div>
      ))}
    </div>
  </section>
</>
```

### CSS Applied
```css
.grid-3 {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
  margin-top: var(--spacing-2xl);
}

.mentor-card {
  background: rgba(255, 255, 255, 0.92);
  border: 1px solid var(--border);
  border-radius: var(--radius-xl);
  overflow: hidden;
  box-shadow: var(--shadow-sm);
  transition: all var(--transition-base);
  padding: var(--spacing-lg);
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.mentor-card:hover {
  transform: translateY(-10px);
  box-shadow: 0 24px 50px rgba(236, 72, 153, 0.14);
}

.mentor-avatar {
  width: 90px;
  height: 90px;
  border-radius: 50%;
  background: var(--gradient-main);
  margin-bottom: var(--spacing-lg);
}

.mentor-card h3 {
  font-size: 22px;
  color: var(--dark);
  margin-bottom: 10px;
}

.mentor-role {
  display: block;
  font-size: 14px;
  color: var(--primary);
  font-weight: 600;
  margin-bottom: var(--spacing-md);
}

.mentor-card p {
  font-size: 15px;
  color: var(--text-light);
  line-height: 1.6;
}
```

---

## 6. Contact Form (Kontak.jsx)

### HTML Structure
```jsx
<>
  <PageBanner
    badge="Hubungi Kami"
    title="Kami siap membantu kebutuhan belajarmu"
    text="Gunakan halaman kontak untuk pertanyaan"
  />
  
  <section className="section">
    <div className="container contact-grid">
      <div className="contact-card">
        <h3>Kontak</h3>
        <p>Email: hello@learnify.id</p>
        <p>WhatsApp: +62 812-3456-7890</p>
        <p>Instagram: @learnify.id</p>
      </div>
      
      <form className="contact-card auth-form">
        <input type="text" placeholder="Nama" />
        <input type="email" placeholder="Email" />
        <textarea rows="5" placeholder="Pesan" />
        <button className="btn btn-primary" type="submit">
          Kirim Pesan
        </button>
      </form>
    </div>
  </section>
</>
```

### CSS Applied
```css
.contact-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;
}

.contact-card {
  background: white;
  border-radius: var(--radius-xl);
  padding: var(--spacing-3xl);
  box-shadow: var(--shadow-sm);
  border: 1px solid var(--border);
  transition: all var(--transition-base);
}

.contact-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-md);
}

.contact-card h3 {
  font-size: 28px;
  color: var(--dark);
  font-weight: 800;
  margin-bottom: var(--spacing-lg);
}

.contact-card p {
  font-size: 16px;
  color: var(--text-light);
  margin-bottom: var(--spacing-md);
  line-height: 1.8;
}

.auth-form input,
.auth-form textarea {
  width: 100%;
  padding: var(--spacing-md) var(--spacing-lg);
  border-radius: var(--radius-lg);
  border: 1px solid var(--border);
  background: var(--light);
  transition: all var(--transition-base);
}

.auth-form input:focus,
.auth-form textarea:focus {
  outline: none;
  border-color: var(--primary);
  background: white;
  box-shadow: 0 0 0 4px rgba(236, 72, 153, 0.1);
}
```

---

## 7. Footer (Footer.jsx)

### HTML Structure
```jsx
<footer className="footer">
  <div className="container footer-wrap">
    <div>
      <h3>Learnify</h3>
      <p>Platform e-learning modern untuk generasi pembelajaran masa kini.</p>
    </div>
    
    <div className="footer-links">
      <Link to="/">Beranda</Link>
      <Link to="/kursus">Kursus</Link>
      <Link to="/pengajar">Mentor</Link>
      <Link to="/kontak">Kontak</Link>
    </div>
  </div>
</footer>
```

### CSS Applied
```css
.footer {
  background: var(--dark);
  color: white;
  padding: var(--spacing-2xl) 0;
  margin-top: auto;
  border-top: 1px solid rgba(226, 232, 240, 0.1);
}

.footer-wrap {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: var(--spacing-xl);
  flex-wrap: wrap;
}

.footer-wrap h3 {
  font-size: 24px;
  font-weight: 800;
  background: var(--gradient-main);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.footer-wrap > div > p {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.6);
  margin-top: 4px;
  line-height: 1.6;
}

.footer-links {
  display: flex;
  gap: var(--spacing-xl);
  flex-wrap: wrap;
}

.footer-links a {
  color: rgba(255, 255, 255, 0.75);
  font-size: 14px;
  text-decoration: none;
  transition: all var(--transition-base);
}

.footer-links a:hover {
  color: var(--primary);
  transform: translateY(-2px);
}
```

---

## Responsive Behavior

Semua komponen di atas **automatically responsive** berkat CSS yang telah dioptimalkan:

### Desktop (1400px+)
- Grid 3 kolom
- Full padding & font sizes
- Hover effects enabled
- Animations enabled

### Tablet (1100px - 1399px)
- Grid 2 kolom
- Reduced padding
- Same hover effects
- Same animations

### Mobile (768px - 1099px)
- Grid 1 kolom
- Smaller font sizes
- Stacked layout
- Optimized spacing
- Smooth animations

### Small Mobile (<480px)
- Minimal padding
- Extra small fonts
- Touch-friendly buttons
- Optimized spacing

---

## Testing Checklist

Saat mengimplementasikan, pastikan:

- ✅ Desktop view looks great (1920px)
- ✅ Tablet view works (1024px)
- ✅ Mobile view responsive (375px)
- ✅ Hover effects smooth
- ✅ Focus states visible
- ✅ Animations not jarring
- ✅ Touch targets accessible
- ✅ Colors contrasted properly
- ✅ Font sizes readable
- ✅ Page loads fast

---

**Remember**: Semua contoh ini sudah terintegrasi dengan CSS yang sudah dibuat di `index.css`. Tidak perlu inline styles atau CSS module tambahan!

**Last Updated**: April 2026
