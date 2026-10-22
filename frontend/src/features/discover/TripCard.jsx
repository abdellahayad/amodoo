import TripCardUser from "./TripCardUser";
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
          src={Trip.img}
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
      <div className="rounded-b-lg  bg-[#5d7470] p-[1rem] flex flex-col gap-[0.4rem]">
        <p className="text-white text-lg">{Trip.name}</p>
        <TripCardUser profileImage={Trip.profile}></TripCardUser>
        <p className="text-white w-full  md:h-15 overflow-auto">
          {Trip.description === undefined ? "no description" : Trip.description}
        </p>
        <button className="text-white bg-[var(--primary)] p-2 rounded-lg">
          join the trip
        </button>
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
