type Props = {
  summary: string;
  loading: boolean;
};

export default function SummaryContent({ summary, loading }: Props) {
  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center text-sm text-gray-500">
        Generating summary…
      </div>
    );
  }

  if (!summary) {
    return (
      <div className="flex-1 flex items-center justify-center text-sm text-gray-400">
        Select a summary type to generate
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-auto px-6 py-5 text-sm leading-relaxed">
      {summary.split("\n").map((line, i) => (
        <p key={i} className="mb-3">
          {line}
        </p>
      ))}
    </div>
  );
}
