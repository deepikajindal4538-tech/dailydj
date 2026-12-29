export default function Settings() {
  return (
    <section>
      <h2>Settings</h2>
      <p>Configure tracking preferences, API endpoints, and notification schedules.</p>
      <div className="card">
        <p className="card-label">API Base URL</p>
        <p>{import.meta.env.VITE_API_URL || "http://localhost:5000/api"}</p>
      </div>
    </section>
  );
}
