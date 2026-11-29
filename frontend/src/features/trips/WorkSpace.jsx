import { useEffect, useMemo, useState } from "react";
import { useParams,Navigate } from "react-router-dom";
import { useAuth } from "@/features/auth/AuthContext";
import {
  createItineraryItem,
  deleteItineraryItem,
  getItinerary,
  getTrip,
  getTripMembers,
  updateItineraryItem,
} from "@/api/Trips";
import WorkspaceHeader from "@/components/Workspace/WorkspaceHeader";
import Detailcard from "@/components/Workspace/Detailcard";
import Crewcard from "@/components/Workspace/Crewcard";
import ItenaryCard from "@/components/Workspace/ItenaryCard";


export default function WorkSpace() {
  const { tripId } = useParams();
  const { user } = useAuth();

  const [trip, setTrip] = useState(null);
  const [members, setMembers] = useState([]);
  const [itinerary, setItinerary] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  console.log("user: ", user)


  useEffect(() => {
    let active = true;
    setLoading(true);
    setError("");

    Promise.all([getTrip(tripId), getTripMembers(tripId), getItinerary(tripId)])
      .then(([tripRes, memberRes, itineraryRes]) => {
        if (!active)
          return;
        setTrip(tripRes.data);
        setMembers(memberRes);
        setItinerary(itineraryRes);
      })
      .catch((err) => {
        if (active) setError(err.response?.data?.message || err.message || "Could not load this workspace.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [tripId]);
  const acceptedCount = members.filter((m) => m.status === "accepted").length;

  const isOwner = Number(trip?.owner_id) === Number(user?.id);
  const myMembership = members.find(
    (m) => Number(m.user_id) === Number(user?.id) && m.status === "accepted"
  );
  const canEdit = isOwner || myMembership?.role === "moderator";
  const dayCount = Math.max(1, Number(trip?.day_number) || 1);

  const itemsByDay = useMemo(() => {
    const groups = {};
    itinerary.forEach((item) => {
      const day = Number(item.day_number);
      if (!groups[day]) groups[day] = [];
      groups[day].push(item);
    });
    Object.values(groups).forEach((list) =>
      list.sort((a, b) => (a.start_time || "99:99").localeCompare(b.start_time || "99:99"))
    );
    return groups;
  }, [itinerary]);

  const loadItinerary = async () => {
    setItinerary(await getItinerary(tripId));
  };

  const refreshCrew = async () => {
    const [tripRes, memberRes] = await Promise.all([getTrip(tripId), getTripMembers(tripId)]);
    setTrip(tripRes.data);
    setMembers(memberRes);
  };

  const saveItem = async (itemId, payload) => {
    if (itemId) await updateItineraryItem(tripId, itemId, payload);
    else await createItineraryItem(tripId, payload);
    await loadItinerary();
  };

  const removeItem = async (itemId) => {
    await deleteItineraryItem(tripId, itemId);
    await loadItinerary();
  };
  if (loading) {
    return <div className="mx-auto max-w-7xl px-5 py-12 text-sm text-slate-500">Loading your trip workspace…</div>;
  }
  if (error && !trip) {
    return (
      <div className="mx-auto max-w-3xl px-5 py-12">
        <p className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">{error}</p>
      </div>
    );
  }

  const days = Array.from({ length: dayCount }, (_, i) => i + 1);

  return (
    <main className="min-h-screen bg-[#f4faf7] px-4 pb-24 pt-3 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <WorkspaceHeader trip={trip} />

        <div className="mb-6 mt-3">
          <Detailcard
            trip={trip}
            membersCount={acceptedCount}
            canEdit={canEdit}
            isOwner={isOwner}
            onUpdated={setTrip}
          />
        </div>

        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
          <section className="min-w-0">
            <div className="mb-4 flex items-end justify-between gap-3">
              <div>
                <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.2em] text-primary">Make it memorable</p>
                <h2 className="font-display text-3xl font-normal text-slate-800">Your itinerary</h2>
                <p className="mt-1 text-sm text-slate-500">Plan what your crew will do, one day at a time.</p>
              </div>
              <span className="shrink-0 rounded-full bg-white px-3 py-1.5 text-xs font-medium text-slate-600 ring-1 ring-slate-200">
                {dayCount} {dayCount === 1 ? "day" : "days"}
              </span>
            </div>

            <div className="space-y-4">
              {days.map((day) => (
                <ItenaryCard
                  key={day}
                  day={day}
                  trip={trip}
                  items={itemsByDay[day] || []}
                  canEdit={canEdit}
                  onSave={saveItem}
                  onDelete={removeItem}
                />
              ))}
            </div>
          </section>

          <aside className="space-y-4 lg:sticky lg:top-6">
            <Crewcard
              tripId={tripId}
              user={user}
              members={members}
              trip={trip}
              loadCrew={refreshCrew}
              loading={false}
              error={error}
              setError={setError}
            />
            {canEdit &&
            <div className="rounded-2xl border border-[#dcebe3] bg-[#eaf5ef] p-4">
              <p className="text-xs leading-5 text-[#5e796b]">
                Add places, activities and times so everyone in your crew knows the plan.
              </p>
            </div>}
          </aside>
        </div>
      </div>
    </main>
  );
}

// -87 btr + 23
// -93 res + 18
// -43 onic + 59 
// +0 lyon + 40
