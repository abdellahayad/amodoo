import { useEffect, useState } from "react";

import { useNavigate, useParams } from "react-router-dom";

import { useAuth } from "@/features/auth/AuthContext";

import {
  addTripMember,
  createItineraryItem,
  deleteItineraryItem,
  getItinerary,
  getTrip,
  getTripMembers,
  removeTripMember,
  updateItineraryItem,
  updateTripMember,
} from "@/api/Trips";

import TripDay from "@/components/TripDay/TripDay";
import TripCrew from "@/components/TripCrew/TripCrew";
import WorkspaceHeader from "@/components/WorkspaceHeader/WorkspaceHeader";
import TripInfoCard from "@/components/TripInfoCard/TripInfoCard";

const fetchWorkspace = (tripId) =>
  Promise.all([getTrip(tripId), getItinerary(tripId), getTripMembers(tripId)]);

export default function WorkSpace() {
  const { tripId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [trip, setTrip] = useState(null);
  const [itinerary, setItinerary] = useState([]);
  const [members, setMembers] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  const refresh = () =>
    fetchWorkspace(tripId).then(([tripRes, itineraryRes, membersRes]) => {
      setTrip(tripRes.data);
      setItinerary(itineraryRes);
      setMembers(membersRes);
    });

  useEffect(() => {
    fetchWorkspace(tripId)
      .then(([tripRes, itineraryRes, membersRes]) => {
        setTrip(tripRes.data);
        setItinerary(itineraryRes);
        setMembers(membersRes);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [tripId]);

  if (loading) return <p className="p-8">Loading workspace…</p>;
  if (error) return <p className="p-8 text-destructive">Error: {error}</p>;

  const isOwner = trip.owner_id === user.id;
  const isAcceptedMember = members.find((member) => member.user_id === user.id && member.status === "accepted");
  const canEdit = isOwner || isAcceptedMember.role === "editor";

  const dayCount = Math.max(trip.day_number);
  const itemsForDay = (day) =>
    itinerary
      .flat()
      .filter((item) => item.day_number === day)
      .sort((a, b) =>
        (a.start_time ?? "99:99").localeCompare(b.start_time ?? "99:99"),
      );

  const addMember = (email, role) =>
    addTripMember(tripId, { email, role }).then(refresh);
  const changeMemberRole = (member, role) =>
    updateTripMember(tripId, member.id, { role }).then(refresh);
  const removeMember = (member) =>
    removeTripMember(tripId, member.id).then(refresh);
  const leaveTrip = (member) =>
    removeTripMember(tripId, member.id).then(() => navigate("/trips"));

  const saveItem = (id, payload) =>
    (id
      ? updateItineraryItem(tripId, id, payload)
      : createItineraryItem(tripId, payload)
    ).then(refresh);
  const removeItem = (id) => deleteItineraryItem(tripId, id).then(refresh);

  return (
    <main className="px-4 py-6 lg:px-8">
      <WorkspaceHeader trip={trip} />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <TripInfoCard trip={trip} />

        <TripCrew
          members={members}
          user={user}
          canInvite={canEdit}
          canManageMembers={isOwner}
          onAdd={addMember}
          onChangeRole={changeMemberRole}
          onRemove={removeMember}
          onLeave={leaveTrip}
        />
      </div>

      {Array.from({ length: dayCount }, (_, i) => i + 1).map((day) => (
        <TripDay
          key={day}
          day={day}
          items={itemsForDay(day)}
          canEdit={canEdit}
          onSave={saveItem}
          onDelete={removeItem}
        />
      ))}
    </main>
  );
}
