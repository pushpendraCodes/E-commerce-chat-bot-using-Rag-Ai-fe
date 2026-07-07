// Encapsulates chat widget state: message history, sending, loading, errors.
// Keeping this separate from ChatWidget.tsx makes the widget component
// purely presentational.
import { useState, useCallback } from "react";
import { sendChatMessage, ChatSource } from "../services/api";

export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  sources?: ChatSource[];
}

export function useChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const sendMessage = useCallback(async (question: string) => {
    setError(null);
    setMessages((prev) => [...prev, { role: "user", content: question }]);
    setIsLoading(true);

    try {
      // NOTE: for real streaming, replace this with a fetch() call reading
      // a streamed response body chunk by chunk from the backend.
      const { answer, sources } = await sendChatMessage(question);
      setMessages((prev) => [...prev, { role: "assistant", content: answer, sources }]);
    } catch (err) {
      setError("Something went wrong talking to the assistant.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  const clearChat = useCallback(() => {
    setMessages([]);
    setError(null);
  }, []);

  return { messages, isLoading, error, sendMessage, clearChat };
}
