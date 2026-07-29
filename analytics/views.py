from django.shortcuts import render
from django.db.models import Count
from django.db.models.functions import TruncDate
from django.utils import timezone
from datetime import timedelta
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import permissions
from chatbot.models import QueryHistory
from documents.models import Document
from accounts.models import User


class IsAdminUser(permissions.BasePermission):
    def has_permission(self, request, view):
        return bool(request.user and request.user.is_authenticated and request.user.is_admin)


class AnalyticsDashboardView(APIView):
    permission_classes = [IsAdminUser]

    def get(self, request):
        # --- 1. Basic totals ---
        total_queries = QueryHistory.objects.count()
        total_documents = Document.objects.count()
        total_students = User.objects.filter(is_admin=False).count()

        # --- 2. Query volume over the last 7 days ---
        seven_days_ago = timezone.now() - timedelta(days=7)
        daily_counts = (
            QueryHistory.objects
            .filter(created_at__gte=seven_days_ago)
            .annotate(day=TruncDate('created_at'))   # groups timestamps into calendar days
            .values('day')
            .annotate(count=Count('id'))
            .order_by('day')
        )
        # Convert to a clean list for the frontend
        query_volume = [
            {'date': str(entry['day']), 'count': entry['count']}
            for entry in daily_counts
        ]

        # --- 3. Most-referenced documents ---
        top_documents = (
            Document.objects
            .annotate(usage_count=Count('queryhistory'))   # counts how many QueryHistory rows reference each doc
            .filter(usage_count__gt=0)
            .order_by('-usage_count')[:5]
            .values('id', 'title', 'category', 'usage_count')
        )

        # --- 4. Most-asked questions (grouped by exact text — simple approach) ---
        top_questions = (
            QueryHistory.objects
            .values('question')
            .annotate(count=Count('question'))
            .order_by('-count')[:5]
        )

        return Response({
            'total_queries': total_queries,
            'total_documents': total_documents,
            'total_students': total_students,
            'query_volume_last_7_days': query_volume,
            'top_referenced_documents': list(top_documents),
            'top_questions': list(top_questions),
        })
