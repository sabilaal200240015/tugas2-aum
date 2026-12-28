from rest_framework import serializers
from .models import (
    Agenda,
    Berita,
    Layanan,
    Pengurus,
    PesanMasuk,
    Profil,
    TautanTerkait,
)


class StoredImageField(serializers.ImageField):
    def to_representation(self, value):
        if not value or not value.storage.exists(value.name):
            return None
        return super().to_representation(value)


class ProfilSerializer(serializers.ModelSerializer):
    hero_gambar = StoredImageField(use_url=True, required=False, allow_null=True)

    class Meta:
        model = Profil
        fields = "__all__"


class PengurusSerializer(serializers.ModelSerializer):
    foto = StoredImageField(use_url=True, required=False, allow_null=True)

    class Meta:
        model = Pengurus
        fields = ["id", "nama", "jabatan", "periode", "foto", "urutan"]


class LayananSerializer(serializers.ModelSerializer):
    gambar = StoredImageField(use_url=True, required=False, allow_null=True)

    class Meta:
        model = Layanan
        fields = ["id", "nama", "slug", "ringkasan", "deskripsi", "gambar", "urutan"]
        read_only_fields = ["slug"]


class BeritaSerializer(serializers.ModelSerializer):
    gambar_sampul = StoredImageField(use_url=True, required=False, allow_null=True)

    class Meta:
        model = Berita
        fields = [
            "id",
            "judul",
            "slug",
            "ringkasan",
            "isi",
            "gambar_sampul",
            "tanggal_terbit",
            "status",
        ]
        read_only_fields = ["slug"]


class AgendaSerializer(serializers.ModelSerializer):
    class Meta:
        model = Agenda
        fields = ["id", "nama_kegiatan", "waktu_mulai", "tempat", "keterangan"]


class PesanMasukSerializer(serializers.ModelSerializer):
    class Meta:
        model = PesanMasuk
        fields = ["id", "nama", "email", "subjek", "pesan", "waktu_kirim", "sudah_dibaca"]
        read_only_fields = ["waktu_kirim", "sudah_dibaca"]

    def validate_pesan(self, value):
        if len(value.strip()) < 20:
            raise serializers.ValidationError("Pesan minimal harus 20 karakter.")
        return value


class PesanMasukKelolaSerializer(serializers.ModelSerializer):
    class Meta:
        model = PesanMasuk
        fields = ["id", "nama", "email", "subjek", "pesan", "waktu_kirim", "sudah_dibaca"]
        read_only_fields = ["nama", "email", "subjek", "pesan", "waktu_kirim"]


class TautanTerkaitSerializer(serializers.ModelSerializer):
    class Meta:
        model = TautanTerkait
        fields = ["id", "nama", "url", "urutan"]