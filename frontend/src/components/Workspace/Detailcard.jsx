import { CalendarDays, MapPin, Users } from "lucide-react";
import { formatDate } from "/src/lib/dates";
import { useState } from "react";
import { Pencil } from "lucide-react";
import EditTrip from "./EditTrip";

export default function Detailcard({
    trip,
    membersCount = 0,
    canEdit,
    isOwner,
    onUpdated
}) {
  const [showEdit, setShowEdit] = useState(false);
  if (!trip)
    return null;

  const hasDates = trip.start_date && trip.end_date;
  const dateRange = hasDates
    ? `${formatDate(trip.start_date)} – ${formatDate(trip.end_date)}`
    : "Dates not set";

  return (
    <section className="overflow-hidden rounded-3xl border border-[#e0ebe4] bg-white shadow-[0_5px_24px_rgba(31,69,51,0.05)]">
      <div className="relative h-44 bg-[#dcece2] sm:h-52">
        {trip.cover_url && (
          <img src={trip.cover_url} alt={trip.title} className="h-full w-full object-cover" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/5 to-transparent" />

        <div className="absolute bottom-4 left-5 right-5 sm:bottom-5 sm:left-7">
          <p className="mb-1 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-white/85">
            <MapPin size={12} />
            {trip.destination}
          </p>
          <h1 className="truncate text-3xl font-normal text-white drop-shadow-sm sm:text-4xl">{trip.title}</h1>
        </div>
        {canEdit && (
            <button
                onClick={() => setShowEdit(true)}
                className="absolute right-5 top-5 bg-white rounded-xl px-4 py-2 flex items-center gap-2 shadow"
            >
                <Pencil size={16} />
                Edit Trip
            </button>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-x-6 gap-y-3 px-5 py-4 sm:px-7">
        <div className="flex items-center gap-2 text-xs text-slate-600">
          <CalendarDays size={15} className="text-[#299b72]" />
          <span>{dateRange}</span>
        </div>

        <div className="flex items-center gap-2 text-xs text-slate-600">
          <Users size={15} className="text-[#299b72]" />
          <span>
            {membersCount} travellers
          </span>
        </div>

        <span className="rounded-full bg-[#eaf6ef] px-2.5 py-1 text-[10px] font-semibold capitalize text-[#27845f]">
          {trip.visibility}
        </span>
      </div>
      {showEdit && (
          <EditTrip
              trip={trip}
              isOwner={isOwner}
              cancelClick={() => setShowEdit(false)}
              onUpdated={onUpdated}
          />
      )}
    </section>
  );
}