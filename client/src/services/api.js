const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

async function request(path, options = {}) {
  const res = await fetch(`${API_URL}${path}`, {
    credentials: "include",
    ...options,
    headers: {
      ...(options.body ? { "Content-Type": "application/json" } : {}),
      ...options.headers,
    },
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.message || `Request failed (${res.status})`);
  }
  return data;
}

// Cars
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

// Auth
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

export const fetchCurrentSession = () => request("/api/auth/me");

export const logoutUser = () =>
  request("/api/auth/logout", {
    method: "POST",
  });

// Enquiries
export const createEnquiry = (payload) =>
  request("/api/enquiries", {
    method: "POST",
    body: JSON.stringify(payload),
  });

export const fetchMyEnquiries = () => request("/api/enquiries/mine");

export const fetchAllEnquiries = (status) => {
  const query = status && status !== "all" ? `?status=${encodeURIComponent(status)}` : "";
  return request(`/api/enquiries${query}`);
};

export const updateEnquiryStatus = (id, payload) =>
  request(`/api/enquiries/${id}/status`, {
    method: "PATCH",
    body: JSON.stringify(payload),
  });
