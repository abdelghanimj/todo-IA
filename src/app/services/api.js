const API_URL = "http://127.0.0.1:8000/api";

export const apiFetch = async (endpoint, options = {}) => {
  try {
    const token = localStorage.getItem("token");

    const res = await fetch(`${API_URL}${endpoint}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        ...(token && { Authorization: `Bearer ${token}` }),
        ...options.headers,
      },
    });

    // 🔴 Unauthorized
    if (res.status === 401) {
      localStorage.removeItem("token");
      localStorage.removeItem("role");

      window.location.href = "/";
      return Promise.reject("Unauthorized");
    }

    // 🔴 Server error
    if (!res.ok) {
      const errorData = await res.json().catch(() => ({}));
      return Promise.reject(errorData);
    }

    // ✅ Success
    return await res.json();

  } catch (error) {
    console.error("API ERROR:", error);
    return Promise.reject(error);
  }
};