const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080/api";

export interface AuthResponse {
  token: string;
  name: string;
  email: string;
  role: string;
}

export function getToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("pln_token");
}

export function saveAuth(data: AuthResponse) {
  localStorage.setItem("pln_token", data.token);
  localStorage.setItem("pln_user", JSON.stringify({ name: data.name, email: data.email, role: data.role }));
}

export function clearAuth() {
  localStorage.removeItem("pln_token");
  localStorage.removeItem("pln_user");
}

export async function apiFetch<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = getToken();
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(options.headers as Record<string, string>),
  };
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const res = await fetch(`${API_URL}${path}`, { ...options, headers });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || "Erro ao comunicar com o servidor.");
  }
  return data as T;
}
