from django.db import models
from django.utils import timezone
from django.utils.text import slugify

from .validators import validate_image_size


def buat_slug_unik(model_class, teks, instance_pk=None):
    dasar_slug = slugify(teks) or "item"
    slug = dasar_slug
    nomor = 1
    while model_class.objects.filter(slug=slug).exclude(pk=instance_pk).exists():
        slug = f"{dasar_slug}-{nomor}"
        nomor += 1
    return slug


class Profil(models.Model):
    JENIS_CHOICES = [
        ("PRM", "PRM"),
        ("AUM pendidikan", "AUM Pendidikan"),
        ("AUM kesehatan", "AUM Kesehatan"),
        ("AUM sosial", "AUM Sosial"),
        ("AUM ekonomi", "AUM Ekonomi"),
        ("AUM lainnya", "AUM Lainnya"),
    ]

    nama = models.CharField(max_length=200)
    nama_singkat = models.CharField(max_length=80)
    jenis = models.CharField(max_length=30, choices=JENIS_CHOICES, default="AUM pendidikan")
    organisasi_induk = models.CharField(max_length=150)
    tagline = models.CharField(max_length=255, blank=True)
    tentang = models.TextField()
    sejarah = models.TextField(blank=True)
    visi = models.TextField(blank=True)
    misi = models.TextField(blank=True, help_text="Tulis satu misi per baris")
    alamat = models.TextField()
    telepon = models.CharField(max_length=50, blank=True)
    email = models.EmailField(blank=True)
    jam_layanan = models.CharField(max_length=150, blank=True)
    hero_gambar = models.ImageField(
        upload_to="profil/", blank=True, null=True, validators=[validate_image_size]
    )

    angka_1_label = models.CharField(max_length=100, default="Siswa Aktif")
    angka_1_nilai = models.CharField(max_length=50, default="0")
    angka_2_label = models.CharField(max_length=100, default="Guru & Staf")
    angka_2_nilai = models.CharField(max_length=50, default="0")
    angka_3_label = models.CharField(max_length=100, default="Ekstrakurikuler")
    angka_3_nilai = models.CharField(max_length=50, default="0")

    class Meta:
        verbose_name = "Profil"
        verbose_name_plural = "Profil"

    def save(self, *args, **kwargs):
        if not self.pk and Profil.objects.exists():
            raise ValueError("Profil hanya boleh ada satu baris.")
        super().save(*args, **kwargs)

    def __str__(self):
        return self.nama


class Pengurus(models.Model):
    nama = models.CharField(max_length=150)
    jabatan = models.CharField(max_length=150)
    periode = models.CharField(max_length=50, blank=True)
    foto = models.ImageField(
        upload_to="pengurus/", blank=True, null=True, validators=[validate_image_size]
    )
    urutan = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["urutan", "nama"]
        verbose_name_plural = "Pengurus"

    def __str__(self):
        return f"{self.nama} — {self.jabatan}"


class Layanan(models.Model):
    nama = models.CharField(max_length=150)
    slug = models.SlugField(max_length=180, unique=True, blank=True)
    ringkasan = models.TextField(blank=True)
    deskripsi = models.TextField()
    gambar = models.ImageField(
        upload_to="layanan/", blank=True, null=True, validators=[validate_image_size]
    )
    urutan = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["urutan", "nama"]
        verbose_name_plural = "Layanan / Program"

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = buat_slug_unik(Layanan, self.nama, self.pk)
        super().save(*args, **kwargs)

    def __str__(self):
        return self.nama


class BeritaQuerySet(models.QuerySet):
    def terbit(self):
        return self.filter(
            status="terbit",
            tanggal_terbit__lte=timezone.now(),
        )


class Berita(models.Model):
    STATUS_CHOICES = [
        ("draf", "Draf"),
        ("terbit", "Terbit"),
    ]

    judul = models.CharField(max_length=200)
    slug = models.SlugField(max_length=220, unique=True, blank=True)
    ringkasan = models.TextField(blank=True)
    isi = models.TextField()
    gambar_sampul = models.ImageField(
        upload_to="berita/", blank=True, null=True, validators=[validate_image_size]
    )
    tanggal_terbit = models.DateTimeField(default=timezone.now)
    status = models.CharField(max_length=10, choices=STATUS_CHOICES, default="draf")

    objects = BeritaQuerySet.as_manager()

    class Meta:
        ordering = ["-tanggal_terbit"]
        verbose_name_plural = "Berita"

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = buat_slug_unik(Berita, self.judul, self.pk)
        super().save(*args, **kwargs)

    def __str__(self):
        return self.judul


class Agenda(models.Model):
    nama_kegiatan = models.CharField(max_length=200)
    waktu_mulai = models.DateTimeField()
    tempat = models.CharField(max_length=200, blank=True)
    keterangan = models.TextField(blank=True)

    class Meta:
        ordering = ["waktu_mulai"]
        verbose_name_plural = "Agenda"

    def __str__(self):
        return self.nama_kegiatan


class PesanMasuk(models.Model):
    nama = models.CharField(max_length=150)
    email = models.EmailField()
    subjek = models.CharField(max_length=200)
    pesan = models.TextField()
    waktu_kirim = models.DateTimeField(auto_now_add=True)
    sudah_dibaca = models.BooleanField(default=False)

    class Meta:
        ordering = ["-waktu_kirim"]
        verbose_name_plural = "Pesan Masuk"

    def __str__(self):
        return f"{self.subjek} — {self.nama}"


class TautanTerkait(models.Model):
    nama = models.CharField(max_length=150)
    url = models.URLField()
    urutan = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["urutan", "nama"]
        verbose_name_plural = "Tautan Terkait"

    def __str__(self):
        return self.nama


class MediaAsset(models.Model):
    name = models.CharField(max_length=255, primary_key=True)
    content = models.BinaryField()
    content_type = models.CharField(max_length=100)
    size = models.PositiveBigIntegerField()
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        verbose_name = "File media"
        verbose_name_plural = "File media"