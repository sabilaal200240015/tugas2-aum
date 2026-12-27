import { useEffect, useState } from 'react'
import { Link, Navigate, Route, Routes, useLocation, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import './App.css'

const API_URL = (import.meta.env.VITE_API_URL || 'http://localhost:8000').replace(/\/$/, '')

async function api(path, options = {}) {
  const response = await fetch(`${API_URL}${path}`, options)
  const text = await response.text()
  let data
  try { data = text ? JSON.parse(text) : {} } catch { data = text || {} }
  if (!response.ok) {
    const error = new Error(data.detail || 'Permintaan gagal.')
    error.status = response.status
    error.data = data
    throw error
  }
  return data
}

function useTitle(title) {
  useEffect(() => { document.title = `${title} | SMP Muhammadiyah 1 Simpon` }, [title])
}

function absoluteUrl(url) {
  if (!url) return ''
  return url.startsWith('http') ? url : `${API_URL}${url.startsWith('/') ? '' : '/'}${url}`
}

function PageState({ loading, error, children }) {
  if (loading) return <p className="state">Memuat data…</p>
  if (error) return <p className="state error">Gagal memuat data: {error}</p>
  return children
}

function Header() {
  const [open, setOpen] = useState(false)
  const nav = [
    ['/', 'Beranda'], ['/tentang', 'Tentang'], ['/layanan', 'Layanan'],
    ['/berita', 'Berita'], ['/agenda', 'Agenda'], ['/kontak', 'Kontak'],
  ]
  return (
    <header className="header">
      <Link className="brand" to="/" onClick={() => setOpen(false)}>
        <span className="brand-mark">M</span>
        <span><strong>SMP Muh 1 Simpon</strong><small>Sekolah Berkembang Bermartabat</small></span>
      </Link>
      <button className="menu-button" aria-label="Buka menu" aria-expanded={open} onClick={() => setOpen(!open)}>☰</button>
      <nav className={open ? 'nav open' : 'nav'}>
        {nav.map(([to, label]) => <Link key={to} to={to} onClick={() => setOpen(false)}>{label}</Link>)}
        <Link className="admin-link" to="/masuk" onClick={() => setOpen(false)}>Dashboard</Link>
      </nav>
    </header>
  )
}

function Footer() {
  const [links, setLinks] = useState([])
  useEffect(() => {
    api('/api/tautan/').then(data => setLinks(Array.isArray(data) ? data : data.results || [])).catch(() => setLinks([]))
  }, [])
  return (
    <footer>
      <div className="footer-grid">
        <div><h3>SMP Muhammadiyah 1 Simpon</h3><p>AUM Pendidikan Muhammadiyah di Surakarta.</p></div>
        <div><h3>Tautan Terkait</h3>{links.length ? links.map(link => <a key={link.id} href={link.url} target="_blank" rel="noreferrer">{link.nama}</a>) : <small>Belum ada tautan.</small>}</div>
        <div><h3>Tugas Kuliah</h3><p>Website ini dibuat untuk memenuhi Tugas 2 mata kuliah TIF1336 Pemrograman Web berbasis Framework.</p></div>
      </div>
      <p className="attribution">Logo/identitas Muhammadiyah digunakan sebagai atribusi; materi logo mengikuti ketentuan lisensi CC BY-SA 4.0.</p>
    </footer>
  )
}

function Shell({ children }) {
  return <><Header /><main>{children}</main><Footer /></>
}

function useApi(path) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  useEffect(() => {
    let active = true
    api(path).then(value => { if (active) setData(value); }).catch(e => { if (active) setError(e.message) }).finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [path])
  return { data, loading, error }
}

function Home() {
  useTitle('Beranda')
  const profile = useApi('/api/profil/')
  const news = useApi('/api/berita/?page=1')
  return (
    <Shell>
      <section className="hero-public">
        <div>
          <p className="eyebrow">SMP Muhammadiyah 1 Simpon</p>
          <h1>{profile.data?.nama || 'Sekolah Unggul Berakhlak Mulia'}</h1>
          <p>{profile.data?.tagline || 'Informasi sekolah dan kegiatan terbaru.'}</p>
          <div className="actions"><Link className="button" to="/tentang">Kenali sekolah</Link><Link className="button secondary" to="/berita">Lihat berita</Link></div>
        </div>
      </section>
      <PageState loading={profile.loading} error={profile.error}>
        {profile.data && <section className="stats">{[1,2,3].map(n => <div key={n}><strong>{profile.data[`angka_${n}_nilai`]}</strong><span>{profile.data[`angka_${n}_label`]}</span></div>)}</section>}
      </PageState>
      <section><h2>Berita Terbaru</h2><PageState loading={news.loading} error={news.error}><NewsGrid items={(news.data?.results || []).slice(0, 3)} /></PageState></section>
    </Shell>
  )
}

function About() {
  useTitle('Tentang')
  const profile = useApi('/api/profil/')
  return <Shell><section><h1>Tentang Sekolah</h1><PageState loading={profile.loading} error={profile.error}>{profile.data ? <div className="content-grid"><div><h2>{profile.data.nama}</h2><p>{profile.data.tentang}</p><h3>Sejarah</h3><p>{profile.data.sejarah}</p></div><aside><h3>Visi</h3><p>{profile.data.visi}</p><h3>Misi</h3>{String(profile.data.misi || '').split('\n').filter(Boolean).map((item, i) => <p key={i}>• {item}</p>)}</aside></div> : null}</PageState></section></Shell>
}

function Services() {
  useTitle('Layanan')
  const services = useApi('/api/layanan/')
  const items = services.data?.results || services.data || []
  return <Shell><section><h1>Layanan &amp; Program</h1><PageState loading={services.loading} error={services.error}><div className="card-grid">{items.map(item => <Link className="card" key={item.id} to={`/layanan/${item.slug}`}><h2>{item.nama}</h2><p>{item.ringkasan}</p></Link>)}</div></PageState></section></Shell>
}

function ServiceDetail() {
  const { slug } = useParams()
  useTitle('Detail Layanan')
  const service = useApi(`/api/layanan/${slug}/`)
  return <Shell><section><PageState loading={service.loading} error={service.error}>{service.data && <article><Link to="/layanan">← Semua layanan</Link><h1>{service.data.nama}</h1>{service.data.gambar && <img className="detail-image" src={absoluteUrl(service.data.gambar)} alt={service.data.nama} />}<p>{service.data.deskripsi}</p></article>}</PageState></section></Shell>
}

function NewsGrid({ items }) {
  return <div className="card-grid">{items.map(item => <article className="card" key={item.id}><Link to={`/berita/${item.slug}`}><h3>{item.judul}</h3></Link>{item.gambar_sampul && <img src={absoluteUrl(item.gambar_sampul)} alt="" />}<p>{item.ringkasan}</p><small>{item.tanggal_terbit ? new Date(item.tanggal_terbit).toLocaleDateString('id-ID') : ''}</small></article>)}</div>
}

function NewsList() {
  useTitle('Berita')
  const [params, setParams] = useSearchParams()
  const page = params.get('page') || '1'
  const q = params.get('q') || ''
  const [draft, setDraft] = useState(q)
  const path = `/api/berita/?page=${encodeURIComponent(page)}${q ? `&search=${encodeURIComponent(q)}` : ''}`
  const news = useApi(path)
  const submit = e => { e.preventDefault(); setParams({ page: '1', ...(draft ? { q: draft } : {}) }) }
  const changePage = next => setParams({ page: String(next), ...(q ? { q } : {}) })
  return <Shell><section><h1>Berita</h1><form className="search" onSubmit={submit}><input value={draft} onChange={e => setDraft(e.target.value)} placeholder="Cari berita…" /><button>Cari</button></form><PageState loading={news.loading} error={news.error}>{news.data && <><NewsGrid items={news.data.results || []} /><div className="pagination"><button disabled={!news.data.previous} onClick={() => changePage(Math.max(1, Number(page) - 1))}>Sebelumnya</button><span>Halaman {page}</span><button disabled={!news.data.next} onClick={() => changePage(Number(page) + 1)}>Berikutnya</button></div></>}</PageState></section></Shell>
}

function NewsDetail() {
  const { slug } = useParams()
  useTitle('Detail Berita')
  const news = useApi(`/api/berita/${slug}/`)
  return <Shell><section><PageState loading={news.loading} error={news.error}>{news.data && <article><Link to="/berita">← Semua berita</Link><h1>{news.data.judul}</h1>{news.data.gambar_sampul && <img className="detail-image" src={absoluteUrl(news.data.gambar_sampul)} alt="" />}<p>{news.data.isi}</p></article>}</PageState></section></Shell>
}

function AgendaPage() {
  useTitle('Agenda')
  const [filter, setFilter] = useState('akan-datang')
  const agenda = useApi(`/api/agenda/?waktu=${filter}`)
  const items = agenda.data?.results || agenda.data || []
  return <Shell><section><h1>Agenda</h1><div className="tabs"><button className={filter === 'akan-datang' ? 'active' : ''} onClick={() => setFilter('akan-datang')}>Akan datang</button><button className={filter === 'selesai' ? 'active' : ''} onClick={() => setFilter('selesai')}>Selesai</button></div><PageState loading={agenda.loading} error={agenda.error}><div className="card-grid">{items.map(item => <article className="card" key={item.id}><h2>{item.nama_kegiatan}</h2><strong>{new Date(item.waktu_mulai).toLocaleString('id-ID')}</strong><p>{item.tempat}</p><p>{item.keterangan}</p></article>)}</div></PageState></section></Shell>
}

function Contact() {
  useTitle('Kontak')
  const [form, setForm] = useState({ nama: '', email: '', subjek: '', pesan: '' })
  const [errors, setErrors] = useState({})
  const [success, setSuccess] = useState('')
  const [busy, setBusy] = useState(false)
  const submit = async e => {
    e.preventDefault(); setBusy(true); setErrors({}); setSuccess('')
    try {
      await api('/api/pesan/', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) })
      setSuccess('Pesan berhasil dikirim.')
      setForm({ nama: '', email: '', subjek: '', pesan: '' })
    } catch (error) {
      setErrors(error.data && typeof error.data === 'object' ? error.data : { detail: error.message })
    } finally { setBusy(false) }
  }
  const fieldError = name => Array.isArray(errors[name]) ? errors[name][0] : errors[name]
  return <Shell><section><h1>Kontak &amp; Kirim Pesan</h1>{success && <p className="success">{success}</p>}<form className="form" onSubmit={submit}>{['nama','email','subjek'].map(name => <label key={name}>{name === 'nama' ? 'Nama' : name === 'email' ? 'Email' : 'Subjek'}<input type={name === 'email' ? 'email' : 'text'} value={form[name]} onChange={e => setForm({...form,[name]:e.target.value})} />{fieldError(name) && <small className="field-error">{fieldError(name)}</small>}</label>) }<label>Pesan<textarea rows="6" value={form.pesan} onChange={e => setForm({...form,pesan:e.target.value})} />{fieldError('pesan') && <small className="field-error">{fieldError('pesan')}</small>}</label>{errors.detail && <p className="field-error">{errors.detail}</p>}<button disabled={busy}>{busy ? 'Mengirim…' : 'Kirim Pesan'}</button></form></section></Shell>
}

