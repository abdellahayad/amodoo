import { useState } from "react";
import { MapPin, Plus, Pencil, Trash2, X, Check } from "lucide-react";

const emptyForm = { location_name: "", detail: "", start_time: "" };

const errorMessage = (err, fallback) => err.response?.data?.message || err.message || fallback;

function displayTime(time) {
  if (!time)
    return "Time not set";
  const [hours, minutes] = time.slice(0, 5).split(":").map(Number);
  const date = new Date();
  date.setHours(hours, minutes);
  return date.toLocaleTimeString("en-GB", { hour: "numeric", minute: "2-digit" });
}

function dayDate(trip, day) {
  if (!trip?.start_date) return null;
  const date = new Date(`${String(trip.start_date).slice(0, 10)}T12:00:00`);
  date.setDate(date.getDate() + day - 1);
  return date.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" });
}

function ActivityRow({ item, canEdit, onEdit, onDelete }) {
  return (
    <div className="flex gap-3">
      <div className="flex w-[58px] shrink-0 flex-col items-center pt-1">
        <span className="text-[11px] font-semibold text-[#43856a]">{displayTime(item.start_time)}</span>
      </div>

      <div className="min-w-0 flex-1 rounded-xl border border-[#edf2ee] bg-white px-3.5 py-3">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 text-sm font-semibold text-slate-800">
              <MapPin size={14} className="shrink-0 text-[#299b72]" />
              <span title={item.location_name} className="truncate">{item.location_name}</span>
            </div>
            {item.detail && (
              <p className="mt-1.5 whitespace-pre-wrap text-xs leading-5 text-slate-500">{item.detail}</p>
            )}
          </div>

          {canEdit && (
            <div className="flex shrink-0 items-center gap-1">
              <button
                title="Edit activity"
                onClick={() => onEdit(item)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-[#edf7f1] hover:text-[#218b65]"
              >
                <Pencil size={14} />
              </button>
              <button
                title="Delete activity"
                onClick={() => onDelete(item)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-600"
              >
                <Trash2 size={14} />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function ActivityForm({ form, setForm, isEditing, saving, error, onSubmit, onCancel }) {
  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  return (
    <form onSubmit={onSubmit} className="mt-3 rounded-xl border border-[#cfe6d8] bg-[#f7fcf8] p-4">
      <div className="mb-3 flex items-center justify-between">
        <p className="text-sm font-semibold text-slate-700">{isEditing ? "Edit activity" : "New activity"}</p>
        <button
          type="button"
          onClick={onCancel}
          className="rounded-lg p-1 text-slate-400 hover:bg-white hover:text-slate-700"
        >
          <X size={16} />
        </button>
      </div>

      <div className="grid gap-3 sm:grid-cols-[150px_1fr]">
        <label className="text-xs font-medium text-slate-600">
          Start time
          <input
            type="time"
            value={form.start_time}
            onChange={update("start_time")}
            className="w-full rounded-lg border border-[#dce8df] bg-white p-2 text-sm outline-none"
          />
        </label>

        <label className="text-xs font-medium text-slate-600">
          Place or activity *
          <input
            required
            maxLength={125}
            value={form.location_name}
            onChange={update("location_name")}
            placeholder="e.g. Visit the old medina"
            className={"mt-1 w-full rounded-lg border border-[#dce8df] bg-white px-3 py-2 text-sm outline-none"}
          />
        </label>
      </div>

      <label className="mt-3 block text-xs font-medium text-slate-600">
        Details
        <textarea
          rows={2}
          maxLength={255}
          value={form.detail}
          onChange={update("detail")}
          placeholder="Add a note, meeting point or anything your crew should know…"
          className={"mt-1 w-full rounded-lg border border-[#dce8df] bg-white px-3 py-2 text-sm outline-none resize-y"}
        />
      </label>

      {error && <p className="mt-2 text-xs text-red-600">{error}</p>}

      <div className="mt-3 flex justify-end gap-2">
        <button
          type="button"
          onClick={onCancel}
          className="rounded-lg px-3 py-2 text-xs font-medium text-slate-500 hover:bg-white"
        >
          Cancel
        </button>
        <button
          disabled={saving}
          type="submit"
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#20966d] px-4 py-2 text-xs font-semibold text-white hover:bg-[#187b58] disabled:opacity-60"
        >
          <Check size={14} />
          {saving ? "Saving…" : "Save activity"}
        </button>
      </div>
    </form>
  );
}

export default function ItenaryCard({ day, trip, items = [], canEdit, onSave, onDelete }) {
  const [editingId, setEditingId] = useState(null);
  const [adding, setAdding] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const formOpen = adding || editingId !== null;

  const openAdd = () => {
    setEditingId(null);
    setForm(emptyForm);
    setError("");
    setAdding(true);
  };

  const openEdit = (item) => {
    setAdding(false);
    setEditingId(item.id);
    setForm({
      location_name: item.location_name || "",
      detail: item.detail || "",
      start_time: item.start_time?.slice(0, 5) || "",
    });
    setError("");
  };

  const closeForm = () => {
    setAdding(false);
    setEditingId(null);
    setForm(emptyForm);
    setError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setError("");
    try {
      await onSave(editingId, { ...form, day_number: day, start_time: form.start_time || null });
      closeForm();
    } catch (err) {
      setError(errorMessage(err, "Could not save this activity."));
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (item) => {
    if (!window.confirm(`Delete “${item.location_name}” from Day ${day}?`)) return;
    setError("");
    try {
      await onDelete(item.id);
    } catch (err) {
      setError(errorMessage(err, "Could not delete this activity."));
    }
  };

  return (
    <article className="overflow-hidden rounded-2xl border border-[#e1ebe5] bg-white shadow-[0_3px_14px_rgba(31,69,51,0.035)]">
      <div className="flex items-center justify-between gap-3 border-b border-[#edf2ee] bg-[#fbfdfb] px-4 py-4 sm:px-5">
        <div className="flex items-center gap-3">
          <div>
            <h3 className="text-base font-semibold text-slate-800">Day {day}</h3>
            <p className="mt-0.5 text-xs text-slate-500">{dayDate(trip, day) || "Add your plans for this day"}</p>
          </div>
        </div>

        {canEdit && !formOpen && (
          <button
            onClick={openAdd}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#e8f6ee] px-3 py-2 text-xs font-semibold text-[#218b65] transition hover:bg-[#d9f0e3]"
          >
            <Plus size={15} /> Add activity
          </button>
        )}
      </div>

      <div className="p-4 sm:p-5">
        {items.length === 0 && !adding ? (
          <div className="rounded-xl border border-dashed border-[#d9e8df] bg-[#fbfdfb] px-4 py-7 text-center">
            <p className="text-sm font-medium text-slate-600">Nothing planned yet</p>
            <p className="mt-1 text-xs text-slate-400">
              {canEdit ? "Add your first activity for this day." : "The trip organiser hasn't added activities yet."}
            </p>
          </div>
        ) : (
          <div className="space-y-3 wrap-break-word">
            {items.map((item) => (
              <ActivityRow
                key={item.id}
                item={item}
                canEdit={canEdit}
                onEdit={openEdit}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}

        {formOpen && (
          <ActivityForm
            form={form}
            setForm={setForm}
            isEditing={Boolean(editingId)}
            saving={saving}
            error={error}
            onSubmit={handleSubmit}
            onCancel={closeForm}
          />
        )}

        {error && !formOpen && <p className="mt-3 text-xs text-red-600">{error}</p>}
      </div>
    </article>
  );
}