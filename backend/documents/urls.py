from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import DocumentViewSet, DocumentCategoryViewSet, DocumentVersionViewSet

router = DefaultRouter()
router.register(r'', DocumentViewSet, basename='document')
router.register(r'categories', DocumentCategoryViewSet, basename='category')
router.register(r'versions', DocumentVersionViewSet, basename='version')

urlpatterns = [
    path('', include(router.urls)),
]
