import { useEffect, useState } from "react";
import { api } from "../services/api.js";

export default function Routines() {
  const [routines, setRoutines] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    api
      .getRoutines()
      .then(setRoutines)
      .catch((err) => setError(err.message));
  }, []);

  return (
    <section>
      <h2>Routines</h2>
      {error && <p>Unable to load routines: {error}</p>}
      {routines.length === 0 ? (
        <p>No routines configured yet.</p>
      ) : (
        <ul>
          {routines.map((routine) => (
            <li key={routine._id}>
              <strong>{routine.name}</strong> — {routine.schedule} ({routine.targetMinutes}m)
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
