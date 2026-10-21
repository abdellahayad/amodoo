import Image from "./image.png";
import TripCardUser from "./TripCardUser";
import { Heart, Share2 } from "lucide-react";

export default function TripCard() {
  let Trip = {
    name: "North & rif 5-day loop",
    user: "omar",
    date: "2015/01/22",
    description:
      "Planning the north — Chefchaouen, Akchour falls, then down to the coast. Two seats open for easy- going company.",
  };

  let reactionClass =
    "pointer rounded-sm inline-block w-[2.5rem] h-[2.5rem] bg-[#5d7470] ml-[1rem] flex flex-wrap content-center justify-items-center";
  let isLiked = true;
  let heartColor = "white";
  if (isLiked === true) heartColor = "#a5fff1";
  return (
    <div className="min-h-[27rem]  max-w-[26rem] lg:max-h-[40rem] lg:max-w-[28rem] box-border overflow-auto">
      <div className="w-full relative">
        <img src={Image} className="h-auto rounded-t-lg w-full"></img>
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
        <TripCardUser profileImage={Image}></TripCardUser>
        <p className="text-white">{Trip.description}</p>
        <button className="text-white bg-[var(--primary)] p-2 rounded-lg">join the trip</button>
      </div>
    </div>
  );
}
