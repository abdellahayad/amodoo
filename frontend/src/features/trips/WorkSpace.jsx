import WorkspaceHeader from "@/components/Workspace/WorkspaceHeader";
import Detailcard from "@/components/Workspace/Detailcard";
import Crewcard from "@/components/Workspace/Crewcard";
import ItenaryCard from "@/components/Workspace/ItenaryCard";

import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useAuth } from "@/features/auth/AuthContext";
import { getTrip, getTripMembers} from "/src/api/Trips";

export default function WorkSpace() {
  const { tripId } = useParams();
  const [trip, setTrip] = useState(null);
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [members, setMember] = useState([]);
  const [error, setError] = useState("");

  const loadCrew = () => {
    return Promise.all([
      getTrip(tripId),
      getTripMembers(tripId),
    ])
      .then(([tripRes, membersRes]) => {
        setTrip(tripRes.data);
        setMember(membersRes.data ?? membersRes);
      })
      .catch((err) => {
        setError(err.message);
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadCrew();
  }, [tripId]);

  console.log(trip);
  return (
    <main className="px-4 py-6">
      <WorkspaceHeader trip={trip}/>

      <div className="grid gap-6 md:grid-cols-2">
        <Detailcard trip={trip}/>
        <Crewcard
          tripId={tripId}
          user={user}
          members={members}
          trip={trip}
          loadCrew={loadCrew}
          loading={loading}
          error={error}
          setError={setError}
          />
        
      </div>
      {}
      <ItenaryCard
          // day={1}
        />
    </main>
  );
}