import { useEffect, useState } from "react";
import { api } from "../services/api.js";

export default function Insights() {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    api
      .getDailyInsights()
      .then(setData)
      .catch((err) => setError(err.message));
  }, []);

  return (
    <section>
      <h2>Insights</h2>
      {error && <p>Unable to load insights: {error}</p>}
      {data ? (
        <ul>
          {data.insights.map((item, idx) => (
            <li key={idx}>
              <strong>{item.type}:</strong> {item.message}
            </li>
          ))}
        </ul>
      ) : (
        <p>Generating daily insights...</p>
      )}
    </section>
  );
}
