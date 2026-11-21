import {Search} from 'lucide-react';

export default function SearchBar({search, 
    onSearchChange, 
    admin = "default", 
    Filter,
    onFilterChange}
) {

    const isObject = typeof Filter === 'object' && Filter !== null;

    const visibility = isObject ? Filter.visibility : Filter;
    const status     = isObject ? Filter.status     : undefined;

    const setVisibility = onFilterChange?.setVisibility;
    const setStatus     = onFilterChange?.setStatus;

    let isTrips = (admin === "trips");
    let isUsers = (admin ==="users");

    let roles = ["dsf", "abc"]
    let val = "Search title";
    if (admin)
        val="Search title, destination or owner";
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
            {isUsers && <select
                    value={Filter}
                    onChange={(event) => onFilterChange(event.target.value)}
                    className="rounded-lg border bg-white px-3 py-2.5 text-sm"
                >
                    <option value="">All roles</option>
                    <option>User</option>
                    <option>Moderator</option>
                    <option>Admin</option>
                </select>}
            {isTrips && <div className="flex flex-wrap gap-2">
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
          </div> }
        </div>
    );
}