import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, Search, X } from "lucide-react";
import { navbarText } from "../constants/text";
import { routes } from "../constants/routes";

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinkStyle =
    "rounded-full px-4 py-2 text-sm text-gray-700 transition-all duration-300 hover:bg-[#f3eee8] hover:text-black";

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-[#faf8f6]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        {/* Logo & Brand Name */}
        <Link
          to={routes.HOME}
          className="flex shrink-0 items-center gap-2"
          onClick={() => setIsMenuOpen(false)}
        >
          <img
            src="/images/Logo.png"
            alt="Salon Logo"
            className="h-9 w-9 rounded-xl object-contain"
          />
          <span className="font-serif text-xl font-bold text-[#542047] sm:text-2xl">
            {navbarText.logo}
          </span>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden items-center gap-2 lg:flex">
          <Link to={routes.SALONS} className={navLinkStyle}>
            {navbarText.salons}
          </Link>
          <Link to={routes.BEAUTY_PARLOURS} className={navLinkStyle}>
            {navbarText.beautyParlours}
          </Link>
          <Link to={routes.SPAS} className={navLinkStyle}>
            {navbarText.spas}
          </Link>
          <Link to={routes.FREELANCE} className={navLinkStyle}>
            {navbarText.freelance}
          </Link>
        </nav>

        {/* Desktop Right Actions */}
        <div className="hidden items-center gap-3 md:flex">
          <button
            type="button"
            aria-label="Search"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-300 bg-white text-gray-500 transition-all duration-300 hover:bg-[#f3eee8]"
          >
            <Search size={18} strokeWidth={2} color="#542047" />
          </button>
          <button
            type="button"
            className="rounded-full border border-[#542047] bg-white px-4 py-1.5 text-sm font-medium text-[#542047] transition-colors hover:bg-[#fbeaf8]"
          >
            {navbarText.signIn}
          </button>
          <button
            type="button"
            className="rounded-full bg-[#761f60] px-4 py-1.5 text-sm font-medium text-white transition-colors hover:bg-[#4a0b3a]"
          >
            {navbarText.joinPartner}
          </button>
        </div>

        {/* Mobile Actions (Search + Menu Toggle) */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            aria-label="Search"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-300 bg-white text-gray-500 hover:bg-[#f3eee8] md:hidden"
          >
            <Search size={16} strokeWidth={2} color="#542047" />
          </button>
          <button
            type="button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-[#542047] hover:bg-[#f3eee8]"
          >
            {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Dropdown Menu */}
      {isMenuOpen && (
        <div className="border-t border-gray-200 bg-[#faf8f6] px-4 pb-5 pt-3 lg:hidden">
          <nav className="flex flex-col gap-1">
            <Link
              to={routes.SALONS}
              className={navLinkStyle}
              onClick={() => setIsMenuOpen(false)}
            >
              {navbarText.salons}
            </Link>
            <Link
              to={routes.BEAUTY_PARLOURS}
              className={navLinkStyle}
              onClick={() => setIsMenuOpen(false)}
            >
              {navbarText.beautyParlours}
            </Link>
            <Link
              to={routes.SPAS}
              className={navLinkStyle}
              onClick={() => setIsMenuOpen(false)}
            >
              {navbarText.spas}
            </Link>
            <Link
              to={routes.FREELANCE}
              className={navLinkStyle}
              onClick={() => setIsMenuOpen(false)}
            >
              {navbarText.freelance}
            </Link>
          </nav>

          {/* Show Sign in & Join buttons inside dropdown on small phones */}
          <div className="mt-4 flex flex-col gap-2 border-t border-gray-200 pt-4 md:hidden">
            <button
              type="button"
              className="w-full rounded-full border border-[#542047] bg-white px-4 py-2 text-sm font-medium text-[#542047] hover:bg-[#fbeaf8]"
            >
              {navbarText.signIn}
            </button>
            <button
              type="button"
              className="w-full rounded-full bg-[#761f60] px-4 py-2 text-sm font-medium text-white hover:bg-[#4a0b3a]"
            >
              {navbarText.joinPartner}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;