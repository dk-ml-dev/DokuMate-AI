import { Document, Page } from "react-pdf";
import { useState } from "react";
import { getPdfUrl } from "../../services/api";

type Props = {
  pdfId: string;
};

export default function PdfViewerPanel({ pdfId }: Props) {
  const [numPages, setNumPages] = useState<number | null>(null);
  const [scale, setScale] = useState(1.1);

  if (!pdfId) {
    return (
      <div className="h-full flex items-center justify-center text-sm opacity-60">
        Upload a PDF to preview
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col">
      {/* Toolbar */}
      <div className="h-12 flex items-center gap-2 px-4 border-b border-white/10">
        <button onClick={() => setScale((s) => s - 0.1)}>−</button>
        <button onClick={() => setScale((s) => s + 0.1)}>+</button>
        <span className="text-xs opacity-60">Zoom {Math.round(scale * 100)}%</span>
      </div>

      {/* PDF */}
      <div className="flex-1 overflow-auto p-4">
        <Document
          file={getPdfUrl(pdfId)}
          onLoadSuccess={({ numPages }) => setNumPages(numPages)}
          loading={<p className="text-sm opacity-60">Loading PDF…</p>}
          error={<p className="text-red-500">Failed to load PDF</p>}
        >
          {numPages &&
            Array.from({ length: numPages }, (_, i) => (
              <Page key={i} pageNumber={i + 1} scale={scale} />
            ))}
        </Document>
      </div>
    </div>
  );
}
