import mimetypes

from django.core.exceptions import ValidationError
from django.core.files.base import ContentFile
from django.core.files.storage import Storage
from django.urls import reverse

from .validators import MAX_IMAGE_SIZE_BYTES


class NeonMediaStorage(Storage):
    @staticmethod
    def _media_asset_model():
        from .models import MediaAsset

        return MediaAsset

    def _open(self, name, mode="rb"):
        if mode != "rb":
            raise ValueError("Media database storage hanya mendukung pembacaan.")
        media_asset = self._media_asset_model()
        try:
            asset = media_asset.objects.get(name=name)
        except media_asset.DoesNotExist as exc:
            raise FileNotFoundError(name) from exc
        return ContentFile(bytes(asset.content), name=name)

    def _save(self, name, content):
        if content.size > MAX_IMAGE_SIZE_BYTES:
            raise ValidationError("Ukuran foto maksimal 5 MB.")

        chunks = []
        size = 0
        for chunk in content.chunks():
            size += len(chunk)
            if size > MAX_IMAGE_SIZE_BYTES:
                raise ValidationError("Ukuran foto maksimal 5 MB.")
            chunks.append(chunk)

        media_asset = self._media_asset_model()
        content_type = mimetypes.guess_type(name)[0] or "application/octet-stream"
        media_asset.objects.update_or_create(
            name=name,
            defaults={
                "content": b"".join(chunks),
                "content_type": content_type,
                "size": size,
            },
        )
        return name

    def delete(self, name):
        self._media_asset_model().objects.filter(name=name).delete()

    def exists(self, name):
        return self._media_asset_model().objects.filter(name=name).exists()

    def size(self, name):
        media_asset = self._media_asset_model()
        try:
            return media_asset.objects.values_list("size", flat=True).get(name=name)
        except media_asset.DoesNotExist as exc:
            raise FileNotFoundError(name) from exc

    def url(self, name):
        return reverse("database_media", kwargs={"name": name})
