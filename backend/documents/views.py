from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from django.http import FileResponse
from .models import Document, DocumentCategory, DocumentVersion
from .serializers import DocumentSerializer, DocumentCategorySerializer, DocumentVersionSerializer
import os


class DocumentViewSet(viewsets.ModelViewSet):
    serializer_class = DocumentSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        queryset = Document.objects.filter(uploaded_by=self.request.user)
        category = self.request.query_params.get('category', None)
        if category:
            queryset = queryset.filter(category_id=category)
        return queryset

    def perform_create(self, serializer):
        file = self.request.FILES.get('file')
        file_type = self._get_file_type(file.name) if file else 'other'
        file_size = file.size if file else 0
        serializer.save(
            uploaded_by=self.request.user,
            file_type=file_type,
            file_size=file_size
        )

    def _get_file_type(self, filename):
        ext = os.path.splitext(filename)[1].lower()
        type_map = {
            '.pdf': 'pdf',
            '.docx': 'docx',
            '.doc': 'docx',
            '.xlsx': 'xlsx',
            '.xls': 'xlsx',
            '.pptx': 'pptx',
            '.ppt': 'pptx',
            '.txt': 'txt',
        }
        return type_map.get(ext, 'other')

    @action(detail=True, methods=['get'])
    def download(self, request, pk=None):
        document = self.get_object()
        if document.file:
            return FileResponse(document.file.open(), as_attachment=True, filename=document.title)
        return Response({'error': 'File not found'}, status=status.HTTP_404_NOT_FOUND)


class DocumentCategoryViewSet(viewsets.ModelViewSet):
    serializer_class = DocumentCategorySerializer
    permission_classes = [IsAuthenticated]
    queryset = DocumentCategory.objects.all()


class DocumentVersionViewSet(viewsets.ModelViewSet):
    serializer_class = DocumentVersionSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return DocumentVersion.objects.filter(document__uploaded_by=self.request.user)

    def perform_create(self, serializer):
        serializer.save(created_by=self.request.user)
