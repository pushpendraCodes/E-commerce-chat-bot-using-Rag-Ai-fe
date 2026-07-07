export default function ChatButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="fixed bottom-6 right-6 rounded-full bg-black text-white w-14 h-14 shadow-lg flex items-center justify-center hover:scale-105 transition"
      aria-label="Open chat"
    >
      💬
    </button>
  );
}
