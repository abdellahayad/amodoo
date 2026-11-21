import { NavLink } from "react-router-dom";
import { Compass } from "lucide-react";
import { items, profileItem } from "@/lib/navItems";
import "./Sidebare.css";

export default function Sidebare() {
  return (
    <div className="sidebar">
      <div className="sidebar__logo">
        <Compass className="sidebar__icon" />
      </div>

      <nav className="sidebar__nav">
        {items.map(({ to, label, icon: Icon }) => ( // Why uppercase Icon? Because React uses uppercase names for components.
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              isActive ? "sidebar__link sidebar__link--active" : "sidebar__link"
            }
          >
            <Icon className="sidebar__icon" /> {/*her */}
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
    </div>
  );
}
// link explained this code : https://chatgpt.com/s/t_6af85666787c819186e6a333b09e84d2
