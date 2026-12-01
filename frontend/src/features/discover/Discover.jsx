import DiscoverTitle from "./DiscoverTitle.jsx";
import DiscoverSelection from "./DiscoverSelection.jsx";
import DiscoverTrips from "./DiscoverTrips.jsx";
import AdvancedSearch from "./AdvancedSearch.jsx"
import { useState } from "react";
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../features/auth/AuthContext';

export default function DescoverPage() {
  const [pageOption, setPageOption] = useState({ page: 1, total: 10, sortBy: "asc", dest: "all" });
  const [fetchDataValue, setFechData] = useState(true);
  const { user } = useAuth();

  if (!user)
        return <Navigate to="/login" replace />;



  return (
    <div className=" flex   flex-wrap flex-col items-center px-3 md:px-7 mt-3 mb-15 ">
      <div className="md:min-w-md md:w-full lg:min-w-[890px] flex flex-col gap-5">
        <div className="flex gap-3 flex-col lg:flex-row lg:items-center lg:justify-between">
          <DiscoverTitle
          />
        </div>

        <AdvancedSearch setFechData={setFechData} setPageOption={setPageOption} />
        <DiscoverTrips fetchDataValue={fetchDataValue} setFechData={setFechData} setPageOption={setPageOption} pageOption={pageOption} />
      </div>
    </div>
  );
}
