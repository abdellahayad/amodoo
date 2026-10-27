import DiscoverTitle from "./DiscoverTitle.jsx";
import DiscoverSelection from "./DiscoverSelection.jsx";
import DiscoverTrips from "./DiscoverTrips.jsx";
import axios from "axios";
import { useState } from "react";

export default function DescoverPage() {
  const [ConnectPeople, setConnectPeople] = useState(true);
  const [ConnectTrips, setConnectTrips] = useState(false);
  
  // axios.get(`/api/testApi`).then(res => console.log(res.status));
  return (
    <div className=" flex   flex-wrap flex-col content-center pl-[25px] pr-[25px] pt-[24px] pb-[110px]">
      <div className="md:min-w-md md:w-full lg:min-w-[900px] flex flex-col gap-5">
        <div className="flex gap-3 flex-col lg:flex-row lg:items-center lg:justify-between">
          <DiscoverTitle
            ConnectPeople={ConnectPeople}
            ConnectTrips={ConnectTrips}
          />
          <DiscoverSelection
            ConnectPeople={ConnectPeople}
            ConnectTrips={ConnectTrips}
            setConnectPeople={setConnectPeople}
            setConnectTrips={setConnectTrips}
          />
        </div>

        <DiscoverTrips />
      </div>
    </div>
  );
}
