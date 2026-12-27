from datetime import timedelta

from django.contrib.auth.models import Permission, User
from django.core.cache import cache
from django.urls import reverse
from django.utils import timezone
from rest_framework.test import APITestCase
from rest_framework_simplejwt.tokens import RefreshToken

from .models import Agenda, Berita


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
