import { useEffect, useState } from 'react';
import { getTripMember } from '../../api/Trips-member';

export default function TripsMember() {
  const [trips, setTrips] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() =>{
    getTripMember()
    .then((data) => setTrips(data))
    .catch((err) => setError(err))
    .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading trips…</p>;
  if (error) return <p style={{ color: 'red' }}>Error: {error}</p>;

  return (
    <div>
      <h1>Trips ({trips.length})</h1>
      <ul>
        {trips.map((trip) => (
          <li key={trip.id}>
            <strong>{trip.role}</strong>
            <br />
            <bold>{trip.status}</bold>
          </li>
        ))}
      </ul>
    </div>
  );
}