import { useEffect, useState } from 'react';
import {getTrip} from '../../api/Trips'
import { data } from 'react-router-dom';
export default function TripList() {
  const [trips, setTrips] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getTrip()
      .then((data) => setTrips(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading trips…</p>;
  if (error) return <p style={{ color: 'red' }}>Error: {error}</p>;

  return (
    <div>
      <ul>
        {trips.map((trip) => (
          <li key={trip.id}>
            <strong>{trip.title}</strong> — {trip.destination}
            <br />
            <small>{trip.start_date?.slice(0, 10)} → {trip.end_date?.slice(0, 10)}</small>
          </li>
        ))}
      </ul>
    </div>
  );
}