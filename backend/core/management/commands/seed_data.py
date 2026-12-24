from datetime import timedelta
from django.core.management.base import BaseCommand
from django.utils import timezone

from core.models import (
    Agenda,
    Berita,
    Layanan,
    Pengurus,
    Profil,
    TautanTerkait,
)


class Command(BaseCommand):
    help = "Mengisi data awal SMP Muhammadiyah 1 Simpon ke database"

    def handle(self, *args, **options):
        if not Profil.objects.exists():
            Profil.objects.create(
                nama="SMP Muhammadiyah 1 Simpon",
                nama_singkat="SMP Muh 1 Simpon",
                jenis="AUM pendidikan",
                organisasi_induk="PDM Kota Surakarta",
                tagline="Unggul dalam Prestasi, Berakhlak Mulia, dan Berkemajuan",
                tentang=(
                    "SMP Muhammadiyah 1 Simpon adalah sekolah menengah pertama "
                    "yang berkomitmen mencetak generasi cerdas, berkarakter Islami, "
                    "dan siap menghadapi tantangan zaman."
                ),
                sejarah=(
                    "Didirikan untuk memperluas akses pendidikan berkualitas "
                    "berlandaskan nilai-nilai Al-Islam dan Kemuhammadiyahan di "
                    "lingkungan Simpon, Surakarta."
                ),
                visi="Terwujudnya peserta didik yang beriman, berilmu, dan berakhlak mulia.",
                misi=(
                    "Menyelenggarakan pembelajaran aktif dan menyenangkan\n"
                    "Menanamkan nilai-nilai Al-Islam dan Kemuhammadiyahan\n"
                    "Mengembangkan minat dan bakat melalui ekstrakurikuler\n"
                    "Membangun lingkungan sekolah yang ramah dan berprestasi"
                ),
                alamat="Jl. Simpon, Surakarta, Jawa Tengah",
                telepon="(0271) 000000",
                email="info@smpmuh1simpon.sch.id",
                jam_layanan="Senin–Jumat, 07.00–14.30 WIB",
                angka_1_label="Siswa Aktif",
                angka_1_nilai="420",
                angka_2_label="Guru & Staf",
                angka_2_nilai="38",
                angka_3_label="Ekstrakurikuler",
                angka_3_nilai="14",
            )
            self.stdout.write(self.style.SUCCESS("Profil berhasil dibuat."))

        pengurus_data = [
            ("Drs. H. Ahmad Fauzi", "Kepala Sekolah", "2023–2027", 1),
            ("Siti Aminah, S.Pd.", "Wakil Kepala Bidang Kurikulum", "2023–2027", 2),
            ("Budi Santoso, S.Pd.I.", "Wakil Kepala Bidang Kesiswaan", "2023–2027", 3),
        ]
        for nama, jabatan, periode, urutan in pengurus_data:
            Pengurus.objects.get_or_create(
                nama=nama,
                defaults={"jabatan": jabatan, "periode": periode, "urutan": urutan},
            )

        layanan_data = [
            ("Program Tahfidz Al-Qur'an", "Pembinaan hafalan Al-Qur'an terjadwal setiap pagi.", "Program unggulan pembinaan tahfidz dan tahsin untuk seluruh siswa.", 1),
            ("Ekstrakurikuler Hizbul Wathan", "Kepanduan khas Muhammadiyah untuk melatih kemandirian.", "Kegiatan rutin kepramukaan Hizbul Wathan setiap hari Jumat.", 2),
            ("Ekstrakurikuler Tapak Suci", "Seni bela diri untuk membangun fisik dan mental tangguh.", "Latihan bela diri Tapak Suci Putera Muhammadiyah.", 3),
            ("Klub Sains & Robotika", "Wadah pengembangan minat di bidang sains dan teknologi.", "Persiapan olimpiade sains dan proyek robotika sederhana.", 4),
        ]
        for nama, ringkasan, deskripsi, urutan in layanan_data:
            Layanan.objects.get_or_create(
                nama=nama,
                defaults={"ringkasan": ringkasan, "deskripsi": deskripsi, "urutan": urutan},
            )

        sekarang = timezone.now()
        berita_data = [
            ("Pembukaan PPDB Tahun Ajaran Baru", "Pendaftaran peserta didik baru resmi dibuka.", "Informasi lengkap jadwal dan syarat pendaftaran siswa baru.", sekarang - timedelta(days=10), "terbit"),
            ("Siswa Raih Juara Lomba Sains", "Tim sains sekolah berhasil meraih juara tingkat kota.", "Prestasi membanggakan dari tim olimpiade sains sekolah.", sekarang - timedelta(days=7), "terbit"),
            ("Kegiatan Pesantren Kilat Ramadhan", "Pelaksanaan pesantren kilat diikuti seluruh siswa.", "Berbagai materi keislaman dan kegiatan sosial digelar selama tiga hari.", sekarang - timedelta(days=5), "terbit"),
            ("Kunjungan Edukatif ke Museum", "Siswa kelas VIII mengikuti outing class ke museum.", "Pembelajaran kontekstual sejarah secara langsung di lapangan.", sekarang - timedelta(days=3), "terbit"),
            ("Workshop Literasi Digital Guru", "Guru mengikuti pelatihan media pembelajaran interaktif.", "Peningkatan kompetensi tenaga pendidik dalam teknologi pendidikan.", sekarang - timedelta(days=2), "terbit"),
            ("Rapat Evaluasi Tengah Semester", "Evaluasi pembelajaran bersama dewan guru dan komite.", "Pembahasan capaian belajar siswa pada tengah semester ini.", sekarang - timedelta(days=1), "terbit"),
            ("Pengumuman Libur Akhir Semester", "Jadwal libur dan masuk kembali tahun ajaran baru.", "Informasi libur semester untuk orang tua dan peserta didik.", sekarang - timedelta(hours=5), "terbit"),
            ("Draf Berita Kegiatan Mendatang", "Berita ini masih dalam tahap penyusunan.", "Isi draf yang belum boleh tampil di halaman publik.", sekarang, "draf"),
        ]
        for judul, ringkasan, isi, tgl, status in berita_data:
            Berita.objects.get_or_create(
                judul=judul,
                defaults={
                    "ringkasan": ringkasan,
                    "isi": isi,
                    "tanggal_terbit": tgl,
                    "status": status,
                },
            )

        agenda_data = [
            ("Upacara Bendera & Pembinaan", sekarang + timedelta(days=3), "Halaman Sekolah", "Wajib diikuti seluruh siswa."),
            ("Pengajian Rutin Guru & Karyawan", sekarang + timedelta(days=7), "Aula Sekolah", "Kajian bulanan bersama."),
            ("Class Meeting Semester", sekarang - timedelta(days=14), "Lapangan Sekolah", "Lomba antar kelas telah selesai."),
        ]
        for nama, waktu, tempat, ket in agenda_data:
            Agenda.objects.get_or_create(
                nama_kegiatan=nama,
                defaults={"waktu_mulai": waktu, "tempat": tempat, "keterangan": ket},
            )

        tautan_data = [
            ("PP Muhammadiyah", "https://muhammadiyah.or.id", 1),
            ("PDM Kota Surakarta", "https://surakarta.muhammadiyah.or.id", 2),
            ("Suara Muhammadiyah", "https://suaramuhammadiyah.id", 3),
        ]
        for nama, url, urutan in tautan_data:
            TautanTerkait.objects.get_or_create(
                nama=nama,
                defaults={"url": url, "urutan": urutan},
            )

        self.stdout.write(self.style.SUCCESS("Seeding data selesai!"))