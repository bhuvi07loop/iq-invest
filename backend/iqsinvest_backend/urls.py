from django.contrib import admin
from django.urls import include, path
from rest_framework_simplejwt.views import TokenRefreshView
from core.views import LoginAPIView

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/auth/login/', LoginAPIView.as_view(), name='token_obtain_pair_custom'),
    path('api/auth/token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    path('api/', include('core.urls')),
]
