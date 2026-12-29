import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  ArrowUpRight,
  CalendarCheck,
  ChevronDown,
  LogOut,
  Menu,
  Moon,
  Settings,
  Sun,
  X,
} from "lucide-react";
import toast from "react-hot-toast";
import { useTheme } from "../../hooks/useTheme";
import { useAuth } from "../../context/AuthContext.jsx";

const NAV_LINKS = [
  { to: "/", label: "Home", end: true },
  { to: "/cars", label: "Explore Cars" },
  { to: "/contact", label: "Contact" },
  { to: "/about", label: "About Us" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef(null);
  const { theme, toggleTheme } = useTheme();
  const { user, loading, logout } = useAuth();
  const navigate = useNavigate();

  // Blueprint navigation: a single underline marks the current page.
  const navLinkClass = ({ isActive }) =>
    `border-b-2 px-2.5 py-1 text-[15px] font-medium transition-colors ${
      isActive
        ? "border-accent text-ink"
        : "border-transparent text-ink-muted hover:border-border hover:text-ink"
    }`;

  const handleLogout = async () => {
    setIsMenuOpen(false);
    setIsOpen(false);
    await logout();
    toast.success("Logged out successfully");
    navigate("/");
  };

  const closeMenu = () => setIsOpen(false);

  // Close the desktop user dropdown when clicking anywhere outside it.
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const firstName = user?.name?.split(" ")[0] || "Account";
  const initials =
    user?.name
      ?.trim()
      .split(/\s+/)
      .map((part) => part[0])
      .slice(0, 2)
      .join("")
      .toUpperCase() || "U";

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-surface/90 backdrop-blur-md transition-colors duration-200">
      <nav className="mx-4 flex h-20 w-auto items-center justify-between gap-4 px-5 sm:mx-8 sm:px-8 lg:mx-50">
        {/* Logo */}
        <Link
          to="/"
          className="shrink-0 text-2xl font-extrabold tracking-tight text-ink sm:text-[26px]"
          onClick={closeMenu}
        >
          VeloDrive<span className="text-accent">.</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={navLinkClass}
            >
              {link.label}
            </NavLink>
          ))}
        </div>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-2.5 md:flex">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle color theme"
            className="flex h-10 w-10 items-center justify-center rounded-md border border-border bg-bg text-ink transition hover:border-accent/50 hover:text-accent"
          >
            {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
          </button>

          {loading ? (
            <div className="h-10 w-28 animate-pulse rounded-md bg-surface-elevated" />
          ) : user ? (
            <div className="relative" ref={menuRef}>
              <button
                type="button"
                onClick={() => setIsMenuOpen((prev) => !prev)}
                aria-expanded={isMenuOpen}
                aria-haspopup="menu"
                className="flex items-center gap-2.5 rounded-md border border-border bg-bg py-1.5 pr-3 pl-1.5 transition hover:border-accent/50"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-sm bg-accent font-mono text-[11px] font-semibold text-accent-ink">
                  {initials}
                </span>
                <span className="max-w-28 truncate text-[15px] font-semibold text-ink">
                  {firstName}
                </span>
                <ChevronDown
                  size={16}
                  className={`text-ink-muted transition-transform ${
                    isMenuOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {isMenuOpen && (
                <div
                  role="menu"
                  className="absolute right-0 mt-2 w-60 border border-border bg-surface p-1.5 shadow-lg"
                >
                  <div className="border-b border-border px-3 py-2.5">
                    <p className="truncate text-sm font-semibold text-ink">
                      {user.name}
                    </p>
                    <p className="truncate font-mono text-[11px] text-ink-subtle">
                      {user.email}
                    </p>
                  </div>

                  <Link
                    to="/my-bookings"
                    role="menuitem"
                    onClick={() => setIsMenuOpen(false)}
                    className="mt-1 flex items-center gap-2.5 rounded-sm px-3 py-2.5 text-[15px] font-medium text-ink-muted transition hover:bg-bg hover:text-ink"
                  >
                    <CalendarCheck size={17} />
                    My Bookings
                  </Link>

                  <Link
                    to="/settings"
                    role="menuitem"
                    onClick={() => setIsMenuOpen(false)}
                    className="flex items-center gap-2.5 rounded-sm px-3 py-2.5 text-[15px] font-medium text-ink-muted transition hover:bg-bg hover:text-ink"
                  >
                    <Settings size={17} />
                    Settings
                  </Link>

                  <button
                    type="button"
                    role="menuitem"
                    onClick={handleLogout}
                    className="flex w-full items-center gap-2.5 rounded-sm px-3 py-2.5 text-left text-[15px] font-medium text-red-500 transition hover:bg-red-500/10"
                  >
                    <LogOut size={17} />
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link
                to="/login"
                className="rounded-md px-4 py-2.5 text-[15px] font-semibold text-ink-muted transition hover:bg-bg hover:text-ink"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="flex items-center gap-1.5 rounded-md border border-accent bg-accent px-4 py-2.5 text-[15px] font-semibold text-accent-ink transition hover:border-accent-hover hover:bg-accent-hover"
              >
                Get Started
                <ArrowUpRight size={17} />
              </Link>
            </>
          )}
        </div>

        {/* Mobile Actions */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle color theme"
            className="flex h-10 w-10 items-center justify-center rounded-md border border-border bg-bg text-ink transition hover:border-accent/50"
          >
            {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
          </button>

          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            className="flex h-10 w-10 items-center justify-center rounded-md border border-border bg-bg text-ink transition hover:border-accent/50"
            aria-label="Toggle navigation"
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="absolute top-full left-0 max-h-[calc(100vh-5rem)] w-full overflow-y-auto border-b border-border bg-surface shadow-lg md:hidden">
          <div className="mx-4 flex w-auto flex-col gap-1 px-5 py-4 sm:mx-8 sm:px-8">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                onClick={closeMenu}
                className={({ isActive }) =>
                  `border-l-2 px-4 py-3 text-base font-medium transition-colors ${
                    isActive
                      ? "border-accent bg-accent/5 text-accent"
                      : "border-transparent text-ink-muted hover:border-border hover:bg-bg hover:text-ink"
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}

            <div className="mt-3 flex flex-col gap-2.5 border-t border-border pt-4">
              {loading ? (
                <div className="h-12 w-full animate-pulse rounded-md bg-surface-elevated" />
              ) : user ? (
                <>
                  <div className="flex items-center gap-3 border border-border bg-bg p-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-accent font-mono text-sm font-semibold text-accent-ink">
                      {initials}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-ink">
                        {user.name}
                      </p>
                      <p className="truncate font-mono text-[11px] text-ink-subtle">
                        {user.email}
                      </p>
                    </div>
                  </div>

                  <Link
                    to="/my-bookings"
                    onClick={closeMenu}
                    className="flex items-center gap-2.5 rounded-md border border-border bg-bg px-4 py-3 text-base font-medium text-ink transition hover:border-accent/50"
                  >
                    <CalendarCheck size={18} className="text-accent" />
                    My Bookings
                  </Link>

                  <Link
                    to="/settings"
                    onClick={closeMenu}
                    className="flex items-center gap-2.5 rounded-md border border-border bg-bg px-4 py-3 text-base font-medium text-ink transition hover:border-accent/50"
                  >
                    <Settings size={18} className="text-accent" />
                    Settings
                  </Link>

                  <button
                    type="button"
                    onClick={handleLogout}
                    className="flex items-center justify-center gap-2 rounded-md border border-accent bg-accent px-4 py-3 text-base font-semibold text-accent-ink transition hover:bg-accent-hover"
                  >
                    <LogOut size={18} />
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    onClick={closeMenu}
                    className="rounded-md border border-border bg-bg px-4 py-3 text-center text-base font-medium text-ink transition hover:border-accent/50"
                  >
                    Login
                  </Link>
                  <Link
                    to="/register"
                    onClick={closeMenu}
                    className="flex items-center justify-center gap-1.5 rounded-md border border-accent bg-accent px-4 py-3 text-center text-base font-semibold text-accent-ink transition hover:bg-accent-hover"
                  >
                    Get Started
                    <ArrowUpRight size={18} />
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
