const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export async function fetchCars() {
  const res = await fetch(`${API_URL}/api/cars`, {
    credentials: "include",
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Failed to fetch cars");
  return data;
}

export async function loginAdmin(credentials) {
  const res = await fetch(`${API_URL}/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify(credentials),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Login failed");
  return data;
}

export async function createCar(carData) {
  const res = await fetch(`${API_URL}/api/cars`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify(carData),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Failed to create car");
  return data;
}
