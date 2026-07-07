import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 mt-12">
      <div className="max-w-6xl mx-auto px-4 py-6 flex gap-6 text-sm text-gray-500">
        <Link to="/shipping">Shipping Policy</Link>
        <Link to="/returns">Return Policy</Link>
        <Link to="/admin/debug">Admin Debug</Link>
      </div>
    </footer>
  );
}
