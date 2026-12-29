import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext.jsx";

/**
 * Route guard for customer-only pages (Booking, My Bookings).
 * - While the session is being checked, show a small loading state.
 * - If not logged in, redirect to /login and remember where the user came from
 *   so Login.jsx can send them back after a successful login.
 */
export default function RequireUser({ children }) {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-bg text-sm text-ink-muted">
        Checking your session...
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  return children;
}
