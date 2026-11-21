import { NavLink } from "react-router-dom";
import { items, profileItem } from "@/lib/navItems";

export default function MobileNav() {
  const links = [...items, profileItem];

  return (
    <nav className="mobile-nav fixed right-0 bottom-0 left-0 z-40 flex items-stretch border-t-2 bg-background/80 h-[3rem] md:hidden backdrop-blur-2xl">
      {links.map(({ to, label, icon: Icon }) => (
        <NavLink
          key={to}
          to={to}
          className={({ isActive }) =>
            isActive
              ? "flex flex-1 flex-col items-center gap-[0.123rem] px-[0.5rem] py-[0.25rem] text-[0.5938rem] text-muted-foreground text-primary transition-colors"
              : "flex flex-1 flex-col items-center gap-[0.123rem] px-[0.5rem] py-[0.25rem] text-[0.5938rem] text-muted-foreground transition-colors"
          }
        >
          <Icon className="w-[1.25rem] h-[1.25rem]" />
          {label}
        </NavLink>
      ))}
    </nav>
  );
}
