import { formatDate } from "@/lib/dates";
import "./TripInfoCard.css";

export default function TripInfoCard({ trip }) {
  return (
    <header className="trip-info">
      {trip.cover_url ? (
        <img
          src={trip.cover_url}
          alt={trip.title}
          className="trip-info__cover"
        />
      ) : (
        <div className="trip-info__cover trip-info__cover--empty">
          No cover image
        </div>
      )}

      <div className="trip-info__body">
        <p className="trip-info__destination">{trip.destination}</p>
        <h1 className="trip-info__title">{trip.title}</h1>
        <p className="trip-info__dates">
          {formatDate(trip.start_date)} – {formatDate(trip.end_date)}
        </p>
      </div>
    </header>
  );
}
