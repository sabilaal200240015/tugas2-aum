import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Profil from './pages/Profil'
import Layanan from './pages/Layanan'
import LayananDetail from './pages/LayananDetail'
import Berita from './pages/Berita'
import BeritaDetail from './pages/BeritaDetail'
import Agenda from './pages/Agenda'
import Pengurus from './pages/Pengurus'
import Kontak from './pages/Kontak'
import Masuk from './pages/Masuk'
import Kelola from './pages/Kelola'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <Navbar />
        <div className="app-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/profil" element={<Profil />} />
            <Route path="/tentang" element={<Profil />} />
            <Route path="/layanan" element={<Layanan />} />
            <Route path="/layanan/:slug" element={<LayananDetail />} />
            <Route path="/berita" element={<Berita />} />
            <Route path="/berita/:slug" element={<BeritaDetail />} />
            <Route path="/agenda" element={<Agenda />} />
            <Route path="/pengurus" element={<Pengurus />} />
            <Route path="/kontak" element={<Kontak />} />
            <Route path="/masuk" element={<Masuk />} />
            <Route path="/kelola" element={<Kelola />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </BrowserRouter>
  )
}
