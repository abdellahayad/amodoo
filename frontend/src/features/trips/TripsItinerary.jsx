import { useEffect, useState } from 'react';
import { getTripsItinerary } from '../../api/Trips-itinerary';

export default function TripsItinerary() {
  const [trips, setTrips] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() =>{
      getTripsItinerary()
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
            <strong>{trip.category}</strong> — {trip.location_name}
            <br />
            <bold>{trip.position}</bold>
          </li>
        ))}
      </ul>
    </div>
  );
}