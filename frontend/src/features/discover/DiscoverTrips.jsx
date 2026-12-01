import TripCard from "./TripCard";
import PaginationList from "./PaginationList";
import axios from "axios";
import { useEffect, useState } from "react";
import AdvancedSearch from "./AdvancedSearch";
export default function DiscoverTrips({ pageOption, setPageOption, fetchDataValue, setFechData }) {
  let [Response, setResponse] = useState(undefined);

  async function fetchData(pageOption) {

    let { page, total, sortBy, dest, op, search } = pageOption;
    setFechData(false);

    try {
      let Fullfiled = await axios.get(
        `/api/trip/cards/${page}?total=${total}&sortBy=${sortBy}&dest=${dest}&search=${search}`,
      );

      if (Fullfiled.data.length === 0 && op !== undefined) {
        setPageOption({ ...pageOption, page: (pageOption.page - 1) > 1 ? pageOption.page - 1 : 1, })
      }
      else
        setResponse(Fullfiled);

    } catch (e) {
      // console.log(e);
    }

  }

  useEffect(() => {
    if (fetchDataValue)
      fetchData(pageOption);
  }, [fetchDataValue]);

  let place = "morocco";






  if (Response === undefined) return <PaginationList
    pageOption={pageOption}
    setFechData={setFechData}
    setPageOption={setPageOption}
  />;

  let Trips = Response.data;
  let array = [];
  for (const key in Trips) {
    if (key === "page" || key === "length") continue;
    array.push(<TripCard key={Trips[key].id} Trip={Trips[key]}></TripCard>);
  }

  return (

    <>
      <h2 className="self-start content-start text-md md:text-lg">Trips heading to {place}</h2>
      <div className="flex flex-col flex-wrap content-center md:content-start gap-4 w-full">

        {(array.length === 0) ?
          <div className="w-full flex flex-col items-center justify-center gap-3 p-8 min-h-64 text-center bg-white border border-slate-200 rounded-xl">
            <div className="p-4 rounded-full bg-sky-100 text-sky-600 text-3xl">
              🌍
            </div>

            <h2 className="text-lg font-semibold text-slate-800">
              No trips found
            </h2>

            <p className="text-sm text-slate-500 max-w-xs">
              No trips match your search right now. Try changing your filters or check back later for new adventures!
            </p>
          </div>
          :
          <div className="grid gird-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-4 md:gap-[2rem] box-border px-2">
            {array}
          </div>
        }

      </div>
      <PaginationList
        pageOption={pageOption}
        setFechData={setFechData}
        setPageOption={setPageOption}
      />
    </ >

  );
}
