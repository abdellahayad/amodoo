import TripCardUser from "./TripCardUser";
import TripButtons from "./TripButtons";
import { Heart, Share2, MapPin, CalendarCheck, CalendarDays } from "lucide-react";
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

  console.log(Trip)
  return (
    <div className="shadow-xl rounded-lg  bg-white md:max-w-120 max-w-fit md:w-full w-100 box-border mx-1">
      <img
        src={Trip.cover}
        onError={(e) => {
          e.currentTarget.onerror = null;
          e.currentTarget.src = "/public/defaultTrip.jpg";
        }}
        referrerPolicy="no-referrer"
        className=" object-cover aspect-9/6 rounded-t-lg w-full"
      ></img>
      <div className="p-[1rem] flex flex-col gap-3 w-full">

        <div className="title flex justify-between items-center w-full">
          <p className="md:h-[2rem] shrink w-full truncate text-md md:text-lg">
            {Trip.title}
          </p>
          <p className={`px-4 py-0.5 ${bgMode}  shrink w-fit rounded-xl capitalize`}>{Trip.visibility}</p>

        </div>

        <TripCardUser
          userName={Trip.userName}
          profileImage={Trip.avatar}
        ></TripCardUser>

        <p className=" flex gap-1 items-center   ">
          <MapPin size="16" /><span className="truncate w-full">{Trip.destination}</span>
        </p>
        <p className="flex items-center gap-2 text-sm text-muted-foreground">
          <CalendarDays size={16} className="shrink-0" />
          <span className="truncate text-sm text-foreground">
            {Trip.startDate.slice(0, 10)} → {Trip.endDate.slice(0, 10)}
          </span>
        </p>
        {console.log("trip is full : ", Trip.isFull)}
        <TripButtons tripId={Trip.id} userStatus={Trip.userStatus} tripType={Trip.visibility} isFull={Trip.isFull}/>
      </div>
    </div>
  );
}



//  <div className="flex flex-col gap-3 text-sm">

//           <div className="flex items-center gap-3">
//             <CalendarDays className="text-blue-500" size={20} />
//             <div>
//               <p className="text-xs text-muted-foreground">Start date</p>
//               <p className="font-medium">{Trip.startDate}</p>
//             </div>
//           </div>

//           <div className="flex items-center gap-3">
//             <CalendarCheck className="text-green-500" size={20} />
//             <div>
//               <p className="text-xs text-muted-foreground">End date</p>
//               <p className="font-medium">{Trip.endDate}</p>
//             </div>
//           </div>