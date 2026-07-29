from django.urls import path
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView
from .views import (
    RegisterView, MeView,
    PasswordResetRequestView, PasswordResetConfirmView,
    AdminUserListView, AdminUserDeleteView, ToggleAdminView,
)

urlpatterns = [
    path('register/', RegisterView.as_view(), name='register'),
    path('login/', TokenObtainPairView.as_view(), name='login'),
    path('login/refresh/', TokenRefreshView.as_view(), name='login-refresh'),
    path('me/', MeView.as_view(), name='me'),
    path('password-reset/', PasswordResetRequestView.as_view(), name='password-reset-request'),
    path('password-reset/confirm/', PasswordResetConfirmView.as_view(), name='password-reset-confirm'),
    path('users/', AdminUserListView.as_view(), name='user-list'),
    path('users/<int:pk>/', AdminUserDeleteView.as_view(), name='user-delete'),
    path('users/<int:pk>/toggle-admin/', ToggleAdminView.as_view(), name='toggle-admin'),
]