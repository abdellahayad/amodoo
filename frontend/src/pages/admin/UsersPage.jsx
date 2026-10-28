import { useCallback, useEffect, useState } from "react";
import { Search, X } from "lucide-react";

import { useAuth } from "../../features/auth/AuthContext";
import { getAdminUsers, updateAdminUser, banAdminUser } from "../../api/adminApi";

import AdminNotice from "../../components/admin/AdminNotice";
import StatusBadge from "../../components/admin/StatusBadge";


const roles = ["user", "moderator", "admin"];

const banDurations = [
  { value: "1_hour", label: "1 hour" },
  { value: "24_hours", label: "24 hours" },
  { value: "7_days", label: "7 days" },
  { value: "30_days", label: "30 days" },
  { value: "permanent", label: "Permanent" },
];

function getRole(user) {
  const role = user.roles?.[0];

  if (typeof role === "string") return role;

  return role?.name || user.role || "user";
}

function isUserBanned(user) {
  if (!user.banned_at)
    return false;
  if (!user.banned_until)
    return true;

  return new Date(user.banned_until) > new Date();
}

export default function UsersPage() {
  const { user: currentUser } = useAuth();

  const currentRole =
    typeof currentUser?.roles?.[0] === "string"
      ? currentUser.roles[0]
      : currentUser?.roles?.[0]?.name || currentUser?.role;

  const isAdmin = currentRole === "admin";
  const isModerator = currentRole === "moderator";

  const [users, setUsers] = useState([]);
  const [total, setTotal] = useState(0);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("");
  const [selectedUser, setSelectedUser] = useState(null);
  const [selectedRole, setSelectedRole] = useState("user");
  const [banDuration, setBanDuration] = useState("24_hours");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const loadUsers = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const result = await getAdminUsers({
        search: search.trim() || undefined,
        role: roleFilter || undefined,
      });

      setUsers(result.data || []);
      setTotal(result.total ?? result.data?.length ?? 0);
    } catch (err) {
      if (err.response?.status === 403) {
        setError("You do not have permission to manage users.");
      } else {
        setError(
          err.response?.data?.message ||
            "Could not load users. Please try again."
        );
      }
    } finally {
      setLoading(false);
    }
  }, [search, roleFilter]);

  useEffect(() => {
    loadUsers();
  }, [loadUsers]);

  function openManage(user) {
    setSelectedUser(user);
    setSelectedRole(getRole(user));
    setBanDuration("24_hours");
    setError("");
    setNotice("");
  }

  function closeManage() {
    if (saving) return;
    setSelectedUser(null);
  }

  async function handleSaveRole() {
    if (!selectedUser || !isAdmin) return;

    if (selectedRole === getRole(selectedUser)) {
      setNotice("No role changes to save.");
      return;
    }

    setSaving(true);
    setError("");
    setNotice("");

    try {
      await updateAdminUser(selectedUser.id, {
        role: selectedRole,
      });

      setNotice("User role updated successfully.");
      setSelectedUser(null);
      await loadUsers();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Could not update the user's role."
      );
    } finally {
      setSaving(false);
    }
  }

  async function handleBan() {
    if (!selectedUser || !(isAdmin || isModerator)) return;

    setSaving(true);
    setError("");
    setNotice("");

    try {
      const currentlyBanned = isUserBanned(selectedUser);

      await banAdminUser(
        selectedUser.id,
        currentlyBanned ? "unban" : banDuration
      );

      setNotice(
        currentlyBanned
          ? "User unbanned successfully."
          : "User banned successfully."
      );

      setSelectedUser(null);
      await loadUsers();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Could not update the user's ban."
      );
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="mb-2 text-sm text-slate-500">
          WanderMatch / Admin
        </p>

        <h1 className="text-3xl font-semibold text-slate-900">
          Users
        </h1>

        <p className="mt-2 text-sm text-slate-500">
          Find accounts and manage access.
        </p>

        <p className="mt-3 text-sm text-slate-500">
          {total.toLocaleString()} users
        </p>
      </div>

      {error && (
        <AdminNotice>{error}</AdminNotice>
      )}

      {notice && (
        <AdminNotice type="success">{notice}</AdminNotice>
      )}

      <section className="overflow-hidden rounded-xl border bg-white">
        <div className="flex flex-col gap-3 border-b p-4 sm:flex-row">
          <label className="relative flex-1">
            <Search
              size={17}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search name or email"
              className="w-full rounded-lg border py-2.5 pl-9 pr-3 text-sm"
            />
          </label>

          <select
            value={roleFilter}
            onChange={(event) => setRoleFilter(event.target.value)}
            className="rounded-lg border bg-white px-3 py-2.5 text-sm"
          >
            <option value="">All roles</option>
            {roles.map((role) => (
              <option key={role} value={role}>
                {role.charAt(0).toUpperCase() + role.slice(1)}
              </option>
            ))}
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="p-4">User</th>
                <th className="p-4">Role</th>
                <th className="p-4">Status</th>
                <th className="p-4">Joined</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y">
              {loading ? (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-slate-500">
                    Loading users...
                  </td>
                </tr>
              ) : users.length === 0 ? (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-slate-500">
                    No users found.
                  </td>
                </tr>
              ) : (
                users.map((user) => {
                  const banned = isUserBanned(user);

                  return (
                    <tr key={user.id}>
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <img 
                            src={user.avatar_url}
                            className="flex size-9 shrink-0 items-center justify-center rounded-full"
                          />

                          <div className="min-w-0">
                            <p className="truncate font-medium">
                              {user.name}
                            </p>
                            <p className="truncate text-xs text-slate-500">
                              {user.email}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="p-4">
                        <StatusBadge value={getRole(user)} />
                      </td>

                      <td className="p-4">
                        <span
                          className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                            banned
                              ? "bg-rose-50 text-rose-700"
                              : "bg-emerald-50 text-emerald-700"
                          }`}
                        >
                          {banned ? "Banned" : "Active"}
                        </span>
                      </td>

                      <td className="p-4 text-slate-500">
                        {user.created_at
                          ? new Date(user.created_at).toLocaleDateString()
                          : "—"}
                      </td>

                      <td className="p-4">
                        <div className="flex justify-end">
                          {(isAdmin || isModerator) && (
                            <button
                              type="button"
                              onClick={() => openManage(user)}
                              className="rounded-md border px-3 py-2 text-sm hover:bg-slate-50"
                            >
                              Manage
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </section>

      {selectedUser && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              closeManage();
            }
          }}
        >
          <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">
            <div className="mb-6 flex items-start justify-between">
              <div>
                <h2 className="text-lg font-semibold">
                  Manage user
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  {selectedUser.name}
                </p>

                <p className="text-xs text-slate-500">
                  {selectedUser.email}
                </p>
              </div>

              <button
                type="button"
                onClick={closeManage}
                disabled={saving}
                className="rounded-md p-2 hover:bg-slate-100"
              >
                <X size={18} />
              </button>
            </div>

            <div className="mb-5 rounded-lg bg-slate-50 p-4">
              <p className="text-sm text-slate-500">
                Account status
              </p>

              <p
                className={`mt-1 font-medium ${
                  isUserBanned(selectedUser)
                    ? "text-rose-600"
                    : "text-emerald-600"
                }`}
              >
                {isUserBanned(selectedUser) ? "Banned" : "Active"}
              </p>

              {isUserBanned(selectedUser) && (
                <p className="mt-2 text-xs text-slate-500">
                  {selectedUser.banned_until
                    ? `Expires ${new Date(
                        selectedUser.banned_until
                      ).toLocaleString()}`
                    : "Permanent ban"}
                </p>
              )}
            </div>

            {isAdmin && (
              <div className="mb-5">
                <label className="block text-sm font-medium">
                  User role
                </label>

                <select
                  value={selectedRole}
                  onChange={(event) => setSelectedRole(event.target.value)}
                  className="mt-2 w-full rounded-lg border bg-white p-2.5"
                >
                  {roles.map((role) => (
                    <option key={role} value={role}>
                      {role.charAt(0).toUpperCase() + role.slice(1)}
                    </option>
                  ))}
                </select>

                <button
                  type="button"
                  onClick={handleSaveRole}
                  disabled={saving || selectedRole === getRole(selectedUser)}
                  className="mt-3 w-full rounded-lg bg-slate-900 px-4 py-2.5 text-sm text-white hover:bg-slate-700"
                >
                  Save role
                </button>
              </div>
            )}

            {(isAdmin || isModerator) && (
              <div className="border-t pt-5">
                {!isUserBanned(selectedUser) && (
                  <div className="mb-4">
                    <label className="block text-sm font-medium">
                      Ban duration
                    </label>

                    <select
                      value={banDuration}
                      onChange={(event) => setBanDuration(event.target.value)}
                      className="mt-2 w-full rounded-lg border bg-white p-2.5"
                    >
                      {banDurations.map((duration) => (
                        <option
                          key={duration.value}
                          value={duration.value}
                        >
                          {duration.label}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                <button
                  type="button"
                  onClick={handleBan}
                  disabled={saving}
                  className={`w-full rounded-lg px-4 py-2.5 text-sm text-white disabled:opacity-50 ${
                    isUserBanned(selectedUser)
                      ? "bg-emerald-600 hover:bg-emerald-700"
                      : "bg-rose-600 hover:bg-rose-700"
                  }`}
                >
                  {saving
                    ? "Please wait..."
                    : isUserBanned(selectedUser)
                      ? "Unban user"
                      : "Ban user"}
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={closeManage}
              disabled={saving}
              className="mt-4 w-full rounded-lg border px-4 py-2.5 text-sm hover:bg-slate-50"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
