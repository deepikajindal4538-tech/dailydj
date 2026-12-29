import { useEffect, useState } from "react";
import StatCard from "../components/StatCard.jsx";
import { api } from "../services/api.js";

export default function Analytics() {
  const [summary, setSummary] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    api
      .getAnalyticsSummary("week")
      .then(setSummary)
      .catch((err) => setError(err.message));
  }, []);

  return (
    <section>
      <h2>Analytics</h2>
      {error && <p>Unable to load analytics: {error}</p>}
      {summary ? (
        <div className="grid">
          <StatCard label="Weekly Focus Score" value={`${summary.focusScore}%`} />
          <StatCard label="Activities" value={summary.activityCount} />
          <StatCard
            label="Total Time"
            value={`${Math.round((summary.totalSeconds || 0) / 60)}m`}
          />
        </div>
      ) : (
        <p>Loading analytics summary...</p>
      )}
    </section>
  );
}
