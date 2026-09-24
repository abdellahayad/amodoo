import { NavLink } from 'react-router-dom'
import { Compass, Icon } from 'lucide-react';
import { items, profileItem } from '@/lib/navItems';
import { cn } from 'cn';

export default function Sidebare() {
    return(
        <aside className="sticky top-0 hidden md:flex h-screen w-[92px] flex-col items-center gap-2 border-r border-border px-2 py-6">
            <div className="mb-4 flex size-10 items-center justify-center rounded-full border border-border bg-card text-primary">
                <Compass className="size-5" />
            </div>

            <nav className="flex w-full flex-col gap-1">
                {items.map(({ to, label, icon: Icon }) => (
                    <NavLink
                        key={to}
                        to={to}
                        className={({ isActive }) =>
                        cn(
                            'flex flex-col items-center gap-1 rounded-lg px-2 py-2.5 text-2xs text-muted-foreground transition-colors hover:bg-accent hover:text-foreground',
                            isActive && 'bg-danger/15 text-primary'
                        )
                        }
                    >
                        <Icon className="size-5" />
                        {label}
                    </NavLink>
                ))}
            </nav>
            <NavLink to={profileItem.to} key={profileItem.to} 
            className="mt-auto flex flex-col items-center gap-1 rounded-lg px-2 py-2.5 text-2xs text-muted-foreground hover:bg-accent hover:text-foreground">
                <profileItem.icon />
                {profileItem.label}
            </NavLink>
        </aside>
    )
}