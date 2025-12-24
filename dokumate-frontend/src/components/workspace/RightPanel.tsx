import { useState } from "react";
import ChatPanel from "./ChatPanel";
import SummaryPanel from "./SummaryPanel";

type Props = {
  pdfId: string;
};

export default function RightPanel({ pdfId }: Props) {
  const [tab, setTab] = useState<"chat" | "summary">("chat");

  return (
    <div className="h-full flex flex-col">
      {/* Tabs */}
      <div className="flex border-b border-white/10">
        <button
          className={`flex-1 py-2 ${tab === "chat" ? "border-b-2 border-blue-500" : "opacity-60"}`}
          onClick={() => setTab("chat")}
        >
          Chat
        </button>

        <button
          className={`flex-1 py-2 ${tab === "summary" ? "border-b-2 border-blue-500" : "opacity-60"}`}
          onClick={() => setTab("summary")}
        >
          Summary
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-hidden">
        {tab === "chat" && <ChatPanel pdfId={pdfId} />}
        {tab === "summary" && <SummaryPanel pdfId={pdfId} />}
      </div>
    </div>
  );
}
