export default function ProgressBar({ value, max, colorClass, showLabel = true }) {
  const pct = max > 0 ? Math.min((value / max) * 100, 100) : 0;
  const auto = pct > 90 ? 'bg-red-500' : pct > 70 ? 'bg-amber-500' : 'bg-green-500';
  const color = colorClass || auto;
  return (
    <div className="flex items-center gap-2 w-full">
      <div className="flex-1 bg-gray-100 rounded-full h-2">
        <div className={`h-2 rounded-full ${color}`} style={{ width: `${pct}%` }} />
      </div>
      {showLabel && <span className="text-[11px] text-gray-500 w-10 text-right">{Math.round(pct)}%</span>}
    </div>
  );
}
