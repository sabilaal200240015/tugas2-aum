### Website SMP Muhammadiyah 1 Simpon

Project website profil SMP Muhammadiyah 1 Simpon (AUM Pendidikan) untuk memenuhi Tugas 2 mata kuliah Pemrograman Web berbasis Framework (TIF1336). Konten website bisa dikelola admin lewat panel Django Admin dan API tanpa harus ubah kode.

#### Teknologi yang dipakai
- Python 3.12+, Django 6.x, Django REST Framework 3.17+
- uv untuk manajemen dependensi (pyproject.toml dan uv.lock)
- djangorestframework-simplejwt untuk login token JWT lewat header Authorization
- django-cors-headers untuk pengaturan CORS via environment variable
- drf-spectacular untuk dokumentasi API (OpenAPI / Swagger UI)
- SQLite untuk development lokal dan PostgreSQL untuk produksi via DATABASE_URL

#### Fitur utama
- Profil sekolah: informasi umum (satu baris/singleton), sejarah, visi, misi, kontak resmi, gambar hero, dan 3 angka penting
- Pengurus: daftar pimpinan/pengurus lengkap dengan jabatan, periode, foto, dan urutan tampil
- Layanan atau program: daftar dan detail program sekolah dengan slug otomatis unik
- Berita: pagination 6 item per halaman, pencarian (?search=), slug otomatis unik, filter berita terbit, manajemen draf, dan unggah gambar
- Agenda: pemisahan jadwal akan datang (?waktu=akan-datang) dan selesai (?waktu=selesai)
- Pesan masuk: form kontak publik dengan validasi dan throttling, serta menu daftar pesan dan tandai sudah dibaca khusus staf
- Tautan terkait: daftar tautan resmi induk persyarikatan
- Django Admin: kustomisasi panel untuk semua model (pesan masuk read-only, slug otomatis, dll.)
- Dokumentasi API: OpenAPI (/api/schema/) dan Swagger UI (/api/docs/)

#### Menjalankan seluruh aplikasi dengan Docker Compose

Dari direktori root repository, pastikan `backend/.env` berisi konfigurasi backend
dan `DATABASE_URL` dengan connection string database yang valid. Untuk Neon, gunakan
connection string dari dashboard Neon; jangan commit file `.env` atau membagikan
kredensialnya. Jika belum memiliki file `.env`, salin contoh lalu atur `DATABASE_URL`
sebelum menjalankan Compose:

```powershell
Copy-Item backend\.env.example backend\.env
docker compose up --build
```

Frontend tersedia di `http://localhost:3000` dan API di `http://localhost:8000/api/`.
Migrasi database berjalan otomatis saat container API dimulai. Untuk mengisi data contoh,
jalankan `docker compose exec api /app/.venv/bin/python manage.py seed_data`. File contoh
menggunakan SQLite untuk pengembangan langsung; Compose akan menggunakan `DATABASE_URL`
dari `backend/.env`.

#### Penyimpanan foto bersama dengan Cloudinary

Tambahkan `CLOUDINARY_URL` dari dashboard Cloudinary ke `backend/.env`. Jangan masukkan
kredensial ke source code atau commit file `.env`. Setelah mengaktifkannya, rebuild backend
dengan `docker compose up --build`. Upload foto berikutnya lewat Django Admin akan disimpan
di Cloudinary dan dapat ditampilkan dari semua perangkat. Foto yang sebelumnya tersimpan
di volume lokal tidak dipindahkan otomatis; unggah ulang melalui admin setelah konfigurasi.

#### Cara menjalankan lokal
cd backend
uv sync
cp .env.example .env
uv run python manage.py migrate
uv run python manage.py seed_data
uv run python manage.py createsuperuser
uv run python manage.py runserver

#### Cara menjalankan test
uv run python manage.py test