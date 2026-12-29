import { useEffect, useState } from "react";
import {
  Link,
  NavLink,
  Navigate,
  Outlet,
  useLocation,
  useNavigate,
} from "react-router-dom";
import {
  Car,
  ClipboardList,
  LayoutDashboard,
  Loader2,
  LogOut,
  Moon,
  PlusCircle,
  Sun,
} from "lucide-react";
import { fetchCurrentSession, logoutUser } from "../services/api.js";
import { useTheme } from "../hooks/useTheme";

/**
 * Admin route guard + layout.
 *
 * The backend is the real security boundary (all admin APIs use requireAdmin).
 * This layout simply asks /api/auth/me who is logged in and blocks the admin
 * screens in the UI if the session is not an admin session.
 */

const ADMIN_LINKS = [
  { to: "/admin", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/admin/cars", label: "Manage Cars", icon: Car },
  { to: "/admin/add-car", label: "Add Car", icon: PlusCircle },
  { to: "/admin/enquiries", label: "Enquiries", icon: ClipboardList },
];

export default function AdminLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();
  const [status, setStatus] = useState("checking"); // "checking" | "ok" | "denied"

  useEffect(() => {
    let active = true;

    fetchCurrentSession()
      .then((data) => {
        if (!active) return;
        const role = data.admin?.role || data.user?.role || data.role;
        setStatus(role === "admin" ? "ok" : "denied");
      })
      .catch(() => {
        if (active) setStatus("denied");
      });

    return () => {
      active = false;
    };
  }, []);

  const handleLogout = async () => {
    try {
      await logoutUser();
    } catch {
      // Even if network fails, still leave the admin UI.
    }
    localStorage.removeItem("velodrive-user");
    navigate("/admin/login", { replace: true });
  };

  if (status === "checking") {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-3 bg-bg text-base text-ink-muted bp-grid">
        <Loader2 size={24} className="animate-spin text-accent" />
        <span className="font-mono text-[11px] uppercase tracking-wider">
          Verifying admin session...
        </span>
      </div>
    );
  }

  if (status === "denied") {
    return <Navigate to="/admin/login" replace state={{ from: location }} />;
  }

  return (
    <div className="min-h-screen bg-bg text-ink md:flex">
      <aside className="flex w-full flex-col justify-between gap-5 border-b border-border bg-surface px-5 py-4 md:sticky md:top-0 md:h-screen md:w-72 md:shrink-0 md:gap-0 md:overflow-y-auto md:border-r md:border-b-0 md:p-6">
        <div>
          <Link
            to="/admin"
            className="inline-flex flex-wrap items-center text-2xl font-extrabold tracking-tight text-ink"
          >
            VeloDrive<span className="text-accent">.</span>
            <span className="ml-2 rounded-sm border border-border bg-bg px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-accent">
              Admin
            </span>
          </Link>

          <p className="mt-2 hidden font-mono text-[10px] uppercase tracking-[0.16em] text-ink-subtle md:block">
            Fleet & booking console
          </p>

          <nav className="mt-4 flex gap-2 overflow-x-auto pb-1 md:mt-7 md:flex-col md:overflow-visible md:pb-0">
            {ADMIN_LINKS.map(({ to, label, icon: Icon, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={({ isActive }) =>
                  `flex shrink-0 items-center gap-3 rounded-md border px-4 py-3 text-base font-medium transition ${
                    isActive
                      ? "border-accent bg-accent text-accent-ink"
                      : "border-transparent text-ink-muted hover:border-border hover:bg-bg hover:text-ink"
                  }`
                }
              >
                <Icon size={18} />
                {label}
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="flex flex-wrap gap-2 md:mt-8 md:flex-col md:border-t md:border-border md:pt-5">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle color theme"
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-md border border-border px-3.5 py-2.5 text-sm font-medium text-ink-muted transition hover:border-accent/50 hover:bg-bg hover:text-ink md:flex-none md:justify-start"
          >
            {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
            {theme === "dark" ? "Light mode" : "Dark mode"}
          </button>

          <Link
            to="/"
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-md border border-border px-3.5 py-2.5 text-sm font-medium text-ink-muted transition hover:border-accent/50 hover:bg-bg hover:text-ink md:flex-none md:justify-start"
          >
            Back to storefront
          </Link>

          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-md border border-border px-3.5 py-2.5 text-sm font-medium text-ink-muted transition hover:border-red-500/30 hover:bg-red-500/10 hover:text-red-500 md:flex-none md:justify-start"
          >
            <LogOut size={16} />
            Sign out
          </button>
        </div>
      </aside>

      <div className="min-w-0 flex-1">
        <Outlet />
      </div>
    </div>
  );
}
