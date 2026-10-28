import { useCallback, useEffect, useState } from 'react';
import {
  Search,
  Users,
  Trash2,
  X,
} from 'lucide-react';

import {
  deleteAdminTrip,
  getAdminTrips,
  getAdminTripMembers,
  removeAdminTripMember,
} from '../../api/adminApi';

import AdminNotice from '../../components/admin/AdminNotice';
import StatusBadge from '../../components/admin/StatusBadge';

import { formatDate } from '/src/lib/dates.jsx';

export default function TripsPage() {
  const [trips, setTrips] = useState([]);
  const [meta, setMeta] = useState({
    total: 0,
  });

  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [visibility, setVisibility] = useState('');

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  const [selected, setSelected] = useState(null);
  const [members, setMembers] = useState([]);
  const [loadingMembers, setLoadingMembers] = useState(false);
  const [removingMember, setRemovingMember] = useState(null);

  const loadTrips = useCallback(async () => {
    setLoading(true);
    setError('');

    try {
      const result = await getAdminTrips({
        search: search.trim() || undefined,
        status: status || undefined,
        visibility: visibility || undefined,
      });

      setTrips(result.data || []);

      setMeta({
        total: result.total || 0,
      });
    } catch (err) {
      setError(
        err.response?.status === 403
          ? 'You do not have permission to manage trips.'
          : 'Could not load trips. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  }, [search, status, visibility]);

  useEffect(() => {
    loadTrips();
  }, [loadTrips]);


  async function openTripMembers(trip) {
    setSelected(trip);
    setMembers([]);
    setLoadingMembers(true);
    setError('');
    setNotice('');

    try {
      const result = await getAdminTripMembers(trip.id);

      const tripMembers = Array.isArray(result)
        ? result
        : result.data ?? result.members ?? [];

      setMembers(tripMembers);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          'Could not load trip members.'
      );
    } finally {
      setLoadingMembers(false);
    }
  }

  function closeTripMembers() {
    setSelected(null);
    setMembers([]);
    setLoadingMembers(false);
    setRemovingMember(null);
  }

  async function handleRemoveMember(member) {
    const user = member.owner_user || member.ownerUser || member;
    const memberName = user.name || 'this member';

    if (
      !window.confirm(
        `Remove ${memberName} from this trip? This will not delete their account.`
      )
    ) {
      return;
    }

    setRemovingMember(member.id);
    setError('');
    setNotice('');

    try {
      await removeAdminTripMember(selected.id, member.id);

      setMembers((current) =>
        current.filter((item) => item.id !== member.id)
      );

      setNotice(`${memberName} was removed from the trip.`);
      await loadTrips();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          'Could not remove this member.'
      );
    } finally {
      setRemovingMember(null);
    }
  }

  async function handleDelete(trip) {
    if (!window.confirm(`Delete "${trip.title}"? This cannot be undone.`)) {
      return;
    }

    setError('');
    setNotice('');

    try {
      await deleteAdminTrip(trip.id);

      setNotice('Trip deleted successfully.');
      await loadTrips();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          'Could not delete this trip.'
      );
    }
  }

  return (
    <div>
      <div className="mb-7">
        <p className="mb-2 text-sm text-slate-500">
          WanderMatch / Admin
        </p>

        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className="text-3xl font-semibold text-slate-900">
              Trips
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              Manage trips and their members.
            </p>
          </div>

          <p className="text-sm text-slate-500">
            {meta.total.toLocaleString()} trips
          </p>
        </div>
      </div>

      <AdminNotice>{error}</AdminNotice>
      <AdminNotice type="success">{notice}</AdminNotice>

      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="flex flex-col gap-3 border-b border-slate-100 p-4 lg:flex-row lg:items-center">
          <label className="relative block flex-1">
            <Search
              size={17}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              value={search}
              onChange={(event) => {
                setSearch(event.target.value);
              }}
              placeholder="Search title, destination or owner"
              className="w-full rounded-lg border border-slate-200 bg-white py-2.5 pl-9 pr-3 text-sm outline-none focus:border-[#19B69F] focus:ring-2 focus:ring-[#19B69F]/10"
            />
          </label>

          <div className="flex flex-wrap gap-2">
            <select
              value={status}
              onChange={(event) => {
                setStatus(event.target.value);
              }}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#19B69F]"
            >
              <option value="">All statuses</option>
              <option value="planning">Planning</option>
              <option value="confirmed">Confirmed</option>
              <option value="past">Past</option>
            </select>

            <select
              value={visibility}
              onChange={(event) => {
                setVisibility(event.target.value);
              }}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#19B69F]"
            >
              <option value="">All visibility</option>
              <option value="public">Public</option>
              <option value="private">Private</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[780px] text-left text-sm">
            <thead className="bg-slate-50 text-xs font-medium uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-5 py-3">Trip</th>
                <th className="px-5 py-3">Owner</th>
                <th className="px-5 py-3">Dates</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3">Visibility</th>
                <th className="px-5 py-3 text-right">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {trips.map((trip) => (
                <tr
                  key={trip.id}
                  className="hover:bg-slate-50/70"
                >
                  <td className="px-5 py-4">
                    <p className="font-medium text-slate-800">
                      {trip.title}
                    </p>

                    <p className="mt-0.5 text-xs text-slate-500">
                      {trip.destination || 'No destination'} ·{' '}
                      {trip.accepted_members_count ?? 0} joined
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <p className="text-slate-700">
                      {trip.owner?.name || 'Unknown'}
                    </p>

                    <p className="mt-0.5 text-xs text-slate-500">
                      {trip.owner?.email || ''}
                    </p>
                  </td>

                  <td className="px-5 py-4 text-slate-500">
                    {trip.start_date ? formatDate(trip.start_date) : 'Not set'}

                    <span className="block text-xs text-slate-400">
                      to{' '}
                      {trip.end_date ? formatDate(trip.end_date) : 'Not set'}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <StatusBadge value={trip.stat} />
                  </td>

                  <td className="px-5 py-4">
                    <StatusBadge value={trip.visibility} />
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex justify-end gap-1">
                      <button
                        type="button"
                        title="Manage trip members"
                        onClick={() => openTripMembers(trip)}
                        className="rounded-md p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                      >
                        <Users size={16} />
                      </button>

                      <button
                        type="button"
                        title="Delete trip"
                        onClick={() => handleDelete(trip)}
                        className="rounded-md p-2 text-slate-500 hover:bg-rose-50 hover:text-rose-700"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {!loading && trips.length === 0 && (
                <tr>
                  <td
                    colSpan="6"
                    className="px-5 py-12 text-center text-sm text-slate-500"
                  >
                    No trips found.
                  </td>
                </tr>
              )}

              {loading && (
                <tr>
                  <td
                    colSpan="6"
                    className="px-5 py-12 text-center text-sm text-slate-500"
                  >
                    Loading trips...
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/30 p-4"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              closeTripMembers();
            }
          }}
        >
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-xl border border-slate-200 bg-white p-6 shadow-xl">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold text-slate-900">
                  Trip members
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  {selected.title}
                </p>
              </div>

              <button
                type="button"
                onClick={closeTripMembers}
                className="rounded-md p-1.5 text-slate-500 hover:bg-slate-100"
              >
                <X size={18} />
              </button>
            </div>

            <div className="mb-3 flex items-center justify-between">
              <h3 className="font-medium text-slate-800">
                Members
              </h3>

              <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs text-slate-600">
                {members.length} members
              </span>
            </div>

            {loadingMembers ? (
              <p className="py-5 text-center text-sm text-slate-500">
                Loading members...
              </p>
            ) : members.length === 0 ? (
              <p className="rounded-lg bg-slate-50 p-4 text-sm text-slate-500">
                No members found for this trip.
              </p>
            ) : (
              <div className="max-h-80 divide-y divide-slate-100 overflow-y-auto rounded-lg border border-slate-200">
                {members.map((member) => {
                  const user = member.owner_user || member.ownerUser;

                  return (
                    <div
                      key={member.id}
                      className="flex items-center justify-between gap-3 p-3"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-slate-800">
                          {user.name || 'Unknown user'}
                        </p>

                        <p className="truncate text-xs text-slate-500">
                          {user.email || 'No email'}
                        </p>

                        {member.status && (
                          <p className="mt-1 text-xs text-slate-500">
                            Status: {member.status}
                          </p>
                        )}
                      </div>

                      <button
                        type="button"
                        disabled={removingMember === member.id}
                        onClick={() => handleRemoveMember(member)}
                        className="shrink-0 rounded-lg border border-rose-200 px-3 py-2 text-xs font-medium text-rose-600 hover:bg-rose-50 disabled:opacity-50"
                      >
                        {removingMember === member.id
                          ? 'Removing...'
                          : 'Remove'}
                      </button>
                    </div>
                  );
                })}
              </div>
            )}

            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={closeTripMembers}
                className="rounded-lg border border-slate-200 px-4 py-2 text-sm text-slate-600 hover:bg-slate-50"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}