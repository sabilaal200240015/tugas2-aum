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


class ProfilSerializer(serializers.ModelSerializer):
    hero_gambar = serializers.ImageField(use_url=True, required=False, allow_null=True)

    class Meta:
        model = Profil
        fields = "__all__"


class PengurusSerializer(serializers.ModelSerializer):
    foto = serializers.ImageField(use_url=True, required=False, allow_null=True)

    class Meta:
        model = Pengurus
        fields = ["id", "nama", "jabatan", "periode", "foto", "urutan"]


class LayananSerializer(serializers.ModelSerializer):
    gambar = serializers.ImageField(use_url=True, required=False, allow_null=True)

    class Meta:
        model = Layanan
        fields = ["id", "nama", "slug", "ringkasan", "deskripsi", "gambar", "urutan"]
        read_only_fields = ["slug"]


class BeritaSerializer(serializers.ModelSerializer):
    gambar_sampul = serializers.ImageField(use_url=True, required=False, allow_null=True)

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