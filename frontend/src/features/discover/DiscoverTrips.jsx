import TripCard from "./TripCard";
export default function DiscoverTrips() {
  let place = "Morocco";
  return <div className="flex flex-col flex-wrap content-start gap-4 w-full">
    <h2 className="self-start">Trips heading to {place}</h2>
    <div className="grid gird-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-[0.5rem]">
      <TripCard />
      <TripCard />
      <TripCard />
      <TripCard />
    </div>
  </div>;
}
