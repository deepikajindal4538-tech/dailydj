import StatCard from "../components/StatCard.jsx";
import { useActivities } from "../hooks/useActivities.js";

export default function Dashboard() {
  const { activities, loading, error } = useActivities();
  const totalMinutes = Math.round(
    activities.reduce((sum, item) => sum + (item.durationSeconds || 0), 0) / 60
  );

  return (
    <section>
      <h2>Dashboard</h2>
      {loading && <p>Loading today&apos;s activity...</p>}
      {error && <p>Unable to load activities: {error}</p>}
      <div className="grid">
        <StatCard label="Tracked Sessions" value={activities.length} />
        <StatCard label="Total Minutes" value={`${totalMinutes}m`} />
        <StatCard label="Focus Score" value="—" />
      </div>
    </section>
  );
}
