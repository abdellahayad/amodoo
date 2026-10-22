import TripCard from "./TripCard";
import Img1 from "./image.png";
import Img2 from "./image2.png";
import Profile1 from "./profile.png";

export default function DiscoverTrips() {
  let place = "Morocco";
  let Trip = {
    name: "North & rif 5-day loop",
    user: "omar",
    date: "2015/01/22",
    img: Img1,
    profile: Profile1,
    description:
      "Planning the north — Chefchaouen, Akchour falls, then down to the coast. Two seats open for easy- going company.",
  };
  let Trip2 = {
    name: "North & rif 5-day loop",
    user: "omar",
    date: "2015/01/22",
    img: Img2,
    profile: Profile1,
    description:
      "Planning the north — Chefchaouen, Akchour falls, then down to the coast. Two seats open for easy- going company.",
  };
  {Trip.description = "a"};
  return (
    <div className="flex flex-col flex-wrap content-start gap-4 w-full">
      <h2 className="self-start">Trips heading to {place}</h2>

      <div className="grid gird-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-[2rem]">
        <TripCard Trip={Trip}/>
        <TripCard Trip={Trip2}/>
      </div>
    </div>
  );
}
