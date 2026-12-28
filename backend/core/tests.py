from datetime import timedelta
from io import BytesIO

from django.contrib.auth.models import Permission, User
from django.core.cache import cache
from django.core.exceptions import ValidationError
from django.core.files.base import ContentFile
from django.core.files.uploadedfile import SimpleUploadedFile
from django.test import TestCase
from django.urls import reverse
from django.utils import timezone
from PIL import Image
from rest_framework.test import APITestCase
from rest_framework_simplejwt.tokens import RefreshToken

from .models import Agenda, Berita, MediaAsset, Pengurus, PesanMasuk
from .serializers import PengurusSerializer
from .storage import NeonMediaStorage
from .validators import MAX_IMAGE_SIZE_BYTES


def make_test_image():
    image_bytes = BytesIO()
    Image.new("RGB", (1, 1), color="blue").save(image_bytes, format="PNG")
    return image_bytes.getvalue()


class AdminPageTests(TestCase):
    @classmethod
    def setUpTestData(cls):
        cls.admin = User.objects.create_superuser(
            username="admin_test",
            email="admin@example.com",
            password="AdminPassword123!",
        )

    def setUp(self):
        self.client.force_login(self.admin)

    def test_registered_model_changelists_render(self):
        model_names = (
            "profil",
            "pengurus",
            "layanan",
            "berita",
            "agenda",
            "pesanmasuk",
            "tautanterkait",
        )

        for model_name in model_names:
            with self.subTest(model=model_name):
                response = self.client.get(reverse(f"admin:core_{model_name}_changelist"))
                self.assertEqual(response.status_code, 200)

    def test_editable_model_add_forms_render(self):
        model_names = ("profil", "pengurus", "layanan", "berita", "agenda", "tautanterkait")

        for model_name in model_names:
            with self.subTest(model=model_name):
                response = self.client.get(reverse(f"admin:core_{model_name}_add"))
                self.assertEqual(response.status_code, 200)

    def test_incoming_message_change_form_is_read_only(self):
        message = PesanMasuk.objects.create(
            nama="Pengirim",
            email="pengirim@example.com",
            subjek="Pertanyaan",
            pesan="Pesan uji untuk halaman admin.",
        )

        response = self.client.get(
            reverse("admin:core_pesanmasuk_change", args=[message.pk])
        )
        self.assertEqual(response.status_code, 200)

    def test_admin_image_upload_is_stored_in_database_and_served(self):
        image_bytes = make_test_image()
        upload = SimpleUploadedFile(
            "pengurus.png",
            image_bytes,
            content_type="image/png",
        )

        response = self.client.post(
            reverse("admin:core_pengurus_add"),
            {
                "nama": "Pengurus Uji",
                "jabatan": "Ketua",
                "periode": "2026",
                "foto": upload,
                "urutan": 1,
                "_save": "Simpan",
            },
            follow=True,
        )

        self.assertEqual(response.status_code, 200)
        person = Pengurus.objects.get(nama="Pengurus Uji")
        self.assertTrue(MediaAsset.objects.filter(name=person.foto.name).exists())
        image_response = self.client.get(person.foto.url)
        self.assertEqual(image_response.status_code, 200)
        self.assertEqual(image_response["Content-Type"], "image/png")
        self.assertEqual(image_response.content, image_bytes)


class NeonMediaStorageTests(TestCase):
    def test_rejects_files_over_five_megabytes(self):
        storage = NeonMediaStorage()
        content = ContentFile(b"x" * (MAX_IMAGE_SIZE_BYTES + 1), name="large.png")

        with self.assertRaises(ValidationError):
            storage.save("pengurus/large.png", content)

    def test_api_omits_urls_for_images_missing_from_storage(self):
        person = Pengurus.objects.create(
            nama="Pengurus Tanpa Berkas",
            jabatan="Ketua",
            foto="pengurus/tidak-tersedia.png",
        )

        serialized = PengurusSerializer(person, context={"request": None}).data

        self.assertIsNone(serialized["foto"])


