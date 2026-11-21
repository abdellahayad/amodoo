import { NavLink } from "react-router-dom";
import Logo from "../landingpage/Logo"
import { items, profileItem } from "@/lib/navItems";
import "./Sidebare.css";

export default function Sidebare() {
  return (
    <aside className="sidebar">
      <Logo color='text-black' textSize="text-base"/>

      <nav className="sidebar__nav">
        {items.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              isActive ? "sidebar__link sidebar__link--active" : "sidebar__link"
            }
          >
            <Icon className="sidebar__icon" />
            {label}
          </NavLink>
        ))}
      </nav>

      <NavLink
        to={profileItem.to}
        className="sidebar__link sidebar__link--profile"
      >
        <profileItem.icon className="sidebar__icon" />
        {profileItem.label}
      </NavLink>
    </aside>
  );
}
