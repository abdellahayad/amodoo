import { daysUntil, formatDate } from '@/lib/dates';

const startsLabel = (trip) => {
  const days = daysUntil(trip.start_date);
  if (days > 1) return `IN ${days} DAYS`;
  if (days === 1) return 'TOMORROW';
  if (days === 0) return 'TODAY';
  return daysUntil(trip.end_date) >= 0 ? 'ONGOING' : 'ENDED';
};

export default function TripCard({ trip }) {
  return (
    <article>
      {/* COVER */}
      <div>
        <div>{trip.cover_url && <img src={trip.cover_url} alt={trip.title} className="h-[206px] w-full object-cover" />}</div>
        <span>{startsLabel(trip)}</span>

          <div>
            <span>{trip.destination}</span>
            <h3>{trip.title}</h3>
          </div>
      </div>

      {/* BODY */}
      <div>
        <div>
          <span>{formatDate(trip.start_date)} – {formatDate(trip.end_date)}</span>
        </div>

        <div>
          <div>{/* avatars, Step 5 */}</div>
          <div>
            <span>3 travellers</span>
            <span>You are hosting</span>
          </div>
          <span>2 spots left</span>
        </div>

        <div>
          <span>2 travellers asked to join</span>
          <button>Review</button>
        </div>

        <div>
          <span>78% ready</span>
          <div>
            <div />
          </div>
        </div>

        <div>
          <button>Open workspace</button>
          <button>Group chat</button>
          <button aria-label="More options">⋮</button>
        </div>
      </div>
    </article>
  );
}
