# Smart Campus Assistant

An AI chatbot for college students to ask questions about syllabus, timetable, exams, placements, and college rules — built as a full-stack academic project.

The chatbot doesn't just answer from general AI knowledge. Admins upload real college documents (PDFs), and the chatbot answers strictly based on that content using a RAG (Retrieval-Augmented Generation) approach.

## Built With

- **Frontend:** React.js
- **Backend:** Python, Django, Django REST Framework
- **Database:** MySQL
- **AI/RAG:** FAISS for vector search, sentence-transformers for embeddings, Google Gemini API for generating answers
- **Auth:** JWT (access + refresh tokens)

## What It Does

- Students register/login and chat with the AI assistant
- Admin can upload PDF documents (syllabus, timetable, circulars, etc.)
- Chatbot answers student questions based only on uploaded documents, and shows which document the answer came from
- Students can view their past questions in Query History
- Admin dashboard shows analytics: total queries, most asked questions, most used documents
- Forgot password flow with email reset link
- Admin can manage users (promote to admin / delete)

## How to Run This Project

### Backend Setup

```bash
pip install django djangorestframework djangorestframework-simplejwt mysqlclient python-decouple django-cors-headers pypdf faiss-cpu sentence-transformers numpy google-genai
```

Create a `.env` file in the project root:
```
SECRET_KEY=your-secret-key
DB_NAME=campus_assistant_db
DB_USER=your_mysql_username
DB_PASSWORD=your_mysql_password
DB_HOST=localhost
DB_PORT=3306
GEMINI_API_KEY=your_gemini_key
EMAIL_HOST_USER=your_email@gmail.com
EMAIL_HOST_PASSWORD=your_gmail_app_password
```

Then run:
```bash
python manage.py makemigrations
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```

Backend runs on `http://127.0.0.1:8000/`

### Frontend Setup

```bash
cd campus-frontend
npm install
npm start
```

Runs on `http://localhost:3000/`

### Making a User Admin

New registrations are always students by default. To make someone an admin:
```bash
python manage.py shell
```
```python
from accounts.models import User
u = User.objects.get(username='their_username')
u.is_admin = True
u.save()
```

## Main API Endpoints

- `POST /api/auth/register/` — register
- `POST /api/auth/login/` — login (returns JWT tokens)
- `POST /api/documents/upload/` — upload a document (admin only)
- `POST /api/chatbot/ask/` — ask the chatbot a question
- `GET /api/chatbot/history/` — view your past questions
- `GET /api/analytics/dashboard/` — analytics (admin only)

## Known Limitations

- Scanned image-based PDFs don't work (no OCR yet, needs real text in the PDF)
- "Top questions" in analytics only groups exact matching text, not similar-meaning questions
- Built and tested for a small-scale student project, not optimized for large numbers of concurrent users

## Project Timeline

Built module by module over a few weeks — auth first, then document upload + RAG pipeline, then the chatbot itself, then analytics, and finally the React frontend for students and admins.
