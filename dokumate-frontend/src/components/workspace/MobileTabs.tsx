import { useState } from "react";
import PdfViewerPanel from "./PdfViewerPanel";
import ChatPanel from "./ChatPanel";
import SummaryPanel from "./SummaryPanel";
import { useSearchParams } from "react-router-dom";

type TabKey = "pdf" | "chat" | "summary";

export default function MobileTabs() {
  const [active, setActive] = useState<TabKey>("chat");
  const [params] = useSearchParams();
  const pdfId = params.get("pdf_id");

  if (!pdfId) {
    return (
      <div className="flex-1 flex items-center justify-center text-sm text-gray-500">
        No document selected
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      {/* Content */}
      <div className="flex-1 overflow-hidden">
        {active === "pdf" && (
          <PdfViewerPanel />
        )}

        {active === "chat" && (
          <ChatPanel pdfId={pdfId} />
        )}

        {active === "summary" && (
          <SummaryPanel pdfId={pdfId} />
        )}
      </div>

      {/* Bottom Navigation */}
      <div className="
        h-14
        border-t border-black/10 dark:border-white/10
        flex justify-around items-center
        bg-white dark:bg-black
      ">
        <TabButton
          label="PDF"
          active={active === "pdf"}
          onClick={() => setActive("pdf")}
        />
        <TabButton
          label="Chat"
          active={active === "chat"}
          onClick={() => setActive("chat")}
        />
        <TabButton
          label="Summary"
          active={active === "summary"}
          onClick={() => setActive("summary")}
        />
      </div>
    </div>
  );
}

function TabButton({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`
        flex flex-col items-center justify-center
        text-xs font-medium
        transition
        ${active ? "text-blue-600" : "text-gray-500"}
      `}
    >
      {label}
      {active && (
        <span className="mt-1 w-1.5 h-1.5 rounded-full bg-blue-600" />
      )}
    </button>
  );
}
