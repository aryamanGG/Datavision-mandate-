from django.contrib import admin
from .models import Document, DocumentCategory, DocumentVersion


@admin.register(DocumentCategory)
class DocumentCategoryAdmin(admin.ModelAdmin):
    list_display = ('name', 'created_at')


@admin.register(Document)
class DocumentAdmin(admin.ModelAdmin):
    list_display = ('title', 'file_type', 'category', 'uploaded_by', 'created_at')
    list_filter = ('file_type', 'category', 'created_at')
    search_fields = ('title', 'description')


admin.site.register(DocumentVersion)
