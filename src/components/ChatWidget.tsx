// The floating RAG chatbot. Talks to POST /chat and renders Markdown
// answers plus the source pages that were used to generate them.
import { useState, useRef, useEffect } from "react";
import ReactMarkdown from "react-markdown";
import ChatButton from "./ChatButton";
import { useChat } from "../hooks/useChat";

const SUGGESTED_QUESTIONS = [
  "What is your return policy?",
  "Do you have any noise cancelling headphones?",
  "How long is shipping?",
];

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const { messages, isLoading, error, sendMessage, clearChat } = useChat();
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, isLoading]);

  const handleSend = (question: string) => {
    if (!question.trim()) return;
    setInput("");
    sendMessage(question);
  };

  if (!open) return <ChatButton onClick={() => setOpen(true)} />;

  return (
    <div className="fixed bottom-6 right-6 w-96 max-w-[90vw] h-[32rem] bg-white border rounded-xl shadow-2xl flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b">
        <span className="font-semibold">Shop Assistant</span>
        <div className="flex gap-2">
          <button onClick={clearChat} className="text-xs text-gray-500 hover:underline">
            Clear
          </button>
          <button onClick={() => setOpen(false)} aria-label="Close chat">
            ✕
          </button>
        </div>
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-3 space-y-3">
        {messages.length === 0 && (
          <div className="space-y-2">
            <p className="text-sm text-gray-500">Ask me anything about our products or policies:</p>
            {SUGGESTED_QUESTIONS.map((q) => (
              <button
                key={q}
                onClick={() => handleSend(q)}
                className="block w-full text-left text-sm border rounded-lg px-3 py-2 hover:bg-gray-50"
              >
                {q}
              </button>
            ))}
          </div>
        )}

        {messages.map((m, i) => (
          <div key={i} className={m.role === "user" ? "text-right" : "text-left"}>
            <div
              className={`inline-block rounded-lg px-3 py-2 text-sm max-w-[85%] ${
                m.role === "user" ? "bg-black text-white" : "bg-gray-100"
              }`}
            >
              <ReactMarkdown>{m.content}</ReactMarkdown>
            </div>
            {m.sources && m.sources.length > 0 && (
              <div className="mt-1 text-xs text-gray-400 space-x-2">
                {m.sources.map((s) => (
                  <a key={s.url} href={s.url} className="underline">
                    {s.title}
                  </a>
                ))}
              </div>
            )}
          </div>
        ))}

        {isLoading && <div className="text-sm text-gray-400">Typing…</div>}
        {error && <div className="text-sm text-red-500">{error}</div>}
      </div>

      {/* Input */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSend(input);
        }}
        className="border-t p-3 flex gap-2"
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about a product or policy..."
          className="flex-1 border rounded-lg px-3 py-2 text-sm"
        />
        <button type="submit" className="bg-black text-white text-sm rounded-lg px-3 py-2">
          Send
        </button>
      </form>
    </div>
  );
}
