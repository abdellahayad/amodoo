import TripCardUser from "./TripCardUser";
import TripButtons from "./TripButtons";
import { Heart, Share2 } from "lucide-react";

export default function TripCard({ Trip }) {
  let reactionClass =
    "pointer rounded-sm inline-block w-[2.5rem] h-[2.5rem] bg-[#5d7470] ml-[1rem] flex flex-wrap content-center justify-items-center";
  let isLiked = true;
  let heartColor = "white";
  if (isLiked === true) heartColor = "#a5fff1";
  return (
    <div className="w-full max-w-[27rem] box-border overflow-auto">
      <div className="w-full relative">
        <img
          src={Trip.cover}
          className="object-cover aspect-8/6 rounded-t-lg w-full"
        ></img>
        <div className="absolute top-[1rem] right-[1rem]">
          <span className={reactionClass}>
            <Heart color={heartColor} size="1.3rem"></Heart>
          </span>
          <span className={reactionClass}>
            <Share2 color={"white"} size="1.3rem"></Share2>
          </span>
        </div>
      </div>
      <div className="rounded-b-lg  bg-white p-[1rem] flex flex-col gap-[0.4rem]">
        <p className="md:h-[2rem] text-ellipssis overflow-hidden  w-full text-elipsis text-lg">
          {Trip.title}
        </p>
        <TripCardUser
          mode={Trip.visibility}
          userName={Trip.userName}
          profileImage={Trip.avatar}
        ></TripCardUser>
        <p className=" w-full  md:h-15 overflow-auto">
          {Trip.description === undefined ? "no description" : Trip.description}
        </p>
        <TripButtons tripId={Trip.id} />
      </div>
    </div>
  );
}

// charge wordpress
// nginx , apache,
// php-fpm excute php
// db
// wordpress.domain.com
//
