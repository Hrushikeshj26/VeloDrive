import { ArrowUpRight, Menu, X } from "lucide-react";
import { useState } from "react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="w-full bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-5 lg:px-8 h-20 flex items-center justify-between">
        {/* Logo */}
        <a href="/" className="text-2xl font-bold tracking-tight text-gray-950">
          VeloDrive<span className="text-gray-400">.</span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-9 text-sm font-medium text-gray-500">
          <a href="/" className="text-gray-950">
            Home
          </a>
          <a href="/cars" className="hover:text-black transition-colors">
            Explore Cars
          </a>
          <a
            href="#how-it-works"
            className="hover:text-black transition-colors"
          >
            How It Works
          </a>
          <a href="#about" className="hover:text-black transition-colors">
            About Us
          </a>
        </div>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-6">
          <a
            href="/login"
            className="text-sm font-medium text-gray-700 hover:text-black transition"
          >
            Login
          </a>

          <a
            href="/register"
            className="flex items-center gap-2 bg-gray-950 text-white px-5 py-3 rounded-lg text-sm font-medium hover:bg-gray-800 transition"
          >
            Get Started
            <ArrowUpRight size={16} />
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-gray-900"
          aria-label="Toggle navigation"
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden border-t border-gray-100 px-5 py-6 flex flex-col gap-5 text-sm font-medium text-gray-600">
          <a href="/" onClick={() => setIsOpen(false)}>
            Home
          </a>

          <a href="/cars" onClick={() => setIsOpen(false)}>
            Explore Cars
          </a>

          <a href="#how-it-works" onClick={() => setIsOpen(false)}>
            How It Works
          </a>

          <a href="#about" onClick={() => setIsOpen(false)}>
            About Us
          </a>

          <a href="/login" onClick={() => setIsOpen(false)}>
            Login
          </a>

          <a
            href="/register"
            onClick={() => setIsOpen(false)}
            className="bg-gray-950 text-white p-3 rounded-lg text-center hover:bg-gray-800 transition"
          >
            Get Started
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
