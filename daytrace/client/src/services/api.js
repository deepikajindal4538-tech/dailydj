const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

async function request(path, options = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    headers: { "Content-Type": "application/json", ...(options.headers || {}) },
    ...options,
  });

  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new Error(body.error || `Request failed with status ${response.status}`);
  }

  return response.json();
}

export const api = {
  getActivities: () => request("/activities"),
  createActivity: (data) =>
    request("/activities", { method: "POST", body: JSON.stringify(data) }),
  getRoutines: () => request("/routines"),
  getAnalyticsSummary: (range = "day") => request(`/analytics/summary?range=${range}`),
  getDailyInsights: (date) =>
    request(`/insights/daily${date ? `?date=${date}` : ""}`),
};
