import { formatDate } from "@/lib/dates";

export default function TripInfoCard({ trip }) {
  return (
    <header className="overflow-hidden rounded-xl border border-border bg-card">
      {trip.cover_url ? (
        <img
          src={trip.cover_url}
          alt={trip.title}
          className="h-56 w-full object-cover"
        />
      ) : (
        <div className="flex h-56 w-full items-center justify-center bg-secondary text-sm text-muted-foreground">
          No cover image
        </div>
      )}

      <div className="p-5">
        <p className="font-mono text-2xs tracking-widest text-primary uppercase">
          {trip.destination}
        </p>
        <h1 className="mt-1 font-display text-3xl leading-tight">
          {trip.title}
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          {formatDate(trip.start_date)} – {formatDate(trip.end_date)}
        </p>
      </div>
    </header>
  );
}
