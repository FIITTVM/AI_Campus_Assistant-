from django.db import models
from django.conf import settings

class Document(models.Model):
    title = models.CharField(max_length=255)
    file = models.FileField(upload_to='documents/')
    category = models.CharField(
        max_length=50,
        choices=[
            ('syllabus', 'Syllabus'),
            ('timetable', 'Timetable'),
            ('exam', 'Exam Updates'),
            ('placement', 'Placement Info'),
            ('circular', 'Circular'),
            ('rules', 'Rules'),
            ('other', 'Other'),
        ],
        default='other',
    )
    uploaded_by = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)
    uploaded_at = models.DateTimeField(auto_now_add=True)
    is_processed = models.BooleanField(default=False)  # True once chunked + embedded

    def __str__(self):
        return self.title


class DocumentChunk(models.Model):
    """One chunk of text from a document, plus where its embedding lives in FAISS."""
    document = models.ForeignKey(Document, on_delete=models.CASCADE, related_name='chunks')
    chunk_text = models.TextField()
    chunk_index = models.IntegerField()       # order within the document
    faiss_index_id = models.IntegerField()    # position of this chunk's vector inside the FAISS index

    def __str__(self):
        return f"{self.document.title} - chunk {self.chunk_index}"