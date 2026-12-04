import { NavLink } from "react-router-dom";
import { Bell, Compass, Users, Map as MapIcon, MessageCircle, User } from "lucide-react";

const baseStyle = "flex flex-col items-center gap-1 rounded-[0.9375rem] px-2 py-2.5 text-[0.5938rem] text-muted-foreground transition-colors duration-150";

const linkClass = ({ isActive }) =>
  isActive ? `${baseStyle} bg-primary/10 text-primary` : baseStyle;

export default function Sidebare() {
  return (
    <div className="sticky top-0 hidden h-screen w-[92px] flex-col items-center gap-2 border-r border-border px-2 py-6 hidden md:flex">
      <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-primary">
        <Compass className="w-[1.25rem] h-[1.25rem]" />
      </div>

      <nav className="flex w-full flex-col gap-1">
        <NavLink to="/discover" className={linkClass}>
          <Compass className="w-[1.25rem] h-[1.25rem]" />
          Discover
        </NavLink>

        <NavLink to="/friends" className={linkClass}>
          <Users className="w-[1.25rem] h-[1.25rem]" />
          friends
        </NavLink>

        <NavLink to="/trips" className={linkClass}>
          <MapIcon className="w-[1.25rem] h-[1.25rem]" />
          Trips
        </NavLink>

        <NavLink to="/alerts" className={linkClass}>
          <Bell className="w-[1.25rem] h-[1.25rem]" />
          Alerts
        </NavLink>

        <NavLink to="/chats" className={linkClass}>
          <MessageCircle className="w-[1.25rem] h-[1.25rem]" />
          Chats
        </NavLink>
      </nav>

      <NavLink
        to="/profile"
        className={`${baseStyle} mt-auto text-primary`}
      >
        <User className="w-[1.25rem] h-[1.25rem]" />
        Profile
      </NavLink>
    </div>
  );
}