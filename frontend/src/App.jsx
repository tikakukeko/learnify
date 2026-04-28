import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";
import { useAuth } from "./context/AuthContext";

import Beranda from "./pages/Beranda";
import Tentang from "./pages/Tentang";
import Kursus from "./pages/Kursus";
import DetailKursus from "./pages/DetailKursus";
import PembayaranKursus from "./pages/PembayaranKursus";
import Pengajar from "./pages/Pengajar";
import DetailMentor from "./pages/DetailMentor";
import Dashboard from "./pages/Dashboard";
import Profil from "./pages/Profil";
import Masuk from "./pages/Masuk";
import Daftar from "./pages/Daftar";
import Kontak from "./pages/Kontak";
import Sertifikat from "./pages/Sertifikat";
import TidakDitemukan from "./pages/TidakDitemukan";

function App() {
  const { isAuthenticated } = useAuth();

  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route
          path="/masuk"
          element={isAuthenticated ? <Navigate to="/" replace /> : <Masuk />}
        />
        <Route
          path="/daftar"
          element={isAuthenticated ? <Navigate to="/" replace /> : <Daftar />}
        />

        <Route element={<ProtectedRoute />}>
          <Route path="/" element={<Beranda />} />
          <Route path="/tentang" element={<Tentang />} />
          <Route path="/kursus" element={<Kursus />} />
          <Route path="/kursus/:slug" element={<DetailKursus />} />
          <Route path="/detailnkursus/:slug" element={<DetailKursus />} />
          <Route path="/kursus/:slug/pembayaran" element={<PembayaranKursus />} />
          <Route path="/pengajar" element={<Pengajar />} />
          <Route path="/pengajar/:slug" element={<DetailMentor />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/profil" element={<Profil />} />
          <Route path="/sertifikat/:slug" element={<Sertifikat />} />
          <Route path="/kontak" element={<Kontak />} />
          <Route path="*" element={<TidakDitemukan />} />
        </Route>
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
