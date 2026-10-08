import { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  getItinerary,
  getTrip,
  getTripMembers,
  addTripMember,
  updateTripMember,
  removeTripMember,
  createItineraryItem,
  updateItineraryItem,
  deleteItineraryItem,
} from '@/api/Trips';
import { useAuth } from '@/features/auth/AuthContext';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { startsLabel } from '@/lib/dates';

const EMPTY_FORM = { id: null, day: null, start_time: '', location_name: '', detail: '' };

export default function WorkSpace() {
  const { tripId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [trip, setTrip] = useState(null);
  const [itinerary, setItinerary] = useState([]);
  const [members, setMembers] = useState([]);
  const [form, setForm] = useState(EMPTY_FORM);
  const [formError, setFormError] = useState(null);
  const [saving, setSaving] = useState(false);
  const [memberEmail, setMemberEmail] = useState('');
  const [memberRole, setMemberRole] = useState('viewer');
  const [memberError, setMemberError] = useState(null);
  const [memberSaving, setMemberSaving] = useState(false);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(
    () =>
      Promise.all([getTrip(tripId), getItinerary(tripId), getTripMembers(tripId)]).then(
        ([tripRes, itineraryRes, membersRes]) => {
          setTrip(tripRes.data);
          setItinerary(itineraryRes ?? []);
          setMembers(membersRes ?? []);
        },
      ),
    [tripId],
  );

  useEffect(() => {
    refresh()
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [refresh]);

  const isOwner = !!user && !!trip && Number(trip.owner_id) === Number(user.id);
  const myMember = members.find(
    (member) => Number(member.user_id) === Number(user?.id) && member.status === 'accepted',
  );
  const canEdit = isOwner || myMember?.role === 'editor';
  const canInvite = isOwner || myMember?.role === 'editor';
  const canManageMembers = isOwner;

  const maxItemDay = itinerary.reduce(
    (max, group) => Math.max(max, ...group.map((item) => item.day_number || 0)),
    0,
  );
  const dayCount = Math.max(trip?.day_number || 0, maxItemDay, 1);

  const itemsForDay = (day) =>
    itinerary
      .flat()
      .filter((item) => item.day_number === day)
      .sort((a, b) => (a.start_time ?? '99:99').localeCompare(b.start_time ?? '99:99'));

  const change = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const startAdd = (day) => {
    setFormError(null);
    setForm({ ...EMPTY_FORM, day });
  };

  const startEdit = (day, item) => {
    setFormError(null);
    setForm({
      id: item.id,
      day,
      start_time: item.start_time ? item.start_time.slice(0, 5) : '',
      location_name: item.location_name ?? '',
      detail: item.detail ?? '',
    });
  };

  const submit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setFormError(null);

    const payload = {
      day_number: form.day,
      location_name: form.location_name.trim(),
      detail: form.detail.trim(),
      start_time: form.start_time ? `${form.start_time}:00` : null,
    };

    try {
      if (form.id) {
        await updateItineraryItem(tripId, form.id, payload);
      } else {
        await createItineraryItem(tripId, payload);
      }
      await refresh();
      setForm(EMPTY_FORM);
    } catch (err) {
      setFormError(err.response?.data?.message ?? err.message);
    } finally {
      setSaving(false);
    }
  };

  const remove = async (id) => {
    if (!window.confirm('Remove this activity?')) return;
    try {
      await deleteItineraryItem(tripId, id);
      setForm((f) => (f.id === id ? EMPTY_FORM : f));
      await refresh();
    } catch (err) {
      setFormError(err.response?.data?.message ?? err.message);
    }
  };

  const addMember = async (e) => {
    e.preventDefault();
    setMemberError(null);
    setMemberSaving(true);
    try {
      await addTripMember(tripId, { email: memberEmail.trim(), role: memberRole });
      setMemberEmail('');
      setMemberRole('viewer');
      await refresh();
    } catch (err) {
      setMemberError(err.response?.data?.message ?? err.message);
    } finally {
      setMemberSaving(false);
    }
  };

  const changeMemberRole = async (member, role) => {
    setMemberError(null);
    try {
      await updateTripMember(tripId, member.id, { role });
      await refresh();
    } catch (err) {
      setMemberError(err.response?.data?.message ?? err.message);
    }
  };

  const removeMember = async (member) => {
    if (!window.confirm(`Remove ${member.owner_user?.name ?? 'this member'}?`)) return;
    setMemberError(null);
    try {
      await removeTripMember(tripId, member.id);
      await refresh();
    } catch (err) {
      setMemberError(err.response?.data?.message ?? err.message);
    }
  };

  const leaveTrip = async (member) => {
    if (!window.confirm('Leave this trip?')) return;
    try {
      await removeTripMember(tripId, member.id);
      navigate('/trips');
    } catch (err) {
      setMemberError(err.response?.data?.message ?? err.message);
    }
  };

  if (loading) return <p className="p-8">Loading workspace…</p>;
  if (error) return <p className="p-8 text-destructive">Error: {error}</p>;

  return (
    <main className="px-4 py-6 lg:px-8">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm" asChild>
            <Link to="/trips">← All trips</Link>
          </Button>
          <Badge variant="outline" className="font-mono text-2xs tracking-widest uppercase">
            {startsLabel(trip)}
          </Badge>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">Group chat</Button>
          <Button variant="outline" size="sm">Share</Button>
        </div>
      </div>

      <header className="relative overflow-hidden rounded-xl border border-border">
        {trip.cover_url
          ? <img src={trip.cover_url} alt={trip.title} className="h-[280px] w-full object-cover lg:h-[340px]" />
          : <div className="h-[280px] w-full bg-secondary lg:h-[340px]" />}

        <div className="absolute inset-0 bg-linear-to-t from-background via-background/40 to-transparent" />

        <div className="absolute inset-x-0 bottom-0 flex flex-col gap-4 p-4 lg:flex-row lg:items-end lg:justify-between lg:p-6">
          <div className="min-w-0">
            <span className="font-mono text-2xs tracking-widest text-muted-foreground uppercase">
              {trip.destination}
            </span>
            <h1 className="truncate font-display text-2xl leading-tight lg:text-3xl">{trip.title}</h1>
          </div>

          <div className="flex items-center gap-3">
            <div className="text-right leading-tight">
              <p className="text-sm font-semibold">{trip.crew} travellers</p>
              <p className="text-xs text-muted-foreground">${6 - trip.crew} spots left</p>
            </div>
            <div className="flex -space-x-2">this place for avatar</div>
          </div>
        </div>
      </header>

      <section className="mt-6 rounded-xl border border-border p-4">
        <h2 className="mb-3 font-display">Crew ({members.length})</h2>

        {members.length === 0 && (
          <p className="text-sm text-muted-foreground">No members yet.</p>
        )}

        <div className="flex flex-wrap gap-2">
          {members.map((member) => (
            <div
              key={member.id}
              className="flex items-center gap-3 rounded-lg border border-border px-3 py-2 text-sm"
            >
              {member.owner_user?.avatar_url
                ? <img src={member.owner_user.avatar_url} alt="" className="size-7 rounded-full object-cover" />
                : (
                  <span className="flex size-7 items-center justify-center rounded-full bg-secondary text-xs">
                    {(member.owner_user?.name ?? '?').charAt(0).toUpperCase()}
                  </span>
                )}

              <span className="font-medium">
                {member.owner_user?.name ?? `User #${member.user_id}`}
              </span>

              {canManageMembers && member.role !== 'owner' ? (
                <select
                  value={member.role}
                  onChange={(e) => changeMemberRole(member, e.target.value)}
                  className="h-7 rounded-md border border-input bg-transparent px-2 text-xs capitalize"
                >
                  <option value="viewer">viewer</option>
                  <option value="editor">editor</option>
                </select>
              ) : (
                <span className="text-xs text-muted-foreground capitalize">{member.role}</span>
              )}

              <span className="text-xs text-muted-foreground capitalize">{member.status}</span>

              {member.role !== 'owner' && Number(member.user_id) === Number(user?.id) && (
                <Button type="button" variant="outline" size="xs" onClick={() => leaveTrip(member)}>
                  Leave
                </Button>
              )}

              {canManageMembers && member.role !== 'owner' && Number(member.user_id) !== Number(user?.id) && (
                <Button type="button" variant="outline" size="xs" onClick={() => removeMember(member)}>
                  Remove
                </Button>
              )}
            </div>
          ))}
        </div>

        {canInvite && (
          <form onSubmit={addMember} className="mt-3 flex flex-col gap-2 border-t border-border pt-3 sm:flex-row">
            <Input
              type="email"
              value={memberEmail}
              onChange={(e) => setMemberEmail(e.target.value)}
              placeholder="member@email.com"
              required
              className="sm:flex-1"
            />
            <select
              value={memberRole}
              onChange={(e) => setMemberRole(e.target.value)}
              className="h-9 rounded-md border border-input bg-transparent px-3 text-sm capitalize"
            >
              <option value="viewer">viewer</option>
              <option value="editor">editor</option>
            </select>
            <Button type="submit" size="sm" disabled={memberSaving}>Add member</Button>
          </form>
        )}

        {memberError && <p className="mt-2 text-xs text-destructive">{memberError}</p>}
      </section>

      {Array.from({ length: dayCount }, (_, i) => i + 1).map((day) => {
        const items = itemsForDay(day);
        const isFormOpen = form.day === day && canEdit;

        return (
          <section key={day} className="mt-6 rounded-xl border border-border p-4">
            <h2 className="mb-2 font-display">Day {day}</h2>

            {items.length === 0 && !isFormOpen && (
              <p className="text-sm text-muted-foreground">No activities yet.</p>
            )}

            {items.map((item) => (
              <div
                key={item.id}
                className="flex flex-wrap items-center gap-3 border-t border-border py-2 text-sm"
              >
                <span className="w-14 font-mono text-muted-foreground">
                  {item.start_time ? item.start_time.slice(0, 5) : '--:--'}
                </span>
                <span className="font-medium">{item.location_name}</span>
                <span className="text-muted-foreground">{item.detail}</span>

                {canEdit && (
                  <span className="ml-auto flex gap-2">
                    <Button type="button" variant="outline" size="xs" onClick={() => startEdit(day, item)}>
                      Edit
                    </Button>
                    <Button type="button" variant="outline" size="xs" onClick={() => remove(item.id)}>
                      Remove
                    </Button>
                  </span>
                )}
              </div>
            ))}

            {canEdit && (isFormOpen ? (
              <form onSubmit={submit} className="mt-3 flex flex-col gap-2 border-t border-border pt-3">
                <div className="flex flex-col gap-2 sm:flex-row">
                  <Input
                    type="time"
                    name="start_time"
                    value={form.start_time}
                    onChange={change}
                    aria-label="Time"
                    className="sm:w-36"
                  />
                  <Input
                    name="location_name"
                    value={form.location_name}
                    onChange={change}
                    placeholder="Place"
                    required
                  />
                  <Input
                    name="detail"
                    value={form.detail}
                    onChange={change}
                    placeholder="Note"
                    required
                  />
                </div>

                {formError && <p className="text-xs text-destructive">{formError}</p>}

                <div className="flex gap-2">
                  <Button type="button" variant="outline" size="sm" onClick={() => setForm(EMPTY_FORM)}>
                    Cancel
                  </Button>
                  <Button type="submit" size="sm" disabled={saving}>
                    {form.id ? 'Save' : `Add to day ${day}`}
                  </Button>
                </div>
              </form>
            ) : (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="mt-2"
                onClick={() => startAdd(day)}
              >
                + Add to day {day}
              </Button>
            ))}
          </section>
        );
      })}
    </main>
  );
}
