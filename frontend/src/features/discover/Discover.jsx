import DiscoverTitle from "./DiscoverTitle.jsx";
import DiscoverSelection from "./DiscoverSelection.jsx";
import { useState } from "react";

export default function DescoverPage() {
  const [ConnectPeople, setConnectPeople] = useState(true);
  const [ConnectTrips, setConnectTrips] = useState(false);

  return (
    <div className=" flex  flex-wrap flex-col content-center pl-[18px] pr-[18px] pt-[24px] pb-[110px]">
      <div className="md:min-w-md md:w-full lg:min-w-[900px] flex flex-col">
        <div className="flex gap-3 flex-col lg:flex-row lg:items-center lg:justify-around">
          <DiscoverTitle
            ConnectPeople={ConnectPeople}
            ConnectTrips={ConnectTrips}
          />
          <DiscoverSelection
            ConnectPeople={ConnectPeople}
            ConnectTrips={ConnectTrips}
            setConnectPeople={setConnectPeople}
            setConnectTrips={setConnectTrips}
          ></DiscoverSelection>
        </div>
      </div>
    </div>
  );
}
