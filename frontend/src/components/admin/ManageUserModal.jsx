
import { useEffect, useState } from "react";
import { X } from "lucide-react";

const roles = ["user", "moderator", "admin"];

const banDurations = [
  { value: "24_hours", label: "24 hours" },
  { value: "7_days", label: "7 days" },
  { value: "30_days", label: "30 days" },
];

function isUserBanned(user) {
  if (!user.banned_at) return false;
  if (!user.banned_until) return true;

  return new Date(user.banned_until) > new Date();
}

export default function ManageUserModal({
  user,
  selectedRole,
  onRoleChange,
  banDuration,
  onBanDurationChange,
  isAdmin,
  canManageUsers,
  saving,
  onSaveRole,
  onSaveProfile,
  onBan,
  onClose,
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  useEffect(() => {
    if (user) {
      setName(user.name || "");
      setEmail(user.email || "");
    }
  }, [user]);

  if (!user) return null;

  const banned = isUserBanned(user);

  const profileChanged = name.trim() !== user.name ;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-md max-h-[90vh] overflow-y-auto rounded-xl bg-white p-6 shadow-xl">

        <div className="mb-6 flex items-start justify-between">
          <div>
            <h2 className="text-lg font-semibold">Manage user</h2>
            <p className="mt-1 text-sm text-slate-500">{user.name}</p>
            <p className="text-xs text-slate-500">{user.email}</p>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={saving}
            className="rounded-md p-2 hover:bg-slate-100"
          >
            <X size={18} />
          </button>
        </div>

        <div className="mb-5 rounded-lg bg-slate-50 p-4">
          <p className={banned ? "text-rose-600" : "text-emerald-600"}>
            {banned ? "Banned" : "Active"}
          </p>

          {banned && user.banned_until && (
            <p className="mt-2 text-xs text-slate-500">
              Expires {new Date(user.banned_until).toLocaleString()}
            </p>
          )}
        </div>

        <div className="mb-5">
          <h3 className="mb-3 text-sm font-semibold">Edit profile</h3>

          <label className="block text-sm font-medium">Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            disabled={saving}
            className="mt-2 mb-4 w-full rounded-lg border p-2.5"
          />

          <button
            type="button"
            onClick={() => onSaveProfile({ name: name.trim()})}
            disabled={saving || !profileChanged || !name.trim() }
            className="mt-3 w-full rounded-lg bg-[#19B69F] px-4 py-2.5 text-sm text-white hover:bg-[#149582] disabled:opacity-50"
          >
            Save profile
          </button>
        </div>

        {isAdmin && (
          <div className="mb-5 border-t pt-5">
            <h3 className="mb-3 text-sm font-semibold">Manage role</h3>

            <label className="block text-sm font-medium">User role</label>

            <select
              value={selectedRole}
              onChange={(event) => onRoleChange(event.target.value)}
              disabled={saving}
              className="mt-2 w-full rounded-lg border bg-white p-2.5"
            >
              {roles.map((role) => (
                <option key={role} value={role}>
                  {role}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={onSaveRole}
              disabled={saving}
              className="mt-3 w-full rounded-lg bg-slate-900 px-4 py-2.5 text-sm text-white hover:bg-slate-700 disabled:opacity-50"
            >
              Save role
            </button>
          </div>
        )}

        {canManageUsers && (
          <div className="border-t pt-5">
            {!banned && (
              <div className="mb-4">
                <label className="block text-sm font-medium">
                  Ban duration
                </label>

                <select
                  value={banDuration}
                  onChange={(event) => onBanDurationChange(event.target.value)}
                  disabled={saving}
                  className="mt-2 w-full rounded-lg border bg-white p-2.5"
                >
                  {banDurations.map((duration) => (
                    <option key={duration.value} value={duration.value}>
                      {duration.label}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <button
              type="button"
              onClick={onBan}
              disabled={saving}
              className="w-full rounded-lg bg-red-600 px-4 py-2.5 text-sm text-white hover:bg-red-700 disabled:opacity-50"
            >
              {banned ? "Unban user" : "Ban user"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
