type Props = {
  selected: "Short" | "Medium" | "Detailed";
  onSelect: (t: "Short" | "Medium" | "Detailed") => void;
  onDownload: () => void;
};

export default function SummarySelector({
  selected,
  onSelect,
  onDownload,
}: Props) {
  const types: Props["selected"][] = ["Short", "Medium", "Detailed"];

  return (
    <div className="flex items-center gap-2 px-4 py-3 border-b border-black/10 dark:border-white/10">
      {types.map((t) => (
        <button
          key={t}
          onClick={() => onSelect(t)}
          className={`
            px-4 py-1.5 rounded-full text-sm font-medium
            transition
            ${
              selected === t
                ? "bg-blue-600 text-white"
                : "bg-gray-100 dark:bg-white/10"
            }
          `}
        >
          {t}
        </button>
      ))}

      <div className="flex-1" />

      <button
        onClick={onDownload}
        className="text-sm px-4 py-1.5 rounded-full border border-black/10 dark:border-white/20"
      >
        Download PDF
      </button>
    </div>
  );
}
