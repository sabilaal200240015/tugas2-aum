# Website SMP Muhammadiyah 1 Simpon

Aplikasi profil **SMP Muhammadiyah 1 Simpon** (AUM Pendidikan) yang dibuat untuk pemenuhan Tugas 2 mata kuliah Pemrograman Web berbasis Framework (TIF1336). Seluruh konten dikelola pengurus/admin melalui Django Admin dan API tanpa mengubah kode.

## Teknologi

- Python 3.12+, Django 6.x, Django REST Framework 3.17+
- `uv` (manajemen dependensi, `pyproject.toml` + `uv.lock`)
- `djangorestframework-simplejwt` (autentikasi token JWT lewat header `Authorization`)
- `django-cors-headers` (pembatasan CORS via environment variable)
- `drf-spectacular` (dokumentasi API OpenAPI / Swagger UI)
- SQLite (pengembangan lokal) / PostgreSQL (produksi via `DATABASE_URL`)

## Fitur

- **Profil**: informasi organisasi (singleton/1 baris), sejarah, visi, misi, kontak resmi, hero, dan 3 angka penting
- **Pengurus**: daftar pimpinan/pengurus beserta jabatan, periode, foto, dan urutan tampil
- **Layanan / Program**: daftar dan detail program sekolah dengan slug otomatis unik
- **Berita**: pagination (6/halaman), pencarian (`?search=`), slug otomatis unik, custom QuerySet berita terbit, serta manajemen draf & unggah gambar
- **Agenda**: filter jadwal akan datang (`?waktu=akan-datang`) dan selesai (`?waktu=selesai`)
- **Pesan Masuk**: formulir kontak publik dengan validasi & throttling; daftar pesan dan tandai sudah dibaca khusus staf
- **Tautan Terkait**: daftar tautan resmi induk persyarikatan
- **Django Admin**: kustomisasi panel admin untuk seluruh model (baca-saja untuk pesan masuk, slug otomatis, dll.)
- **Dokumentasi API**: OpenAPI (`/api/schema/`) dan Swagger UI (`/api/docs/`)

## Menjalankan Lokal

```bash
cd backend
uv sync
cp .env.example .env
uv run python manage.py migrate
uv run python manage.py seed_data
uv run python manage.py createsuperuser
uv run python manage.py runservergit 