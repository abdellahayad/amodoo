import { useCallback, useEffect, useState } from "react";
import {Trash2, UserRoundPlus} from 'lucide-react';
import AddUser  from "@/components/admin/AddUser"

import { useAuth } from "@/features/auth/AuthContext";
import {getAdminUsers, updateAdminUser, banAdminUser, deleteAdminUsers} from "@/api/adminApi";

import AdminNotice from "@/components/admin/AdminNotice";
import StatusBadge from "@/components/admin/StatusBadge";
import SearchBar from '../../components/utiles/Searchbar';
import ManageUserModal from "@/components/admin/ManageUserModal";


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
    typeof currentUser?.roles?.[0] === "string" ? currentUser.roles[0]
      : currentUser?.roles?.[0]?.name || currentUser?.role;

const isAdmin = (currentRole === "admin");
const isModerator = (currentRole === "moderator");

const canManageUsers = (isAdmin || isModerator);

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
  const [addUser, setAddUser] = useState(false);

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

  async function handleSaveProfile(profile) {
    if (!selectedUser) return;

    setSaving(true);
    setError("");
    setNotice("");

    try {
      await updateAdminUser(selectedUser.id, profile);

      setNotice("User profile updated successfully.");
      setSelectedUser(null);

      await loadUsers();
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Could not update the user's profile."
      );
    } finally {
      setSaving(false);
    }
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
      await updateAdminUser(selectedUser.id, {role: selectedRole});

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
    if (!selectedUser || !canManageUsers) return;

    setSaving(true);
    setError("");
    setNotice("");

    try {
      const currentlyBanned = isUserBanned(selectedUser);
      await banAdminUser(selectedUser.id, currentlyBanned ? "unban" : banDuration);

      setNotice(currentlyBanned ? "User unbanned successfully." : "User banned successfully.");
      setSelectedUser(null);
      await loadUsers();
    } catch (err) {
      setError( err.response?.data?.message || "Could not update the user's ban.");
    } finally {
      setSaving(false);
    }
  }
  async function handleDelete(user) {
    try{
      await deleteAdminUsers(user.id);
      setNotice("User deleted successfully.");
      await loadUsers();
    }
    catch(err) {
      setError(err.response?.data?.message);
      setNotice(null);
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="mb-2 text-sm text-slate-500">
          amodoo / Admin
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
      {isAdmin &&
        <button 
          onClick={() => setAddUser(true)}
          className="bg-[#19B69F] hover:bg-[#149582] disabled:opacity-60 text-white font-semibold px-4 py-3 rounded-lg transition-colors"
        >
          Add User
        </button>
      }

      {error && (
        <AdminNotice>{error}</AdminNotice>
      )}

      {notice && (
        <AdminNotice type="success">{notice}</AdminNotice>
      )}

      <section className="overflow-hidden rounded-xl border bg-white">
          <SearchBar
            search={search}
            onSearchChange={setSearch}
            placeholder="Search name or email..."
            admin="users"
            Filter={roleFilter}
            onFilterChange={setRoleFilter}
          />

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
                          ? new Date(user.created_at).toLocaleDateString() : "—"}
                      </td>

                      <td className="p-4">
                        <div className="flex justify-end">
                            <button type="button" onClick={() => openManage(user)}
                              className="rounded-md border px-3 py-2 text-sm hover:bg-slate-50"
                            >
                              Manage
                            </button>
                            { isAdmin &&
                              <button
                                type="button"
                                title="Delete trip"
                                onClick={() => handleDelete(user)}
                                className="rounded-md p-2 text-slate-500 hover:bg-rose-50 hover:text-rose-700"
                              >
                                <Trash2 size={16} />
                              </button>
                            }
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

      <ManageUserModal
        user={selectedUser}
        selectedRole={selectedRole}
        onRoleChange={setSelectedRole}
        banDuration={banDuration}
        onBanDurationChange={setBanDuration}
        isAdmin={isAdmin}
        canManageUsers={canManageUsers}
        saving={saving}
        onSaveRole={handleSaveRole}
        onSaveProfile={handleSaveProfile}
        onBan={handleBan}
        onClose={closeManage}
      />
      {addUser && <AddUser         
        onClose={() => setAddUser(false)}
        onUserCreated={(newUser) => {
            setUsers((prev) => [newUser, ...prev]);
        }}/>}
    </div>
  );
}
