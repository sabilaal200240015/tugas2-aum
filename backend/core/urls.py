from django.urls import include, path
from rest_framework.routers import DefaultRouter

from .views import (
    AgendaViewSet,
    BeritaViewSet,
    KelolaBeritaViewSet,
    KelolaPesanViewSet,
    LayananViewSet,
    PengurusViewSet,
    PesanMasukViewSet,
    ProfilView,
    TautanTerkaitViewSet,
)

router = DefaultRouter()
router.register("pengurus", PengurusViewSet, basename="pengurus")
router.register("layanan", LayananViewSet, basename="layanan")
router.register("berita", BeritaViewSet, basename="berita")
router.register("agenda", AgendaViewSet, basename="agenda")
router.register("tautan", TautanTerkaitViewSet, basename="tautan")
router.register("pesan", PesanMasukViewSet, basename="pesan")

router.register("kelola/berita", KelolaBeritaViewSet, basename="kelola-berita")
router.register("kelola/pesan", KelolaPesanViewSet, basename="kelola-pesan")

urlpatterns = [
    path("profil/", ProfilView.as_view(), name="profil"),
    path("", include(router.urls)),
]