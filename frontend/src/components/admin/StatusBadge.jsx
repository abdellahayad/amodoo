export default function StatusBadge({ value }) {
  let label = value || "unknown";
  let color = "bg-slate-100 text-slate-600";

  if (label === "planning")
    color = "bg-amber-50 text-amber-700";
  else if (label === "confirmed" || label === "public")
    color = "bg-emerald-50 text-emerald-700";
  else if (label === "past" || label === "private")
    color = "bg-slate-100 text-slate-600";
  else if (label === "admin")
    color = "bg-violet-50 text-violet-700";
  else if (label === "moderator")
    color = "bg-sky-50 text-sky-700";

  return (
    <span className={`rounded-md px-2 py-1 text-xs font-medium ${color}`}>
      {label.charAt(0).toUpperCase() + label.slice(1)}
    </span>
  );
}