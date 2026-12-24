import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ArrowLeft, ArrowRight, Eye, EyeOff } from "lucide-react";
import { loginUser } from "../services/api.js";

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const redirectTo = location.state?.from?.pathname || "/";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const data = await loginUser({
        email: email.trim(),
        password,
        rememberMe,
      });

      if (rememberMe && data.user) {
        localStorage.setItem("velodrive-user", JSON.stringify(data.user));
      } else {
        localStorage.removeItem("velodrive-user");
      }

      navigate(redirectTo, { replace: true });
    } catch (err) {
      setError(err.message || "Unable to reach the server. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-[calc(100vh-80px)] items-center justify-center bg-bg px-5 py-12 text-ink transition-colors duration-200">
      <div className="w-full max-w-md rounded-3xl border border-border bg-surface p-7 shadow-sm sm:p-10">
        {/* Header */}
        <div className="mb-8">
          <Link
            to="/"
            className="mb-7 inline-flex items-center gap-2 text-sm font-medium text-ink-muted transition hover:text-ink"
          >
            <ArrowLeft size={16} />
            Back to home
          </Link>

          <p className="text-xs font-semibold uppercase tracking-wider text-accent">
            Customer Sign In
          </p>

          <h1 className="mt-1.5 text-3xl font-bold tracking-tight text-ink">
            Welcome back
          </h1>

          <p className="mt-2 text-sm text-ink-muted">
            Sign in to manage bookings and continue with VeloDrive.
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

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label
              htmlFor="login-email"
              className="mb-2 block text-sm font-medium text-ink"
            >
              Email Address
            </label>

            <input
              id="login-email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full rounded-xl border border-border bg-bg px-4 py-3 text-sm text-ink placeholder:text-ink-subtle outline-none transition focus:border-accent focus:ring-2 focus:ring-ring-accent/30"
              required
            />
          </div>

          <div>
            <div className="mb-2 flex items-center justify-between">
              <label
                htmlFor="login-password"
                className="text-sm font-medium text-ink"
              >
                Password
              </label>

              <Link
                to="/forgot-password"
                className="text-xs font-medium text-ink-muted transition hover:text-accent"
              >
                Forgot password?
              </Link>
            </div>

            <div className="relative">
              <input
                id="login-password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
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

          <div className="flex items-center justify-between gap-2">
            <label className="flex cursor-pointer items-center gap-2 text-sm text-ink-muted">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="h-4 w-4 rounded border-border accent-orange-500"
              />
              Remember me
            </label>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-accent py-3.5 text-sm font-semibold text-accent-ink transition hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Signing in..." : "Login"}
            <ArrowRight size={17} />
          </button>
        </form>

        {/* Registration Link */}
        <p className="mt-8 text-center text-sm text-ink-muted">
          Don&apos;t have an account?{" "}
          <Link
            to="/register"
            className="font-semibold text-accent transition hover:text-accent-hover"
          >
            Create account
          </Link>
        </p>
      </div>
    </main>
  );
};

export default Login;
