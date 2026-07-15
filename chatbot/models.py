from django.db import models
from django.conf import settings
from documents.models import Document


class QueryHistory(models.Model):
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='queries')
    question = models.TextField()
    answer = models.TextField()
    source_documents = models.ManyToManyField(Document, blank=True)  # which docs the answer drew from
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']  # most recent first, by default

    def __str__(self):
        return f"{self.user.username}: {self.question[:50]}"