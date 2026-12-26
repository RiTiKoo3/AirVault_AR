import { useState } from "react";

const Header = ({ logo = "AirVault", links = [] }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-slate-900 text-white">

      <div className="max-w-7xl mx-auto px-5 py-4
                      flex justify-between items-center">

        <a href="/" className="text-2xl font-bold">
          {logo}
        </a>

        {/* Desktop navigation */}
        <nav className="hidden md:flex gap-6">
          {links.map((link) => (
            <a
              key={link.path}
              href={link.path}
              className="hover:text-blue-400"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          className="md:hidden text-2xl"
          aria-label="Toggle navigation"
          aria-expanded={isOpen}
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? "✕" : "☰"}
        </button>

      </div>

      {/* Mobile navigation */}
      {isOpen && (
        <nav className="md:hidden flex flex-col gap-4 px-5 pb-4">
          {links.map((link) => (
            <a
              key={link.path}
              href={link.path}
              onClick={() => setIsOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}

    </header>
  );
};

export default Header;