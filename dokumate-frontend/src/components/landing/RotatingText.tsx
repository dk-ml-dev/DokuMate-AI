import { useEffect, useState } from "react";

const rotatingTexts = [
  "⚡ Extract key insights",
  "💬 Chat with your PDF",
  "📄 Get Instant Summaries",
];

export default function RotatingText() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % rotatingTexts.length);
    }, 2600);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="mt-6 flex justify-center">
      <div
        key={index}
        className="
          px-4 py-2
          rounded-full
          text-sm md:text-base
          bg-black/5 text-black
          dark:bg-white/10 dark:text-white
          border border-black/10 dark:border-white/15
          transition-all duration-300
        "
      >
        {rotatingTexts[index]}
      </div>
    </div>
  );
}
