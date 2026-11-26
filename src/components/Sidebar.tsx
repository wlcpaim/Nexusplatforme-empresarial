import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Users, Wallet, CheckSquare, Sparkles, LayoutGrid } from 'lucide-react';

export const Sidebar: React.FC = () => {
  const navItems = [
    { to: '/dashboard', label: 'Visão Geral', icon: LayoutDashboard, end: true },
    { to: '/dashboard/financeiro', label: 'Financeiro', icon: Wallet },
    { to: '/dashboard/crm', label: 'CRM & Leads', icon: Users },
    { to: '/dashboard/projetos', label: 'Projetos', icon: CheckSquare },
    { to: '/dashboard/automacoes', label: 'Automações IA', icon: Sparkles },
  ];

  return (
    <aside className="w-64 bg-[#18181b] border-r border-zinc-800 flex flex-col hidden md:flex">
      <div className="p-6 border-b border-zinc-800">
        <span className="text-xl font-bold bg-gradient-to-r from-emerald-400 to-emerald-600 bg-clip-text text-transparent flex items-center gap-2">
          <LayoutGrid className="w-6 h-6 text-emerald-500" />
          Nexus SaaS
        </span>
      </div>
      <nav className="flex-1 p-4 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive ? 'bg-emerald-500/10 text-emerald-400' : 'text-zinc-400 hover:text-white hover:bg-zinc-800'
                }`
              }
            >
              <Icon className="w-5 h-5" />
              {item.label}
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
};