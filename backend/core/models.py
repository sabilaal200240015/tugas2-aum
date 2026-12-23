from django.db import models
from django.contrib.auth.models import User


class Berita(models.Model):
    judul = models.CharField(max_length=200)
    slug = models.SlugField(max_length=220, unique=True)
    ringkasan = models.TextField(blank=True)
    isi = models.TextField()
    gambar = models.ImageField(upload_to="berita/", blank=True, null=True)
    penulis = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, blank=True)
    dipublikasikan = models.BooleanField(default=True)
    dibuat_pada = models.DateTimeField(auto_now_add=True)
    diperbarui_pada = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["-dibuat_pada"]
        verbose_name_plural = "Berita"

    def __str__(self):
        return self.judul


class Agenda(models.Model):
    judul = models.CharField(max_length=200)
    deskripsi = models.TextField(blank=True)
    lokasi = models.CharField(max_length=200, blank=True)
    tanggal_mulai = models.DateTimeField()
    tanggal_selesai = models.DateTimeField(null=True, blank=True)
    dibuat_pada = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["tanggal_mulai"]
        verbose_name_plural = "Agenda"

    def __str__(self):
        return self.judul


class Program(models.Model):
    nama = models.CharField(max_length=150)
    deskripsi = models.TextField()
    ikon = models.CharField(max_length=50, blank=True, help_text="Nama ikon, misal: book, heart")
    urutan = models.PositiveIntegerField(default=0)
    aktif = models.BooleanField(default=True)

    class Meta:
        ordering = ["urutan", "nama"]
        verbose_name_plural = "Program"

    def __str__(self):
        return self.namagit