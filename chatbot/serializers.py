from rest_framework import serializers
from .models import QueryHistory


class ChatQuerySerializer(serializers.Serializer):
    question = serializers.CharField(max_length=1000)


class QueryHistorySerializer(serializers.ModelSerializer):
    source_documents = serializers.SlugRelatedField(many=True, read_only=True, slug_field='title')

    class Meta:
        model = QueryHistory
        fields = ['id', 'question', 'answer', 'source_documents', 'created_at']