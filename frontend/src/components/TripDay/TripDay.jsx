import { useState } from "react";
import { Button } from "@/components/ui/button";
import Input from "@/components/ui/Input/Input";
import "./TripDay.css";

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
    <section className="trip-day">
      <h2 className="trip-day__title">Day {day}</h2>

      {items.length === 0 && !form && (
        <p className="trip-day__empty">No activities yet.</p>
      )}

      {items.map((item) => (
        <div key={item.id} className="trip-day__item">
          <span className="trip-day__time">
            {item.start_time ? item.start_time.slice(0, 5) : "--:--"}
          </span>
          <span className="trip-day__place">{item.location_name}</span>
          <span className="trip-day__detail">{item.detail}</span>

          {canEdit && (
            <span className="trip-day__actions">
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
          <form onSubmit={submit} className="trip-day__form">
            <div className="trip-day__fields">
              <Input
                type="time"
                name="start_time"
                value={form.start_time}
                onChange={change}
                aria-label="Time"
                className="trip-day__time-input"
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

            {error && <p className="trip-day__error">{error}</p>}

            <div className="trip-day__buttons">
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
            className="trip-day__add"
            onClick={startAdd}
          >
            + Add to day {day}
          </Button>
        ))}
    </section>
  );
}
