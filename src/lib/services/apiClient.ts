const API_BASE = process.env.NEXT_PUBLIC_API_BASE;

// --- Helpers for token ---
export const getToken = (): string | null => {
  if (typeof window === "undefined") return null; // Prevents SSR errors
  return localStorage.getItem("userToken");
};

async function request<T>(
  endpoint: string,
  options: RequestInit = {},
  includeAuth = false
): Promise<T> {
  const url = `${API_BASE}${endpoint}`;

  const headers: HeadersInit = {
    "Content-Type": "application/json",
    ...(options.headers || {}),
  };

  if (includeAuth && getToken()) {
    (headers as Record<string, string>)["token"] = getToken() as string;
  }

  try {
    const response = await fetch(url, { ...options, headers });
    const data = await response.json();
    return data as T;
  } catch (error) {
    throw error;
  }
}

export default request;
