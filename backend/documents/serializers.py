from rest_framework import serializers
from .models import Document, DocumentCategory, DocumentVersion
from users.serializers import UserSerializer


class DocumentCategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = DocumentCategory
        fields = '__all__'


class DocumentVersionSerializer(serializers.ModelSerializer):
    created_by_details = UserSerializer(source='created_by', read_only=True)

    class Meta:
        model = DocumentVersion
        fields = '__all__'


class DocumentSerializer(serializers.ModelSerializer):
    uploaded_by_details = UserSerializer(source='uploaded_by', read_only=True)
    category_details = DocumentCategorySerializer(source='category', read_only=True)
    versions = DocumentVersionSerializer(many=True, read_only=True)
    file_url = serializers.SerializerMethodField()

    class Meta:
        model = Document
        fields = '__all__'

    def get_file_url(self, obj):
        if obj.file:
            return obj.file.url
        return None
