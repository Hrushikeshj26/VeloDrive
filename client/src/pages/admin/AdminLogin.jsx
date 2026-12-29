import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ArrowLeft, ArrowRight, Eye, EyeOff, ShieldCheck } from "lucide-react";
import toast from "react-hot-toast";
import { fetchCurrentSession, loginAdmin } from "../../services/api.js";
import { CornerMarks } from "../../components/common/Blueprint.jsx";

const AdminLogin = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const redirectTo = location.state?.from?.pathname || "/admin";

  // If an admin is already logged in, skip the login form.
  useEffect(() => {
    let active = true;
    fetchCurrentSession()
      .then((data) => {
        if (!active) return;
        const role = data.admin?.role || data.user?.role || data.role;
        if (role === "admin") {
          navigate("/admin", { replace: true });
        }
      })
      .catch(() => {
        // Not logged in — stay on the login page.
      });
    return () => {
      active = false;
    };
  }, [navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const data = await loginAdmin({
        username: username.trim(),
        password,
      });

      const role = data.admin?.role || data.role;
      if (role && role !== "admin") {
        throw new Error("Admin privileges are required to access this portal.");
      }

      toast.success("Welcome to the admin console");
      navigate(redirectTo.startsWith("/admin") ? redirectTo : "/admin", {
        replace: true,
      });
    } catch (err) {
      setError(err.message || "Unable to sign in. Check your admin credentials.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-bg px-5 py-12 text-ink bp-grid transition-colors duration-200">
      <div className="relative w-full max-w-md border border-border bg-surface p-7 shadow-xl shadow-black/[0.04] sm:p-10">
        <CornerMarks />

        {/* Header */}
        <div className="mb-8 border-b border-border pb-7">
          <Link
            to="/"
            className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-ink-muted transition hover:text-ink"
          >
            <ArrowLeft size={17} />
            Back to storefront
          </Link>

          <div className="inline-flex items-center gap-2 rounded-md border border-border bg-bg px-3 py-1.5 font-mono text-[11px] font-medium uppercase tracking-wider text-accent">
            <ShieldCheck size={15} />
            Admin Portal
          </div>

          <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            Admin sign in
          </h1>

          <p className="mt-2.5 text-base leading-6 text-ink-muted">
            Authenticate with your VeloDrive operator account to manage fleet
            and enquiries.
          </p>
        </div>

        {/* Error Alert */}
        {error && (
          <div
            role="alert"
            className="mb-5 rounded-md border border-red-500/30 bg-red-500/10 px-4 py-3.5 text-base text-red-500"
          >
            {error}
          </div>
        )}

        {/* Admin Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label
              htmlFor="admin-username"
              className="mb-2 block text-base font-medium text-ink"
            >
              Username
            </label>

            <input
              id="admin-username"
              type="text"
              autoComplete="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="admin"
              className="w-full rounded-md border border-border bg-bg px-4 py-3.5 text-base text-ink placeholder:text-ink-subtle outline-none transition focus:border-accent focus:ring-2 focus:ring-ring-accent/30"
              required
            />
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="mb-2 block text-base font-medium text-ink"
            >
              Password
            </label>

            <div className="relative">
              <input
                id="admin-password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter admin password"
                className="w-full rounded-md border border-border bg-bg py-3.5 pr-12 pl-4 text-base text-ink placeholder:text-ink-subtle outline-none transition focus:border-accent focus:ring-2 focus:ring-ring-accent/30"
                required
              />

              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute top-1/2 right-3.5 -translate-y-1/2 rounded-sm p-1.5 text-ink-subtle transition hover:text-ink"
              >
                {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-md border border-accent bg-accent py-4 text-base font-semibold text-accent-ink transition hover:border-accent-hover hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Verifying..." : "Sign in to Admin"}
            <ArrowRight size={18} />
          </button>
        </form>

        <p className="mt-8 border-t border-border pt-6 text-center text-sm text-ink-subtle">
          Customer account?{" "}
          <Link
            to="/login"
            className="font-semibold text-ink-muted transition hover:text-accent"
          >
            Go to user login
          </Link>
        </p>
      </div>
    </main>
  );
};

export default AdminLogin;
