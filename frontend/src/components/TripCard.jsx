import { daysUntil, formatDate } from '@/lib/dates';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

const startsLabel = (trip) => {
  const days = daysUntil(trip.start_date);
  if (days > 1) return `IN ${days} DAYS`;
  if (days === 1) return 'TOMORROW';
  if (days === 0) return 'TODAY';
  return daysUntil(trip.end_date) >= 0 ? 'ONGOING' : 'ENDED';
};

export default function TripCard({ trip }) {
  return (
    <article className="overflow-hidden rounded-lg border border-border bg-card text-card-foreground">
      
      <div className="relative">
        {trip.cover_url
          ? <img src={trip.cover_url} alt={trip.title} className="h-[206px] w-full object-cover" />
          : <div className="h-[206px] w-full bg-secondary" />}

        <Badge
          variant="outline"
          className="absolute top-3 right-3 bg-background/80 px-2.5 font-mono text-2xs tracking-widest uppercase backdrop-blur"
        >
          {startsLabel(trip)}
        </Badge>

        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-linear-to-t from-background/95 via-background/60 to-transparent px-4 pt-12 pb-3">
          <div className="min-w-0">
            <span className="font-mono text-2xs tracking-widest text-muted-foreground uppercase">
              {trip.destination}
            </span>
            <h3 className="truncate font-display text-xl leading-tight">{trip.title}</h3>
          </div>

        </div>
      </div>

      <div className="flex flex-col gap-3 p-4">

        <div className="flex items-center justify-between gap-3 text-sm text-muted-foreground">
          <span>{formatDate(trip.start_date)} – {formatDate(trip.end_date)}</span>
        </div>

        {/* TRAVELLERS */}
        <div className="flex items-center justify-between gap-3 border-t border-border pt-3">
          <div className="flex items-center gap-2">
            <div className="flex -space-x-2">{/* avatars, Step 5 */}</div>
            <div className="text-sm leading-tight">
              <p>3 travellers</p>
              <p className="text-xs text-muted-foreground">You are hosting</p>
            </div>
          </div>

          <Badge variant="outline" className="border-teal/40 px-2.5 font-mono text-2xs tracking-wider text-teal uppercase">
            2 spots left
          </Badge>
        </div>

        <div className="flex items-center justify-between gap-3 rounded-md border border-border bg-muted/50 px-3 py-2 text-sm">
          <span className="text-muted-foreground">2 travellers asked to join</span>
          <Button variant="outline" size="sm">Review</Button>
        </div>

        <div>
          <p className="mb-1.5 text-right text-xs text-muted-foreground">78% ready</p>
          <div className="h-1 overflow-hidden rounded-full bg-secondary">
            <div className="h-full w-[78%] rounded-full bg-teal" />
          </div>
        </div>

        <div className="flex items-center gap-2 pt-1">
          <Button className="flex-1">Open workspace</Button>
          <Button variant="outline">Group chat</Button>
          <Button variant="outline" size="icon" aria-label="More options">⋮</Button>
        </div>
      </div>
    </article>
  );
}
