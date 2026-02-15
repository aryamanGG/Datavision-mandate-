from django.db import models
from django.contrib.auth.models import User
import json


class DataSource(models.Model):
    TYPE_CHOICES = [
        ('csv', 'CSV File'),
        ('json', 'JSON File'),
        ('excel', 'Excel File'),
        ('database', 'Database Connection'),
        ('api', 'API Endpoint'),
    ]

    name = models.CharField(max_length=200)
    type = models.CharField(max_length=20, choices=TYPE_CHOICES)
    connection_string = models.TextField(blank=True)
    file = models.FileField(upload_to='data_sources/', blank=True, null=True)
    created_by = models.ForeignKey(User, on_delete=models.CASCADE, related_name='data_sources')
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.name


class Visualization(models.Model):
    CHART_TYPES = [
        ('bar', 'Bar Chart'),
        ('line', 'Line Chart'),
        ('pie', 'Pie Chart'),
        ('scatter', 'Scatter Plot'),
        ('area', 'Area Chart'),
        ('table', 'Data Table'),
    ]

    name = models.CharField(max_length=200)
    description = models.TextField(blank=True)
    chart_type = models.CharField(max_length=20, choices=CHART_TYPES)
    data_source = models.ForeignKey(DataSource, on_delete=models.CASCADE, related_name='visualizations')
    config = models.JSONField(default=dict, help_text="Chart configuration settings")
    created_by = models.ForeignKey(User, on_delete=models.CASCADE, related_name='visualizations')
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    is_public = models.BooleanField(default=False)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return self.name


class Dashboard(models.Model):
    name = models.CharField(max_length=200)
    description = models.TextField(blank=True)
    visualizations = models.ManyToManyField(Visualization, related_name='dashboards')
    layout = models.JSONField(default=dict, help_text="Dashboard layout configuration")
    created_by = models.ForeignKey(User, on_delete=models.CASCADE, related_name='dashboards')
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    is_public = models.BooleanField(default=False)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return self.name
