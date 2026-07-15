from django.urls import path
from .views import ChatbotAskView, QueryHistoryListView

urlpatterns = [
    path('ask/', ChatbotAskView.as_view(), name='chatbot-ask'),
    path('history/', QueryHistoryListView.as_view(), name='query-history'),
]