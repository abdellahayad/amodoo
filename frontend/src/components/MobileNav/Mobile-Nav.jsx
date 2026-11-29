import { NavLink } from "react-router-dom";
import { Bell, Compass, Users, Map as MapIcon, MessageCircle, User } from "lucide-react";

const baseLink =
  "flex flex-1 flex-col items-center gap-[0.123rem] px-[0.5rem] py-[0.25rem] text-[0.5938rem] text-muted-foreground transition-colors";

const linkClass = ({ isActive }) =>
  isActive ? `${baseLink} text-primary` : baseLink;

export default function MobileNav() {
  return (
    <nav className="mobile-nav fixed right-0 bottom-0 left-0 z-40 flex items-stretch border-t-2 bg-background/80 h-[3rem] md:hidden backdrop-blur-2xl">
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

      <NavLink to="/profile" className={linkClass}>
        <User className="w-[1.25rem] h-[1.25rem]" />
        Profile
      </NavLink>
    </nav>
  );
}