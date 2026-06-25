import { useState, useMemo, Fragment } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useApp } from '../context/AppContext';

const dayNames = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'];
const hours = Array.from({ length: 10 }, (_, i) => i + 8);

function getWeekDays(offset) {
  const now = new Date();
  const day = now.getDay();
  const monday = new Date(now);
  monday.setDate(now.getDate() - (day === 0 ? 6 : day - 1) + offset * 7);
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    return d;
  });
}

function getWeekNumber(d) {
  const date = new Date(d);
  date.setHours(0, 0, 0, 0);
  date.setDate(date.getDate() + 3 - (date.getDay() + 6) % 7);
  const w1 = new Date(date.getFullYear(), 0, 4);
  return 1 + Math.round(((date - w1) / 86400000 - 3 + (w1.getDay() + 6) % 7) / 7);
}

export default function CalendarPage() {
  const { tasks, projects } = useApp();
  const [weekOffset, setWeekOffset] = useState(0);
  const days = getWeekDays(weekOffset);
  const todayStr = new Date().toISOString().split('T')[0];
  const projectMap = Object.fromEntries(projects.map(p => [p.id, p]));

  const tasksByDay = useMemo(() => {
    const map = {};
    tasks.forEach(t => {
      if (t.dueDate && t.status !== 'Fertig') {
        if (!map[t.dueDate]) map[t.dueDate] = [];
        map[t.dueDate].push(t);
      }
    });
    return map;
  }, [tasks]);

  return (
    <div className="p-4 space-y-3">
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-bold">Kalender</h1>
        <div className="flex items-center gap-2">
          <button onClick={() => setWeekOffset(0)} className="px-2 py-1 text-[11px] border rounded hover:bg-gray-50">Heute</button>
          <button onClick={() => setWeekOffset(w => w - 1)} className="p-1 hover:bg-gray-100 rounded"><ChevronLeft size={16} /></button>
          <span className="text-sm font-medium min-w-[140px] text-center">
            {days[0].toLocaleDateString('de-DE', { day: '2-digit', month: 'short' })} – {days[6].toLocaleDateString('de-DE', { day: '2-digit', month: 'short', year: 'numeric' })} · KW {getWeekNumber(days[0])}
          </span>
          <button onClick={() => setWeekOffset(w => w + 1)} className="p-1 hover:bg-gray-100 rounded"><ChevronRight size={16} /></button>
        </div>
      </div>

      <div className="flex gap-2 text-[10px] text-gray-500">
        {projects.map(p => (
          <span key={p.id} className="flex items-center gap-1">
            <span className="w-3 h-3 rounded" style={{ backgroundColor: p.color }} />
            {p.name}
          </span>
        ))}
      </div>

      <div className="bg-white rounded-lg border overflow-hidden">
        <div className="grid grid-cols-[50px_repeat(7,1fr)] text-[11px]">
          <div className="border-b border-r bg-gray-50" />
          {days.map((d, i) => {
            const isToday = d.toISOString().split('T')[0] === todayStr;
            return (
              <div key={i} className={`text-center py-2 border-b border-r font-medium ${isToday ? 'bg-blue-50 text-blue-700' : 'bg-gray-50 text-gray-600'}`}>
                <div>{dayNames[i]}</div>
                <div className="text-sm">{d.getDate()}</div>
              </div>
            );
          })}
          {hours.map(h => (
            <Fragment key={h}>
              <div className="text-[10px] text-gray-400 text-right pr-2 border-r h-16 flex items-start justify-end pt-1 bg-gray-50">{h}:00</div>
              {days.map((d, di) => {
                const dateStr = d.toISOString().split('T')[0];
                const isToday = dateStr === todayStr;
                const dayTasks = h === 9 ? (tasksByDay[dateStr] || []) : [];
                return (
                  <div key={di} className={`border-b border-r h-16 relative p-0.5 ${isToday ? 'bg-blue-50/30' : ''}`}>
                    {dayTasks.map((t, ti) => (
                      <div key={t.id} className="rounded text-[10px] text-white px-1.5 py-0.5 mb-0.5 truncate"
                        style={{ backgroundColor: projectMap[t.projectId]?.color || '#999' }}
                        title={`${t.name} — ${t.assignee}`}>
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
    </div>
  );
}
