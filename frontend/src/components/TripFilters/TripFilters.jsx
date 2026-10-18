import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import "./TripFilters.css";

export default function TripFilters({
  filter,
  onFilterChange,
  trips = [],
  children,
}) {
  const count = (stat) =>
    stat === "all"
      ? trips.length
      : trips.filter((trip) => trip.stat === stat).length;

  return (
    <div className="trip-filters">
      <h2 className="trip-filters__title">Your Trips</h2>

      <div className="trip-filters__row">
        <Tabs value={filter} onValueChange={onFilterChange}>
          <TabsList>
            <TabsTrigger value="all">
              All <span className="trip-filters__count">{count("all")}</span>
            </TabsTrigger>
            <TabsTrigger value="planning">
              Planning{" "}
              <span className="trip-filters__count">{count("planning")}</span>
            </TabsTrigger>
            <TabsTrigger value="confirmed">
              Confirmed{" "}
              <span className="trip-filters__count">{count("confirmed")}</span>
            </TabsTrigger>
            <TabsTrigger value="past">
              Past <span className="trip-filters__count">{count("past")}</span>
            </TabsTrigger>
          </TabsList>
        </Tabs>

        {children}
      </div>
    </div>
  );
}
