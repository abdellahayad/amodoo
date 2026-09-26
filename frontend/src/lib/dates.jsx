const DAY_MS = 1000 * 60 * 60 * 24;

export const daysUntil = (date) => {
  const now = new Date();
  const today = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
  const target = new Date(date);
  const day = Date.UTC(target.getUTCFullYear(), target.getUTCMonth(), target.getUTCDate());
  return Math.round((day - today) / DAY_MS);
};

export const formatDate = (date) =>
  new Date(date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });

export const startsLabel = (trip) => {
  const days = daysUntil(trip.start_date);
  if (days > 1) return `IN ${days} DAYS`;
  if (days === 1) return 'TOMORROW';
  if (days === 0) return 'TODAY';
  return daysUntil(trip.end_date) >= 0 ? 'ONGOING' : 'ENDED';
};
