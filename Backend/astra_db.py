import base64
import requests
from datetime import datetime
from typing import Any, Dict, Optional, Tuple
from config import get_settings

settings = get_settings()

class AstraDBClient:
    def __init__(self):
        self.base_url = settings.ASTRA_DB_API_ENDPOINT.rstrip("/")
        self.token = settings.ASTRA_DB_APPLICATION_TOKEN
        self.namespace = settings.ASTRA_DB_KEYSPACE
        self.headers = {
            "X-Cassandra-Token": self.token,
            "Content-Type": "application/json"
        }

    def _request(self, collection: str, operation: str, payload: Dict):
        url = f"{self.base_url}/api/json/v1/{self.namespace}/{collection}"
        resp = requests.post(url, headers=self.headers, json={operation: payload}, timeout=20)
        resp.raise_for_status()
        return resp.json()

    def upsert(self, collection: str, doc_id: str, data: Dict):
        return self._request(collection, "findOneAndUpdate", {
            "filter": {"documentId": doc_id},
            "update": {"$set": data},
            "options": {"upsert": True}
        })

    def find_one(self, collection: str, doc_id: str):
        res = self._request(collection, "findOne", {"filter": {"documentId": doc_id}})
        return res.get("data", {}).get("document")

db = AstraDBClient()

# --- Public API Exported to main.py ---

def save_pdf_data(pdf_id: str, filename: str, file_bytes: bytes, full_text: str, user_id: str = "guest"):
    """Saves binary for preview and text for metadata searches."""
    db.upsert("pdf_files", pdf_id, {
        "filename": filename,
        "content_base64": base64.b64encode(file_bytes).decode("utf-8")
    })
    db.upsert("pdf_metadata", pdf_id, {
        "filename": filename,
        "user_id": user_id,
        "text_preview": full_text[:2000],
        "created_at": datetime.utcnow().isoformat()
    })

def fetch_pdf_bytes(pdf_id: str) -> Optional[bytes]:
    """Used by main.py for the streaming PDF preview."""
    doc = db.find_one("pdf_files", pdf_id)
    if not doc or "content_base64" not in doc:
        return None
    return base64.b64decode(doc["content_base64"])

def fetch_full_text(pdf_id: str) -> Tuple[Optional[str], Optional[Dict]]:
    """Retrieves stored text and metadata."""
    doc = db.find_one("pdf_metadata", pdf_id)
    if not doc:
        return None, None
    return doc.get("text_preview"), {"filename": doc.get("filename")}

def fetch_history(pdf_id: str):
    """Returns history list for the UI."""
    doc = db.find_one("pdf_metadata", pdf_id)
    return [doc] if doc else []