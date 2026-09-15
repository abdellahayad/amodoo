import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const formatDate = (date) =>
  new Date(date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });

export default function TripCard({ trip }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{trip.title}</CardTitle>
        <CardDescription>{trip.destination}</CardDescription>
      </CardHeader>
      <CardContent className="font-mono text-xs text-muted-foreground">
        {formatDate(trip.start_date)} → {formatDate(trip.end_date)}
      </CardContent>
    </Card>
  );
}
