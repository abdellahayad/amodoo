import { useState } from "react";
import { Button } from "@/components/ui/button";
import Input from "@/components/ui/Input/Input";
import "./TripCrew.css";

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
  const [role, setRole] = useState("member");
  const [error, setError] = useState(null);

  const add = (e) => {
    e.preventDefault();
    onAdd(email.trim(), role)
      .then(() => {
        setEmail();
        setRole("member");
      })
      .catch((err) => setError(err.message));
  };

  return (
    <section className="trip-crew">
      <h2 className="trip-crew__title">Crew ({members.length})</h2>

      {canInvite && (
        <form onSubmit={add} className="trip-crew__form">
          <Input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="member@email.com"
            required
            className="trip-crew__email"
          />
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="trip-crew__select"
          >
            <option value="member">member</option>
            <option value="moderator">moderator</option>
          </select>
          <Button type="submit" size="sm">
            Add member
          </Button>
        </form>
      )}

      {members.length === 0 && (
        <p className="trip-crew__empty">No members yet.</p>
      )}

      <div className="trip-crew__list">
        {members.map((member) => (
          <div key={member.id} className="trip-crew__member">
            {member.owner_user?.avatar_url ? (
              <img
                src={member.owner_user.avatar_url}
                alt=""
                className="trip-crew__avatar"
              />
            ) : (
              <span className="trip-crew__avatar trip-crew__avatar--letter">
                {(member.owner_user?.name ?? "?").charAt(0).toUpperCase()}
              </span>
            )}

            <span className="trip-crew__name">
              {member.owner_user?.name ?? `User #${member.user_id}`}
            </span>

            {canManageMembers && member.role !== "owner" ? (
              <select
                value={member.role}
                onChange={(e) => onChangeRole(member, e.target.value)}
                className="trip-crew__role"
              >
                <option value="member">member</option>
                <option value="moderator">moderator</option>
              </select>
            ) : (
              <span className="trip-crew__meta">{member.role}</span>
            )}

            <span className="trip-crew__meta">{member.status}</span>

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

      {error && <p className="trip-crew__error">{error}</p>}
    </section>
  );
}
