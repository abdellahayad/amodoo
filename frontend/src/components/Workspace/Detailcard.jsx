import { formatDate } from "/src/lib/dates";

export default function Detailcard({trip}) {

  if (!trip) return <p>Loading trip...</p>;

  return (
    <div className="rounded-[14px] border border-border bg-card">
        <img
            src={trip.cover_url}
            alt={trip.title}
            className="block h-56 w-full object-cover"
        />
        <div className="p-5">
            <p className="text-[9.5px] uppercase text-primary">
                {trip.destination}
            </p>

            <h1 className="mt-1 text-4xl">
                {trip.title}
            </h1>

            <p className="mt-2 text-xs">
                {formatDate(trip.start_date)} – {formatDate(trip.end_date)}
            </p>
        </div>
    </div>
  );
}
