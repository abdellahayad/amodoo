import { NavLink } from "react-router-dom";
import { Compass } from "lucide-react";
import { items, profileItem } from "@/lib/navItems";

export default function Sidebare() {
  return (
    <div className="sticky top-0 hidden h-screen w-[92px] flex-col items-center gap-2 border-r border-border px-2 py-6 hidden md:flex">
      <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-primary">
        <Compass className="w-[1.25rem] h-[1.25rem]" />
      </div>

      <nav className="flex w-full flex-col gap-1">
        {items.map(({ to, label, icon: Icon }) => ( // Why uppercase Icon? Because React uses uppercase names for components.
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              isActive ? "flex flex-col items-center gap-1 rounded-[0.9375rem] px-2 py-2.5 text-[0.5938rem] text-muted-foreground transition-colors duration-150 bg-primary/10 text-primary" 
                : "flex flex-col items-center gap-1 rounded-[0.9375rem] px-2 py-2.5 text-[0.5938rem] text-muted-foreground transition-colors duration-150"
            }
          >
            <Icon className="w-[1.25rem] h-[1.25rem]" /> {/*her */}
            {label}
          </NavLink>
        ))}
      </nav>

      <NavLink
        to={profileItem.to}
        className="flex flex-col items-center gap-1 rounded-[0.9375rem] px-2 py-2.5 text-[0.5938rem] text-muted-foreground transition-colors duration-150 mt-auto text-primary"
      >
        <profileItem.icon className="w-[1.25rem] h-[1.25rem]" />
        {profileItem.label}
      </NavLink>
    </div>
  );
}
// link explained this code : https://chatgpt.com/s/t_6af85666787c819186e6a333b09e84d2
