// Bonus learning page: visualizes every stage of the RAG pipeline for a
// question you type in — chunks retrieved, similarity scores, the exact
// prompt sent to the LLM, and the final answer.
import { useState } from "react";
import { sendChatMessage, ChatResponse } from "../services/api";

interface DebugChunk {
  text: string;
  metadata: { title: string; url: string; type: string; chunkIndex: number };
  score: number;
}

export default function AdminDebug() {
  const [question, setQuestion] = useState("");
  const [result, setResult] = useState<ChatResponse | null>(null);
  const [loading, setLoading] = useState(false);

  const runQuery = async () => {
    if (!question.trim()) return;
    setLoading(true);
    try {
      const res = await sendChatMessage(question);
      setResult(res);
    } finally {
      setLoading(false);
    }
  };

  const debug = result?.debug as
    | { question: string; retrievedChunks: DebugChunk[]; promptContext: string }
    | undefined;

  return (
    <div className="max-w-4xl mx-auto px-4 py-10 space-y-6">
      <h1 className="text-2xl font-bold">Admin Debug — RAG Pipeline Visualizer</h1>

      <div className="flex gap-2">
        <input
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Type a question to trace through the pipeline..."
          className="flex-1 border rounded-lg px-3 py-2"
        />
        <button onClick={runQuery} className="bg-black text-white rounded-lg px-4 py-2">
          {loading ? "Running…" : "Run"}
        </button>
      </div>

      {debug && (
        <div className="space-y-6">
          <section>
            <h2 className="font-semibold mb-2">1. Retrieved Chunks & Similarity Scores</h2>
            <div className="space-y-2">
              {debug.retrievedChunks.map((c, i) => (
                <div key={i} className="border rounded-lg p-3 text-sm">
                  <div className="flex justify-between text-gray-500 mb-1">
                    <span>{c.metadata.title} ({c.metadata.type})</span>
                    <span>score: {c.score.toFixed(4)}</span>
                  </div>
                  <p>{c.text}</p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="font-semibold mb-2">2. Final Prompt Sent to LLM</h2>
            <pre className="border rounded-lg p-3 text-xs whitespace-pre-wrap bg-gray-50">
              {debug.promptContext}
            </pre>
          </section>

          <section>
            <h2 className="font-semibold mb-2">3. Final AI Response</h2>
            <div className="border rounded-lg p-3 text-sm bg-gray-50">{result?.answer}</div>
          </section>
        </div>
      )}
    </div>
  );
}
