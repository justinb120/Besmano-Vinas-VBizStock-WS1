const API_BASE = `${(import.meta.env.VITE_API_URL || "").replace(/\/$/, "")}/api`;

export async function api(method, url, body) {
  let response;
  try {
    const path = url.startsWith("/api/") ? `${API_BASE}${url.slice(4)}` : url;
    response = await fetch(path, {
      method,
      headers: body ? { "Content-Type": "application/json" } : undefined,
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new Error("Cannot reach the server. Please check your connection.");
  }
  let data = null;
  try {
    data = await response.json();
  } catch {
    /* no body (e.g. 204) */
  }
  if (!response.ok) {
    const message = data?.errors?.length
      ? `${data.error || "Please fix the highlighted fields"}: ${data.errors.join(" ")}`
      : (data && data.error) || `Request failed (${response.status}).`;
    const err = new Error(message);
    err.status = response.status;
    err.errors = data?.errors || [];
    throw err;
  }
  return data;
}

export const money = (n) =>
  "₱" + Number(n).toLocaleString("en-PH", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
