from django.shortcuts import render
from rest_framework import generics, permissions
from rest_framework.response import Response
from rest_framework.views import APIView
from .models import Document
from .serializers import DocumentSerializer
from .rag_utils import process_document


class IsAdminUser(permissions.BasePermission):
    """Only allow users with is_admin=True to access this view."""
    def has_permission(self, request, view):
        return bool(request.user and request.user.is_authenticated and request.user.is_admin)


class DocumentUploadView(generics.CreateAPIView):
    serializer_class = DocumentSerializer
    permission_classes = [IsAdminUser]

    def perform_create(self, serializer):
        # Save the file first, get back the Document instance
        document = serializer.save(uploaded_by=self.request.user)
        # Then run it through the RAG pipeline
        num_chunks = process_document(document)
        self.num_chunks = num_chunks  # stash it so we can report back to the client

    def create(self, request, *args, **kwargs):
        response = super().create(request, *args, **kwargs)
        response.data['chunks_created'] = getattr(self, 'num_chunks', 0)
        return response


class DocumentListView(generics.ListAPIView):
    queryset = Document.objects.all().order_by('-uploaded_at')
    serializer_class = DocumentSerializer
    permission_classes = [permissions.IsAuthenticated]  # any logged-in user can see the list
