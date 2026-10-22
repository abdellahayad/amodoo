import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import "./TripsHeader.css";

export default function TripsHeader({ tab, handleTabChange, stats = {} }) {
  return (
    <div className="trips-header">
      <div>
        <p className="trips-header__eyebrow">Your travel workspace</p>
        <h1 className="trips-header__title">Trips</h1>
        <p className="trips-header__text">
          Trips you started — manage who joins, plan together, keep everyone
          moving.
        </p>
      </div>

      <Tabs value={tab} onValueChange={handleTabChange}>
        <TabsList>
          <TabsTrigger value="hosting" className="trips-header__tab">
            Trips I host{" "}
            <span className="trips-header__count">{stats.hosted}</span>
          </TabsTrigger>
          <TabsTrigger value="joined" className="trips-header__tab">
            Trips I joined{" "}
            <span className="trips-header__count">{stats.joined}</span>
          </TabsTrigger>
        </TabsList>
      </Tabs>
    </div>
  );
}
