import { Link } from "react-router-dom";

export default function TidakDitemukan() {
  return (
    <section className="section">
      <div className="container notfound">
        <h1>404</h1>
        <p>Halaman yang kamu cari tidak ditemukan.</p>
        <Link to="/" className="btn btn-primary">
          Kembali ke Beranda
        </Link>
      </div>
    </section>
  );
}