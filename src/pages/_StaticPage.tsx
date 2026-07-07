// Shared renderer for all static content pages (About/Contact/Policies/FAQ).
// These are exactly the same pages the chatbot indexes from the `documents`
// collection, so this component just fetches by url and displays them.
import { useEffect, useState } from "react";
import { getPages, PageDoc } from "../services/api";

export default function StaticPage({ url, fallbackTitle }: { url: string; fallbackTitle: string }) {
  const [page, setPage] = useState<PageDoc | null>(null);

  useEffect(() => {
    getPages().then((pages) => {
      const match = pages.find((p) => p.url === url);
      if (match) setPage(match);
    });
  }, [url]);

  return (
    <div style={{ fontFamily: "'Space Grotesk', sans-serif" }} className="max-w-3xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-bold mb-4">{page?.title || fallbackTitle}</h1>
      <p className="text-gray-700 whitespace-pre-line">{page?.content || "Loading…"}</p>
    </div>
  );
}
