import { useEffect, useState } from "react";
import { getLandingStats } from "../../api/Stats";

export default function Stats() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    getLandingStats()
      .then((data) => setStats(data))
      .catch(() => setError(true));
  }, []);

  return (
    <div className="mt-11 flex flex-wrap justify-between gap-5 text-center">

      <div>
        <b className="block font-serif text-[26px] text-[#2fd6a7]">
          {stats ? stats.trips_created.toLocaleString() : "—"}
        </b>
        <small className="text-xs text-[#cfd8d4]">
          Trips created
        </small>
      </div>

      <div>
        <b className="block font-serif text-[26px] text-[#2fd6a7]">
          {stats ? stats.travelers.toLocaleString() : "—"}
        </b>
        <small className="text-xs text-[#cfd8d4]">
          Travelers
        </small>
      </div>

      <div>
        <b className="block font-serif text-[26px] text-[#2fd6a7]">
          {stats ? stats.destinations.toLocaleString() : "—"}
        </b>
        <small className="text-xs text-[#cfd8d4]">
          Destinations
        </small>
      </div>

      <div>
        <b className="block font-serif text-[26px] text-[#2fd6a7]">
          {stats ? stats.accepted_memberships.toLocaleString() : "—"}
        </b>
        <small className="text-xs text-[#cfd8d4]">
          Accepted memberships
        </small>
      </div>

      {error && (
        <p className="w-full text-xs text-[#cfd8d4]">
          Statistics are temporarily unavailable.
        </p>
      )}

    </div>
  );
}