from google import genai
from django.conf import settings
from documents.rag_utils import retrieve_relevant_chunks

client = genai.Client(api_key=settings.GEMINI_API_KEY)
MODEL_NAME = "gemini-3.1-flash-lite"  # current stable model as of mid-2026

def build_prompt(question, chunks):
    """
    Constructs the prompt sent to the LLM: instructions + retrieved context + the question.
    This is the 'augmented generation' part of RAG.
    """
    if not chunks:
        context_text = "No relevant documents were found."
    else:
        context_text = "\n\n".join(
            f"[Source: {c['document_title']}]\n{c['text']}" for c in chunks
        )

    prompt = f"""You are a helpful college assistant chatbot. Answer the student's question using ONLY the information in the context below. If the context doesn't contain the answer, say you don't have that information and suggest they contact the college administration — do not make up an answer.

CONTEXT:
{context_text}

STUDENT QUESTION:
{question}

ANSWER:"""
    return prompt


def get_chatbot_answer(question):
    """
    Full RAG flow: retrieve relevant chunks, build prompt, call LLM, return answer + sources.
    """
    chunks = retrieve_relevant_chunks(question, top_k=4)
    prompt = build_prompt(question, chunks)
    response = client.models.generate_content(
    model=MODEL_NAME,
    contents=prompt,
    )
    answer_text = response.text 
    
    

    document_ids = list({c['document_id'] for c in chunks})  # unique doc IDs used as sources

    return {
        'answer': answer_text,
        'document_ids': document_ids,
        'chunks_used': chunks,
    }