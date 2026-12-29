/**
 * Central API helper.
 * Every backend request goes through `request()` so:
 * - the base URL is read from VITE_API_URL (default http://localhost:5000)
 * - cookies are always sent (`credentials: "include"`) so JWT auth works
 * - backend errors are converted into normal JS Errors with a message
 */

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

async function request(path, options = {}) {
  let res;

  try {
    res = await fetch(`${API_URL}${path}`, {
      credentials: "include", // send/receive the auth cookie
      ...options,
      headers: {
        // Only set JSON content-type when there is a request body
        ...(options.body ? { "Content-Type": "application/json" } : {}),
        ...options.headers,
      },
    });
  } catch {
    // Network error (backend not running, CORS blocked, offline, etc.)
    throw new Error("Unable to reach the server. Make sure the backend is running.");
  }

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new Error(data.message || `Request failed (${res.status})`);
  }

  return data;
}

// ---------- Cars ----------
export const fetchCars = () => request("/api/cars");

export const fetchCarById = (id) => request(`/api/cars/${id}`);

export const createCar = (carData) =>
  request("/api/cars", {
    method: "POST",
    body: JSON.stringify(carData),
  });

export const updateCar = (id, carData) =>
  request(`/api/cars/${id}`, {
    method: "PATCH",
    body: JSON.stringify(carData),
  });

export const deleteCar = (id) =>
  request(`/api/cars/${id}`, {
    method: "DELETE",
  });

// ---------- Auth ----------
export const registerUser = (payload) =>
  request("/api/auth/register", {
    method: "POST",
    body: JSON.stringify(payload),
  });

export const loginUser = (credentials) =>
  request("/api/auth/login", {
    method: "POST",
    body: JSON.stringify(credentials),
  });

export const loginAdmin = (credentials) =>
  request("/api/auth/admin/login", {
    method: "POST",
    body: JSON.stringify(credentials),
  });

// Returns { user } for customers or { admin } for admins (or 401 if logged out)
export const fetchCurrentSession = () => request("/api/auth/me");

export const logoutUser = () =>
  request("/api/auth/logout", {
    method: "POST",
  });

// Update customer name / email / phone / notification preferences.
export const updateUserProfile = (payload) =>
  request("/api/auth/profile", {
    method: "PATCH",
    body: JSON.stringify(payload),
  });

export const changeUserPassword = (payload) =>
  request("/api/auth/password", {
    method: "PATCH",
    body: JSON.stringify(payload),
  });

// ---------- Enquiries / Bookings ----------
export const fetchMyEnquiries = () => request("/api/enquiries/mine");

export const fetchAllEnquiries = (status) => {
  const query =
    status && status !== "all" ? `?status=${encodeURIComponent(status)}` : "";
  return request(`/api/enquiries${query}`);
};

export const updateEnquiryStatus = (id, payload) =>
  request(`/api/enquiries/${id}/status`, {
    method: "PATCH",
    body: JSON.stringify(payload),
  });

// ---------- Payments (Razorpay) ----------
// Step 1: backend calculates price and creates a Razorpay order + enquiry.
export const createPaymentOrder = (payload) =>
  request("/api/payments/create-order", {
    method: "POST",
    body: JSON.stringify(payload),
  });

// Step 2: after Razorpay checkout succeeds, send signature to backend to verify.
export const verifyPayment = (payload) =>
  request("/api/payments/verify", {
    method: "POST",
    body: JSON.stringify(payload),
  });
