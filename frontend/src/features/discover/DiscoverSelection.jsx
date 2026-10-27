import { Button } from "../../components/ui/button";
import { MapPinned } from "lucide-react";
import { UsersRound } from "lucide-react";

export default function DiscoverTitle({
  ConnectTrips,
  ConnectPeople,
  setConnectTrips,
  setConnectPeople,
}) {
 
  let classNameValue = `transition-colors w-full rounded-md p-3 border-green-300 text-start`
  return (
    <div className="lg:h-15 lg:w-95 rounded-md bg-[#5d7470] text-white p-2 flex flex-col md:flex-row content-center  w-full ">
      <button
        onClick={() => {
          console.log(ConnectPeople)
          setConnectTrips(false);
          setConnectPeople(true);
        }}
        className={classNameValue}
        style={{backgroundColor: ConnectPeople && "var(--primary)"}}
      >
        <div className="flex gap-2 flex-wrap items-center">
          <UsersRound size="16" />
          <p>Connect with people</p>
        </div>
      </button>

      <button
        onClick={() => {
          setConnectPeople(false);
          setConnectTrips(true);
        }}
        className={classNameValue}
        style={{backgroundColor: ConnectTrips && "var(--primary)" }}
      >
        <div className="flex gap-2 flex-wrap items-center">
          <MapPinned size="16" />
          <p>Connect on trips</p>
        </div>
      </button>
    </div>
  );
}