function Login() {
  useTitle('Masuk Pengurus')
  const [form, setForm] = useState({ username: '', password: '' })
  const [error, setError] = useState('')
  const navigate = useNavigate()
  const submit = async e => {
    e.preventDefault(); setError('')
    try {
      const data = await api('/api/auth/token/', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) })
      sessionStorage.setItem('aum_access', data.access)
      sessionStorage.setItem('aum_refresh', data.refresh)
      navigate('/kelola')
    } catch (err) { setError(err.data?.detail || err.message) }
  }
  return <Shell><section className="login"><h1>Masuk Pengurus</h1><form className="form" onSubmit={submit}><label>Username<input value={form.username} onChange={e => setForm({...form,username:e.target.value})} /></label><label>Password<input type="password" value={form.password} onChange={e => setForm({...form,password:e.target.value})} /></label>{error && <p className="field-error">{error}</p>}<button>Masuk</button></form></section></Shell>
}

function authHeaders() {
  const access = sessionStorage.getItem('aum_access')
  return access ? { Authorization: `Bearer ${access}` } : {}
}

function ProtectedDashboard() {
  if (!sessionStorage.getItem('aum_access')) return <Navigate to="/masuk" replace />
  return <Dashboard />
}

function Dashboard() {
  useTitle('Dashboard Pengurus')
  const [tab, setTab] = useState('berita')
  const [news, setNews] = useState([])
  const [messages, setMessages] = useState([])
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [form, setForm] = useState({ judul: '', ringkasan: '', isi: '', tanggal_terbit: new Date().toISOString().slice(0,16), status: 'draf' })
  const [image, setImage] = useState(null)
  const [editingSlug, setEditingSlug] = useState(null)
  const load = async () => {
    setError('')
    try {
      const [n, m] = await Promise.all([
        api('/api/kelola/berita/', { headers: authHeaders() }),
        api('/api/kelola/pesan/', { headers: authHeaders() }),
      ])
      setNews(n.results || n); setMessages(m.results || m)
    } catch (e) { setError(e.status === 401 || e.status === 403 ? 'Sesi tidak memiliki izin. Login ulang atau gunakan akun staf yang berhak.' : e.message) }
  }
  useEffect(() => { Promise.resolve().then(load) }, [])
  const save = async e => {
    e.preventDefault(); setBusy(true); setError('')
    if (image && image.size > 2 * 1024 * 1024) { setError('Ukuran gambar maksimal 2 MB.'); setBusy(false); return }
    if (image && !['image/jpeg','image/png','image/webp'].includes(image.type)) { setError('Gambar harus JPG, PNG, atau WEBP.'); setBusy(false); return }
    const body = new FormData()
    Object.entries(form).forEach(([key,value]) => body.append(key, value))
    if (image) body.append('gambar_sampul', image)
    try {
      await api(editingSlug ? `/api/kelola/berita/${editingSlug}/` : '/api/kelola/berita/', { method: editingSlug ? 'PATCH' : 'POST', headers: authHeaders(), body })
      setForm({ judul: '', ringkasan: '', isi: '', tanggal_terbit: new Date().toISOString().slice(0,16), status: 'draf' })
      setImage(null); setEditingSlug(null); await load()
    } catch (e) { setError(e.data ? JSON.stringify(e.data) : e.message) } finally { setBusy(false) }
  }
  const remove = async slug => {
    if (!window.confirm('Hapus berita ini?')) return
    try { await api(`/api/kelola/berita/${slug}/`, { method: 'DELETE', headers: authHeaders() }); await load() } catch (e) { setError(e.message) }
  }
  const edit = item => {
    setEditingSlug(item.slug)
    setForm({
      judul: item.judul || '',
      ringkasan: item.ringkasan || '',
      isi: item.isi || '',
      tanggal_terbit: item.tanggal_terbit ? new Date(item.tanggal_terbit).toISOString().slice(0,16) : new Date().toISOString().slice(0,16),
      status: item.status || 'draf',
    })
  }
  const markRead = async id => {
    try { await api(`/api/kelola/pesan/${id}/`, { method: 'PATCH', headers: { ...authHeaders(), 'Content-Type': 'application/json' }, body: JSON.stringify({ sudah_dibaca: true }) }); await load() } catch (e) { setError(e.message) }
  }
  const navigate = useNavigate()
  const logout = () => { sessionStorage.clear(); navigate('/masuk') }
  return <Shell><section className="dashboard"><div className="dashboard-head"><h1>Dashboard Pengurus</h1><button onClick={logout}>Logout</button></div>{error && <p className="field-error">{error}</p>}<div className="tabs"><button className={tab === 'berita' ? 'active' : ''} onClick={() => setTab('berita')}>Berita</button><button className={tab === 'pesan' ? 'active' : ''} onClick={() => setTab('pesan')}>Pesan Masuk</button></div>{tab === 'berita' ? <div className="dashboard-grid"><form className="form" onSubmit={save}><h2>{editingSlug ? 'Ubah Berita' : 'Tambah Berita'}</h2>{['judul','ringkasan','isi'].map(name => <label key={name}>{name[0].toUpperCase()+name.slice(1)}{name === 'isi' ? <textarea rows="5" value={form[name]} onChange={e => setForm({...form,[name]:e.target.value})} /> : <input value={form[name]} onChange={e => setForm({...form,[name]:e.target.value})} />}</label>) }<label>Tanggal Terbit<input type="datetime-local" value={form.tanggal_terbit} onChange={e => setForm({...form,tanggal_terbit:e.target.value})} /></label><label>Status<select value={form.status} onChange={e => setForm({...form,status:e.target.value})}><option value="draf">Draf</option><option value="terbit">Terbit</option></select></label><label>Gambar Sampul (maks. 2 MB)<input type="file" accept="image/jpeg,image/png,image/webp" onChange={e => setImage(e.target.files?.[0] || null)} /></label><button disabled={busy}>{busy ? 'Menyimpan…' : 'Simpan'}</button></form><div><h2>Daftar Berita</h2>{news.map(item => <article className="manage-row" key={item.id}><div><strong>{item.judul}</strong><small>{item.status}</small></div><div><button onClick={() => edit(item)}>Ubah</button><button onClick={() => remove(item.slug)}>Hapus</button></div></article>)}</div></div> : <div>{messages.map(item => <article className="message-row" key={item.id}><div><strong>{item.subjek}</strong><p>{item.nama} — {item.email}</p><p>{item.pesan}</p></div><button disabled={item.sudah_dibaca} onClick={() => markRead(item.id)}>{item.sudah_dibaca ? 'Sudah dibaca' : 'Tandai dibaca'}</button></article>)}</div>}</section></Shell>
}

function NotFound() { useTitle('Tidak Ditemukan'); return <Shell><section><h1>404</h1><p>Halaman tidak ditemukan.</p><Link to="/">Kembali ke beranda</Link></section></Shell> }

export default function App() {
  const location = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [location.pathname])
  return <Routes><Route path="/" element={<Home />} /><Route path="/tentang" element={<About />} /><Route path="/layanan" element={<Services />} /><Route path="/layanan/:slug" element={<ServiceDetail />} /><Route path="/berita" element={<NewsList />} /><Route path="/berita/:slug" element={<NewsDetail />} /><Route path="/agenda" element={<AgendaPage />} /><Route path="/kontak" element={<Contact />} /><Route path="/masuk" element={<Login />} /><Route path="/kelola" element={<ProtectedDashboard />} /><Route path="*" element={<NotFound />} /></Routes>
}
