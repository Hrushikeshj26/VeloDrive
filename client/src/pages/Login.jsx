import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";

const Login = () => {
  return (
    <div className="min-h-[calc(100vh-80px)] flex items-center justify-center px-5 py-12 bg-gray-50">
      <div className="w-full max-w-md bg-white border border-gray-200 rounded-2xl p-7 sm:p-10">
        {/* Header */}
        <div className="mb-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-black mb-8"
          >
            <ArrowLeft size={16} />
            Back to home
          </Link>

          <h1 className="text-3xl font-bold tracking-tight text-gray-950">
            Welcome back
          </h1>

          <p className="text-sm text-gray-500 mt-2">
            Login to continue your journey with VeloDrive.
          </p>
        </div>

        {/* Login Form */}
        <form className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email Address
            </label>

            <input
              type="email"
              placeholder="you@example.com"
              className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm outline-none focus:border-gray-500 transition"
              required
            />
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-sm font-medium text-gray-700">
                Password
              </label>

              <Link
                to="/forgot-password"
                className="text-xs font-medium text-gray-500 hover:text-black"
              >
                Forgot password?
              </Link>
            </div>

            <input
              type="password"
              placeholder="Enter your password"
              className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm outline-none focus:border-gray-500 transition"
              required
            />
          </div>

          <div className="flex items-center gap-2">
            <input type="checkbox" id="remember" className="accent-black" />

            <label htmlFor="remember" className="text-sm text-gray-500">
              Remember me
            </label>
          </div>

          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2 bg-gray-950 text-white py-3.5 rounded-lg text-sm font-medium hover:bg-gray-800 transition"
          >
            Login
            <ArrowRight size={17} />
          </button>
        </form>

        {/* Registration Link */}
        <p className="text-center text-sm text-gray-500 mt-8">
          Don't have an account?{" "}
          <Link
            to="/register"
            className="font-semibold text-gray-950 hover:underline"
          >
            Create account
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
