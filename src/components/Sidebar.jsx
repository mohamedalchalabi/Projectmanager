import { NavLink } from 'react-router-dom';
import { LayoutDashboard, CheckSquare, Calendar, DollarSign } from 'lucide-react';
import { useApp } from '../context/AppContext';

const navItems = [
  { to: '/', icon: LayoutDashboard, label: 'Übersicht' },
  { to: '/aufgaben', icon: CheckSquare, label: 'Alle Aufgaben' },
  { to: '/kalender', icon: Calendar, label: 'Kalender' },
  { to: '/kosten', icon: DollarSign, label: 'Gesamtkosten' },
];

export default function Sidebar() {
  const { projects } = useApp();
  const linkClass = ({ isActive }) =>
    `flex items-center gap-2 px-3 py-1.5 rounded text-[12px] ${isActive ? 'bg-blue-50 text-blue-700 font-medium' : 'text-gray-600 hover:bg-gray-100'}`;

  return (
    <aside className="w-[200px] bg-white border-r border-gray-200 flex flex-col shrink-0 h-screen sticky top-0">
      <div className="px-4 py-3 border-b border-gray-200">
        <span className="text-base font-bold text-[#378ADD]">ProjBoard</span>
      </div>
      <nav className="p-2 flex flex-col gap-0.5">
        {navItems.map(({ to, icon: Icon, label }) => (
          <NavLink key={to} to={to} end className={linkClass}>
            <Icon size={15} />
            {label}
          </NavLink>
        ))}
      </nav>
      <div className="px-3 pt-3 pb-1">
        <span className="text-[10px] uppercase text-gray-400 font-semibold tracking-wider">Projekte</span>
      </div>
      <nav className="p-2 flex flex-col gap-0.5 flex-1 overflow-y-auto">
        {projects.map(p => (
          <NavLink key={p.id} to={`/projekt/${p.id}`} className={linkClass}>
            <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: p.color }} />
            <span className="truncate">{p.name}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
