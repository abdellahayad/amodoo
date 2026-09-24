import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getTrip } from '@/api/Trips';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { startsLabel } from '@/lib/dates';

export default function WorkSpace() {
  const { userId, tripId } = useParams();
  const [trip, setTrip] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getTrip(tripId)
      .then((res) => setTrip(res.data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [tripId]);

  if (loading) return <p className="p-8">Loading workspace…</p>;
  if (error) return <p className="p-8 text-destructive">Error: {error}</p>;

  return (
    <main className="px-4 py-6 lg:px-8">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm" asChild>
            <Link to={`/trips/${userId}`}>← All trips</Link>
          </Button>
          <Badge variant="outline" className="font-mono text-2xs tracking-widest uppercase">
            {startsLabel(trip)}
          </Badge>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">Group chat</Button>
          <Button variant="outline" size="sm">Share</Button>
        </div>
      </div>

      <header className="relative overflow-hidden rounded-xl border border-border">
        {trip.cover_url
          ? <img src={trip.cover_url} alt={trip.title} className="h-[280px] w-full object-cover lg:h-[340px]" />
          : <div className="h-[280px] w-full bg-secondary lg:h-[340px]" />}

        <div className="absolute inset-0 bg-linear-to-t from-background via-background/40 to-transparent" />

        <div className="absolute inset-x-0 bottom-0 flex flex-col gap-4 p-4 lg:flex-row lg:items-end lg:justify-between lg:p-6">
          <div className="min-w-0">
            <span className="font-mono text-2xs tracking-widest text-muted-foreground uppercase">
              {trip.destination}
            </span>
            <h1 className="truncate font-display text-2xl leading-tight lg:text-3xl">{trip.title}</h1>
          </div>

          <div className="flex items-center gap-3">
            <div className="text-right leading-tight">
              <p className="text-sm font-semibold">{trip.crew} travellers</p>
              <p className="text-xs text-muted-foreground">${6 - trip.crew} spots left</p>
            </div>
            <div className="flex -space-x-2">this place for avatar</div>
          </div>
        </div>
      </header>
    </main>
  );
}
