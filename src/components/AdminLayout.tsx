import React from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Building2, CreditCard, LogOut } from 'lucide-react';
import { signOut } from '../services/auth';

export const AdminLayout: React.FC = () => {
  const navigate = useNavigate();

  const handleLogout = async () => {
    await signOut();
    navigate('/admin/login');
  };

  return (
    <div className="min-h-screen bg-[#09090b] flex flex-col md:flex-row">
      <aside className="w-full md:w-64 bg-[#18181b] border-r border-zinc-800 flex flex-col">
        <div className="p-6 border-b border-zinc-800 flex items-center justify-between">
          <span className="text-xl font-bold bg-gradient-to-r from-emerald-400 to-teal-500 bg-clip-text text-transparent">
            Nexus Admin
          </span>
          <span className="px-2 py-0.5 bg-emerald-500/10 text-emerald-400 text-xs rounded font-mono">GLOBAL</span>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          <NavLink
            to="/admin"
            end
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                isActive ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'text-zinc-400 hover:text-white hover:bg-zinc-800'
              }`
            }
          >
            <LayoutDashboard className="w-5 h-5" />
            Dashboard Global
          </NavLink>
        </nav>
        <div className="p-4 border-t border-zinc-800">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-zinc-400 hover:text-red-400 hover:bg-zinc-800 transition-colors"
          >
            <LogOut className="w-5 h-5" />
            Sair do Admin
          </button>
        </div>
      </aside>
      <main className="flex-1 p-8 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
};
