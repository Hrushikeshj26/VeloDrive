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
  LogOut,
  Moon,
  PlusCircle,
  Sun,
} from "lucide-react";
import { fetchCurrentSession, logoutUser } from "../services/api.js";
import { useTheme } from "../hooks/useTheme";

const DEMO_ADMIN_UNLOCKED = true; // Flip to false when wiring /api/auth/me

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
  const [status, setStatus] = useState(DEMO_ADMIN_UNLOCKED ? "ok" : "checking");

  useEffect(() => {
    if (DEMO_ADMIN_UNLOCKED) return;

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
      // Ignore network errors on logout and still clear local state
    }
    localStorage.removeItem("velodrive-user");
    navigate("/", { replace: true });
  };

  if (status === "checking") {
    return (
      <div className="flex min-h-screen items-center justify-center bg-bg text-sm text-ink-muted">
        Verifying admin session...
      </div>
    );
  }

  if (status === "denied") {
    return <Navigate to="/admin/login" replace state={{ from: location }} />;
  }

  return (
    <div className="min-h-screen bg-bg text-ink md:flex">
      <aside className="flex w-full flex-col justify-between border-b border-border bg-surface p-5 md:w-64 md:border-r md:border-b-0">
        <div>
          <Link to="/admin" className="text-xl font-bold tracking-tight">
            VeloDrive<span className="text-accent">.</span>
            <span className="ml-2 rounded-md bg-accent/15 px-2 py-0.5 text-xs font-semibold text-accent">
              Admin
            </span>
          </Link>

          <nav className="mt-6 flex gap-2 overflow-x-auto md:flex-col">
            {ADMIN_LINKS.map(({ to, label, icon: Icon, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={({ isActive }) =>
                  `flex shrink-0 items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                    isActive
                      ? "bg-accent text-accent-ink"
                      : "text-ink-muted hover:bg-surface-elevated hover:text-ink"
                  }`
                }
              >
                <Icon size={16} />
                {label}
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="mt-6 flex flex-col gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle color theme"
            className="flex items-center gap-2 rounded-xl border border-border px-3.5 py-2 text-xs font-medium text-ink-muted transition hover:bg-surface-elevated hover:text-ink"
          >
            {theme === "dark" ? <Sun size={14} /> : <Moon size={14} />}
            {theme === "dark" ? "Light mode" : "Dark mode"}
          </button>

          <Link
            to="/"
            className="flex items-center gap-2 rounded-xl border border-border px-3.5 py-2 text-xs font-medium text-ink-muted transition hover:bg-surface-elevated hover:text-ink"
          >
            Back to storefront
          </Link>

          <button
            type="button"
            onClick={handleLogout}
            className="flex items-center gap-2 rounded-xl border border-border px-3.5 py-2 text-xs font-medium text-ink-muted transition hover:bg-surface-elevated hover:text-ink"
          >
            <LogOut size={14} />
            Sign out
          </button>
        </div>
      </aside>

      <div className="flex-1">
        <Outlet />
      </div>
    </div>
  );
}
