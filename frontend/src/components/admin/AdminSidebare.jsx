
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  Compass,
  LayoutDashboard,
  Map,
  Users,
  ArrowLeft,
  LogOut,
} from 'lucide-react';
import { useAuth } from '../../features/auth/AuthContext';

export default function AdminSidebare() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  async function handleLogout() {
    try {
      await logout();
      navigate('/login');
    } catch (error) {
      console.error('Logout failed:', error);
    }
  }

  return (
    <div className="min-h-screen bg-[#f5f8f7] text-slate-800 md:flex">
      <aside className="flex w-full flex-col border-b bg-white md:sticky md:top-0 md:h-screen md:w-60 md:border-r">
        <div className="flex items-center gap-3 px-5 py-5">
          <span className="flex size-9 items-center justify-center rounded-xl bg-[#19B69F]/10 text-[#138c7c]">
            <Compass size={20} />
          </span>

          <div>
            <p className="font-semibold">WanderMatch</p>
            <p className="text-xs text-slate-500">Administration</p>
          </div>
        </div>

        <nav className="flex gap-1 overflow-x-auto px-3 pb-3 md:flex-col md:py-3">
          <NavLink
            to="/admin"
            end
            className={({ isActive }) =>
              `flex shrink-0 items-center gap-3 rounded-lg px-3 py-2.5 text-sm ${
                isActive
                  ? 'bg-[#e8f7f4] font-medium text-[#117f70]'
                  : 'text-slate-600 hover:bg-slate-50'
              }`
            }
          >
            <LayoutDashboard size={17} />
            Overview
          </NavLink>

          <NavLink
            to="/admin/users"
            className={({ isActive }) =>
              `flex shrink-0 items-center gap-3 rounded-lg px-3 py-2.5 text-sm ${
                isActive
                  ? 'bg-[#e8f7f4] font-medium text-[#117f70]'
                  : 'text-slate-600 hover:bg-slate-50'
              }`
            }
          >
            <Users size={17} />
            Users
          </NavLink>

          <NavLink
            to="/admin/trips"
            className={({ isActive }) =>
              `flex shrink-0 items-center gap-3 rounded-lg px-3 py-2.5 text-sm ${
                isActive
                  ? 'bg-[#e8f7f4] font-medium text-[#117f70]'
                  : 'text-slate-600 hover:bg-slate-50'
              }`
            }
          >
            <Map size={17} />
            Trips
          </NavLink>
        </nav>

        <div className="mt-auto border-t border-slate-100 p-4 md:block">
          <p className="truncate text-sm font-medium">
            {user?.name || 'Admin user'}
          </p>

          <p className="mb-3 truncate text-xs text-slate-500">
            {user?.email || ''}
          </p>

          <button
            type="button"
            onClick={() => navigate('/trips')}
            className="mb-2 flex w-full items-center gap-2 rounded-lg px-2 py-2 text-sm text-slate-600 hover:bg-slate-50"
          >
            <ArrowLeft size={16} />
            Back to WanderMatch
          </button>

          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-2 rounded-lg px-2 py-2 text-sm text-slate-600 hover:bg-slate-50"
          >
            <LogOut size={16} />
            Sign out
          </button>
        </div>
      </aside>

      <main className="min-w-0 flex-1">
        <div className="mx-auto w-full max-w-[1400px] px-5 py-7 sm:px-8 sm:py-9">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
