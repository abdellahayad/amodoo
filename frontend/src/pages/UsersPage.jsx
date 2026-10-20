
import { useCallback, useEffect, useState } from "react";
import { Search, ChevronLeft, ChevronRight, Pencil, Trash2, X } from "lucide-react";

import {
  getAdminUsers,
  updateAdminUser,
  deleteAdminUser,
} from "../api/adminApi";

import AdminNotice from "../components/admin/AdminNotice";
import StatusBadge from "../components/admin/StatusBadge";

export default function UsersPage() {
  const [users, setUsers] = useState([]);
  const [page, setPage] = useState(1);

  const [total, setTotal] = useState(0);
  const [lastPage, setLastPage] = useState(1);

  const [search, setSearch] = useState("");
  const [role, setRole] = useState("");

  const [saving, setSaving] = useState(false);

  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [selected, setSelected] = useState(null);

  function getRole(user) {
    return user.roles?.[0]?.name || user.role || "user";
  }

  const loadUsers = useCallback(async () => {
    setError("");

    try {
      const result = await getAdminUsers({
        search: search.trim() || undefined,
        role: role || undefined,
        page: page,
        per_page: 15,
      });

      setUsers(result.data || []);
      setTotal(result.total || 0);
      setLastPage(result.last_page || 1);
    } catch (err) {
      if (err.response?.status === 403) {
        setError("You do not have permission to manage users.");
      } else {
        setError("Could not load users. Please try again.");
      }
    } finally {
      // setLoading(false);
    }
  }, [search, role, page]);

  useEffect(() => {
    loadUsers();
  }, [loadUsers]);

  function editUser(user) {
    setSelected({
      id: user.id,
      name: user.name || "",
      email: user.email || "",
      role: getRole(user),
      originalRole: getRole(user),
    });
  }

  function updateField(field, value) {
    setSelected({
      ...selected,
      [field]: value,
    });
  }

  async function handleSave(event) {
    event.preventDefault();

    setSaving(true);
    setError("");
    setNotice("");

    const data = {
      name: selected.name,
      email: selected.email,
    };

    if (selected.role !== selected.originalRole) {
      data.role = selected.role;
    }

    try {
      await updateAdminUser(selected.id, data);

      setSelected(null);
      setNotice("User updated successfully.");

      await loadUsers();
    } catch (err) {
      setError(
        err.response?.data?.message || "Could not update this user."
      );
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(user) {
    const confirmed = window.confirm(
      `Delete the account for ${user.name}? This cannot be undone.`
    );

    if (!confirmed) {
      return;
    }

    setError("");
    setNotice("");

    try {
      await deleteAdminUser(user.id);

      setNotice("User deleted successfully.");

      if (users.length === 1 && page > 1) {
        setPage(page - 1);
      } else {
        await loadUsers();
      }
    } catch (err) {
      setError(
        err.response?.data?.message || "Could not delete this user."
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
              Users
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              Find accounts and manage access.
            </p>
          </div>

          <p className="text-sm text-slate-500">
            {total.toLocaleString()} users
          </p>
        </div>
      </div>

      <AdminNotice>{error}</AdminNotice>
      <AdminNotice type="success">{notice}</AdminNotice>

      <section className="overflow-hidden rounded-xl border bg-white">
        <div className="flex flex-col gap-3 border-b p-4 sm:flex-row">
          <label className="relative flex-1">
            <Search
              size={17}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              value={search}
              onChange={(event) => {
                setSearch(event.target.value);
                setPage(1);
              }}
              placeholder="Search name or email"
              className="w-full rounded-lg border py-2.5 pl-9 pr-3 text-sm"
            />
          </label>

          <select
            value={role}
            onChange={(event) => {
              setRole(event.target.value);
              setPage(1);
            }}
            className="rounded-lg border bg-white px-3 py-2.5 text-sm"
          >
            <option value="">All roles</option>
            <option value="admin">Admin</option>
            <option value="moderator">Moderator</option>
            <option value="user">User</option>
            <option value="guest">Guest</option>
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="p-4">User</th>
                <th className="p-4">Role</th>
                <th className="p-4">Joined</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y">
              {users.map((user) => (
                <tr key={user.id} className="hover:bg-slate-50">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      {user.avatar_url ? (
                        <img
                          src={user.avatar_url}
                          alt=""
                          className="size-9 rounded-full object-cover"
                        />
                      ) : (
                        <div className="flex size-9 items-center justify-center rounded-full bg-slate-100 font-medium">
                          {(user.name || "?").charAt(0).toUpperCase()}
                        </div>
                      )}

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

                  <td className="p-4 text-slate-500">
                    {user.created_at
                      ? new Date(user.created_at).toLocaleDateString()
                      : "—"}
                  </td>

                  <td className="p-4">
                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        title="Edit user"
                        onClick={() => editUser(user)}
                        className="rounded-md p-2 hover:bg-slate-100"
                      >
                        <Pencil size={16} />
                      </button>

                      <button
                        type="button"
                        title="Delete user"
                        onClick={() => handleDelete(user)}
                        className="rounded-md p-2 text-rose-600 hover:bg-rose-50"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              
              {users.length === 0 && (
                <tr>
                  <td colSpan="4" className="p-8 text-center text-slate-500">
                    No users found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between border-t p-4">
          <p className="text-xs text-slate-500">
            Page {page} of {lastPage}
          </p>

          <div className="flex gap-2">
            <button
              type="button"
              disabled={page <= 1}
              onClick={() => setPage(page - 1)}
              className="rounded-lg border p-2 disabled:opacity-40"
            >
              <ChevronLeft size={16} />
            </button>

            <button
              type="button"
              disabled={page >= lastPage}
              onClick={() => setPage(page + 1)}
              className="rounded-lg border p-2 disabled:opacity-40"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </section>

      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/30 p-4"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setSelected(null);
            }
          }}
        >
          <form
            onSubmit={handleSave}
            className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl"
          >
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-lg font-semibold">Edit user</h2>

              <button
                type="button"
                onClick={() => setSelected(null)}
                className="rounded-md p-1.5 hover:bg-slate-100"
              >
                <X size={18} />
              </button>
            </div>

            <label className="mb-4 block text-sm font-medium">
              Name
              <input
                required
                value={selected.name}
                onChange={(event) =>
                  updateField("name", event.target.value)
                }
                className="mt-1.5 w-full rounded-lg border p-2.5 font-normal"
              />
            </label>

            <label className="mb-4 block text-sm font-medium">
              Email
              <input
                required
                type="email"
                value={selected.email}
                onChange={(event) =>
                  updateField("email", event.target.value)
                }
                className="mt-1.5 w-full rounded-lg border p-2.5 font-normal"
              />
            </label>

            <label className="mb-6 block text-sm font-medium">
              Role
              <select
                value={selected.role}
                onChange={(event) =>
                  updateField("role", event.target.value)
                }
                className="mt-1.5 w-full rounded-lg border bg-white p-2.5 font-normal"
              >
                <option value="user">User</option>
                <option value="guest">Guest</option>
                <option value="moderator">Moderator</option>
                <option value="admin">Admin</option>
              </select>

              <span className="mt-1 block text-xs font-normal text-slate-500">
                Your account must have permission to change roles.
              </span>
            </label>

            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="rounded-lg border px-4 py-2 text-sm"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={saving}
                className="rounded-lg bg-[#19B69F] px-4 py-2 text-sm text-white disabled:opacity-60"
              >
                {saving ? "Saving..." : "Save changes"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
