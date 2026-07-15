from django.shortcuts import render
from rest_framework import generics, permissions
from rest_framework.views import APIView
from rest_framework.response import Response
from documents.models import Document
from .models import QueryHistory
from .serializers import ChatQuerySerializer, QueryHistorySerializer
from .rag_chat import get_chatbot_answer


class ChatbotAskView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request):
        serializer = ChatQuerySerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        question = serializer.validated_data['question']

        result = get_chatbot_answer(question)

        # Save to history
        history = QueryHistory.objects.create(
            user=request.user,
            question=question,
            answer=result['answer'],
        )
        if result['document_ids']:
            docs = Document.objects.filter(id__in=result['document_ids'])
            history.source_documents.set(docs)

        return Response({
            'question': question,
            'answer': result['answer'],
            'sources': [d.title for d in history.source_documents.all()],
            'history_id': history.id,
        })


class QueryHistoryListView(generics.ListAPIView):
    serializer_class = QueryHistorySerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        # Students only see their OWN history, not everyone else's
        return QueryHistory.objects.filter(user=self.request.user)
