from django.contrib import admin
from .models import Berita, Agenda, Program


@admin.register(Berita)
class BeritaAdmin(admin.ModelAdmin):
    list_display = ("judul", "penulis", "dipublikasikan", "dibuat_pada")
    list_filter = ("dipublikasikan", "dibuat_pada")
    search_fields = ("judul", "ringkasan", "isi")
    prepopulated_fields = {"slug": ("judul",)}


@admin.register(Agenda)
class AgendaAdmin(admin.ModelAdmin):
    list_display = ("judul", "lokasi", "tanggal_mulai", "tanggal_selesai")
    search_fields = ("judul", "lokasi", "deskripsi")


@admin.register(Program)
class ProgramAdmin(admin.ModelAdmin):
    list_display = ("nama", "urutan", "aktif")
    list_filter = ("aktif",)
    search_fields = ("nama", "deskripsi")