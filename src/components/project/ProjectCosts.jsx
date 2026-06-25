import ProgressBar from '../ui/ProgressBar';

export default function ProjectCosts({ project }) {
  const totalBudget = project.costs.reduce((a, c) => a + c.budget, 0);
  const totalSpent = project.costs.reduce((a, c) => a + c.spent, 0);

  return (
    <div className="mt-3 space-y-3">
      <div className="grid grid-cols-4 gap-3">
        <div className="bg-white rounded-lg border p-3">
          <div className="text-[11px] text-gray-500">Gesamtbudget</div>
          <div className="text-xl font-bold">{totalBudget.toLocaleString('de-DE')} €</div>
        </div>
        <div className="bg-white rounded-lg border p-3">
          <div className="text-[11px] text-gray-500">Verbraucht</div>
          <div className="text-xl font-bold">{Math.round(totalSpent / totalBudget * 100)}%</div>
        </div>
        <div className="bg-white rounded-lg border p-3">
          <div className="text-[11px] text-gray-500">Verbleibend</div>
          <div className="text-xl font-bold text-green-600">{(totalBudget - totalSpent).toLocaleString('de-DE')} €</div>
        </div>
        <div className="bg-white rounded-lg border p-3">
          <div className="text-[11px] text-gray-500">Kategorien</div>
          <div className="text-xl font-bold">{project.costs.length}</div>
        </div>
      </div>

      <div className="bg-white rounded-lg border p-3 space-y-3">
        {project.costs.map(c => (
          <div key={c.id}>
            <div className="flex justify-between text-[12px] mb-1">
              <span className="font-medium">{c.category}</span>
              <span className="text-gray-500">{c.spent.toLocaleString('de-DE')} / {c.budget.toLocaleString('de-DE')} €</span>
            </div>
            <ProgressBar value={c.spent} max={c.budget} />
          </div>
        ))}
      </div>
    </div>
  );
}
