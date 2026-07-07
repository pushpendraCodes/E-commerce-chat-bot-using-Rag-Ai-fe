import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const sampleQuestions = [
  "Which mouse has the longest battery life?",
  "Do you have a 4K monitor under ₹25,000?",
  "What's the warranty on the SSD?",
  "Any wireless keyboards with hot-swap switches?",
];

const categories = ["Accessories", "Audio", "Monitors", "Storage", "Wearables"];

const heroProducts = [
  {
    name: "Wireless Gaming Mouse",
    price: "₹1,999",
    image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=600&q=80",
    rotate: "-rotate-3",
  },
  {
    name: "Noise Cancelling Headphones",
    price: "₹8,999",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80",
    rotate: "rotate-0",
  },
  {
    name: "27-inch 4K Monitor",
    price: "₹24,999",
    image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=600&q=80",
    rotate: "rotate-3",
  },
];

export default function Home() {
  const [qIndex, setQIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(() => {
      setQIndex((i) => (i + 1) % sampleQuestions.length);
    }, 2800);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="md:max-w-6xl mx-auto px-4 sm:px-6 pt-12 sm:pt-16 pb-16 sm:pb-20 grid md:grid-cols-2 gap-10 md:gap-12 items-center">
        {/* Left: copy + ask bar */}
        <div className="flex flex-col items-center text-center md:items-start md:text-left">
          <div className="inline-flex items-center gap-2 bg-indigo-50 text-indigo-700 text-xs font-mono px-3 py-1 rounded-full mb-6">
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            Assistant answers only from what's on this site
          </div>

          <h1
            className="text-4xl sm:text-5xl leading-[1.1] font-bold text-slate-900 mb-5"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            Simple things.
            <br />
            Smart answers.
          </h1>

          <p className="text-slate-500 max-w-md mb-8 leading-relaxed">
            Browse a small, carefully specced catalog of electronics — or ask
            the assistant directly. It searches the catalog and answers only
            from what's actually here.
          </p>

          <div className="flex flex-wrap justify-center md:justify-start items-center gap-3 mb-8 w-full">
            <Link
              to="/products"
              className="bg-slate-900 text-white px-6 py-3 rounded-lg font-medium hover:bg-slate-800 transition text-center"
            >
              Browse Products
            </Link>
            <button className="px-6 py-3 rounded-lg font-medium text-slate-600 border border-slate-200 hover:border-slate-300 transition">
              Ask a question
            </button>
          </div>

          {/* Signature: ask-the-assistant mimic */}
          {/* Signature: ask-the-assistant mimic */}
          {/* <div className="relative w-full max-w-md">
            <div className="flex items-center gap-3 bg-white border border-slate-200 rounded-xl px-4 py-3 shadow-sm">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="text-indigo-500 shrink-0"
              >
                <path d="M12 3a9 9 0 100 18 9 9 0 000-18z" strokeLinecap="round" />
                <path d="M9 10h.01M15 10h.01M9.5 15a3.5 3.5 0 005 0" strokeLinecap="round" />
              </svg>
              <span className="text-sm text-slate-400 font-mono truncate text-left min-w-0 flex-1">
                {sampleQuestions[qIndex]}
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-2 font-mono">
              try it — the assistant is in the corner →
            </p>
          </div> */}
        </div>

        {/* Right: product stack — normal flow, no absolute positioning */}
        <div className="flex justify-center md:justify-end gap-4 sm:gap-5">
          {heroProducts.map((p, i) => (
            <div
              key={p.name}
              className={`w-28 sm:w-36 md:w-44 bg-white border border-slate-200 rounded-xl shadow-lg p-2.5 sm:p-3 ${p.rotate} hover:rotate-0 transition-transform shrink-0 ${i === 1 ? "-mt-4 sm:-mt-6" : "mt-4 sm:mt-6"
                }`}
            >
              <div className="aspect-square rounded-lg overflow-hidden bg-slate-50 mb-2">
                <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
              </div>
              <p className="text-xs sm:text-sm font-medium text-slate-900 truncate">
                {p.name}
              </p>
              <p className="text-xs font-mono text-indigo-600">{p.price}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Trust strip */}
      <section className="border-y border-slate-100 bg-slate-50/60">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            ["Genuine warranty", "on every product"],
            ["Fast shipping", "2–5 day delivery"],
            ["Secure checkout", "encrypted payments"],
            ["Easy returns", "7-day window"],
          ].map(([title, sub]) => (
            <div key={title}>
              <p className="text-sm font-semibold text-slate-900">{title}</p>
              <p className="text-xs text-slate-400">{sub}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14">
        <h2 className="text-sm font-mono text-slate-400 mb-4 tracking-wide uppercase text-center md:text-left">
          Shop by category
        </h2>
        <div className="flex flex-wrap justify-center md:justify-start gap-3">
          {categories.map((c) => (
            <Link
              key={c}
              to={`/products?category=${c}`}
              className="px-4 py-2 rounded-full border border-slate-200 text-sm text-slate-700 hover:border-indigo-300 hover:text-indigo-600 transition"
            >
              {c}
            </Link>
          ))}
        </div>
      </section>

      {/* How the assistant works */}
      <section className="bg-slate-900 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
          <h2
            className="text-2xl font-bold mb-10 text-center md:text-left"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            How the assistant answers
          </h2>
          <div className="grid sm:grid-cols-3 gap-8 text-center sm:text-left">
            {[
              ["01", "Ask", "Type any product question in plain language."],
              ["02", "Search", "It searches this catalog — nothing else."],
              ["03", "Answer", "You get a grounded answer, with sources."],
            ].map(([num, title, desc]) => (
              <div key={num}>
                <p className="font-mono text-indigo-400 text-sm mb-2">{num}</p>
                <p className="font-semibold mb-1">{title}</p>
                <p className="text-slate-400 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 text-center">
        <h2
          className="text-2xl font-bold text-slate-900 mb-3"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          Ready to browse?
        </h2>
        <p className="text-slate-500 mb-6 max-w-md mx-auto">
          Every spec on this site is real — ask the assistant if you're not sure.
        </p>
        <Link
          to="/products"
          className="inline-block bg-indigo-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-indigo-700 transition"
        >
          View all products
        </Link>
      </section>
    </div>
  );
}