import TripCardUser from "./TripCardUser";
import TripButtons from "./TripButtons";
import { Heart, Share2, MapPin } from "lucide-react";

export default function TripCard({ Trip }) {
  let reactionClass =
    "pointer rounded-sm inline-block w-[2.5rem] h-[2.5rem] bg-[#5d7470] ml-[1rem] flex flex-wrap content-center justify-items-center";
  let isLiked = true;
  let heartColor = "white";
  if (isLiked === true) heartColor = "#a5fff1";

  let bgMode;
  if (Trip.visibility == "public")
    bgMode = "bg-primary text-white";
  else
    bgMode = "bg-blue-400  text-white";

  return (

    <div className="shadow-xl rounded-lg  bg-white  w-full max-w-[29rem] ">
      <img
        src={Trip.cover}
        onError={(e) => {
          e.currentTarget.onerror = null;
          e.currentTarget.src = "/public/defaultTrip.jpg";
        }}
        referrerPolicy="no-referrer"
        className=" object-cover aspect-9/6 rounded-t-lg w-full"
      ></img>
      <div className="p-[1rem] flex flex-col gap-3">

        <div className="title flex justify-between items-center">

          <p className="md:h-[2rem] text-ellipssis truncate overflow-hidden text-elipsis text-lg">
            {Trip.title}
          </p>
          <p className={`px-4 py-0.5 ${bgMode} rounded-xl capitalize`}>{Trip.visibility}</p>

        </div>

        <TripCardUser
          userName={Trip.userName}
          profileImage={Trip.avatar}
        ></TripCardUser>

        <p className="h-5 max-h-8 w-full overflow-auto flex gap-1 items-center truncate">
          <MapPin size="16" /> {Trip.destination}
        </p>
        <TripButtons tripId={Trip.id} userStatus={Trip.userStatus} />
      </div>
    </div>
  );
}
