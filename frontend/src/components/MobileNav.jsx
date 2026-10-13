import { NavLink } from "react-router-dom";
import { cn } from "cn";
import { items, profileItem } from "@/lib/navItems";

export default function MobileNav() {
  const links = [...items, profileItem];

  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 flex items-stretch border-t border-border bg-background/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden">
      {links.map(({ to, label, icon: Icon }) => (
        <NavLink
          key={to}
          to={to}
          className={({ isActive }) =>
            cn(
              "flex flex-1 flex-col items-center gap-0.5 px-1 py-2 text-2xs text-muted-foreground transition-colors",
              isActive && "text-primary",
            )
          }
        >
          <Icon className="size-5" />
          {label}
        </NavLink>
      ))}
    </nav>
  );
}
