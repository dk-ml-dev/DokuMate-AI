import os
import tempfile
from uuid import uuid4
from typing import Literal, Dict, Any, List
from langchain_community.document_loaders import PyPDFLoader
from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_astradb import AstraDBVectorStore
from langchain_ollama import OllamaEmbeddings, ChatOllama
from langchain_core.prompts import PromptTemplate
from langchain_core.output_parsers import StrOutputParser
from astra_db import save_pdf_data, settings

def _get_utils():
    embeddings = OllamaEmbeddings(
        model=settings.EMBEDDING_MODEL,
        base_url=settings.OLLAMA_BASE_URL
    )
    llm = ChatOllama(
        model=settings.LLM_MODEL,
        base_url=settings.OLLAMA_BASE_URL,
        temperature=0.1
    )
    return embeddings, llm



def process_pdf_file(file_bytes: bytes, filename: str, user_id: str = "guest") -> str:

    pdf_id = f"pdf_{uuid4().hex[:12]}"

    with tempfile.NamedTemporaryFile(delete=False, suffix=".pdf") as tmp:
        tmp.write(file_bytes)
        tmp_path = tmp.name

    try:
        loader = PyPDFLoader(tmp_path)
        pages = loader.load()


        for page in pages:
            page.page_content = " ".join(page.page_content.split())

        full_text = "\n".join([p.page_content for p in pages])

        splitter = RecursiveCharacterTextSplitter(
            chunk_size=400,
            chunk_overlap=50,
            separators=["\n\n", "\n", ". ", " ", ""]
        )
        chunks = splitter.split_documents(pages)

        for chunk in chunks:
            chunk.metadata = {
                "page": int(chunk.metadata.get("page", 0)),
                "pdf_id": pdf_id
            }

        embeddings, _ = _get_utils()

        # VECTOR STORAGE
        AstraDBVectorStore.from_documents(
            documents=chunks,
            embedding=embeddings,
            collection_name=pdf_id,
            api_endpoint=settings.ASTRA_DB_API_ENDPOINT,
            token=settings.ASTRA_DB_APPLICATION_TOKEN,
            namespace=settings.ASTRA_DB_KEYSPACE,
        )




    finally:
        if os.path.exists(tmp_path):
            os.unlink(tmp_path)


def run_rag_query(pdf_id: str, question: str) -> Dict[str, Any]:

    embeddings, llm = _get_utils()
    vstore = AstraDBVectorStore(
        embedding=embeddings,
        collection_name=pdf_id,
        api_endpoint=settings.ASTRA_DB_API_ENDPOINT,
        token=settings.ASTRA_DB_APPLICATION_TOKEN,
        namespace=settings.ASTRA_DB_KEYSPACE,
    )

    docs = vstore.similarity_search(question, k=6)
    context = "\n\n".join([f"Snippet: {d.page_content}" for d in docs])

    prompt = PromptTemplate.from_template("""
    You are a professional recruitment and document analyst. 
    Using the provided context, extract information in a structured, professional format.

    CONTEXT:
    {context}

    USER QUESTION: {question}

    INSTRUCTIONS:
    1. Organize the answer into logical sections (e.g., Key Skills, Technologies, Expertise).
    2. Use numbered lists for each section.
    3. If information is missing from the snippets, do NOT invent it.
    4. Focus on specific tools, frameworks, and methodologies.

    STRUCTURED RESPONSE:""")

    chain = prompt | llm | StrOutputParser()
    answer = chain.invoke({"context": context, "question": question})

    return {
        "answer": answer,
        "sources": [{"page": d.metadata.get("page"), "content": d.page_content} for d in docs]
    }

def summarize_pdf(pdf_id: str, summary_type: str = "Short") -> str:
    embeddings, llm = _get_utils()
    vstore = AstraDBVectorStore(
        embedding=embeddings,
        collection_name=pdf_id,
        api_endpoint=settings.ASTRA_DB_API_ENDPOINT,
        token=settings.ASTRA_DB_APPLICATION_TOKEN,
        namespace=settings.ASTRA_DB_KEYSPACE,
    )

    lookup = summary_type.strip().lower()
    k_value = 10 if lookup in ["medium", "detailed"] else 6

    docs = vstore.similarity_search("General document overview and main points", k=k_value)
    context = "\n\n".join([d.page_content for d in docs])

    instructions = {
        "short": "Provide a 3-sentence summary of the main goal.",
        "medium": "Provide a bulleted list of key skills, topics, or chapters.",
        "detailed": "Provide a multi-paragraph technical report of the content."
    }
    selected_instr = instructions.get(lookup, instructions["short"])

    prompt = PromptTemplate.from_template("""
        Based on the document context below, generate a {type} summary.
        CONTEXT: {context}
        TASK: {instr}
    """)

    chain = prompt | llm | StrOutputParser()
    return chain.invoke({"context": context, "type": summary_type, "instr": selected_instr})