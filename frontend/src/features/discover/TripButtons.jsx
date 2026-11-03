import { useState } from "react";
import { Navigate } from "react-router-dom";
import axios from "axios";
import { useAuth } from "../auth/AuthContext";

export default function TripButtons({ tripId, userStatus }) {
  const { user } = useAuth();
  const [joined, setJoined] = useState(userStatus);
  const [goToTrip, setGoToTrip] = useState(false);
  const UserInvite = { opperation: "join", userId: user.id, tripId: tripId, role: "viewer" };
  async function joinTrip(e) {
    if (joined == "accepted") {
      setGoToTrip(true);
      return;
    }
    let id = e.currentTarget.getAttribute("trip-id");
    // console.log("tripid: ", tripId); // check in future is this solution better
    let endPoint = `api/trip/invite`;
    let res = await axios.post(endPoint, { UserInvite });
    let TripStatus = res.data.tripStatus;
    setJoined(TripStatus.userStatus);
  }
  let content = "Join Trip";
  let classValue = `text-white font-bold bg-primary p-2 rounded-lg`;
  if (joined === "accepted") {
    classValue = `text-white font-bold bg-[#15803D] p-2 rounded-lg`;
    content = "View Trip";
  } else if (joined === "pending") {
    classValue = `pointer-events-none text-white font-bold bg-[#D97706] p-2 rounded-lg`;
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
