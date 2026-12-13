import { mockRequest } from "./mockStore.js";

const STORAGE_API = "artesanal_api_base";
const STORAGE_AUTH = "artesanal_auth";
const STORAGE_MODE = "artesanal_demo_mode";

export function getDefaultApiBase() {
  const host = window.location.hostname;
  if (host === "localhost" || host === "127.0.0.1") {
    return "http://localhost:5161";
  }
  return localStorage.getItem(STORAGE_API) || "http://localhost:5161";
}

export function getApiBase() {
  return (localStorage.getItem(STORAGE_API) || getDefaultApiBase()).replace(/\/+$/, "");
}

export function setApiBase(url) {
  localStorage.setItem(STORAGE_API, url.replace(/\/+$/, ""));
}

export function isDemoMode() {
  const saved = localStorage.getItem(STORAGE_MODE);
  if (saved !== null) return saved === "true";
  const host = window.location.hostname;
  return !(host === "localhost" || host === "127.0.0.1");
}

export function setDemoMode(enabled) {
  localStorage.setItem(STORAGE_MODE, enabled ? "true" : "false");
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
  const session = getAuth();

  if (isDemoMode()) {
    return mockRequest(path, { method, body, user: session?.usuario || null });
  }

  const headers = { "Content-Type": "application/json" };
  if (auth && session?.token) {
    headers["Authorization"] = `Bearer ${session.token}`;
  }

  try {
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
  } catch (err) {
    // Si falla la red (ej. API apagada o GitHub Pages sin backend), cambia automáticamente a Modo Demo
    if (err instanceof TypeError) {
      setDemoMode(true);
      window.dispatchEvent(new CustomEvent("artesanal:mode-changed", { detail: { demo: true } }));
      return mockRequest(path, { method, body, user: session?.usuario || null });
    }
    throw err;
  }
}
