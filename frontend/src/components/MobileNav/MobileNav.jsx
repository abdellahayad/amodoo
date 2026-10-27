import { NavLink } from "react-router-dom";
import { items, profileItem } from "@/lib/navItems";
import "./MobileNav.css";

export default function MobileNav() {
  const links = [...items, profileItem];

  return (
    <nav className="mobile-nav">
      {links.map(({ to, label, icon: Icon }) => (
        <NavLink
          key={to}
          to={to}
          className={({ isActive }) =>
            isActive
              ? "mobile-nav__link mobile-nav__link--active"
              : "mobile-nav__link"
          }
        >
          <Icon className="mobile-nav__icon" />
          {label}
        </NavLink>
      ))}
    </nav>
  );
}
