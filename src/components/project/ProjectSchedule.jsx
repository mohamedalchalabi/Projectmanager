import { useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { StatusBadge, PriorityBadge } from '../ui/Badge';
import Avatar from '../ui/Avatar';

export default function ProjectSchedule({ project }) {
  const { tasks } = useApp();
  const pTasks = tasks.filter(t => t.projectId === project.id).sort((a, b) => a.startDate.localeCompare(b.startDate));

  const { minDate, maxDate, days } = useMemo(() => {
    if (!pTasks.length) return { minDate: null, maxDate: null, days: [] };
    const allDates = pTasks.flatMap(t => [t.startDate, t.dueDate]);
    const min = new Date(allDates.sort()[0]);
    const max = new Date(allDates.sort().reverse()[0]);
    min.setDate(min.getDate() - 1);
    max.setDate(max.getDate() + 1);
    const d = [];
    const cur = new Date(min);
    while (cur <= max) {
      d.push(new Date(cur));
      cur.setDate(cur.getDate() + 1);
    }
    return { minDate: min, maxDate: max, days: d };
  }, [pTasks]);

  const todayStr = new Date().toISOString().split('T')[0];

  return (
    <div className="mt-3 space-y-3">
      <div className="bg-white rounded-lg border overflow-hidden">
        <table className="w-full text-[12px]">
          <thead>
            <tr className="bg-gray-50 text-left text-[11px] text-gray-500">
              <th className="px-2 py-1.5">Aufgabe</th>
              <th className="px-2 py-1.5 w-36">Zuständig</th>
              <th className="px-2 py-1.5 w-20">Start</th>
              <th className="px-2 py-1.5 w-20">Fällig</th>
              <th className="px-2 py-1.5 w-20">Status</th>
              <th className="px-2 py-1.5 w-20">Priorität</th>
            </tr>
          </thead>
          <tbody>
            {pTasks.map(t => (
              <tr key={t.id} className="border-t">
                <td className="px-2 py-1.5 truncate max-w-[200px]">{t.name}</td>
                <td className="px-2 py-1.5"><div className="flex items-center gap-1"><Avatar name={t.assignee || '?'} /><span className="truncate">{t.assignee}</span></div></td>
                <td className="px-2 py-1.5 text-[11px]">{new Date(t.startDate).toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit' })}</td>
                <td className="px-2 py-1.5 text-[11px]">{new Date(t.dueDate).toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit' })}</td>
                <td className="px-2 py-1.5"><StatusBadge status={t.status} /></td>
                <td className="px-2 py-1.5"><PriorityBadge priority={t.priority} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {days.length > 0 && (
        <div className="bg-white rounded-lg border overflow-x-auto">
          <div className="p-3">
            <h3 className="text-sm font-semibold mb-2">Gantt-Diagramm</h3>
            <div className="min-w-[600px]">
              <div className="flex border-b text-[9px] text-gray-400">
                <div className="w-40 shrink-0" />
                {days.map((d, i) => (
                  <div key={i} className={`flex-1 text-center border-l px-0.5 ${d.toISOString().split('T')[0] === todayStr ? 'bg-blue-50 font-bold text-blue-600' : ''}`}>
                    {d.getDate()}.{d.getMonth() + 1}
                  </div>
                ))}
              </div>
              {pTasks.map(t => {
                const startIdx = days.findIndex(d => d.toISOString().split('T')[0] === t.startDate);
                const endIdx = days.findIndex(d => d.toISOString().split('T')[0] === t.dueDate);
                const left = Math.max(startIdx, 0);
                const right = Math.max(endIdx, left);
                const barColor = t.status === 'Fertig' ? '#22c55e' : t.status === 'In Arbeit' || t.status === 'Überfällig' ? project.color : project.color + '60';
                return (
                  <div key={t.id} className="flex items-center h-7 border-b">
                    <div className="w-40 shrink-0 text-[11px] truncate pr-2">{t.name}</div>
                    <div className="flex-1 relative h-full flex items-center">
                      {days.map((_, i) => <div key={i} className="flex-1 border-l h-full" />)}
                      <div className="absolute h-4 rounded"
                        style={{
                          left: `${(left / days.length) * 100}%`,
                          width: `${(Math.max(right - left + 1, 1) / days.length) * 100}%`,
                          backgroundColor: barColor,
                        }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
