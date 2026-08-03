from google import genai
from django.conf import settings
from documents.rag_utils import retrieve_relevant_chunks

client = genai.Client(api_key=settings.GEMINI_API_KEY)
MODEL_NAME = "gemini-3.1-flash-lite"  # current stable model as of mid-2026

import re

def format_numbered_list(text):
    """
    Ensures numbered points (1. 2. 3. etc.) each appear on their own line,
    even if the LLM ran them together in one paragraph.
    """
    # Insert a line break before every "N. " that follows some text (not at the very start)
    formatted = re.sub(r'(?<!^)\s*(\d+\.\s)', r'\n\1', text)
    return formatted.strip()

def build_prompt(question, chunks):
    if not chunks:
        context_text = "No relevant documents were found."
    else:
        context_text = "\n\n".join(
            f"[Source: {c['document_title']}]\n{c['text']}" for c in chunks
        )

    prompt = f"""You are a helpful college assistant chatbot. Answer the student's question using ONLY the information in the context below. If the context doesn't contain the answer, say you don't have that information and suggest they contact the college administration — do not make up an answer.

CRITICAL FORMATTING RULE: When your answer contains multiple topics, units, or items, you MUST put each one on its own separate line using an actual line break (a new paragraph for each numbered point). Do NOT write them as one continuous sentence separated by periods. Do NOT use Markdown asterisks or pipe tables.

Example of CORRECT formatting:
1. First topic here
2. Second topic here
3. Third topic here

Example of INCORRECT formatting (never do this):
1. First topic here. 2. Second topic here. 3. Third topic here.

CONTEXT:
{context_text}

STUDENT QUESTION:
{question}

ANSWER:"""
    return prompt


def get_chatbot_answer(question):
    chunks = retrieve_relevant_chunks(question, top_k=4)
    prompt = build_prompt(question, chunks)

    response = client.models.generate_content(
        model=MODEL_NAME,
        contents=prompt,
    )
    answer_text = format_numbered_list(response.text)

    document_ids = list({c['document_id'] for c in chunks})

    return {
        'answer': answer_text,
        'document_ids': document_ids,
        'chunks_used': chunks,
    }