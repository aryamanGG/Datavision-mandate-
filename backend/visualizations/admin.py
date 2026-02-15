from django.contrib import admin
from .models import DataSource, Visualization, Dashboard


@admin.register(DataSource)
class DataSourceAdmin(admin.ModelAdmin):
    list_display = ('name', 'type', 'created_by', 'created_at')
    list_filter = ('type', 'created_at')


@admin.register(Visualization)
class VisualizationAdmin(admin.ModelAdmin):
    list_display = ('name', 'chart_type', 'data_source', 'created_by', 'created_at')
    list_filter = ('chart_type', 'is_public', 'created_at')


@admin.register(Dashboard)
class DashboardAdmin(admin.ModelAdmin):
    list_display = ('name', 'created_by', 'is_public', 'created_at')
    list_filter = ('is_public', 'created_at')
    filter_horizontal = ('visualizations',)
