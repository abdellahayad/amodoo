import TripCard from "./TripCard";
import PaginationList from "./PaginationList";
import axios from "axios";
import { useEffect, useState } from "react";

export default function DiscoverTrips() {
  let [Response, setResponse] = useState(undefined);
  let [pageIndex, setPageIndex] = useState(0);

  async function fetchData(nextPage) {
    try {
      if (pageIndex + nextPage < 1) return;
      let Fullfiled = await axios.get(
        `/api/testApi/${pageIndex + nextPage}?oldPage=${pageIndex}`,
      );
      if (pageIndex != Fullfiled.data.page) {
        
          setPageIndex(Fullfiled.data.page);
          setResponse(Fullfiled);

      }
    } catch (e) {
      console.log(e);
    }
  }
  useEffect(() => {
      fetchData(1);
  }, []);

  let place = "morocco";
  if (Response === undefined) return;
  let Trips = Response.data;
  let array = [];
  for (const key in Trips) {
    if (key === "page" || key === "length") continue;
    array.push(<TripCard key={Trips[key].id} Trip={Trips[key]}></TripCard>);
  }

  if (Response === undefined) return <div></div>;
  return (
    <>
      <div className="flex flex-col flex-wrap content-start gap-4 w-full">
        <h2 className="self-start">Trips heading to {place}</h2>

        <div className="grid gird-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-4 md:gap-[2rem]">
          {array}
        </div>
      </div>
      <PaginationList
        pageIndex={pageIndex}
        setPageIndex={setPageIndex}
        fetchData={fetchData}
      />
    </>
  );
}
