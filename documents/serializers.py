from rest_framework import serializers
from .models import Document, DocumentChunk


class DocumentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Document
        fields = ['id', 'title', 'file', 'category', 'uploaded_by', 'uploaded_at', 'is_processed']
        read_only_fields = ['uploaded_by', 'is_processed', 'uploaded_at']