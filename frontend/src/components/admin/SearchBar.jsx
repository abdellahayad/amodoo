import { Search } from "lucide-react";

const roles = ["User", "Moderator", "Admin"];

export default function UserSearch({ search, onSearchChange, roleFilter, onRoleChange}) {
  return (
    <div className="flex flex-col gap-3 border-b p-4 sm:flex-row">
      <label className="relative flex-1">
        <Search
          size={17}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
        />

        <input
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Search name or email"
          className="w-full rounded-lg border py-2.5 pl-9 pr-3 text-sm"
        />
      </label>

      <select
        value={roleFilter}
        onChange={(event) => onRoleChange(event.target.value)}
        className="rounded-lg border bg-white px-3 py-2.5 text-sm"
      >
        <option value="">All roles</option>

        {roles.map((role) => (
          <option key={role} value={role}>
            {role}
          </option>
        ))}
      </select>
    </div>
  );
}