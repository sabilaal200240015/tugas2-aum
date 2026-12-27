import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/profil" element={<div style={{ padding: '2rem', textAlign: 'center' }}><h2>Halaman Profil Sekolah</h2></div>} />
        <Route path="/berita" element={<div style={{ padding: '2rem', textAlign: 'center' }}><h2>Halaman Berita & Pengumuman</h2></div>} />
        <Route path="/kontak" element={<div style={{ padding: '2rem', textAlign: 'center' }}><h2>Halaman Kontak</h2></div>} />
      </Routes>
    </BrowserRouter>
  );
}