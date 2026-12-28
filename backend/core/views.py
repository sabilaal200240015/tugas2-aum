from django.http import HttpResponse
from django.shortcuts import get_object_or_404
from django.utils import timezone
from django.views.decorators.http import require_GET
from rest_framework import filters, mixins, viewsets
from rest_framework.pagination import PageNumberPagination
from rest_framework.permissions import AllowAny, DjangoModelPermissions
from rest_framework.response import Response
from rest_framework.throttling import AnonRateThrottle
from rest_framework.views import APIView

from .permissions import IsAdminStaffOnly
from .models import (
    Agenda,
    Berita,
    Layanan,
    MediaAsset,
    Pengurus,
    PesanMasuk,
    Profil,
    TautanTerkait,
)
from .serializers import (
    AgendaSerializer,
    BeritaSerializer,
    LayananSerializer,
    PengurusSerializer,
    PesanMasukKelolaSerializer,
    PesanMasukSerializer,
    ProfilSerializer,
    TautanTerkaitSerializer,
)


@require_GET
def database_media(request, name):
    asset = get_object_or_404(MediaAsset, name=name)
    response = HttpResponse(asset.content, content_type=asset.content_type)
    response["X-Content-Type-Options"] = "nosniff"
    return response


class BeritaPagination(PageNumberPagination):
    page_size = 6
    page_size_query_param = "page_size"
    max_page_size = 24


class PesanMasukThrottle(AnonRateThrottle):
    rate = "5/hour"


class ProfilView(APIView):
    permission_classes = [AllowAny]

    def get(self, request):
        profil = Profil.objects.first()
        if not profil:
            return Response({"detail": "Profil belum diisi."}, status=404)
        serializer = ProfilSerializer(profil, context={"request": request})
        return Response(serializer.data)


class PengurusViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Pengurus.objects.all()
    serializer_class = PengurusSerializer
    permission_classes = [AllowAny]


class LayananViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Layanan.objects.all()
    serializer_class = LayananSerializer
    permission_classes = [AllowAny]
    lookup_field = "slug"


class BeritaViewSet(viewsets.ReadOnlyModelViewSet):
    serializer_class = BeritaSerializer
    permission_classes = [AllowAny]
    pagination_class = BeritaPagination
    filter_backends = [filters.SearchFilter]
    search_fields = ["judul", "isi"]
    lookup_field = "slug"

    def get_queryset(self):
        return Berita.objects.terbit()


class AgendaViewSet(viewsets.ReadOnlyModelViewSet):
    serializer_class = AgendaSerializer
    permission_classes = [AllowAny]

    def get_queryset(self):
        queryset = Agenda.objects.all()
        waktu = self.request.query_params.get("waktu")
        sekarang = timezone.now()

        if waktu == "akan-datang":
            return queryset.filter(waktu_mulai__gte=sekarang).order_by("waktu_mulai")
        if waktu == "selesai":
            return queryset.filter(waktu_mulai__lt=sekarang).order_by("-waktu_mulai")
        return queryset.order_by("waktu_mulai")


class TautanTerkaitViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = TautanTerkait.objects.all()
    serializer_class = TautanTerkaitSerializer
    permission_classes = [AllowAny]


class PesanMasukViewSet(mixins.CreateModelMixin, viewsets.GenericViewSet):
    queryset = PesanMasuk.objects.all()
    serializer_class = PesanMasukSerializer
    permission_classes = [AllowAny]
    throttle_classes = [PesanMasukThrottle]


# --- Endpoint Khusus Staf (is_staff=True) ---

class KelolaBeritaViewSet(viewsets.ModelViewSet):
    queryset = Berita.objects.all().order_by("-tanggal_terbit")
    serializer_class = BeritaSerializer
    permission_classes = [IsAdminStaffOnly, DjangoModelPermissions]
    lookup_field = "slug"


class KelolaPesanViewSet(
    mixins.ListModelMixin,
    mixins.RetrieveModelMixin,
    mixins.UpdateModelMixin,
    viewsets.GenericViewSet,
):
    queryset = PesanMasuk.objects.all().order_by("-waktu_kirim")
    serializer_class = PesanMasukKelolaSerializer
    permission_classes = [IsAdminStaffOnly, DjangoModelPermissions]