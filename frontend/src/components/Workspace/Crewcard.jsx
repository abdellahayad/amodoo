import { useState } from "react";
import { addTripMember, updateTripMember, removeTripMember, acceptTripMember } from "@/api/Trips";
import { UserPlus, X, LogOut, Check } from "lucide-react";

function MemberRow({ member, user, canManageMembers, onChangeRole, onRemove, onLeave, onAccept }) {
  const name = member.owner_user?.name || `User #${member.user_id}`;
  const avatar = member.owner_user?.avatar_url || member.owner_user?.avatar;
  const isMe = Number(member.user_id) === Number(user?.id);
  const isOwnerRow = member.role === "owner";
  const isPending = member.status === "pending"
  // console.log(isPending)

  let roleView;
  if (isOwnerRow) {
    roleView = (
      <span className="inline-flex items-center gap-1 text-[10px] capitalize text-slate-500">
        {member.role}
      </span>
    );
  }
  else if (canManageMembers) {
    roleView = (
      <select
        aria-label={`Role for ${name}`}
        value={member.role}
        onChange={(e) => onChangeRole(member, e.target.value)}
        className="max-w-[112px] rounded-lg border border-[#e4ece6] bg-white px-2 py-1.5 text-[10px] capitalize text-slate-600 outline-none focus:border-[#54b88d]"
      >
        <option value="member">Member</option>
        <option value="moderator">Moderator</option>
      </select>
    );
  } else {
    roleView = (
      <span className="inline-flex items-center gap-1 text-[10px] capitalize text-slate-500">
        {member.role}
      </span>
    );
  }

  return (
    <div className="flex items-center gap-2.5 rounded-xl px-2 py-2">
      {avatar ? (
        <img src={avatar} referrerPolicy="no-referrer" alt="" className="h-9 w-9 shrink-0 rounded-full object-cover" />
      ) : (
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#e8f4ec] text-xs font-bold text-[#398365]">
          {name.charAt(0).toUpperCase()}
        </div>
      )}
      <div className="min-w-0 flex-1">
        <p className="truncate text-xs font-semibold text-slate-700">
          {name}
        </p>
        <p className="mt-0.5 text-[10px] capitalize text-slate-400">{member.status}</p>
      </div>
      {isPending ? (
        (
          <button
            onClick={() => onAccept(member)}
            className="inline-flex items-center gap-1 rounded-lg bg-[#20966d] px-2.5 py-1.5 text-[10px] font-semibold text-white transition hover:bg-[#187b58]"
          >
            <Check size={12} />
            Accept
          </button>
        )
      ) : (
        roleView
      )}


      {!isOwnerRow && isMe && (
        <button
          title="Leave trip"
          onClick={() => onLeave(member)}
          className="rounded-lg p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-600"
        >
          <LogOut size={14} />
        </button>
      )}

      {canManageMembers && !isOwnerRow && !isMe && (
        <button
          title="Remove member"
          onClick={() => onRemove(member)}
          className="rounded-lg p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-600"
        >
          <X size={14} />
        </button>
      )}
    </div>
  );
}

export default function Crewcard({ tripId, user, members = [], trip, loadCrew, loading, error, setError }) {
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("member");
  const [submitting, setSubmitting] = useState(false);

  const acceptedCount = members.filter((m) => m.status === "accepted").length;
  const isFull = acceptedCount >= trip.crew;

  if (loading) {
    return <div className="rounded-2xl border border-[#e1ebe5] bg-white p-5 text-sm text-slate-500">Loading crew…</div>;
  }
  if (!trip) return null;

  const isOwner = Number(trip.owner_id) === Number(user?.id);
  const myMembership = members.find(
    (m) => Number(m.user_id) === Number(user?.id) && m.status === "accepted"
  );
  const canInvite = isOwner || myMembership?.role === "moderator";
  const canManageMembers = isOwner;

  const run = async (action, fallbackMessage) => {
    setError("");
    try {
      await action();
    } catch (err) {
      setError(err.response?.data?.message || err.message || fallbackMessage);
    }
  };

  const handleAccept = (member) =>
    run(async () => {
      console.log("member => ", member)
      await acceptTripMember(tripId, member.user_id, { status: "accepted" });
      await loadCrew();
    }, "Could not accept this invitation.");

  const handleInvite = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    await run(async () => {
      await addTripMember(tripId, { email: email.trim(), role });
      setEmail("");
      setRole("member");
      await loadCrew();
    }, "Could not add this member.");
    setSubmitting(false);
  };

  const handleChangeRole = (member, newRole) =>
    run(async () => {
      await updateTripMember(tripId, member.user_id, { role: newRole });
      await loadCrew();
    }, "Could not update this role.");

  const handleRemove = (member) => {
    if (!window.confirm(`Remove ${member.owner_user?.name || "this member"} from the trip?`)) return;
    return run(async () => {
      await removeTripMember(tripId, member.user_id);
      await loadCrew();
    }, "Could not remove this member.");
  };

  const handleLeave = (member) => {
    if (!window.confirm("Leave this trip? You will lose access to its workspace.")) return;
    return run(async () => {
      await removeTripMember(tripId, member.user_id);
      window.location.assign("/trips");
    }, "Could not leave this trip.");
  };

  return (
    <section className="rounded-2xl border border-[#e1ebe5] bg-white p-5 shadow-[0_3px_14px_rgba(31,69,51,0.035)]">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-slate-800">Your crew</h3>
          <p className="mt-0.5 text-xs text-slate-500">The people sharing this trip</p>
        </div>
        <span className="rounded-full bg-[#eaf6ef] px-2.5 py-1 text-xs font-semibold text-[#27845f]">
          {acceptedCount}/{trip.crew}
        </span>
      </div>

      {canInvite && (
        <form onSubmit={handleInvite} className="mb-5 rounded-xl bg-[#f5faf6] p-3">
          <label className="mb-1.5 block text-[11px] font-semibold text-slate-600">Invite someone by email</label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="friend@email.com"
            className="w-full rounded-lg border border-[#dce8df] bg-white px-3 py-2.5 text-xs outline-none transition focus:border-[#54b88d]"
          />
          <div className="mt-2 flex gap-2">
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="min-w-0 flex-1 rounded-lg border border-[#dce8df] bg-white px-2 py-2 text-xs text-slate-600 outline-none focus:border-[#54b88d]"
            >
              <option value="member">Member</option>
              <option value="moderator">Moderator</option>
            </select>
            <button
              disabled={submitting}
              type="submit"
              className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#20966d] px-3 py-2 text-xs font-semibold text-white transition hover:bg-[#187b58] disabled:opacity-60"
            >
              <UserPlus size={14} />
              {submitting ? "Adding…" : "Invite"}
            </button>
          </div>
        </form>
      )}

      <div className="space-y-2.5">
        {members.length === 0 && (
          <p className="rounded-xl bg-[#f8fbf9] px-3 py-5 text-center text-xs text-slate-500">No crew members yet.</p>
        )}
        {members.map((member) => (
          <MemberRow
            key={member.id}
            member={member}
            user={user}
            canManageMembers={canManageMembers}
            onChangeRole={handleChangeRole}
            onRemove={handleRemove}
            onLeave={handleLeave}
            onAccept={handleAccept}
          />
        ))}
      </div>

      {error && <p className="mt-3 rounded-lg bg-red-50 px-3 py-2 text-xs text-red-600">{error}</p>}
    </section>
  );
}