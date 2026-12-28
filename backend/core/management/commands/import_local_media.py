from django.conf import settings
from django.core.exceptions import ValidationError
from django.core.files.storage import FileSystemStorage
from django.core.management.base import BaseCommand, CommandError

from core.models import Berita, Layanan, MediaAsset, Pengurus, Profil
from core.storage import NeonMediaStorage


class Command(BaseCommand):
    help = "Pindahkan foto yang masih ada di volume lokal ke database Neon."

    def handle(self, *args, **options):
        local_storage = FileSystemStorage(location=settings.MEDIA_ROOT)
        database_storage = NeonMediaStorage()
        image_fields = (
            (Profil, "hero_gambar"),
            (Pengurus, "foto"),
            (Layanan, "gambar"),
            (Berita, "gambar_sampul"),
        )
        imported = 0
        missing = []
        oversized = []

        for model, field_name in image_fields:
            names = (
                model.objects.exclude(**{f"{field_name}": ""})
                .exclude(**{f"{field_name}__isnull": True})
                .values_list(field_name, flat=True)
                .distinct()
            )
            for name in names:
                if not name or MediaAsset.objects.filter(name=name).exists():
                    continue
                if not local_storage.exists(name):
                    missing.append(name)
                    continue
                try:
                    with local_storage.open(name, "rb") as source:
                        database_storage.save(name, source)
                except ValidationError:
                    oversized.append(name)
                    continue
                imported += 1

        self.stdout.write(self.style.SUCCESS(f"Foto berhasil dipindahkan: {imported}"))
        if missing:
            self.stderr.write(f"File lokal tidak ditemukan: {len(missing)}")
            for name in missing:
                self.stderr.write(f"  {name}")
        if oversized:
            self.stderr.write(f"Foto melebihi batas 5 MB: {len(oversized)}")
            for name in oversized:
                self.stderr.write(f"  {name}")
        if missing or oversized:
            raise CommandError(
                "Sebagian foto tidak dipindahkan; lihat daftar di atas dan unggah ulang."
            )
