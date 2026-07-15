from pypdf import PdfReader
from sentence_transformers import SentenceTransformer
import faiss
import numpy as np

# --- Step A: Extract text from a PDF ---
def extract_text(pdf_path):
    reader = PdfReader(pdf_path)
    text = ""
    for page in reader.pages:
        text += page.extract_text() + "\n"
    return text

# --- Step B: Split text into chunks ---
def chunk_text(text, chunk_size=500, overlap=50):
    """
    Splits text into word-based chunks with a small overlap.
    Overlap matters: if a sentence gets cut exactly at a chunk boundary,
    the overlap ensures it still appears fully in at least one chunk.
    """
    words = text.split()
    chunks = []
    start = 0
    while start < len(words):
        end = start + chunk_size
        chunk = " ".join(words[start:end])
        chunks.append(chunk)
        start += chunk_size - overlap  # move forward, but re-include the overlap
    return chunks

# --- Step C: Generate embeddings for each chunk ---
model = SentenceTransformer('all-MiniLM-L6-v2')  # small, fast, free, good enough for this project

def embed_chunks(chunks):
    embeddings = model.encode(chunks)
    return np.array(embeddings).astype('float32')

# --- Step D: Store in FAISS ---
def build_faiss_index(embeddings):
    dimension = embeddings.shape[1]  # e.g. 384 for this model
    index = faiss.IndexFlatL2(dimension)  # L2 = straight-line distance between vectors
    index.add(embeddings)
    return index

# --- Test it end-to-end ---
if __name__ == "__main__":
    pdf_path = "sample.pdf"  # put any test PDF here, e.g. a sample syllabus
    text = extract_text(pdf_path)
    print(f"Extracted {len(text)} characters")

    chunks = chunk_text(text)
    print(f"Split into {len(chunks)} chunks")
    print("First chunk preview:", chunks[0][:200])

    embeddings = embed_chunks(chunks)
    print(f"Embeddings shape: {embeddings.shape}")  # (num_chunks, 384)

    index = build_faiss_index(embeddings)
    print(f"FAISS index has {index.ntotal} vectors")

    # --- Test a search ---
    query = "When is the exam?"
    query_embedding = model.encode([query]).astype('float32')
    distances, indices = index.search(query_embedding, k=3)  # top 3 closest chunks

    print("\nTop matching chunks for query:", query)
    for rank, idx in enumerate(indices[0]):
        print(f"\n--- Match {rank+1} (distance={distances[0][rank]:.2f}) ---")
        print(chunks[idx][:300])