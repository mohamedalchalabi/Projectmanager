import { useState, useMemo, useRef, useCallback } from 'react';
import { Plus, Trash2, Search, X, Archive, RotateCcw } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { StatusBadge, PriorityBadge } from '../components/ui/Badge';
import Avatar from '../components/ui/Avatar';
import TaskModal from '../components/TaskModal';

function useResizableColumns(initial) {
  const [widths, setWidths] = useState(initial);
  const resizing = useRef(null);

  const onMouseDown = useCallback((idx, e) => {
    e.preventDefault();
    const startX = e.clientX;
    const startW = widths[idx];
    const onMove = (ev) => {
      const diff = ev.clientX - startX;
      setWidths(w => {
        const next = [...w];
        next[idx] = Math.max(40, startW + diff);
        return next;
      });
    };
    const onUp = () => {
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseup', onUp);
      resizing.current = null;
    };
    resizing.current = idx;
    document.addEventListener('mousemove', onMove);
    document.addEventListener('mouseup', onUp);
  }, [widths]);

  return { widths, onMouseDown };
}

export default function AllTasks() {
  const { projects, tasks, updateTask, deleteTask } = useApp();
  const [modal, setModal] = useState(null);
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState({ project: '', assignee: '', status: '', priority: '' });
  const [sort, setSort] = useState('dueDate');
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [showArchived, setShowArchived] = useState(false);

  const projectMap = Object.fromEntries(projects.map(p => [p.id, p]));
  const allAssignees = [...new Set(tasks.map(t => t.assignee).filter(Boolean))];

  const setFilter = (key, val) => setFilters(f => ({ ...f, [key]: val }));

  const activeFilters = Object.entries(filters).filter(([, v]) => v);

  const activeTasks = tasks.filter(t => !t.archived);
  const archivedTasks = tasks.filter(t => t.archived);
  const baseTasks = showArchived ? archivedTasks : activeTasks;

  const filtered = useMemo(() => {
    let list = [...baseTasks];
    if (search) {
      const s = search.toLowerCase();
      list = list.filter(t => t.name.toLowerCase().includes(s) || t.description.toLowerCase().includes(s) || t.assignee.toLowerCase().includes(s));
    }
    if (filters.project) list = list.filter(t => t.projectId === filters.project);
    if (filters.assignee) {
      if (filters.assignee === 'Ich') list = list.filter(t => t.assigneeType === 'Ich');
      else if (filters.assignee === 'Interne') list = list.filter(t => t.assigneeType === 'Intern');
      else if (filters.assignee === 'Externe') list = list.filter(t => t.assigneeType === 'Extern');
      else list = list.filter(t => t.assignee === filters.assignee);
    }
    if (filters.status) list = list.filter(t => t.status === filters.status);
    if (filters.priority) list = list.filter(t => t.priority === filters.priority);

    const sortFns = {
      dueDate: (a, b) => a.dueDate.localeCompare(b.dueDate),
      priority: (a, b) => { const o = { 'Kritisch': 0, 'Hoch': 1, 'Mittel': 2, 'Niedrig': 3 }; return (o[a.priority] ?? 9) - (o[b.priority] ?? 9); },
      project: (a, b) => (projectMap[a.projectId]?.name || '').localeCompare(projectMap[b.projectId]?.name || ''),
      status: (a, b) => a.status.localeCompare(b.status),
      name: (a, b) => a.name.localeCompare(b.name),
      createdDate: (a, b) => (a.createdDate || '').localeCompare(b.createdDate || ''),
      completedDate: (a, b) => (a.completedDate || '').localeCompare(b.completedDate || ''),
    };
    list.sort(sortFns[sort] || sortFns.dueDate);
    return list;
  }, [baseTasks, search, filters, sort, projectMap]);

  const counts = {
    total: activeTasks.length,
    Offen: activeTasks.filter(t => t.status === 'Offen').length,
    'In Arbeit': activeTasks.filter(t => t.status === 'In Arbeit').length,
    Überfällig: activeTasks.filter(t => t.status === 'Überfällig').length,
    Fertig: activeTasks.filter(t => t.status === 'Fertig').length,
  };

  const kpis = [
    { label: 'Gesamt', value: counts.total, filter: '' },
    { label: 'Offen', value: counts.Offen, filter: 'Offen' },
    { label: 'In Arbeit', value: counts['In Arbeit'], filter: 'In Arbeit' },
    { label: 'Überfällig', value: counts.Überfällig, filter: 'Überfällig' },
    { label: 'Fertig', value: counts.Fertig, filter: 'Fertig' },
  ];

  const { widths, onMouseDown } = useResizableColumns([32, 280, 160, 80, 80, 80, 80, 80, 56]);
  const colHeaders = ['', 'Aufgabe', 'Zuständig', 'Eingetragen', 'Fällig', 'Erledigt', 'Status', 'Priorität', ''];

  const selectClass = "border rounded px-2 py-1 text-[11px] bg-white focus:outline-none focus:ring-1 focus:ring-blue-400";
  const fmtDate = (d) => d ? new Date(d).toLocaleDateString('de-DE') : '—';

  return (
    <div className="p-4 space-y-3">
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-bold">Alle Aufgaben</h1>
        <div className="flex items-center gap-2">
          <button onClick={() => setShowArchived(!showArchived)}
            className={`flex items-center gap-1 px-3 py-1.5 rounded text-[12px] border ${showArchived ? 'bg-amber-50 border-amber-300 text-amber-700' : 'hover:bg-gray-50'}`}>
            <Archive size={14} /> {showArchived ? `Archiv (${archivedTasks.length})` : 'Archiv anzeigen'}
          </button>
          <button onClick={() => setModal('new')} className="flex items-center gap-1 px-3 py-1.5 bg-[#378ADD] text-white rounded text-[12px] hover:bg-blue-600">
            <Plus size={14} /> Neue Aufgabe
          </button>
        </div>
      </div>

      {!showArchived && (
        <div className="flex gap-2">
          {kpis.map(k => (
            <button key={k.label} onClick={() => setFilter('status', k.filter)}
              className={`bg-white border rounded-lg px-3 py-2 text-center flex-1 hover:border-blue-300 ${filters.status === k.filter ? 'border-blue-400 ring-1 ring-blue-200' : ''}`}>
              <div className="text-lg font-bold">{k.value}</div>
              <div className="text-[10px] text-gray-500">{k.label}</div>
            </button>
          ))}
        </div>
      )}

      <div className="flex items-center gap-2 flex-wrap">
        <div className="relative">
          <Search size={14} className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-400" />
          <input className="border rounded pl-7 pr-2 py-1 text-[11px] w-48 focus:outline-none focus:ring-1 focus:ring-blue-400" placeholder="Suchen..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <select className={selectClass} value={filters.project} onChange={e => setFilter('project', e.target.value)}>
          <option value="">Alle Projekte</option>
          {projects.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
        </select>
        <select className={selectClass} value={filters.assignee} onChange={e => setFilter('assignee', e.target.value)}>
          <option value="">Alle Personen</option>
          <option value="Ich">Ich (Laura Meier)</option>
          <option value="Interne">Interne</option>
          <option value="Externe">Externe</option>
          <optgroup label="Einzelpersonen">
            {allAssignees.map(a => <option key={a} value={a}>{a}</option>)}
          </optgroup>
        </select>
        <select className={selectClass} value={filters.status} onChange={e => setFilter('status', e.target.value)}>
          <option value="">Alle Status</option>
          {['Offen', 'In Arbeit', 'Überfällig', 'Fertig'].map(s => <option key={s}>{s}</option>)}
        </select>
        <select className={selectClass} value={filters.priority} onChange={e => setFilter('priority', e.target.value)}>
          <option value="">Alle Prioritäten</option>
          {['Kritisch', 'Hoch', 'Mittel', 'Niedrig'].map(p => <option key={p}>{p}</option>)}
        </select>
        <select className={selectClass} value={sort} onChange={e => setSort(e.target.value)}>
          <option value="dueDate">Sort: Fälligkeit</option>
          <option value="priority">Sort: Priorität</option>
          <option value="project">Sort: Projekt</option>
          <option value="status">Sort: Status</option>
          <option value="name">Sort: Name</option>
          <option value="createdDate">Sort: Eintragsdatum</option>
          <option value="completedDate">Sort: Erledigt am</option>
        </select>
      </div>

      {activeFilters.length > 0 && (
        <div className="flex items-center gap-1 flex-wrap">
          {activeFilters.map(([key, val]) => (
            <span key={key} className="inline-flex items-center gap-1 bg-blue-50 text-blue-700 rounded px-2 py-0.5 text-[11px]">
              {val}
              <button onClick={() => setFilter(key, '')} className="hover:text-blue-900"><X size={12} /></button>
            </span>
          ))}
          <button onClick={() => setFilters({ project: '', assignee: '', status: '', priority: '' })} className="text-[11px] text-gray-500 hover:text-gray-700 ml-1">Alle zurücksetzen</button>
        </div>
      )}

      <div className="flex items-center gap-2 text-[10px] text-gray-500 mb-1">
        <span>Legende:</span>
        {projects.map(p => (
          <span key={p.id} className="flex items-center gap-1">
            <span className="w-3 h-3 rounded" style={{ backgroundColor: p.color + '30', borderLeft: `3px solid ${p.color}` }} />
            {p.name}
          </span>
        ))}
      </div>

      <div className="bg-white rounded-lg border overflow-hidden overflow-x-auto">
        <table className="text-[12px]" style={{ tableLayout: 'fixed', width: widths.reduce((a, b) => a + b, 0) }}>
          <colgroup>
            {widths.map((w, i) => <col key={i} style={{ width: w }} />)}
          </colgroup>
          <thead>
            <tr className="bg-gray-50 text-left text-[11px] text-gray-500">
              {colHeaders.map((h, i) => (
                <th key={i} className="px-2 py-1.5 relative select-none">
                  {h}
                  {i > 0 && i < colHeaders.length - 1 && (
                    <div className="absolute right-0 top-0 bottom-0 w-1.5 cursor-col-resize hover:bg-blue-300/40"
                      onMouseDown={(e) => onMouseDown(i, e)} />
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map(t => {
              const p = projectMap[t.projectId];
              const isDone = t.status === 'Fertig';
              const rowBg = isDone ? '#f3f4f6' : (p?.color || '#999') + '12';
              const textClass = isDone ? 'line-through text-gray-400' : '';
              return (
                <tr key={t.id} className={`border-t hover:brightness-95 cursor-pointer group ${showArchived ? 'opacity-60' : ''}`}
                  style={{ backgroundColor: rowBg, borderLeft: `4px solid ${p?.color || '#999'}` }}
                  onClick={() => setModal(t)}>
                  <td className="px-2 py-1.5" onClick={e => e.stopPropagation()}>
                    <input type="checkbox" checked={isDone}
                      onChange={() => {
                        const today = new Date().toISOString().split('T')[0];
                        if (isDone) {
                          updateTask(t.id, { status: 'Offen', completedDate: '' });
                        } else {
                          updateTask(t.id, { status: 'Fertig', completedDate: today });
                        }
                      }}
                      className="rounded" />
                  </td>
                  <td className="px-2 py-1.5 overflow-hidden">
                    <div className={`truncate font-medium ${textClass}`}>{t.name}</div>
                    <div className={`truncate text-[11px] ${isDone ? 'text-gray-300 line-through' : 'text-gray-500'}`}>{t.description}</div>
                  </td>
                  <td className="px-2 py-1.5 overflow-hidden">
                    <div className={`flex items-center gap-1.5 ${textClass}`}>
                      <Avatar name={t.assignee || '?'} />
                      <span className="truncate">{t.assignee}</span>
                      {t.assigneeType === 'Extern' && <span className="bg-orange-100 text-orange-600 text-[9px] px-1 rounded shrink-0">Ext.</span>}
                      {t.assigneeType === 'Ich' && <span className="bg-blue-100 text-blue-600 text-[9px] px-1 rounded shrink-0">Ich</span>}
                    </div>
                  </td>
                  <td className={`px-2 py-1.5 text-[11px] ${isDone ? 'text-gray-300' : 'text-gray-500'}`}>{fmtDate(t.createdDate)}</td>
                  <td className={`px-2 py-1.5 text-[11px] ${textClass}`}>{fmtDate(t.dueDate)}</td>
                  <td className={`px-2 py-1.5 text-[11px] ${isDone ? 'text-gray-400' : 'text-gray-500'}`}>{fmtDate(t.completedDate)}</td>
                  <td className="px-2 py-1.5"><StatusBadge status={t.status} /></td>
                  <td className="px-2 py-1.5"><PriorityBadge priority={t.priority} /></td>
                  <td className="px-2 py-1.5" onClick={e => e.stopPropagation()}>
                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100">
                      <button onClick={() => updateTask(t.id, { archived: !t.archived })}
                        className="text-gray-300 hover:text-amber-500" title={t.archived ? 'Wiederherstellen' : 'Archivieren'}>
                        {t.archived ? <RotateCcw size={14} /> : <Archive size={14} />}
                      </button>
                      <button onClick={() => setDeleteConfirm(t.id)} className="text-gray-300 hover:text-red-500" title="Löschen">
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {filtered.length === 0 && <div className="text-center text-gray-400 text-sm py-8">{showArchived ? 'Keine archivierten Aufgaben' : 'Keine Aufgaben gefunden'}</div>}
      </div>

      {modal === 'new' && <TaskModal onClose={() => setModal(null)} />}
      {modal && modal !== 'new' && <TaskModal task={modal} onClose={() => setModal(null)} />}

      {deleteConfirm && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-4 shadow-xl max-w-sm">
            <p className="text-sm mb-3">Aufgabe wirklich löschen?</p>
            <div className="flex justify-end gap-2">
              <button onClick={() => setDeleteConfirm(null)} className="px-3 py-1 text-[12px] border rounded">Abbrechen</button>
              <button onClick={() => { deleteTask(deleteConfirm); setDeleteConfirm(null); }} className="px-3 py-1 text-[12px] bg-red-500 text-white rounded">Löschen</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
