import { useState } from "react";
import { NavLink } from "react-router-dom";
import { EarthLock, Earth } from "lucide-react";
import axios from 'axios'




export default function TripCard({ trip, onRefresh, canManage = true }) {


  const handleStatChange = async (id, stat) => {
    try{
        await axios.put(`/api/trips/${id}`, {stat}, { withCredentials: true});
        onRefresh();
    }catch(err){

    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this trip?")) return;
    try{
      await axios.delete(`/api/trips/${id}`, { withCredentials: true});
        onRefresh();
    }catch(err){

    }
  }
  
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const markUi = 'w-full px-4 py-2 text-left transition hover:bg-primary/10';
  function getTripStatus(startDate, endDate) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const start = new Date(startDate);
    start.setHours(0, 0, 0, 0);

    const end = new Date(endDate);
    end.setHours(0, 0, 0, 0);

    if (end < today) return "ENDED";
    if (start < today) return "ONGOING";

    const days = Math.round(
      (start.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
    );

    if (days === 0) return "TODAY";
    if (days === 1) return "TOMORROW";
    if (days > 1) return `IN ${days} DAYS`;

    return "";
  }

  const formatDate = (dateStr) =>
    dateStr ? new Date(dateStr).toLocaleDateString() : "";

  return (

    <div className="rounded-2xl w-full  border border-border bg-card text-card-foreground shadow-sm">

      <div className="overflow-hidden relative h-52 bg-muted rounded-t-2xl">

        {trip.cover_url ? (
          <img src={trip.cover_url} alt={trip.title} className="h-full w-full object-cover" />) // object-cover
          : (< div className='h-full w-full bg-muted' referrerPolicy="no-referrer"/>)
        }

        <div className="absolute right-3 top-3 flex items-center gap-2">

          <span className="rounded-full bg-white/80 px-2.5 py-0.5 font-mono text-xs">
            {getTripStatus(trip.start_date, trip.end_date)}
          </span>

          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/80 ">
            {trip.visibility === "public" ? (
              <Earth className="h-4 w-4" />
            ) : (
              <EarthLock className="h-4 w-4" />
            )}
          </span>

        </div>

        <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/90 via-black/50 to-transparent text-white p-4">
          <span className="font-mono text-xs uppercase text-gray-200 tracking-wider">{trip.destination}</span>
          <h3 className="truncate text-xl font-bold">{trip.title}</h3>
        </div>

      </div>

      <div className="flex flex-col gap-3 p-4">

        <p className="text-xs text-muted-foreground">
          {formatDate(trip.start_date)} - {formatDate(trip.end_date)}
        </p>

        <div className="border-t  border-border pt-3">
          <p className="text-xs font-semibold">Max Travellers {trip.crew}</p>
        </div>

        <div className="flex items-center gap-2 pt-1 ">
          <NavLink to={`/trips/${trip.id}/workspace`}
            className="min-w-0 flex-1 whitespace-nowrap px-2.5 bg-primary rounded-lg py-2 text-center text-primary-foreground text-xs sm:text-sm font-medium transition hover:opacity-90">
            Workspace
          </NavLink>

          <NavLink to={"/chats"} 
            className="shrink-0 whitespace-nowrap text-black rounded-lg border border-border py-2  px-3 sm:px-4 text-xs sm:text-sm font-medium transition hover:bg-muted">
            Group Chat
          </NavLink>

          {canManage && (
            <div className="relative">

              <button
                type="button"
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="flex h-9 w-9 items-center justify-center border border-border rounded-lg transition hover:bg-muted">
                ⋮
              </button>
              {dropdownOpen && (
                <>
                  <div className='fixed inset-0 z-10' onClick={() => setDropdownOpen(false)} />

                  <div className="absolute bottom-full right-0 z-20 mb-2 w-44 border border-border bg-card py-1 text-sm shadow-lg ">

                    <button className={markUi} onClick={() =>  { handleStatChange(trip.id, 'planning'); setDropdownOpen(false);}}>
                        Mark as planning 
                    </button>

                    <button className={markUi} onClick={() =>  { handleStatChange(trip.id, 'confirmed'); setDropdownOpen(false);}}>
                        Mark as confirmed
                    </button >

                    <button className={markUi} onClick={() =>  { handleStatChange(trip.id, 'past'); setDropdownOpen(false);}}>
                        Mark as past
                    </button>

                    <button className='w-full px-4 py-2 text-left transition hover:bg-destructive/20 ' 
                    onClick={() =>  { handleDelete(trip.id) ; setDropdownOpen(false);}}>
                        Delete trip
                    </button>

                  </div>
                </>
              )}
            </div>
          )}
        </div>

      </div>


    </div>
  );
}