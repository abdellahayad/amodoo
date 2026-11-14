import { ArrowLeft, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { startsLabel } from "/src/lib/dates";

export default function WorkspaceHeader({ trip }) {
  if (!trip)
    return null;

  return (
    <header className="flex min-h-[64px] items-center justify-between gap-3 border-b border-[#e4eee7]">
      <div className="flex min-w-0 items-center gap-3">
        <Link
          to="/trips"
          className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-slate-500 transition hover:text-[#218b65]"
        >
          <ArrowLeft size={15} />
          <span className="hidden sm:inline">All trips</span>
        </Link>

        <span className="h-4 w-px bg-[#dce8df]" />

        <span className="truncate rounded-full bg-white px-3 py-1.5 text-[10px] font-bold tracking-wide text-[#398365] ring-1 ring-[#e0ebe4]">
          {startsLabel(trip)}
        </span>
      </div>

      <div className="flex shrink-0 items-center gap-2">
        <Link
          to="/chats"
          className="inline-flex items-center gap-1.5 rounded-full border border-[#dfeae3] bg-white px-3 py-2 text-xs font-semibold text-slate-600 transition hover:bg-[#f1f8f3]"
        >
          <MessageCircle size={14} />
          <span className="hidden sm:inline">Group chat</span>
        </Link>
      </div>
    </header>
  );
}