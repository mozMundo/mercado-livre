const API_BASE = (import.meta.env.VITE_API_BASE_URL || "").replace(/\/$/, "");

export class ApiError extends Error {
  constructor(message, status = 0, details = null) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.details = details;
  }
}

export function getToken() {
  return sessionStorage.getItem("ml_access_token");
}

export function setToken(token) {
  if (token) sessionStorage.setItem("ml_access_token", token);
  else sessionStorage.removeItem("ml_access_token");
}

export async function request(path, options = {}) {
  if (!API_BASE) throw new ApiError("A ligação ao servidor ainda não foi configurada.", 0);
  const headers = new Headers(options.headers || {});
  headers.set("Accept", "application/json");
  if (options.body && !(options.body instanceof FormData)) headers.set("Content-Type", "application/json");
  const token = getToken();
  if (token) headers.set("Authorization", `Bearer ${token}`);

  let response;
  try {
    response = await fetch(`${API_BASE}${path}`, { ...options, headers });
  } catch {
    throw new ApiError("Não foi possível contactar o servidor. Verifique a ligação e tente novamente.");
  }

  const contentType = response.headers.get("content-type") || "";
  const payload = contentType.includes("application/json")
    ? await response.json().catch(() => null)
    : await response.text().catch(() => "");

  if (!response.ok) {
    const message = payload?.message || payload?.error || `O servidor respondeu com erro (${response.status}).`;
    throw new ApiError(message, response.status, payload);
  }
  return payload;
}

const query = (params = {}) => {
  const search = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") search.set(key, value);
  });
  const suffix = search.toString();
  return suffix ? `?${suffix}` : "";
};

export const api = {
  categories: () => request("/api/v1/categories"),
  products: (params) => request(`/api/v1/products${query(params)}`),
  product: (slug) => request(`/api/v1/products/${encodeURIComponent(slug)}`),
  featured: () => request("/api/v1/products/featured"),
  register: (data) => request("/api/v1/auth/register", { method: "POST", body: JSON.stringify(data) }),
  login: (data) => request("/api/v1/auth/login", { method: "POST", body: JSON.stringify(data) }),
  me: () => request("/api/v1/account"),
  orders: () => request("/api/v1/orders"),
  order: (id) => request(`/api/v1/orders/${encodeURIComponent(id)}`),
  checkout: (data) => request("/api/v1/checkout", { method: "POST", body: JSON.stringify(data) }),
  paymentStatus: (id) => request(`/api/v1/payments/${encodeURIComponent(id)}`),
  suppliers: () => request("/api/v1/suppliers")
};

export const isApiConfigured = Boolean(API_BASE);