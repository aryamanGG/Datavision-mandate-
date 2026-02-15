from rest_framework import serializers
from .models import DataSource, Visualization, Dashboard
from users.serializers import UserSerializer


class DataSourceSerializer(serializers.ModelSerializer):
    created_by_details = UserSerializer(source='created_by', read_only=True)
    file_url = serializers.SerializerMethodField()

    class Meta:
        model = DataSource
        fields = '__all__'

    def get_file_url(self, obj):
        if obj.file:
            return obj.file.url
        return None


class VisualizationSerializer(serializers.ModelSerializer):
    created_by_details = UserSerializer(source='created_by', read_only=True)
    data_source_details = DataSourceSerializer(source='data_source', read_only=True)

    class Meta:
        model = Visualization
        fields = '__all__'


class DashboardSerializer(serializers.ModelSerializer):
    created_by_details = UserSerializer(source='created_by', read_only=True)
    visualizations_details = VisualizationSerializer(source='visualizations', many=True, read_only=True)

    class Meta:
        model = Dashboard
        fields = '__all__'
