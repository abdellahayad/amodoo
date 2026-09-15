import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getTrips, getTripStats } from '@/api/Trips';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import TripCard from '@/components/TripCard';

const daysUntil = (date) => Math.ceil((new Date(date) - Date.now()) / (1000 * 60 * 60 * 24));

export default function TripList() {
  const { userId } = useParams();
  const [trips, setTrips] = useState([]);
  const [stats, setStats] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState('hosting');

  useEffect(() => {
    Promise.all([getTrips(), getTripStats(userId)])
      .then(([trips, stats]) => {
        setTrips(trips);
        setStats(stats);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [userId]);

  if (loading) return <p>Loading trips…</p>;
  if (error) return <p className="text-destructive">Error: {error}</p>;

  const hosted = trips.filter((trip) => String(trip.owner_id) === userId);
  const next = hosted
    .filter((trip) => daysUntil(trip.start_date) >= 0)
    .sort((a, b) => a.start_date.localeCompare(b.start_date))[0];

  return (
    <main>
      <div className="mb-[38px] flex items-start justify-between gap-10">
        <div className="pt-1">
          <div className="mb-3.5 flex items-center gap-[9px]">
            <span className="h-px w-[22px] bg-primary" />
            <span className="font-mono text-2xs tracking-widest text-primary">YOUR TRAVEL WORKSPACE</span>
          </div>
          <h1 className="mb-2.5 text-3xl leading-none">Trips</h1>
          <p className="text-md leading-normal font-light text-muted-foreground">
            Trips you started — manage who joins, plan together, keep everyone moving.
          </p>
        </div>

        <div className="flex flex-none flex-col gap-3">
          <Tabs value={tab} onValueChange={setTab}>
            <TabsList>
              <TabsTrigger value="all">
                All trips <span className="font-mono text-sm font-normal text-foreground/40">{stats.total}</span>
              </TabsTrigger>
              <TabsTrigger value="hosting">
                Trips I host <Badge className="h-5 min-w-5 px-1.5 font-semibold">{stats.hosted}</Badge>
              </TabsTrigger>
              <TabsTrigger value="joined">
                Trips I joined <span className="font-mono text-sm font-normal text-foreground/40">{stats.joined}</span>
              </TabsTrigger>
            </TabsList>
          </Tabs>

          <div className="grid grid-cols-2 gap-3">
            <Card className="gap-2 p-4">
              <span className="font-mono text-xs tracking-wide text-foreground/40">NEXT DEPARTURE</span>
              <span className="flex items-baseline gap-2">
                <span className="font-display text-xl leading-none">{next ? daysUntil(next.start_date) : '—'}</span>
                <span className="text-xs text-foreground/45">{next ? `days · ${next.destination}` : 'no upcoming trip'}</span>
              </span>
            </Card>
          </div>
        </div>
      </div>

      <div>
        <h2>Trips you are hosting</h2>
        <span></span>
        <span></span>
        <div>
          <button>
            <span></span>
            <span></span>
          </button>
          <button>
            <span></span>
            <span></span>
          </button>
        </div>
        <div className="grid grid-cols-3 gap-3">
          {hosted.map((trip) => (
            <TripCard key={trip.id} trip={trip} />
          ))}
        </div>
      </div>
    </main>
  );
}
