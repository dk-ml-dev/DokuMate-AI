import { useState } from "react";

type Props = {
  onSend: (text: string) => void;
};

export default function ChatInput({ onSend }: Props) {
  const [text, setText] = useState("");
  const [listening, setListening] = useState(false);

  function handleSend() {
    onSend(text);
    setText("");
  }

  function startMic() {
    const SpeechRecognition =
      (window as any).SpeechRecognition ||
      (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) return alert("Mic not supported");

    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.start();
    setListening(true);

    recognition.onresult = (e: any) => {
      setText(e.results[0][0].transcript);
      setListening(false);
    };

    recognition.onerror = () => setListening(false);
  }

  return (
    <div className="border-t border-black/10 dark:border-white/10 p-3 flex gap-2">
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && handleSend()}
        placeholder="Ask about this document…"
        className="
          flex-1 rounded-xl px-4 py-2 text-sm
          bg-gray-100 dark:bg-white/10
          outline-none
        "
      />

      <button
        onClick={startMic}
        className={`px-3 rounded-xl ${
          listening ? "bg-red-500" : "bg-gray-200 dark:bg-white/10"
        }`}
      >
        🎤
      </button>

      <button
        onClick={handleSend}
        className="px-4 rounded-xl bg-blue-600 text-white"
      >
        Send
      </button>
    </div>
  );
}
