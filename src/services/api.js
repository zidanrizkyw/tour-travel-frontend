export const API_BASE_URL = "http://localhost:5000"; // ganti sesuai server backend

export async function fetchAPI(endpoint, options = {}) {
  const res = await fetch(`${API_BASE_URL}${endpoint}`, {
    headers: { "Content-Type": "application/json" },
    ...options
  });
  return res.json();
}
