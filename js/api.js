const STORAGE_API = "artesanal_api_base";
const STORAGE_AUTH = "artesanal_auth";

export function getApiBase() {
  return (localStorage.getItem(STORAGE_API) || "http://localhost:5161").replace(/\/+$/, "");
}

export function setApiBase(url) {
  localStorage.setItem(STORAGE_API, url.replace(/\/+$/, ""));
}

export function getAuth() {
  try {
    const raw = localStorage.getItem(STORAGE_AUTH);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function saveAuth(authData) {
  localStorage.setItem(STORAGE_AUTH, JSON.stringify(authData));
}

export function clearAuth() {
  localStorage.removeItem(STORAGE_AUTH);
}

export async function apiRequest(path, { method = "GET", body = null, auth = false } = {}) {
  const headers = { "Content-Type": "application/json" };
  if (auth) {
    const session = getAuth();
    if (session?.token) {
      headers["Authorization"] = `Bearer ${session.token}`;
    }
  }

  const response = await fetch(`${getApiBase()}${path}`, {
    method,
    headers,
    body: body !== null ? JSON.stringify(body) : undefined,
  });

  const payload = await response.json().catch(() => ({
    success: false,
    message: `Error HTTP ${response.status}`,
    data: null,
  }));

  if (!response.ok || payload.success === false) {
    throw new Error(payload.message || `Error HTTP ${response.status}`);
  }

  return payload;
}
