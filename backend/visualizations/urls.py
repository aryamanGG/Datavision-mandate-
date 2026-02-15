from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import DataSourceViewSet, VisualizationViewSet, DashboardViewSet

router = DefaultRouter()
router.register(r'data-sources', DataSourceViewSet, basename='datasource')
router.register(r'', VisualizationViewSet, basename='visualization')
router.register(r'dashboards', DashboardViewSet, basename='dashboard')

urlpatterns = [
    path('', include(router.urls)),
]
