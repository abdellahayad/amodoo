import { useState } from "react";
import { Navigate } from "react-router-dom";
export default function TripButtons({ tripId, alreadyJoined = false }) {
  const [joined, setJoined] = useState(alreadyJoined);
  const [clicked, setClicked] = useState(false);
  function joinTrip(e) {
    if (joined)
        setClicked(true);
    setJoined(true);
    let endPoint = `/trip/join/${tripId}`;
    let a = e.currentTarget.getAttribute("trip-id");
    console.log(a);
  }
  let content = "Join the trip";
  let classValue = `text-white font-bold bg-primary p-2 rounded-lg`;
  if (joined === true) {
    classValue = `text-white font-bold bg-foreground p-2 rounded-lg`;
    content = "Go To The Trip";
  }

  if (clicked == true && joined == true) return <Navigate to={`/trips/${tripId}/workspace`} replace></Navigate>;
  return (
    <button trip-id={tripId} onClick={joinTrip} className={classValue}>
      {content}
    </button>
  );
}
