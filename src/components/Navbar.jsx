import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";
import siteConfig from "../config/siteConfig";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "For Business Owners", to: "/business-owners" },
  { label: "For Partners", to: "/partners" },
  { label: "About", to: "/#about" },
  { label: "Contact", to: "/contact" },
];

const baseLink =
  "rounded-full px-4 py-2 text-sm font-semibold transition-colors";

// NavLink gives us "isActive" so the current page is highlighted
const navLinkClass = ({ isActive }) =>
  `${baseLink} ${isActive ? "bg-mint text-brand" : "text-navy hover:bg-mint"}`;

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const closeMenu = () => setOpen(false);

  const renderLink = (item, extraClass = "") =>
    item.to.includes("#") ? (
      // Plain Link for "About" so it doesn't light up together with Home
      <Link
        key={item.label}
        to={item.to}
        onClick={closeMenu}
        className={`${baseLink} text-navy hover:bg-mint ${extraClass}`}
      >
        {item.label}
      </Link>
    ) : (
      <NavLink
        key={item.label}
        to={item.to}
        end
        onClick={closeMenu}
        className={(state) => `${navLinkClass(state)} ${extraClass}`}
      >
        {item.label}
      </NavLink>
    );

  return (
    <header className="sticky top-0 z-50 border-b-4 border-gold bg-white shadow-sm">
      <nav
        className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8"
        aria-label="Main navigation"
      >
        <Link to="/" onClick={closeMenu} aria-label={`${siteConfig.brandName} home`}>
          <img
            src={siteConfig.logo}
            alt={`${siteConfig.brandName} logo`}
            className="h-10 w-auto sm:h-12"
          />
        </Link>

        {/* Desktop menu */}
        <div className="hidden items-center gap-1 lg:flex">
          {navLinks.map((item) => renderLink(item))}
          <Link
            to="/contact"
            className="ml-3 rounded-full bg-brand px-6 py-2.5 text-sm font-bold text-white shadow transition hover:bg-forest active:scale-95"
          >
            Get in Touch
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="rounded-lg p-2 text-navy hover:bg-mint lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </nav>

      {/* Mobile menu panel */}
      {open && (
        <div className="border-t border-mint bg-white px-4 pb-5 pt-3 lg:hidden">
          <div className="flex flex-col gap-1">
            {navLinks.map((item) => renderLink(item, "block py-3 text-base"))}
            <Link
              to="/contact"
              onClick={closeMenu}
              className="mt-3 rounded-full bg-brand px-6 py-3 text-center font-bold text-white hover:bg-forest"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}