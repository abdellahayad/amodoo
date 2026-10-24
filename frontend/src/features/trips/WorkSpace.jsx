import WorkspaceHeader from "../../components/Workspace/WorkspaceHeader";
import Detailcard from "../../components/Workspace/Detailcard";

import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getTrip } from "/src/api/Trips";

export default function WorkSpace() {
  const { tripId } = useParams();
  const [trip, setTrip] = useState(null);

  useEffect(() => {
    getTrip(tripId)
      .then((res) => setTrip(res.data))
      .catch((err) => console.log(err));
  }, [tripId]);
  return (
    <main className="px-4 py-6">
      <WorkspaceHeader trip={trip}/>

      <div className="grid gap-6 md:grid-cols-2">
        <Detailcard trip={trip}/>
        {/* <Crewcard /> */}
      </div>
    </main>
  );
}