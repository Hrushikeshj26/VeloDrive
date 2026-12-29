import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  fetchCurrentSession,
  loginUser,
  logoutUser,
  registerUser,
  updateUserProfile,
} from "../services/api.js";

/**
 * AuthContext keeps track of the logged-in customer.
 *
 * The real source of truth is the HTTP-only cookie on the backend.
 * On first load we call /api/auth/me to ask: "is there a valid session?".
 * That is why refreshing the page keeps the user logged in.
 */

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    try {
      const data = await fetchCurrentSession();
      // data.user exists for customers; admins are handled separately.
      setUser(data.user || null);
    } catch {
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const login = useCallback(async (credentials) => {
    const data = await loginUser(credentials);
    setUser(data.user || null);
    return data;
  }, []);

  const register = useCallback(async (payload) => {
    const data = await registerUser(payload);
    setUser(data.user || null);
    return data;
  }, []);

  const logout = useCallback(async () => {
    try {
      await logoutUser();
    } catch {
      // Even if the network call fails, clear local UI state.
    }
    setUser(null);
  }, []);

  // Called by Settings.jsx after a successful profile update.
  const updateProfile = useCallback(async (payload) => {
    const data = await updateUserProfile(payload);
    setUser(data.user || null);
    return data;
  }, []);

  const value = useMemo(
    () => ({ user, loading, refresh, login, register, logout, updateProfile }),
    [user, loading, refresh, login, register, logout, updateProfile]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// Small custom hook so components can simply do: const { user } = useAuth();
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used inside an AuthProvider");
  }
  return context;
}
