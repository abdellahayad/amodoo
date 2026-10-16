
import { useEffect, useState } from "react";
import { getLandingStats } from "@/api/Stats";

export default function Stats() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    let active = true;

    getLandingStats()
      .then((data) => {
        if (active) setStats(data);
      })
      .catch(() => {
        if (active) setError(true);
      });

    return () => {
      active = false;
    };
  }, []);

  const items = [
    {
      value: stats?.trips_created,
      label: "Trips created",
    },
    {
      value: stats?.travelers,
      label: "Travelers",
    },
    {
      value: stats?.destinations,
      label: "Destinations",
    },
    {
      value: stats?.accepted_memberships,
      label: "Accepted memberships",
    },
  ];

  return (
    <div className="mt-11 flex flex-wrap justify-between gap-5 text-center">
      {items.map((item) => (
        <div key={item.label}>
          <b className="block font-serif text-[26px] text-[#2fd6a7]">
            {stats ? item.value.toLocaleString() : "—"}
          </b>

          <small className="text-xs text-[#cfd8d4]">
            {item.label}
          </small>
        </div>
      ))}

      {error && (
        <p className="w-full text-xs text-[#cfd8d4]">
          Statistics are temporarily unavailable.
        </p>
      )}
    </div>
  );
}
