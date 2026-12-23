from django.contrib import admin
from .models import (
    Agenda,
    Berita,
    Layanan,
    Pengurus,
    PesanMasuk,
    Profil,
    TautanTerkait,
)

admin.site.site_header = "Admin Website SMP Muhammadiyah 1 Simpon"
admin.site.site_title = "Admin SMP Muh 1 Simpon"
admin.site.index_title = "Pengelolaan Konten Website"


@admin.register(Profil)
class ProfilAdmin(admin.ModelAdmin):
    list_display = ("nama", "jenis", "organisasi_induk", "email", "telepon")

    def has_add_permission(self, request):
        if Profil.objects.exists():
            return False
        return super().has_add_permission(request)

    def has_delete_permission(self, request, obj=None):
        return False


@admin.register(Pengurus)
class PengurusAdmin(admin.ModelAdmin):
    list_display = ("nama", "jabatan", "periode", "urutan")
    search_fields = ("nama", "jabatan", "periode")
    list_editable = ("urutan",)


@admin.register(Layanan)
class LayananAdmin(admin.ModelAdmin):
    list_display = ("nama", "slug", "urutan")
    search_fields = ("nama", "ringkasan", "deskripsi")
    prepopulated_fields = {"slug": ("nama",)}
    list_editable = ("urutan",)


@admin.register(Berita)
class BeritaAdmin(admin.ModelAdmin):
    list_display = ("judul", "status", "tanggal_terbit")
    list_filter = ("status", "tanggal_terbit")
    search_fields = ("judul", "ringkasan", "isi")
    prepopulated_fields = {"slug": ("judul",)}
    date_hierarchy = "tanggal_terbit"


@admin.register(Agenda)
class AgendaAdmin(admin.ModelAdmin):
    list_display = ("nama_kegiatan", "waktu_mulai", "tempat")
    search_fields = ("nama_kegiatan", "tempat", "keterangan")
    list_filter = ("waktu_mulai",)


@admin.register(PesanMasuk)
class PesanMasukAdmin(admin.ModelAdmin):
    list_display = ("subjek", "nama", "email", "waktu_kirim", "sudah_dibaca")
    list_filter = ("sudah_dibaca", "waktu_kirim")
    search_fields = ("nama", "email", "subjek", "pesan")
    readonly_fields = ("nama", "email", "subjek", "pesan", "waktu_kirim")

    def has_add_permission(self, request):
        return False

    def has_change_permission(self, request, obj=None):
        return True

    def has_delete_permission(self, request, obj=None):
        return False


@admin.register(TautanTerkait)
class TautanTerkaitAdmin(admin.ModelAdmin):
    list_display = ("nama", "url", "urutan")
    search_fields = ("nama", "url")
    list_editable = ("urutan",)