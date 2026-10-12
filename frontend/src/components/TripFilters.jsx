import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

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
    <div className="mb-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
      <h2 className="font-display">Your Trips</h2>

      <div className="flex flex-wrap items-center gap-2">
        <Tabs value={filter} onValueChange={onFilterChange}>
          <TabsList>
            <TabsTrigger value="all">
              All{" "}
              <span className="font-mono text-sm opacity-60">
                {count("all")}
              </span>
            </TabsTrigger>
            <TabsTrigger value="planning">
              Planning{" "}
              <span className="font-mono text-sm opacity-60">
                {count("planning")}
              </span>
            </TabsTrigger>
            <TabsTrigger value="confirmed">
              Confirmed{" "}
              <span className="font-mono text-sm opacity-60">
                {count("confirmed")}
              </span>
            </TabsTrigger>
            <TabsTrigger value="past">
              Past{" "}
              <span className="font-mono text-sm opacity-60">
                {count("past")}
              </span>
            </TabsTrigger>
          </TabsList>
        </Tabs>

        {children}
      </div>
    </div>
  );
}
