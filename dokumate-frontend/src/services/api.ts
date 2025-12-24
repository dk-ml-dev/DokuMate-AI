const API_BASE = "http://localhost:8000";

/* Upload PDF */
export async function uploadPdf(file: File) {
  const formData = new FormData();
  formData.append("file", file);

  const res = await fetch(`${API_BASE}/upload-pdf`, {
    method: "POST",
    body: formData,
  });

  if (!res.ok) {
    throw new Error("Failed to upload PDF");
  }

  return res.json(); // { pdf_id, filename }
}

/* Chat with PDF */
export async function queryPdf(pdfId: string, question: string) {
  const res = await fetch(`${API_BASE}/query`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ pdf_id: pdfId, question }),
  });

  if (!res.ok) {
    throw new Error("Failed to query PDF");
  }

  return res.json(); // { answer, sources }
}

/* Get Summary */
export async function getSummary(
  pdfId: string,
  summaryType: "Short" | "Medium" | "Detailed"
) {
  const res = await fetch(
    `${API_BASE}/summary/${pdfId}?summary_type=${summaryType}`
  );

  if (!res.ok) {
    throw new Error("Failed to fetch summary");
  }

  return res.json(); // { summary }
}

/* PDF preview */
export function getPdfUrl(pdfId: string) {
  return `${API_BASE}/pdf/${pdfId}`;
}

/* Download summary */
export function downloadSummaryPdf(
  pdfId: string,
  type: "Short" | "Medium" | "Detailed"
) {
  window.open(
    `${API_BASE}/summary/${pdfId}/download/${type}`,
    "_blank"
  );
}
