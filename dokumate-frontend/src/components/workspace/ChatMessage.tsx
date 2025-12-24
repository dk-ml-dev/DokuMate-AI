type Props = {
  message: {
    role: "user" | "assistant";
    content: string;
  };
};

export default function ChatMessage({ message }: Props) {
  const isUser = message.role === "user";

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`
          max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed
          ${isUser
            ? "bg-blue-600 text-white"
            : "bg-gray-100 dark:bg-white/10"}
        `}
      >
        {message.content}
      </div>
    </div>
  );
}
