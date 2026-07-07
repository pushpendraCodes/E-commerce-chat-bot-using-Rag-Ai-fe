import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

const navLinks = [
  { to: "/products", label: "Products" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
  { to: "/faq", label: "FAQ" },
];

export default function Navbar({ cartCount = 0 }: { cartCount?: number }) {
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `relative text-sm font-medium py-1 transition-colors group ${isActive ? "text-gray-900" : "text-gray-500 hover:text-gray-900"
    }`;

  return (
    <header
      style={{ fontFamily: "'Space Grotesk', sans-serif" }}
      className="sticky top-0 z-50 bg-white/85 backdrop-blur border-b border-gray-200"
    >
      <nav className="max-w-6xl mx-auto flex items-center gap-2 sm:gap-4 px-3 sm:px-4 py-3">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 shrink-0">
          <span className="grid place-items-center w-8 h-8 rounded-lg bg-indigo-600 text-white font-bold text-sm shrink-0">
            R
          </span>
          <span className="font-bold text-lg tracking-tight text-gray-900 hidden xs:inline whitespace-nowrap">
            RAG Shop
          </span>
        </Link>

        {/* Desktop links */}
        <div className="hidden lg:flex items-center gap-6 ml-4 shrink-0">
          {navLinks.map((link) => (
            <NavLink key={link.to} to={link.to} className={linkClass}>
              {link.label}
              <span className="absolute left-0 -bottom-0.5 h-[2px] w-0 bg-indigo-600 transition-all duration-200 group-hover:w-full" />
            </NavLink>
          ))}
        </div>

        {/* Search (tablet + desktop) */}
        <div className="hidden md:flex flex-1 min-w-0 max-w-xs ml-auto">
          <div className="relative w-full">
            <svg
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
              width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="M21 21l-4.3-4.3" strokeLinecap="round" />
            </svg>
            <input
              type="text"
              placeholder="Search products…"
              className="w-full pl-9 pr-3 py-1.5 text-sm bg-gray-100 rounded-full focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition"
            />
          </div>
        </div>

        {/* Cart */}
        <Link
          to="/cart"
          className="relative p-2 text-gray-600 hover:text-gray-900 shrink-0 ml-auto md:ml-0"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="9" cy="21" r="1" />
            <circle cx="20" cy="21" r="1" />
            <path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          {cartCount > 0 && (
            <span className="absolute top-0.5 right-0.5 w-4 h-4 grid place-items-center rounded-full bg-indigo-600 text-white text-[10px] font-medium">
              {cartCount > 9 ? "9+" : cartCount}
            </span>
          )}
        </Link>

        {/* Search toggle (mobile + tablet-narrow) */}
        <button
          onClick={() => setSearchOpen((v) => !v)}
          className="md:hidden p-2 text-gray-600 shrink-0"
          aria-label="Toggle search"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="7" />
            <path d="M21 21l-4.3-4.3" strokeLinecap="round" />
          </svg>
        </button>

        {/* Mobile/tablet menu button (shown until lg, since nav links hide until lg) */}
        <button
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden p-2 text-gray-600 shrink-0"
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
            </svg>
          ) : (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 6h16M4 12h16M4 18h16" strokeLinecap="round" />
            </svg>
          )}
        </button>
      </nav>

      {/* Mobile search bar (below md only, since md+ has inline search) */}
      {searchOpen && (
        <div className="md:hidden px-3 sm:px-4 pb-3">
          <div className="relative">
            <svg
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
              width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="M21 21l-4.3-4.3" strokeLinecap="round" />
            </svg>
            <input
              type="text"
              placeholder="Search products…"
              autoFocus
              className="w-full pl-9 pr-3 py-2 text-sm bg-gray-100 rounded-full focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        </div>
      )}

      {/* Mobile/tablet nav links panel (shown until lg) */}
      <div
        className={`lg:hidden overflow-hidden transition-[max-height] duration-300 ease-in-out ${open ? "max-h-64" : "max-h-0"
          }`}
      >
        <div className="border-t border-gray-200 px-3 sm:px-4 py-3 flex flex-col gap-4">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `text-sm font-medium ${isActive ? "text-indigo-600" : "text-gray-600"}`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>
      </div>
    </header>
  );
}