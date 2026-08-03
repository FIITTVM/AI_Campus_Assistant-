import os
import faiss
import numpy as np
from pypdf import PdfReader
from sentence_transformers import SentenceTransformer
from django.conf import settings

# Load the embedding model once when Django starts, not on every request —
# loading it repeatedly would be slow.
embedding_model = SentenceTransformer('all-MiniLM-L6-v2')

FAISS_INDEX_PATH = os.path.join(settings.BASE_DIR, 'faiss_index', 'campus.index')
os.makedirs(os.path.dirname(FAISS_INDEX_PATH), exist_ok=True)

EMBEDDING_DIM = 384  # matches all-MiniLM-L6-v2 output size


def get_or_create_index():
    """Load the FAISS index from disk if it exists, otherwise create an empty one."""
    if os.path.exists(FAISS_INDEX_PATH):
        return faiss.read_index(FAISS_INDEX_PATH)
    return faiss.IndexFlatL2(EMBEDDING_DIM)


def save_index(index):
    faiss.write_index(index, FAISS_INDEX_PATH)


def extract_text_from_pdf(file_path):
    reader = PdfReader(file_path)
    text = ""
    for page in reader.pages:
        page_text = page.extract_text()
        if page_text:
            text += page_text + "\n"

    junk_phrases = [
        "918695577650",
        "Together we can | Together we will",
        "F I I T",
        "MostPromising Training&Placement Institute",
        "Most Promising Training&Placement Institute",
        "ForEnquiry and Admission",
        "ForEnquiry&Admission",
        "A V ADI |AMBA TTUR",
        "Avadi •Ambattur",
        "IYY APP ANTHANGAL",
        "Iyyappanthangal",
        "T AMBARAM KELAMBAKKAM",
        "Tambaram Kelambakkam",
        "CH E N G A L P A T T U",
        "Chengalpattu",
        "TIRUV ANNAMALAI",
        "Tiruvannamalai",
        "VELLORE",
        "Vellore",
        "REDHILLS",
        "www.fiit.co.in",
        "FIITFORMACIONPVTLTD",
        "Empoweri",
    ]
    for phrase in junk_phrases:
        text = text.replace(phrase, "")

    return text


def chunk_text(text, chunk_size=500, overlap=50):
    words = text.split()
    chunks = []
    start = 0
    while start < len(words):
        end = start + chunk_size
        chunk = " ".join(words[start:end])
        if chunk.strip():
            chunks.append(chunk)
        start += chunk_size - overlap
    return chunks


def process_document(document):
    """
    Full pipeline: extract -> chunk -> embed -> store in FAISS -> save DocumentChunk rows.
    `document` is a Document model instance that's already been saved (file uploaded).
    """
    from .models import DocumentChunk  # imported here to avoid circular imports

    text = extract_text_from_pdf(document.file.path)
    chunks = chunk_text(text)

    if not chunks:
        return 0  # nothing extracted — likely a scanned/image PDF, flag for admin

    embeddings = embedding_model.encode(chunks).astype('float32')

    index = get_or_create_index()
    start_id = index.ntotal  # FAISS assigns IDs sequentially, starting where we left off
    index.add(embeddings)
    save_index(index)

    # Save each chunk's text + its position in FAISS, so we can look it up later
    for i, chunk in enumerate(chunks):
        DocumentChunk.objects.create(
            document=document,
            chunk_text=chunk,
            chunk_index=i,
            faiss_index_id=start_id + i,
        )

    document.is_processed = True
    document.save()
    return len(chunks)

def retrieve_relevant_chunks(query, top_k=4):
    """
    Given a student's question, find the most relevant document chunks.
    Returns a list of dicts: {text, document_id, document_title}
    """
    from .models import DocumentChunk

    index = get_or_create_index()
    if index.ntotal == 0:
        return []  # no documents uploaded yet

    query_embedding = embedding_model.encode([query]).astype('float32')
    distances, indices = index.search(query_embedding, k=min(top_k, index.ntotal))

    results = []
    for faiss_id in indices[0]:
        if faiss_id == -1:
            continue  # FAISS returns -1 for "no match" if fewer chunks exist than top_k
        try:
            chunk = DocumentChunk.objects.select_related('document').get(faiss_index_id=int(faiss_id))
            results.append({
                'text': chunk.chunk_text,
                'document_id': chunk.document.id,
                'document_title': chunk.document.title,
            })
        except DocumentChunk.DoesNotExist:
            continue  # safety check, shouldn't normally happen

    return results