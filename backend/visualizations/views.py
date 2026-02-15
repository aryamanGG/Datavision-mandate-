from rest_framework import viewsets
from rest_framework.permissions import IsAuthenticated
from .models import DataSource, Visualization, Dashboard
from .serializers import DataSourceSerializer, VisualizationSerializer, DashboardSerializer


class DataSourceViewSet(viewsets.ModelViewSet):
    serializer_class = DataSourceSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return DataSource.objects.filter(created_by=self.request.user)

    def perform_create(self, serializer):
        serializer.save(created_by=self.request.user)


class VisualizationViewSet(viewsets.ModelViewSet):
    serializer_class = VisualizationSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Visualization.objects.filter(created_by=self.request.user)

    def perform_create(self, serializer):
        serializer.save(created_by=self.request.user)


class DashboardViewSet(viewsets.ModelViewSet):
    serializer_class = DashboardSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Dashboard.objects.filter(created_by=self.request.user)

    def perform_create(self, serializer):
        serializer.save(created_by=self.request.user)
