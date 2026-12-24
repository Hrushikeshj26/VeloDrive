import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ArrowLeft, ArrowRight, Eye, EyeOff, ShieldCheck } from "lucide-react";
import { loginAdmin } from "../../services/api.js";

const AdminLogin = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const redirectTo = location.state?.from?.pathname || "/admin";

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
    <main className="flex min-h-screen items-center justify-center bg-bg px-5 py-12 text-ink transition-colors duration-200">
      <div className="w-full max-w-md rounded-3xl border border-border bg-surface p-7 shadow-sm sm:p-10">
        {/* Header */}
        <div className="mb-8">
          <Link
            to="/"
            className="mb-7 inline-flex items-center gap-2 text-sm font-medium text-ink-muted transition hover:text-ink"
          >
            <ArrowLeft size={16} />
            Back to storefront
          </Link>

          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-bg px-3 py-1 text-xs font-semibold text-accent">
            <ShieldCheck size={14} />
            Admin Portal
          </div>

          <h1 className="mt-4 text-3xl font-bold tracking-tight text-ink">
            Admin sign in
          </h1>

          <p className="mt-2 text-sm text-ink-muted">
            Authenticate with your VeloDrive operator account to manage fleet and enquiries.
          </p>
        </div>

        {/* Error Alert */}
        {error && (
          <div
            role="alert"
            className="mb-5 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-500"
          >
            {error}
          </div>
        )}

        {/* Admin Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label
              htmlFor="admin-username"
              className="mb-2 block text-sm font-medium text-ink"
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
              className="w-full rounded-xl border border-border bg-bg px-4 py-3 text-sm text-ink placeholder:text-ink-subtle outline-none transition focus:border-accent focus:ring-2 focus:ring-ring-accent/30"
              required
            />
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="mb-2 block text-sm font-medium text-ink"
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
                className="w-full rounded-xl border border-border bg-bg py-3 pr-11 pl-4 text-sm text-ink placeholder:text-ink-subtle outline-none transition focus:border-accent focus:ring-2 focus:ring-ring-accent/30"
                required
              />

              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute top-1/2 right-3 -translate-y-1/2 rounded-lg p-1 text-ink-subtle transition hover:text-ink"
              >
                {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-accent py-3.5 text-sm font-semibold text-accent-ink transition hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Verifying..." : "Sign in to Admin"}
            <ArrowRight size={17} />
          </button>
        </form>

        <p className="mt-8 text-center text-xs text-ink-subtle">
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
