import { useState } from "react";
import { Navigate } from "react-router-dom";
import axios from "axios";
import { useAuth } from "../auth/AuthContext";
import { Clock, Eye, EyeOff, SquareArrowRightEnter } from "lucide-react"
import { toast } from 'react-toastify';


export default function TripButtons({ tripId, userStatus, tripType, isFull }) {
  const { user } = useAuth();
  const [joined, setJoined] = useState(userStatus);
  const [goToTrip, setGoToTrip] = useState(false);
  const UserInvite = { opperation: "join", userId: user.id, tripId: tripId, role: "member" };
  let content = <div className="transition-all duration-300  ease-in-out flex justify-center items-center gap-2"><SquareArrowRightEnter size="15" />Join Trip</div>;
  let classValue = `transition-all duration-250 ease-in-out md:text-md items-center bg-[#19B69F] hover:bg-[#159A88] text-white shadow-xl p-2 rounded-xl h-10`;

  async function joinTrip(e) {
    if (joined == "accepted") {
      setGoToTrip(true);
      return;
    }
    let endPoint = `api/trip/invite`;
    if (tripType === "public")
      setJoined(() => "pending");
    let res;
    try {
      res = await axios.post(endPoint, { UserInvite });
      let TripStatus = res.data.tripStatus;
      console.log(TripStatus)
      if (TripStatus.userStatus === "accepted")
        toast.success("you joined the trip");
      if (TripStatus.userStatus === "pending")
        toast.info("Your request is pending admin approval.");

      setJoined(() => TripStatus.userStatus);
    }
    catch (e) {
      toast.error(e.response.data.message);
      setJoined(() => setJoined(() => "other"));
    }

  }

  
  if (joined === "accepted") {
    classValue = `transition-all duration-300 ease-in-out text-white font-bold  md:text-m bg-slate-700 hover:bg-slate-800  p-2 shadow-xl rounded-lg h-10`;
    content = <div className="transition-all duration-300  ease-in-out flex justify-center items-center gap-2"><Eye size="15" />View Trip ...</div>;
  } else if (joined === "pending") {
    classValue = `transition-all duration-300 ease-in-out pointer-events-none  md:text-md font-bold bg-blue-100 text-blue-700 cursor-default p-2  shadow-xl rounded-lg h-10`;
    if (tripType === "public") {
      content = <div className="transition-all duration-300  ease-in-out flex justify-center gap-2"><Clock size="15" />in Progress ...</div>;
    }
    else
      content = <div className="transition-all duration-300  ease-in-out flex justify-center items-center gap-2"><Clock size="15" />Request Pending ...</div>;
  }
  else if (isFull) {
    classValue = `pointer-events-none  transition-all duration-300 ease-in-out text-white font-bold  md:text-m bg-red-700 hover:bg-red-800  p-2 shadow-xl rounded-lg h-10`;
    content = <div className="transition-all duration-300  ease-in-out flex justify-center items-center gap-2"><EyeOff size="15" />The Trip Full</div>;
  }

  if (goToTrip == true && joined == "accepted")
    return <Navigate to={`/trips/${tripId}/workspace`} replace></Navigate>;
  return (
    <button trip-id={tripId} onClick={joinTrip} className={classValue}>
      {content}
    </button>
  );
}
