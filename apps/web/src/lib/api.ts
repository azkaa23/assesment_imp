// apps/web/src/lib/api.ts
export const API = "http://localhost:8787";

export async function api(path: string, init?: RequestInit) {
  const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;
  const headers = {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(init?.headers || {}),
  };
  const res = await fetch(`${API}${path}`, { ...init, headers });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data?.error || res.statusText);
  return data;
}

export const auth = {
  isLoggedIn: () => (typeof window !== "undefined" ? !!localStorage.getItem("token") : false),
  logout: () => localStorage.removeItem("token"),
};
