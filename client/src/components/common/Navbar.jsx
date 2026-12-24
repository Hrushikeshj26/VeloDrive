import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useTheme } from "/src/hooks/useTheme";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  const navLinkClass = ({ isActive }) =>
    isActive
      ? "text-ink font-semibold"
      : "text-ink-muted hover:text-ink transition-colors";

  return (
    <nav className="sticky px-50 top-0 z-50 w-full border-b bg-surface/90 flex items-center justify-center border-border shadow-[0_8px_24px_-6px_rgba(0,0,0,0.08)] dark:shadow-[0_10px_28px_-6px_rgba(0,0,0,0.45)] backdrop-blur transition-colors duration-200">
      <div className="flex h-18 w-full items-center justify-between px-5 lg:px-8">
        {/* Logo */}
        <Link
          to="/"
          className="text-2xl font-bold tracking-tight text-ink"
          onClick={() => setIsOpen(false)}
        >
          VeloDrive<span className="text-accent">.</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 text-base font-medium md:flex">
          <NavLink to="/" end className={navLinkClass}>
            Home
          </NavLink>
          <NavLink to="/cars" className={navLinkClass}>
            Explore Cars
          </NavLink>
          <a
            href="/how-it-works"
            className="text-ink-muted transition-colors hover:text-ink"
          >
            How It Works
          </a>
          <a
            href="/about"
            className="text-ink-muted transition-colors hover:text-ink"
          >
            About Us
          </a>
        </div>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-4 md:flex">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle color theme"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-bg text-ink transition hover:bg-surface-elevated"
          >
            {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          <Link
            to="/login"
            className="text-sm font-medium text-ink-muted transition hover:text-ink"
          >
            Login
          </Link>

          <Link
            to="/register"
            className="flex items-center gap-1.5 rounded-xl bg-accent px-4 py-2.5 text-sm font-semibold text-accent-ink transition hover:bg-accent-hover"
          >
            Get Started
            <ArrowUpRight size={16} />
          </Link>
        </div>

        {/* Mobile Actions */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle color theme"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-bg text-ink transition hover:bg-surface-elevated"
          >
            {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="p-1 text-ink"
            aria-label="Toggle navigation"
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="flex flex-col gap-4 border-t border-border bg-surface px-5 py-6 text-sm font-medium text-ink-muted md:hidden">
          <NavLink
            to="/"
            end
            onClick={() => setIsOpen(false)}
            className={navLinkClass}
          >
            Home
          </NavLink>

          <NavLink
            to="/cars"
            onClick={() => setIsOpen(false)}
            className={navLinkClass}
          >
            Explore Cars
          </NavLink>

          <a
            href="/#how-it-works"
            onClick={() => setIsOpen(false)}
            className="hover:text-ink"
          >
            How It Works
          </a>

          <a
            href="/#about"
            onClick={() => setIsOpen(false)}
            className="hover:text-ink"
          >
            About Us
          </a>

          <div className="mt-2 flex flex-col gap-3 border-t border-border pt-4">
            <Link
              to="/login"
              onClick={() => setIsOpen(false)}
              className="rounded-xl border border-border bg-bg p-3 text-center font-medium text-ink transition hover:bg-surface-elevated"
            >
              Login
            </Link>

            <Link
              to="/register"
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-center gap-1.5 rounded-xl bg-accent p-3 text-center font-semibold text-accent-ink transition hover:bg-accent-hover"
            >
              Get Started
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
