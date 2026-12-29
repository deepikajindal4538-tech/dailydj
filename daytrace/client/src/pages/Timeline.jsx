import { useActivities } from "../hooks/useActivities.js";

export default function Timeline() {
  const { activities, loading, error } = useActivities();

  return (
    <section>
      <h2>Timeline</h2>
      {loading && <p>Loading timeline...</p>}
      {error && <p>Unable to load timeline: {error}</p>}
      {!loading && activities.length === 0 && (
        <p>No activities recorded yet. Start tracking to populate your timeline.</p>
      )}
      <ul>
        {activities.map((item) => (
          <li key={item._id || item.startedAt}>
            <strong>{item.title}</strong> — {Math.round((item.durationSeconds || 0) / 60)}m (
            {item.category || "other"})
          </li>
        ))}
      </ul>
    </section>
  );
}
