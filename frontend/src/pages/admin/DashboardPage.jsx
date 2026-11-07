import { useEffect, useState } from "react";
import { Users, Map, CalendarDays, UserRoundCheck } from "lucide-react";
import { Link } from "react-router-dom";
import { getAdminStats } from "../../api/adminApi";
import AdminNotice from "../../components/admin/AdminNotice";
import StatusBadge from "../../components/admin/StatusBadge";

export default function DashboardPage() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getAdminStats()
      .then((data) => {
        setStats(data);
      })
      .catch((err) => {
        if (err.response?.status === 403) {
          setError("You do not have permission to view this page.");
        } else {
          setError("Could not load dashboard data.");
        }
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const formatNumber = (value) => {
    return Number(value || 0).toLocaleString();
  };

  return (
    <div>
      <div className="mb-7">
        <p className="text-sm text-slate-500">WanderMatch / Admin</p>
        <h1 className="text-3xl font-semibold text-slate-900">
          Overview
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          A quick look at what is happening on the platform.
        </p>
      </div>

      <AdminNotice>{error}</AdminNotice>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

        <div className="rounded-xl border bg-white p-5">
          <Users size={20} className="text-teal-600" />
          <p className="mt-3 text-sm text-slate-500">Registered users</p>
          <h2 className="mt-2 text-2xl font-semibold">
            {loading ? "..." : formatNumber(stats?.users?.total)}
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            {formatNumber(stats?.users?.new_this_month)} joined this month
          </p>
        </div>

        <div className="rounded-xl border bg-white p-5">
          <Map size={20} className="text-teal-600" />
          <p className="mt-3 text-sm text-slate-500">Trips created</p>
          <h2 className="mt-2 text-2xl font-semibold">
            {loading ? "..." : formatNumber(stats?.trips?.total)}
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Across the platform
          </p>
        </div>

        <div className="rounded-xl border bg-white p-5">
          <CalendarDays size={20} className="text-teal-600" />
          <p className="mt-3 text-sm text-slate-500">Upcoming trips</p>
          <h2 className="mt-2 text-2xl font-semibold">
            {loading ? "..." : formatNumber(stats?.trips?.upcoming)}
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Starting today or later
          </p>
        </div>

        <div className="rounded-xl border bg-white p-5">
          <UserRoundCheck size={20} className="text-teal-600" />
          <p className="mt-3 text-sm text-slate-500">Accepted memberships</p>
          <h2 className="mt-2 text-2xl font-semibold">
            {loading ? "..." : formatNumber(stats?.memberships?.accepted)}
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            {formatNumber(stats?.memberships?.pending)} requests pending
          </p>
        </div>

      </div>

      <div className="mt-8 grid gap-5 xl:grid-cols-2">

        <section className="rounded-xl border bg-white">
          <div className="flex items-center justify-between border-b p-5">
            <div>
              <h2 className="font-semibold">Recent users</h2>
              <p className="mt-1 text-xs text-slate-500">
                Latest accounts created
              </p>
            </div>

            <Link
              to="/admin/users"
              className="flex items-center gap-1 text-sm text-teal-700"
            >
              All users
            </Link>
          </div>

          {loading && <p className="p-5 text-sm">Loading users...</p>}

          {!loading && stats?.recent_users?.length === 0 && (
            <p className="p-5 text-sm text-slate-500">No users to show yet.</p>
          )}

          {stats?.recent_users?.map((user) => (
            <div
              key={user.id}
              className="flex items-center gap-3 border-b p-4"
            >
              <img src={user.avatar_url} 
              className="size-9 rounded-full object-cover"/>

              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">
                  {user.name}
                </p>
                <p className="truncate text-xs text-slate-500">
                  {user.email}
                </p>
              </div>

              <span className="text-xs text-slate-400">
                {user.created_at
                  ? new Date(user.created_at).toLocaleDateString()
                  : "-"}
              </span>
            </div>
          ))}
        </section>

        <section className="rounded-xl border bg-white">
          <div className="flex items-center justify-between border-b p-5">
            <div>
              <h2 className="font-semibold">Recent trips</h2>
              <p className="mt-1 text-xs text-slate-500">
                Recently added to WanderMatch
              </p>
            </div>

            <Link
              to="/admin/trips"
              className="flex items-center gap-1 text-sm text-teal-700"
            >
              All trips
            </Link>
          </div>

          {loading && <p className="p-5 text-sm">Loading trips...</p>}

          {!loading && stats?.recent_trips?.length === 0 && (
            <p className="p-5 text-sm text-slate-500">No trips to show yet.</p>
          )}

          {stats?.recent_trips?.map((trip) => (
            <div
              key={trip.id}
              className="flex items-center gap-3 border-b p-4"
            >
              <Map size={20} className="text-teal-600" />

              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">
                  {trip.title}
                </p>
                <p className="truncate text-xs text-slate-500">
                  {trip.destination || "No destination"}
                  {trip.owner?.name && ` · ${trip.owner.name}`}
                </p>
              </div>

              <StatusBadge value={trip.stat} />
            </div>
          ))}
        </section>

      </div>
    </div>
  );
}
