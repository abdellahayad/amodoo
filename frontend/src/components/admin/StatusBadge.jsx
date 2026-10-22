export default function StatusBadge({ value }) {
  let label = value || "unknown";
  let color = "bg-slate-100 text-slate-600";

if (label === "admin")
  color = "bg-violet-50 text-violet-700";
else if (label === "moderator")
  color = "bg-sky-50 text-sky-700";

  return (
    <span className={`rounded-md px-2 py-1 text-xs font-medium ${color}`}>
      {label.charAt(0).toUpperCase() + label.slice(1)}
    </span>
  );
}