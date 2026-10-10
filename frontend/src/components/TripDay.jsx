import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function TripDay({ day, items, canEdit, onSave, onDelete }) {
  const [form, setForm] = useState(null);
  const [error, setError] = useState(null);

  const change = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const startAdd = () => {
    setError(null);
    setForm({ id: null, start_time: "", location_name: "", detail: "" });
  };

  const startEdit = (item) => {
    setError(null);
    setForm({
      id: item.id,
      start_time: item.start_time ? item.start_time.slice(0, 5) : "",
      location_name: item.location_name ?? "",
      detail: item.detail ?? "",
    });
  };

  const submit = (e) => {
    e.preventDefault();
    onSave(form.id, {
      day_number: day,
      location_name: form.location_name.trim(),
      detail: form.detail.trim(),
      start_time: form.start_time ? `${form.start_time}:00` : null,
    })
      .then(() => setForm(null))
      .catch((err) => setError(err.message));
  };

  const remove = async (id) => {
    if (!window.confirm("Remove this activity?")) return;
    setError(null);
    try {
      await onDelete(id);
      setForm((f) => (f?.id === id ? null : f));
    } catch (err) {
      setError(err.response?.data?.message ?? err.message);
    }
  };

  return (
    <section className="mt-6 rounded-xl border border-border bg-card p-4">
      <h2 className="mb-2 font-display">Day {day}</h2>

      {items.length === 0 && !form && (
        <p className="text-sm text-muted-foreground">No activities yet.</p>
      )}

      {items.map((item) => (
        <div
          key={item.id}
          className="flex flex-wrap items-center gap-3 border-t border-border py-2 text-sm"
        >
          <span className="w-14 font-mono text-muted-foreground">
            {item.start_time ? item.start_time.slice(0, 5) : "--:--"}
          </span>
          <span className="font-medium">{item.location_name}</span>
          <span className="text-muted-foreground">{item.detail}</span>

          {canEdit && (
            <span className="ml-auto flex gap-2">
              <Button
                type="button"
                variant="outline"
                size="xs"
                onClick={() => startEdit(item)}
              >
                Edit
              </Button>
              <Button
                type="button"
                variant="outline"
                size="xs"
                onClick={() => remove(item.id)}
              >
                Remove
              </Button>
            </span>
          )}
        </div>
      ))}

      {canEdit &&
        (form ? (
          <form
            onSubmit={submit}
            className="mt-3 flex flex-col gap-2 border-t border-border pt-3"
          >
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

            {error && <p className="text-xs text-destructive">{error}</p>}

            <div className="flex gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setForm(null)}
              >
                Cancel
              </Button>
              <Button type="submit" size="sm">
                {form.id ? "Save" : `Add to day ${day}`}
              </Button>
            </div>
          </form>
        ) : (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="mt-2"
            onClick={startAdd}
          >
            + Add to day {day}
          </Button>
        ))}
    </section>
  );
}
