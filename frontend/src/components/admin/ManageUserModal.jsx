import { X } from "lucide-react";

const roles = ["User", "Moderator", "Admin"];

const banDurations = [
  { value: "24_hours", label: "24 hours" },
  { value: "7_days", label: "7 days" },
  { value: "30_days", label: "30 days" },
  { value: "permanent", label: "Permanent" },
];

function isUserBanned(user) {
  if (!user.banned_at) return false;
  if (!user.banned_until) return true;

  return new Date(user.banned_until) > new Date();
}

function getRole(user) {
  const role = user.roles?.[0];

  if (typeof role === "string") return role;

  return role?.name || user.role || "user";
}

export default function ManageUserModal({user, selectedRole, onRoleChange,
  banDuration, onBanDurationChange, isAdmin, canManageUsers,
  saving, onSaveRole, onBan, onClose }) {
  
    if (!user) return null;

  const banned = isUserBanned(user);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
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
              {user.name}
            </p>

            <p className="text-xs text-slate-500">
              {user.email}
            </p>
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
          <p className={`${ banned ? "text-rose-600" : "text-emerald-600"}`}>
            {banned ? "Banned" : "Active"}
          </p>

          {banned && (
            <p className="mt-2 text-xs text-slate-500">
              {user.banned_until
                ? `Expires ${new Date(user.banned_until).toLocaleString()}`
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
              onChange={(event) =>
                onRoleChange(event.target.value)
              }
              className="mt-2 w-full rounded-lg border bg-white p-2.5"
            >
              {roles.map((role) => (
                <option key={role} value={role}>
                  {role}
                </option>
              ))}
            </select>

            <button type="button"
              onClick={onSaveRole}
              disabled={saving || selectedRole === getRole(user)}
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
                  onChange={(event) =>
                    onBanDurationChange(event.target.value)
                  }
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

            <button type="button" onClick={onBan} disabled={saving}
              className={'w-full rounded-lg px-4 py-2.5 text-sm text-white disabled:opacity-50 bg-[red]'}
            >
              {banned ? "Unban user" : "Ban user"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
