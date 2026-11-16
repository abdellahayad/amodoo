import TripCard from "./TripCard";
import PaginationList from "./PaginationList";
import axios from "axios";
import { useEffect, useState } from "react";
import AdvancedSearch from "./AdvancedSearch";
export default function DiscoverTrips({ pageOption, setPageOption, fetchDataValue, setFechData }) {
  let [Response, setResponse] = useState(undefined);

  async function fetchData(pageOption) {

    let pageIndex = pageOption.page;
    let total = pageOption.total;
    let sortBy = pageOption.sortBy;
    let dest = pageOption.dest;
    setFechData(false);

    try {
      let Fullfiled = await axios.get(
        `/api/trip/cards/${pageIndex}?total=${total}&sortBy=${sortBy}&dest=${pageOption.dest}`,
      );
      console.log(Fullfiled.data.page)
      if (Fullfiled.data.page != pageIndex) {
        console.log(Fullfiled.data.page)
        setPageOption({ ...pageOption, page: Fullfiled.data.page })
        return;
      }
      setResponse(Fullfiled);
    } catch (e) {
      console.log(e);
    }

  }

  useEffect(() => {
    if (fetchDataValue)
      fetchData(pageOption);
  }, [fetchDataValue]);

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
      <h2 className="self-start content-start text-md md:text-lg">Trips heading to {place}</h2>
      <div className="flex flex-col flex-wrap content-center md:content-start gap-4 w-full">

        <div className="grid gird-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-4 md:gap-[2rem]">
          {array}
        </div>
      </div>
      <PaginationList
        pageOption={pageOption}
        setFechData={setFechData}
        setPageOption={setPageOption}
      />
    </ >

  );
}
