const BASE =
  import.meta.env.VITE_API_URL ||
  "https://project-submissionreviewmanagementsystem.onrender.com";

export const getUser = () => {
  try {
    return JSON.parse(localStorage.getItem("user"));
  } catch {
    return null;
  }
};
export const saveSession = (data) => {
  localStorage.setItem("token", data.token);
  localStorage.setItem("user", JSON.stringify(data));
};
export const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
};

export async function api(path, { method = "GET", body } = {}) {
  const token = localStorage.getItem("token");
  const res = await fetch(BASE + path, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  const text = await res.text();
  let data = null;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = null;
  }
  if (!res.ok) {
    let msg = data && (data.message || data.error);
    if (!msg && data && typeof data === "object") msg = Object.values(data).join(", ");
    if (!msg) msg = res.status === 403 ? "Not allowed" : `Request failed (${res.status})`;
    throw new Error(msg);
  }
  return data;
}
