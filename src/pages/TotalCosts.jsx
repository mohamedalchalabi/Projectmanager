import { useApp } from '../context/AppContext';
import ProgressBar from '../components/ui/ProgressBar';

export default function TotalCosts() {
  const { projects } = useApp();

  const totalBudget = projects.reduce((s, p) => s + p.costs.reduce((a, c) => a + c.budget, 0), 0);
  const totalSpent = projects.reduce((s, p) => s + p.costs.reduce((a, c) => a + c.spent, 0), 0);

  return (
    <div className="p-4 space-y-4">
      <h1 className="text-lg font-bold">Gesamtkosten</h1>

      <div className="grid grid-cols-3 gap-3">
        <div className="bg-white rounded-lg border p-3">
          <div className="text-[11px] text-gray-500">Gesamtbudget</div>
          <div className="text-xl font-bold">{totalBudget.toLocaleString('de-DE')} €</div>
        </div>
        <div className="bg-white rounded-lg border p-3">
          <div className="text-[11px] text-gray-500">Ausgegeben</div>
          <div className="text-xl font-bold">{totalSpent.toLocaleString('de-DE')} €</div>
          <div className="text-[11px] text-gray-400">{Math.round(totalSpent / totalBudget * 100)}% verbraucht</div>
        </div>
        <div className="bg-white rounded-lg border p-3">
          <div className="text-[11px] text-gray-500">Verbleibend</div>
          <div className="text-xl font-bold text-green-600">{(totalBudget - totalSpent).toLocaleString('de-DE')} €</div>
        </div>
      </div>

      {projects.map(p => {
        const pBudget = p.costs.reduce((a, c) => a + c.budget, 0);
        const pSpent = p.costs.reduce((a, c) => a + c.spent, 0);
        return (
          <div key={p.id} className="bg-white rounded-lg border overflow-hidden">
            <div className="px-3 py-2 border-b flex items-center justify-between" style={{ borderLeft: `4px solid ${p.color}` }}>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: p.color }} />
                <span className="text-sm font-semibold">{p.name}</span>
              </div>
              <span className="text-[11px] text-gray-500">{pSpent.toLocaleString('de-DE')} / {pBudget.toLocaleString('de-DE')} €</span>
            </div>
            <div className="p-3 space-y-2">
              {p.costs.map(c => (
                <div key={c.id}>
                  <div className="flex justify-between text-[11px] mb-0.5">
                    <span>{c.category}</span>
                    <span className="text-gray-500">{c.spent.toLocaleString('de-DE')} / {c.budget.toLocaleString('de-DE')} €</span>
                  </div>
                  <ProgressBar value={c.spent} max={c.budget} />
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
