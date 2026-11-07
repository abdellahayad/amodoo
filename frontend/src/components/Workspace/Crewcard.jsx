import {
  addTripMember,
  updateTripMember,
  removeTripMember,
} from "@/api/Trips";
import {  useState } from "react";

export default function Crewcard({tripId, user, members, trip, loadCrew, loading, error, setError}) {
  console.log(members)
    const [email, setEmail] = useState("");
    const [role, setRole] = useState("member");
  if (loading) {
    return <p className="p-4">Loading crew...</p>;
  }

  if (!trip) {
    return <p className="p-4 text-destructive">{error || "Trip not found."}</p>;
  }

  const isOwner = Number(trip.owner_id) === Number(user?.id);

  const myMembership = members.find(
    (member) =>
      Number(member.user_id) === Number(user?.id) &&
      member.status === "accepted"
  );

  const canInvite = isOwner || myMembership?.role === "editor";
  const canManageMembers = isOwner;

  const add = (e) => {
    e.preventDefault();
    setError("");

    addTripMember(tripId, { email: email.trim(), role })
      .then(() => {
        setEmail("");
        setRole("member");
        return loadCrew();
      })
      .catch((err) => setError(err.message));
  };

  const changeRole = (member, newRole) => {
    setError("");

    updateTripMember(tripId, member.id, { role: newRole })
      .then(loadCrew)
      .catch((err) => setError(err.message));
  };

  const remove = (member) => {
    setError("");

    removeTripMember(tripId, member.id)
      .then(loadCrew)
      .catch((err) => setError(err.message));
  };

  const leave = (member) => {
    setError("");

    removeTripMember(tripId, member.id)
      .then(() => {
        window.location.href = "/trips";
      })
      .catch((err) => setError(err.message));
  };

  return (
    <section className="rounded-3xl border border-border bg-card p-5">
      <h2 className="mb-5 text-xl font-semibold">
        Crew ({members.length})
      </h2>

      {canInvite && (
        <form onSubmit={add} className="mb-5 flex flex-wrap gap-2">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="member@email.com"
            required
            className="min-w-0 flex-1 rounded-xl border border-border bg-background px-3 py-2 text-sm"
          />

          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="rounded-xl border border-border bg-background px-3 py-2 text-sm"
          >
            <option value="member">Member</option>
            <option value="moderator">Moderator</option>
          </select>

          <button
            type="submit"
            className="rounded-xl bg-primary px-4 py-2 text-sm text-primary-foreground"
          >
            Add member
          </button>
        </form>
      )}

      {members.length === 0 && (
        <p className="py-4 text-sm text-muted-foreground">
          No members yet.
        </p>
      )}

      <div className="space-y-3">
        {members.map((member) => (
          <div
            key={member.id}
            className="flex flex-wrap items-center gap-3 rounded-xl bg-secondary/50 p-3"
          >
            {member.owner_user?.avatar_url ? (
              <img
                src={member.owner_user.avatar_url}
                alt=""
                className="h-10 w-10 rounded-full object-cover"
              />
            ) : (
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary font-semibold">
                {(member.owner_user?.name || "?")
                  .charAt(0)
                  .toUpperCase()}
              </div>
            )}

            <div className="min-w-0 flex-1">
              <p className="truncate font-medium">
                {member.owner_user?.name || `User #${member.user_id}`}
              </p>

              <p className="text-xs text-muted-foreground">
                {member.status}
              </p>
            </div>

            {canManageMembers && member.role !== "owner" ? (
              <select
                value={member.role}
                onChange={(e) => changeRole(member, e.target.value)}
                className="rounded-lg border border-border bg-background px-2 py-1 text-sm"
              >
                <option value="member">Member</option>
                <option value="moderator">Moderator</option>
              </select>
            ) : (
              <span className="text-sm text-muted-foreground">
                {member.role}
              </span>
            )}

            {member.role !== "owner" &&
              Number(member.user_id) === Number(user?.id) && (
                <button
                  type="button"
                  onClick={() => leave(member)}
                  className="rounded-lg border border-border px-3 py-1 text-sm hover:bg-secondary"
                >
                  Leave
                </button>
              )}

            {canManageMembers &&
              member.role !== "owner" &&
              Number(member.user_id) !== Number(user?.id) && (
                <button
                  type="button"
                  onClick={() => remove(member)}
                  className="rounded-lg border border-border px-3 py-1 text-sm hover:bg-secondary"
                >
                  Remove
                </button>
              )}
          </div>
        ))}
      </div>

      {error && (
        <p className="mt-4 text-sm text-destructive">{error}</p>
      )}
    </section>
  );
}
