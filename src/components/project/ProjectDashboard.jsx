import { useApp } from '../../context/AppContext';
import { StatusBadge, PriorityBadge } from '../ui/Badge';
import ProgressBar from '../ui/ProgressBar';

export default function ProjectDashboard({ project }) {
  const { tasks } = useApp();
  const pTasks = tasks.filter(t => t.projectId === project.id);
  const done = pTasks.filter(t => t.status === 'Fertig').length;
  const pct = pTasks.length ? Math.round((done / pTasks.length) * 100) : 0;
  const totalBudget = project.costs.reduce((a, c) => a + c.budget, 0);
  const totalSpent = project.costs.reduce((a, c) => a + c.spent, 0);
  const openTasks = pTasks.filter(t => t.status !== 'Fertig');
  const milestones = pTasks.filter(t => t.priority === 'Kritisch' || t.priority === 'Hoch').sort((a, b) => a.dueDate.localeCompare(b.dueDate));

  const today = new Date();
  const futureTasks = pTasks.filter(t => new Date(t.dueDate) > today && t.status !== 'Fertig');
  const daysRemaining = futureTasks.length ? Math.max(...futureTasks.map(t => Math.ceil((new Date(t.dueDate) - today) / 86400000))) : 0;

  return (
    <div className="space-y-3 mt-3">
      <div className="grid grid-cols-4 gap-3">
        {[
          { label: 'Fortschritt', value: `${pct}%` },
          { label: 'Budget verbraucht', value: `${Math.round(totalSpent / totalBudget * 100)}%` },
          { label: 'Tage verbleibend', value: daysRemaining },
          { label: 'Offene Aufgaben', value: openTasks.length },
        ].map(k => (
          <div key={k.label} className="bg-white rounded-lg border p-3">
            <div className="text-[11px] text-gray-500">{k.label}</div>
            <div className="text-xl font-bold">{k.value}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="bg-white rounded-lg border p-3">
          <h3 className="text-sm font-semibold mb-2">Offene Aufgaben</h3>
          <div className="space-y-1">
            {openTasks.sort((a, b) => a.dueDate.localeCompare(b.dueDate)).map(t => (
              <div key={t.id} className="flex items-center gap-2 text-[12px] py-0.5">
                <span className="flex-1 truncate">{t.name}</span>
                <StatusBadge status={t.status} />
                <span className="text-[11px] text-gray-400">{new Date(t.dueDate).toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit' })}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="space-y-3">
          <div className="bg-white rounded-lg border p-3">
            <h3 className="text-sm font-semibold mb-2">Nächste Meilensteine</h3>
            <div className="space-y-1">
              {milestones.slice(0, 5).map(t => (
                <div key={t.id} className="flex items-center gap-2 text-[12px] py-0.5">
                  <span className="flex-1 truncate">{t.name}</span>
                  <PriorityBadge priority={t.priority} />
                  <span className="text-[11px] text-gray-400">{new Date(t.dueDate).toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit' })}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-white rounded-lg border p-3">
            <h3 className="text-sm font-semibold mb-2">Budgetübersicht</h3>
            <div className="space-y-2">
              {project.costs.map(c => (
                <div key={c.id}>
                  <div className="flex justify-between text-[11px] mb-0.5">
                    <span>{c.category}</span>
                    <span className="text-gray-400">{c.spent.toLocaleString('de-DE')} / {c.budget.toLocaleString('de-DE')} €</span>
                  </div>
                  <ProgressBar value={c.spent} max={c.budget} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
