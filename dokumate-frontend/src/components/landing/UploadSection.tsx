import { useState } from "react";
import { useNavigate } from "react-router-dom";
import RotatingText from "./RotatingText";
import { uploadPdf } from "../../services/api";

export default function UploadSection() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  async function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setLoading(true);
      const res = await uploadPdf(file);
      navigate(`/workspace?pdf_id=${res.pdf_id}`);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="text-center max-w-2xl w-full px-4 sm:px-6">
      {/* Brand Title */}
      <h1
        className="
          text-3xl sm:text-4xl md:text-6xl
          font-extrabold
          bg-gradient-to-r from-blue-600 to-emerald-500
          bg-clip-text text-transparent
          tracking-tight
        "
      >
        DokuMate Ai
      </h1>

      {/* Subtitle */}
      <p className="mt-3 sm:mt-4 max-w-md sm:max-w-xl mx-auto text-gray-600 dark:text-white/70 text-sm sm:text-base md:text-lg">
        Turn documents into instant insights with AI-powered summaries and conversations.
      </p>

      {/* Rotating Highlight */}
      <RotatingText />

      {/* Upload Card */}
      <label className="block mt-8 sm:mt-10 cursor-pointer">
        <input
          type="file"
          className="hidden"
          accept="application/pdf"
          onChange={handleChange}
        />

        <div
          className="
            rounded-2xl
            border border-black/10 dark:border-white/15
            bg-white dark:bg-white/5
            p-6 sm:p-8 md:p-10
            shadow-sm
            transition
          "
        >
          <p className="font-medium text-base sm:text-lg">
            Click or Drag PDF Here
          </p>

          <p className="mt-2 text-xs sm:text-sm text-gray-500 dark:text-white/50">
            Secure • Private • Fast • Max size ~50MB
          </p>

          <button
            disabled={loading}
            className="
              mt-6
              w-full sm:w-auto
              px-8 py-3.5
              rounded-full
              bg-gradient-to-r from-blue-500 to-emerald-400
              text-black font-medium
              text-base
              disabled:opacity-60
              active:scale-95
              transition
            "
          >
            {loading ? "Uploading…" : "Choose PDF"}
          </button>
        </div>
      </label>
    </div>
  );
}
