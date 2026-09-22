import { NavLink } from 'react-router-dom'
import { Bell, Compass, Heart, Map, MessageCircle, User } from 'lucide-react';
import { cn } from 'cn';

const items = [
    {to: '/discover', label: 'Discover', icon:Compass},
    {to: '/matches', label: 'Matches', icon:Heart},
    {to: '/trips', label: 'Trips', icon:Map},
    {to: '/chats', label: 'Chats', icon:MessageCircle},
    {to: '/alerts', label: 'Alerts', icon:Bell}
];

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
            <NavLink to="/profile" className="mt-auto flex flex-col items-center gap-1 rounded-lg px-2 py-2.5 text-2xs text-muted-foreground hover:bg-accent hover:text-foreground">
                <User className="size-5" />
                Profile
            </NavLink>
        </aside>
    )
}