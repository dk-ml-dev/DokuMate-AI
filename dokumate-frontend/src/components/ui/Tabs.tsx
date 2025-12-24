import { useState, ReactElement } from "react";

type TabElement = ReactElement<{ label: string }>;

export default function Tabs({ children }: { children: TabElement[] }) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="h-full flex flex-col">
      {/* Tabs Header */}
      <div className="flex border-b border-black/10 dark:border-white/10">
        {children.map((child, index) => (
          <button
            key={index}
            onClick={() => setActiveIndex(index)}
            className={`
              px-4 py-2 text-sm font-medium transition
              ${
                activeIndex === index
                  ? "border-b-2 border-blue-600 text-blue-600"
                  : "text-gray-500 hover:text-black dark:hover:text-white"
              }
            `}
          >
            {child.props.label}
          </button>
        ))}
      </div>

      {/* Active Tab Content */}
      <div className="flex-1 overflow-hidden">
        {children[activeIndex]}
      </div>
    </div>
  );
}
