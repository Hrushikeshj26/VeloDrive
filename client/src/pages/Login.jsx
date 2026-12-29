import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ArrowLeft, ArrowRight, Eye, EyeOff } from "lucide-react";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext.jsx";
import { CornerMarks, Eyebrow } from "../components/common/Blueprint.jsx";

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // If the user was redirected here from a protected page (e.g. /booking/123),
  // send them back there after login. Otherwise go to home.
  const from = location.state?.from;
  const redirectTo = from ? `${from.pathname}${from.search || ""}` : "/";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await login({ email: email.trim(), password });
      toast.success("Welcome back!");
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setError(err.message || "Unable to reach the server. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="relative flex min-h-[calc(100vh-80px)] items-center justify-center bg-bg px-5 py-12 text-ink bp-grid transition-colors duration-200">
      <div className="relative w-full max-w-md border border-border bg-surface p-7 shadow-sm sm:p-10">
        <CornerMarks />

        {/* Header */}
        <div className="mb-8 border-b border-border pb-7">
          <Link
            to="/"
            className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-ink-muted transition hover:text-ink"
          >
            <ArrowLeft size={16} />
            Back to home
          </Link>

          <Eyebrow>Customer Sign In</Eyebrow>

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
            className="mb-5 rounded-md border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-500"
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
              className="w-full rounded-md border border-border bg-bg px-4 py-3 text-sm text-ink placeholder:text-ink-subtle outline-none transition focus:border-accent focus:ring-2 focus:ring-ring-accent/30"
              required
            />
          </div>

          <div>
            <label
              htmlFor="login-password"
              className="mb-2 block text-sm font-medium text-ink"
            >
              Password
            </label>

            <div className="relative">
              <input
                id="login-password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full rounded-md border border-border bg-bg py-3 pr-11 pl-4 text-sm text-ink placeholder:text-ink-subtle outline-none transition focus:border-accent focus:ring-2 focus:ring-ring-accent/30"
                required
              />

              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute top-1/2 right-3 -translate-y-1/2 rounded-sm p-1 text-ink-subtle transition hover:text-ink"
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
                className="h-4 w-4 rounded-sm border-border accent-accent"
              />
              Remember me
            </label>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-md border border-accent bg-accent py-3.5 text-sm font-semibold text-accent-ink transition hover:border-accent-hover hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Signing in..." : "Login"}
            <ArrowRight size={17} />
          </button>
        </form>

        {/* Registration Link */}
        <p className="mt-8 border-t border-border pt-6 text-center text-sm text-ink-muted">
          Don&apos;t have an account?{" "}
          <Link
            to="/register"
            state={{ from }}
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
