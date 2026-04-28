import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-wrap">
        <div>
          <h3>Learnify</h3>
          <p>Platform e-learning modern untuk generasi pembelajar masa kini.</p>
        </div>

        <div className="footer-links">
          <Link to="/">Beranda</Link>
          <Link to="/kursus">Kursus</Link>
          <Link to="/pengajar">Mentor</Link>
          <Link to="/kontak">Kontak</Link>
        </div>
      </div>
    </footer>
  );
}