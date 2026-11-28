import DiscoverTitle from "./DiscoverTitle.jsx";
import DiscoverSelection from "./DiscoverSelection.jsx";
import DiscoverTrips from "./DiscoverTrips.jsx";
import AdvancedSearch from "./AdvancedSearch.jsx"
import { useState } from "react";
import { useAuth } from "../auth/AuthContext";
import { Navigate } from "react-router-dom"

export default function DescoverPage() {
  const [pageOption, setPageOption] = useState({ page: 1, total: 10, sortBy: "asc", dest: "all" });
  const [fetchDataValue, setFechData] = useState(true);

  const { user } = useAuth();

  if (!user)
    return <Navigate to="/login" replace />;
  return (
    <div className=" flex   flex-wrap flex-col items-center pl-[25px] pr-[25px] pt-[24px] pb-[110px]">
      <div className="md:min-w-md md:w-full lg:min-w-[900px] flex flex-col gap-5">
        <div className="flex gap-3 flex-col lg:flex-row lg:items-center lg:justify-between">
          <DiscoverTitle
          />
          <DiscoverSelection
          />
        </div>

        <AdvancedSearch setFechData={setFechData} setPageOption={setPageOption} />
        <DiscoverTrips fetchDataValue={fetchDataValue} setFechData={setFechData} setPageOption={setPageOption} pageOption={pageOption} />
      </div>
    </div>
  );
}
