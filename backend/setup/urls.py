from django.contrib import admin
from django.urls import path, include
from rest_framework.routers import DefaultRouter
from api.views import ProductViewSet, MovementViewSet
from rest_framework.authtoken import views

router = DefaultRouter()
router.register(r'products', ProductViewSet)
router.register(r'movements', MovementViewSet)

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/', include(router.urls)),
    path('api-token-auth/', views.obtain_auth_token),
]