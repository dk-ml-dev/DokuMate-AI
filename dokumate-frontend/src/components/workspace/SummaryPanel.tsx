import { useState } from "react";
import { getSummary } from "../../services/api";

type Props = {
  pdfId: string;
};

export default function SummaryPanel({ pdfId }: Props) {
  const [type, setType] = useState<"Short" | "Medium" | "Detailed" | null>(null);
  const [summary, setSummary] = useState("");
  const [loading, setLoading] = useState(false);

  async function generate(t: typeof type) {
    if (!t) return;
    setType(t);
    setLoading(true);
    const res = await getSummary(pdfId, t);
    setSummary(res.summary);
    setLoading(false);
  }

  return (
    <div className="h-full flex flex-col p-4 gap-4">
      {/* Buttons */}
      <div className="flex gap-2">
        {["Short", "Medium", "Detailed"].map((t) => (
          <button
            key={t}
            onClick={() => generate(t as any)}
            className={`px-3 py-1 rounded border ${
              type === t ? "bg-blue-600" : "opacity-70"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Output */}
      <div className="flex-1 overflow-auto text-sm whitespace-pre-wrap">
        {loading && "Generating summary…"}
        {!loading && summary}
      </div>
    </div>
  );
}
