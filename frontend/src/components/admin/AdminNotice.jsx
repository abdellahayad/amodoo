export default function AdminNotice({ children, type = "error" }) {
  if (!children) {
    return null;
  }

  let style = "border-rose-200 bg-rose-50 text-rose-700";

  if (type === "success") {
    style = "border-emerald-200 bg-emerald-50 text-emerald-800";
  }

  return (
    <div
      role="status"
      className={`mb-5 rounded-lg border px-4 py-3 text-sm ${style}`}
    >
      {children}
    </div>
  );
}