class PublicApiTests(APITestCase):
    def setUp(self):
        now = timezone.now()
        for index in range(7):
            Berita.objects.create(
                judul=f"Berita publik {index}",
                ringkasan=f"Ringkasan {index}",
                isi=f"Isi berita publik nomor {index}",
                tanggal_terbit=now,
                status="terbit",
            )
        Berita.objects.create(
            judul="Berita draf",
            isi="Isi draf",
            tanggal_terbit=now,
            status="draf",
        )
        Agenda.objects.create(
            nama_kegiatan="Agenda mendatang",
            waktu_mulai=now + timedelta(days=2),
        )
        Agenda.objects.create(
            nama_kegiatan="Agenda selesai",
            waktu_mulai=now - timedelta(days=2),
        )

    def test_public_endpoints_are_available(self):
        for url in (
            "/api/profil/",
            "/api/pengurus/",
            "/api/layanan/",
            "/api/agenda/",
            "/api/tautan/",
        ):
            self.assertIn(self.client.get(url).status_code, (200, 404))

    def test_news_published_only_and_paginated_six(self):
        response = self.client.get("/api/berita/")
        self.assertEqual(response.status_code, 200)
        self.assertEqual(len(response.data["results"]), 6)
        self.assertNotIn("Berita draf", [item["judul"] for item in response.data["results"]])

    def test_news_search_is_supported(self):
        response = self.client.get("/api/berita/?search=publik%204")
        self.assertEqual(response.status_code, 200)
        self.assertTrue(all("publik 4" in item["judul"].lower() for item in response.data["results"]))

    def test_agenda_filters(self):
        upcoming = self.client.get("/api/agenda/?waktu=akan-datang")
        finished = self.client.get("/api/agenda/?waktu=selesai")
        self.assertEqual(upcoming.status_code, 200)
        self.assertEqual(finished.status_code, 200)
        upcoming_items = upcoming.data["results"] if "results" in upcoming.data else upcoming.data
        finished_items = finished.data["results"] if "results" in finished.data else finished.data
        self.assertTrue(any(item["nama_kegiatan"] == "Agenda mendatang" for item in upcoming_items))
        self.assertTrue(any(item["nama_kegiatan"] == "Agenda selesai" for item in finished_items))

    def test_public_message_validation_and_creation(self):
        cache.clear()
        invalid = self.client.post(
            "/api/pesan/",
            {"nama": "Penguji", "email": "uji@example.com", "subjek": "Tes", "pesan": "pendek"},
            format="json",
        )
        self.assertEqual(invalid.status_code, 400)

        valid = self.client.post(
            "/api/pesan/",
            {
                "nama": "Penguji",
                "email": "uji@example.com",
                "subjek": "Tes",
                "pesan": "Pesan ini sudah cukup panjang untuk diproses.",
            },
            format="json",
        )
        self.assertEqual(valid.status_code, 201)


class StaffApiTests(APITestCase):
    def setUp(self):
        self.staff = User.objects.create_user(username="pengurus_test", password="PasswordKuat123!")
        self.staff.is_staff = True
        self.staff.save()
        codenames = (
            "view_berita",
            "add_berita",
            "change_berita",
            "delete_berita",
            "view_pesanmasuk",
            "change_pesanmasuk",
        )
        self.staff.user_permissions.add(
            *Permission.objects.filter(content_type__app_label="core", codename__in=codenames)
        )

    def test_anonymous_manage_api_is_unauthorized(self):
        self.assertEqual(self.client.get("/api/kelola/berita/").status_code, 401)
        self.assertEqual(self.client.get("/api/kelola/pesan/").status_code, 401)

    def test_staff_manage_api_and_jwt_are_available(self):
        token_response = self.client.post(
            "/api/auth/token/",
            {"username": "pengurus_test", "password": "PasswordKuat123!"},
            format="json",
        )
        self.assertEqual(token_response.status_code, 200)
        access = token_response.data["access"]

        self.client.credentials(HTTP_AUTHORIZATION=f"Bearer {access}")
        self.assertEqual(self.client.get("/api/kelola/berita/").status_code, 200)
        self.assertEqual(self.client.get("/api/kelola/pesan/").status_code, 200)

    def test_staff_can_upload_news_image_to_database(self):
        self.client.force_authenticate(user=self.staff)
        response = self.client.post(
            "/api/kelola/berita/",
            {
                "judul": "Berita dengan gambar",
                "ringkasan": "Ringkasan uji",
                "isi": "Isi berita untuk pengujian gambar.",
                "gambar_sampul": SimpleUploadedFile(
                    "berita.png",
                    make_test_image(),
                    content_type="image/png",
                ),
                "status": "draf",
            },
            format="multipart",
        )

        self.assertEqual(response.status_code, 201, response.data)
        berita = Berita.objects.get(slug=response.data["slug"])
        self.assertTrue(MediaAsset.objects.filter(name=berita.gambar_sampul.name).exists())
        image_response = self.client.get(berita.gambar_sampul.url)
        self.assertEqual(image_response.status_code, 200)
        self.assertEqual(image_response.content, make_test_image())
