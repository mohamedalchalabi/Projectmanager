import { useMemo, useState } from 'react';
import { CheckSquare, AlertTriangle, DollarSign, FolderOpen } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { StatusBadge, PriorityBadge } from '../components/ui/Badge';
import ProgressBar from '../components/ui/ProgressBar';
import { ChevronLeft, ChevronRight } from 'lucide-react';

function KPI({ icon: Icon, label, value, color }) {
  return (
    <div className="bg-white rounded-lg border p-3 flex items-center gap-3">
      <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${color}`}>
        <Icon size={18} className="text-white" />
      </div>
      <div>
        <div className="text-lg font-bold">{value}</div>
        <div className="text-[11px] text-gray-500">{label}</div>
      </div>
    </div>
  );
}

function getWeekDays(weekOffset) {
  const now = new Date();
  const day = now.getDay();
  const monday = new Date(now);
  monday.setDate(now.getDate() - (day === 0 ? 6 : day - 1) + weekOffset * 7);
  const days = [];
  for (let i = 0; i < 7; i++) {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    days.push(d);
  }
  return days;
}

const dayNames = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'];
const hours = Array.from({ length: 10 }, (_, i) => i + 8);

function WeekCalendar({ tasks, projects }) {
  const [weekOffset, setWeekOffset] = useState(0);
  const days = getWeekDays(weekOffset);
  const todayStr = new Date().toISOString().split('T')[0];
  const projectMap = Object.fromEntries(projects.map(p => [p.id, p]));

  const tasksByDay = useMemo(() => {
    const map = {};
    tasks.forEach(t => {
      if (t.dueDate) {
        if (!map[t.dueDate]) map[t.dueDate] = [];
        map[t.dueDate].push(t);
      }
    });
    return map;
  }, [tasks]);

  const formatMonth = (d) => d.toLocaleDateString('de-DE', { month: 'short', year: 'numeric' });

  return (
    <div className="bg-white rounded-lg border">
      <div className="flex items-center justify-between px-3 py-2 border-b">
        <button onClick={() => setWeekOffset(w => w - 1)} className="p-1 hover:bg-gray-100 rounded"><ChevronLeft size={16} /></button>
        <span className="text-xs font-medium">{formatMonth(days[0])} — KW {getWeekNumber(days[0])}</span>
        <button onClick={() => setWeekOffset(w => w + 1)} className="p-1 hover:bg-gray-100 rounded"><ChevronRight size={16} /></button>
      </div>
      <div className="grid grid-cols-[40px_repeat(7,1fr)] text-[11px]">
        <div />
        {days.map((d, i) => {
          const isToday = d.toISOString().split('T')[0] === todayStr;
          return (
            <div key={i} className={`text-center py-1 border-b ${isToday ? 'bg-blue-50 font-bold text-blue-700' : 'text-gray-500'}`}>
              <div>{dayNames[i]}</div>
              <div className="text-[10px]">{d.getDate()}</div>
            </div>
          );
        })}
        {hours.map(h => (
          <Fragment key={h}>
            <div className="text-[10px] text-gray-400 text-right pr-1 border-r h-6 flex items-center justify-end">{h}:00</div>
            {days.map((d, di) => {
              const dateStr = d.toISOString().split('T')[0];
              const isToday = dateStr === todayStr;
              const dayTasks = tasksByDay[dateStr] || [];
              return (
                <div key={di} className={`border-b border-r h-6 relative ${isToday ? 'bg-blue-50/50' : ''}`}>
                  {h === 9 && dayTasks.map((t, ti) => (
                    <div
                      key={t.id}
                      className="absolute left-0 right-0 mx-px rounded text-[9px] text-white px-1 truncate leading-tight"
                      style={{
                        backgroundColor: projectMap[t.projectId]?.color || '#999',
                        top: `${ti * 14}px`,
                        height: '12px',
                      }}
                      title={t.name}
                    >
                      {t.name}
                    </div>
                  ))}
                </div>
              );
            })}
          </Fragment>
        ))}
      </div>
    </div>
  );
}

import { Fragment } from 'react';

function getWeekNumber(d) {
  const date = new Date(d);
  date.setHours(0, 0, 0, 0);
  date.setDate(date.getDate() + 3 - (date.getDay() + 6) % 7);
  const week1 = new Date(date.getFullYear(), 0, 4);
  return 1 + Math.round(((date - week1) / 86400000 - 3 + (week1.getDay() + 6) % 7) / 7);
}

export default function Dashboard() {
  const { projects, tasks } = useApp();
  const todayStr = new Date().toISOString().split('T')[0];
  const endOfWeek = new Date();
  endOfWeek.setDate(endOfWeek.getDate() + (7 - endOfWeek.getDay()));
  const endOfWeekStr = endOfWeek.toISOString().split('T')[0];

  const openTasks = tasks.filter(t => t.status !== 'Fertig');
  const dueThisWeek = openTasks.filter(t => t.dueDate >= todayStr && t.dueDate <= endOfWeekStr);
  const totalBudget = projects.reduce((s, p) => s + p.costs.reduce((a, c) => a + c.budget, 0), 0);

  const upcomingTasks = [...openTasks].sort((a, b) => a.dueDate.localeCompare(b.dueDate)).slice(0, 8);
  const projectMap = Object.fromEntries(projects.map(p => [p.id, p]));

  const allCosts = {};
  projects.forEach(p => p.costs.forEach(c => {
    if (!allCosts[c.category]) allCosts[c.category] = { spent: 0, budget: 0 };
    allCosts[c.category].spent += c.spent;
    allCosts[c.category].budget += c.budget;
  }));

  return (
    <div className="p-4 space-y-4">
      <h1 className="text-lg font-bold">Dashboard</h1>
      <div className="grid grid-cols-4 gap-3">
        <KPI icon={CheckSquare} label="Offene Aufgaben" value={openTasks.length} color="bg-blue-500" />
        <KPI icon={AlertTriangle} label="Fällig diese Woche" value={dueThisWeek.length} color="bg-amber-500" />
        <KPI icon={DollarSign} label="Gesamtbudget" value={`${(totalBudget / 1000).toFixed(0)}k €`} color="bg-green-500" />
        <KPI icon={FolderOpen} label="Aktive Projekte" value={projects.length} color="bg-purple-500" />
      </div>

      <WeekCalendar tasks={tasks} projects={projects} />

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white rounded-lg border p-3">
          <h2 className="text-sm font-semibold mb-2">Nächste Aufgaben</h2>
          <div className="space-y-1">
            {upcomingTasks.map(t => (
              <div key={t.id} className="flex items-center gap-2 py-1 text-[12px]">
                <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: projectMap[t.projectId]?.color }} />
                <span className="flex-1 truncate">{t.name}</span>
                <StatusBadge status={t.status} />
                <span className="text-gray-400 text-[11px] w-16 text-right">{new Date(t.dueDate).toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit' })}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-white rounded-lg border p-3">
            <h2 className="text-sm font-semibold mb-2">Kostenübersicht</h2>
            <div className="space-y-2">
              {Object.entries(allCosts).slice(0, 5).map(([cat, { spent, budget }]) => (
                <div key={cat}>
                  <div className="flex justify-between text-[11px] mb-0.5">
                    <span className="text-gray-600">{cat}</span>
                    <span className="text-gray-400">{(spent / 1000).toFixed(1)}k / {(budget / 1000).toFixed(1)}k €</span>
                  </div>
                  <ProgressBar value={spent} max={budget} />
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-lg border p-3">
            <h2 className="text-sm font-semibold mb-2">Projektfortschritt</h2>
            <div className="space-y-2">
              {projects.map(p => {
                const pTasks = tasks.filter(t => t.projectId === p.id);
                const done = pTasks.filter(t => t.status === 'Fertig').length;
                const pct = pTasks.length > 0 ? (done / pTasks.length) * 100 : 0;
                return (
                  <div key={p.id}>
                    <div className="flex justify-between text-[11px] mb-0.5">
                      <span className="flex items-center gap-1">
                        <span className="w-2 h-2 rounded-full" style={{ backgroundColor: p.color }} />
                        {p.name}
                      </span>
                      <span className="text-gray-400">{done}/{pTasks.length}</span>
                    </div>
                    <ProgressBar value={done} max={pTasks.length} colorClass="bg-blue-500" />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
