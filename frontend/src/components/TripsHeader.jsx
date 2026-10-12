import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function TripsHeader({ tab, handleTabChange, stats = {} }) {
  return (
    <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
      <div>
        <p className="font-mono text-2xs tracking-widest text-primary uppercase">
          Your travel workspace
        </p>
        <h1 className="mt-2 text-3xl leading-none">Trips</h1>
        <p className="mt-2 text-md text-muted-foreground">
          Trips you started — manage who joins, plan together, keep everyone
          moving.
        </p>
      </div>

      <Tabs value={tab} onValueChange={handleTabChange}>
        <TabsList>
          <TabsTrigger
            value="hosting"
            className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
          >
            Trips I host{" "}
            <span className="font-mono text-sm opacity-60">{stats.hosted}</span>
          </TabsTrigger>
          <TabsTrigger
            value="joined"
            className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
          >
            Trips I joined{" "}
            <span className="font-mono text-sm opacity-60">{stats.joined}</span>
          </TabsTrigger>
        </TabsList>
      </Tabs>
    </div>
  );
}
