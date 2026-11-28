import { useState } from "react";
import { Navigate } from "react-router-dom";
import axios from "axios";
import { useAuth } from "../auth/AuthContext";

export default function TripButtons({ tripId, userStatus }) {
  const { user } = useAuth();
  const [joined, setJoined] = useState(userStatus);
  const [goToTrip, setGoToTrip] = useState(false);
  const UserInvite = { opperation: "join", userId: user.id, tripId: tripId, role: "member" };
  let content = "Join Trip";
  let classValue = `md:text-md bg-[#19B69F] hover:bg-[#159A88] text-white shadow-xl p-2 rounded-xl h-10`;

  async function joinTrip(e) {
    if (joined == "accepted") {
      setGoToTrip(true);
      return;
    }

    let endPoint = `api/trip/invite`;
    let res = await axios.post(endPoint, { UserInvite });
    let TripStatus = res.data.tripStatus;
    setJoined(TripStatus.userStatus);
  }
    

  if (joined === "accepted") {
    classValue = `text-white font-bold  md:text-m bg-slate-700 hover:bg-slate-800  p-2 shadow-xl rounded-lg h-10`;
    content = "View Trip";
  } else if (joined === "pending") {
    classValue = `pointer-events-none  md:text-md font-bold bg-blue-100 text-blue-700 cursor-default p-2  shadow-xl rounded-lg h-10`;
    content = "Request Pending ...";
  }

  if (goToTrip == true && joined == "accepted")
    return <Navigate to={`/trips/${tripId}/workspace`} replace></Navigate>;
  return (
    <button trip-id={tripId} onClick={joinTrip} className={classValue}>
      {content}
    </button>
  );
}
