import PageBanner from "../components/PageBanner";

export default function Kontak() {
  return (
    <>
      <PageBanner
        badge="Hubungi Kami"
        title="Kami siap membantu kebutuhan belajarmu"
        text="Gunakan halaman kontak terpisah untuk pertanyaan kelas, kolaborasi, atau bantuan akun."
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
  );
}