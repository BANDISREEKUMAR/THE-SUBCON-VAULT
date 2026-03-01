import { useState } from "react";
import { Link } from "react-router-dom";
import logo from "../assets/logos/logo.png";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-gradient-to-r from-black via-gray-900 to-black backdrop-blur-md shadow-lg relative">
      <div className="flex items-center justify-between px-4 md:px-10 py-3">
        {/* Logo Section */}
        <div className="flex-shrink-0">
          <img
            src={logo}
            alt="The Subcon Vault"
            className="h-[55px] md:h-[75px] w-auto object-contain drop-shadow-[0_0_10px_rgba(255,215,0,0.3)]"
          />
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-10 text-sm tracking-widest uppercase font-semibold text-gray-200">
          <NavItem to="/" label="Home" />
          <NavItem to="/books" label="Books" />
          <NavItem to="/upcoming" label="Upcoming" />
          <NavItem to="/about" label="About Author" />
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-3xl text-yellow-400 focus:outline-none"
        >
          ☰
        </button>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="md:hidden flex flex-col items-center gap-6 py-6 bg-black/95 text-gray-200 text-lg tracking-wide border-t border-yellow-700/30">
          <NavItem
            to="/"
            label="Home"
            mobile
            onClick={() => setIsOpen(false)}
          />
          <NavItem
            to="/books"
            label="Books"
            mobile
            onClick={() => setIsOpen(false)}
          />
          <NavItem
            to="/upcoming"
            label="Upcoming"
            mobile
            onClick={() => setIsOpen(false)}
          />
          <NavItem
            to="/about"
            label="About Author"
            mobile
            onClick={() => setIsOpen(false)}
          />
        </div>
      )}
      {/** Used for bottom shade under the navbar */}
      <div
        className="absolute bottom-0 left-0 w-full h-[3px] 
                bg-gradient-to-r 
                from-transparent 
                via-yellow-400 
                to-transparent 
                blur-[0.5px]"
      ></div>
    </nav>
  );
}

/* Reusable Nav Item */
function NavItem({ to, label, mobile, onClick }) {
  return (
    <Link
      to={to}
      onClick={onClick}
      className={`relative group hover:text-yellow-400 transition duration-200 ${
        mobile ? "text-lg" : ""
      }`}
    >
      {label}

      {/* Elegant underline animation */}
      <span
        className="
      absolute left-0 -bottom-1 h-[2px] w-0 bg-yellow-400
      transition-all duration-300
      group-hover:w-full
    "
      ></span>
    </Link>
  );
}
