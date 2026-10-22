import { useCallback, useEffect, useState } from 'react';
import { Search, ChevronLeft, ChevronRight, Pencil, Trash2, X } from 'lucide-react';
import { deleteAdminTrip, getAdminTrips, updateAdminTrip } from '../../api/adminApi';
import AdminNotice from '../../components/admin/AdminNotice';
import StatusBadge from '../../components/admin/StatusBadge';

const initialForm = (trip) => ({
  id: trip.id,
  title: trip.title || '',
  destination: trip.destination || '',
  stat: trip.stat || 'planning',
  visibility: trip.visibility || 'public',
  start_date: trip.start_date?.slice(0, 10) || '',
  end_date: trip.end_date?.slice(0, 10) || '',
  crew: trip.crew ?? 2,
});

export default function TripsPage() {
  const [trips, setTrips] = useState([]);
  const [meta, setMeta] = useState({ current_page: 1, last_page: 1, total: 0 });
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [visibility, setVisibility] = useState('');
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [selected, setSelected] = useState(null);
  const [saving, setSaving] = useState(false);

  const loadTrips = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const result = await getAdminTrips({ search: search.trim() || undefined, status: status || undefined, visibility: visibility || undefined, page, per_page: 15 });
      setTrips(result.data || []);
      setMeta({ current_page: result.current_page || 1, last_page: result.last_page || 1, total: result.total || 0 });
    } catch (err) {
      setError(err.response?.status === 403
        ? 'You do not have permission to manage trips.'
        : 'Could not load trips. Check the backend response and try again.');
    } finally {
      setLoading(false);
    }
  }, [search, status, visibility, page]);

  useEffect(() => { loadTrips(); }, [loadTrips]);

  async function handleSave(event) {
    event.preventDefault();
    setSaving(true);
    setError('');
    setNotice('');
    const payload = {
      title: selected.title,
      destination: selected.destination,
      stat: selected.stat,
      visibility: selected.visibility,
      start_date: selected.start_date || null,
      end_date: selected.end_date || null,
      crew: Number(selected.crew),
    };
    try {
      await updateAdminTrip(selected.id, payload);
      setSelected(null);
      setNotice('Trip updated.');
      await loadTrips();
    } catch (err) {
      setError(err.response?.data?.message || 'Could not update this trip. Check the dates and your permissions.');
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(trip) {
    if (!window.confirm(`Delete “${trip.title}”? This cannot be undone.`)) return;
    setError('');
    setNotice('');
    try {
      await deleteAdminTrip(trip.id);
      setNotice('Trip deleted.');
      if (trips.length === 1 && page > 1) setPage((current) => current - 1);
      else await loadTrips();
    } catch (err) {
      setError(err.response?.data?.message || 'Could not delete this trip. Only an admin can delete trips.');
    }
  }

  return (
    <div>
      <div className="mb-7">
        <p className="mb-2 text-sm text-slate-500">WanderMatch / Admin</p>
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div><h1 className="text-3xl font-semibold text-slate-900">Trips</h1><p className="mt-2 text-sm text-slate-500">Review trip details and keep listings up to date.</p></div>
          <p className="text-sm text-slate-500">{meta.total.toLocaleString()} trips</p>
        </div>
      </div>

      <AdminNotice>{error}</AdminNotice>
      <AdminNotice type="success">{notice}</AdminNotice>

      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="flex flex-col gap-3 border-b border-slate-100 p-4 lg:flex-row lg:items-center">
          <label className="relative block flex-1"><Search size={17} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" /><input value={search} onChange={(event) => { setSearch(event.target.value); setPage(1); }} placeholder="Search title, destination or owner" className="w-full rounded-lg border border-slate-200 bg-white py-2.5 pl-9 pr-3 text-sm outline-none focus:border-[#19B69F] focus:ring-2 focus:ring-[#19B69F]/10" /></label>
          <div className="flex flex-wrap gap-2">
            <select value={status} onChange={(event) => { setStatus(event.target.value); setPage(1); }} className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#19B69F]"><option value="">All statuses</option><option value="planning">Planning</option><option value="confirmed">Confirmed</option><option value="past">Past</option></select>
            <select value={visibility} onChange={(event) => { setVisibility(event.target.value); setPage(1); }} className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#19B69F]"><option value="">All visibility</option><option value="public">Public</option><option value="private">Private</option></select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[780px] text-left text-sm">
            <thead className="bg-slate-50 text-xs font-medium uppercase tracking-wide text-slate-500"><tr><th className="px-5 py-3">Trip</th><th className="px-5 py-3">Owner</th><th className="px-5 py-3">Dates</th><th className="px-5 py-3">Status</th><th className="px-5 py-3">Visibility</th><th className="px-5 py-3 text-right">Actions</th></tr></thead>
            <tbody className="divide-y divide-slate-100">
              {trips.map((trip) => (
                <tr key={trip.id} className="hover:bg-slate-50/70">
                  <td className="px-5 py-4"><p className="font-medium text-slate-800">{trip.title}</p><p className="mt-0.5 text-xs text-slate-500">{trip.destination || 'No destination'} · {trip.accepted_members_count ?? 0} joined</p></td>
                  <td className="px-5 py-4"><p className="text-slate-700">{trip.owner?.name || 'Unknown'}</p><p className="mt-0.5 text-xs text-slate-500">{trip.owner?.email || ''}</p></td>
                  <td className="px-5 py-4 text-slate-500">{trip.start_date ? new Date(`${trip.start_date.slice(0, 10)}T00:00:00`).toLocaleDateString() : 'Not set'}<span className="block text-xs text-slate-400">to {trip.end_date ? new Date(`${trip.end_date.slice(0, 10)}T00:00:00`).toLocaleDateString() : 'Not set'}</span></td>
                  <td className="px-5 py-4"><StatusBadge value={trip.stat} /></td>
                  <td className="px-5 py-4"><StatusBadge value={trip.visibility} /></td>
                  <td className="px-5 py-4"><div className="flex justify-end gap-1"><button type="button" title="Edit trip" onClick={() => setSelected(initialForm(trip))} className="rounded-md p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900"><Pencil size={16} /></button><button type="button" title="Delete trip" onClick={() => handleDelete(trip)} className="rounded-md p-2 text-slate-500 hover:bg-rose-50 hover:text-rose-700"><Trash2 size={16} /></button></div></td>
                </tr>
              ))}
              {!loading && trips.length === 0 && <tr><td colSpan="6" className="px-5 py-12 text-center text-sm text-slate-500">No trips found.</td></tr>}
              {loading && <tr><td colSpan="6" className="px-5 py-12 text-center text-sm text-slate-500">Loading trips…</td></tr>}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between border-t border-slate-100 px-4 py-3"><p className="text-xs text-slate-500">Page {meta.current_page} of {Math.max(meta.last_page, 1)}</p><div className="flex gap-2"><button type="button" disabled={page <= 1 || loading} onClick={() => setPage((current) => current - 1)} className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-50 disabled:opacity-40"><ChevronLeft size={16} /></button><button type="button" disabled={page >= meta.last_page || loading} onClick={() => setPage((current) => current + 1)} className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-50 disabled:opacity-40"><ChevronRight size={16} /></button></div></div>
      </section>

      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/30 p-4" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelected(null); }}>
          <form onSubmit={handleSave} className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-xl border border-slate-200 bg-white p-6 shadow-xl">
            <div className="mb-5 flex items-center justify-between"><h2 className="text-lg font-semibold text-slate-900">Edit trip</h2><button type="button" onClick={() => setSelected(null)} className="rounded-md p-1.5 text-slate-500 hover:bg-slate-100"><X size={18} /></button></div>
            <label className="mb-4 block text-sm font-medium text-slate-700">Title<input required value={selected.title} onChange={(event) => setSelected({ ...selected, title: event.target.value })} className="mt-1.5 w-full rounded-lg border border-slate-200 px-3 py-2.5 font-normal outline-none focus:border-[#19B69F]" /></label>
            <label className="mb-4 block text-sm font-medium text-slate-700">Destination<input required value={selected.destination} onChange={(event) => setSelected({ ...selected, destination: event.target.value })} className="mt-1.5 w-full rounded-lg border border-slate-200 px-3 py-2.5 font-normal outline-none focus:border-[#19B69F]" /></label>
            <div className="mb-4 grid gap-4 sm:grid-cols-2"><label className="block text-sm font-medium text-slate-700">Start date<input type="date" value={selected.start_date} onChange={(event) => setSelected({ ...selected, start_date: event.target.value })} className="mt-1.5 w-full rounded-lg border border-slate-200 px-3 py-2.5 font-normal outline-none focus:border-[#19B69F]" /></label><label className="block text-sm font-medium text-slate-700">End date<input type="date" min={selected.start_date || undefined} value={selected.end_date} onChange={(event) => setSelected({ ...selected, end_date: event.target.value })} className="mt-1.5 w-full rounded-lg border border-slate-200 px-3 py-2.5 font-normal outline-none focus:border-[#19B69F]" /></label></div>
            <div className="mb-6 grid gap-4 sm:grid-cols-2"><label className="block text-sm font-medium text-slate-700">Status<select value={selected.stat} onChange={(event) => setSelected({ ...selected, stat: event.target.value })} className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 font-normal outline-none focus:border-[#19B69F]"><option value="planning">Planning</option><option value="confirmed">Confirmed</option><option value="past">Past</option><option value="all">All</option></select></label><label className="block text-sm font-medium text-slate-700">Visibility<select value={selected.visibility} onChange={(event) => setSelected({ ...selected, visibility: event.target.value })} className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 font-normal outline-none focus:border-[#19B69F]"><option value="public">Public</option><option value="private">Private</option></select></label></div>
            <div className="flex justify-end gap-2"><button type="button" onClick={() => setSelected(null)} className="rounded-lg border border-slate-200 px-4 py-2 text-sm text-slate-600 hover:bg-slate-50">Cancel</button><button type="submit" disabled={saving} className="rounded-lg bg-[#19B69F] px-4 py-2 text-sm font-medium text-white hover:bg-[#149582] disabled:opacity-60">{saving ? 'Saving…' : 'Save changes'}</button></div>
          </form>
        </div>
      )}
    </div>
  );
}
