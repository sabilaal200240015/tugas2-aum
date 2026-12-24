from rest_framework.permissions import BasePermission, SAFE_METHODS


class IsStaffOrReadOnly(BasePermission):
    """
    Publik hanya boleh baca (GET, HEAD, OPTIONS).
    Staf (is_staff=True) boleh mengubah data.
    """

    def has_permission(self, request, view):
        if request.method in SAFE_METHODS:
            return True
        return bool(request.user and request.user.is_authenticated and request.user.is_staff)


class IsAdminStaffOnly(BasePermission):
    """
    Hanya pengguna staf (is_staff=True) yang terautentikasi yang boleh mengakses.
    """

    def has_permission(self, request, view):
        return bool(request.user and request.user.is_authenticated and request.user.is_staff)