import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function TripCrew({
  members,
  user,
  canInvite,
  canManageMembers,
  onAdd,
  onChangeRole,
  onRemove,
  onLeave,
}) {
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("viewer");
  const [error, setError] = useState(null);

  const add = (e) => {
    e.preventDefault();
    onAdd(email.trim(), role)
      .then(() => {
        setEmail();
        setRole("viewer");
      })
      .catch((err) => setError(err.message));
  };

  return (
    <section className="flex h-full flex-col rounded-xl border border-border bg-card p-4">
      <h2 className="mb-3 font-display">Crew ({members.length})</h2>

      {canInvite && (
        <form onSubmit={add} className="flex flex-col gap-2 sm:flex-row">
          <Input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="member@email.com"
            required
            className="sm:flex-1"
          />
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="h-9 rounded-md border border-input bg-transparent px-3 text-sm capitalize"
          >
            <option value="viewer">viewer</option>
            <option value="editor">editor</option>
          </select>
          <Button type="submit" size="sm">
            Add member
          </Button>
        </form>
      )}

      {members.length === 0 && (
        <p className="mt-3 text-sm text-muted-foreground">No members yet.</p>
      )}

      <div className="mt-3 flex flex-wrap gap-2">
        {members.map((member) => (
          <div
            key={member.id}
            className="flex items-center gap-3 rounded-lg border border-border px-3 py-2 text-sm"
          >
            {member.owner_user?.avatar_url ? (
              <img
                src={member.owner_user.avatar_url}
                alt=""
                className="size-7 rounded-full object-cover"
              />
            ) : (
              <span className="flex size-7 items-center justify-center rounded-full bg-secondary text-xs">
                {(member.owner_user?.name ?? "?").charAt(0).toUpperCase()}
              </span>
            )}

            <span className="font-medium">
              {member.owner_user?.name ?? `User #${member.user_id}`}
            </span>

            {canManageMembers && member.role !== "owner" ? (
              <select
                value={member.role}
                onChange={(e) => onChangeRole(member, e.target.value)}
                className="h-7 rounded-md border border-input bg-transparent px-2 text-xs capitalize"
              >
                <option value="viewer">viewer</option>
                <option value="editor">editor</option>
              </select>
            ) : (
              <span className="text-xs text-muted-foreground capitalize">
                {member.role}
              </span>
            )}

            <span className="text-xs text-muted-foreground capitalize">
              {member.status}
            </span>

            {member.role !== "owner" &&
              Number(member.user_id) === Number(user?.id) && (
                <Button
                  type="button"
                  variant="outline"
                  size="xs"
                  onClick={() => onLeave(member)}
                >
                  Leave
                </Button>
              )}

            {canManageMembers &&
              member.role !== "owner" &&
              Number(member.user_id) !== Number(user?.id) && (
                <Button
                  type="button"
                  variant="outline"
                  size="xs"
                  onClick={() => onRemove(member)}
                >
                  Remove
                </Button>
              )}
          </div>
        ))}
      </div>

      {error && <p className="mt-2 text-xs text-destructive">{error}</p>}
    </section>
  );
}
