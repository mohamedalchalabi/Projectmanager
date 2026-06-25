import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, CheckSquare, Calendar, DollarSign, Users, Plus, ChevronDown, ChevronRight, MoreHorizontal, Pencil, Trash2, Archive } from 'lucide-react';
import { useApp } from '../context/AppContext';
import Modal from './ui/Modal';

const navItems = [
  { to: '/', icon: LayoutDashboard, label: 'Übersicht' },
  { to: '/aufgaben', icon: CheckSquare, label: 'Alle Aufgaben' },
  { to: '/kalender', icon: Calendar, label: 'Kalender' },
  { to: '/kosten', icon: DollarSign, label: 'Gesamtkosten' },
  { to: '/personen', icon: Users, label: 'Personen' },
];

const defaultColors = ['#378ADD', '#639922', '#BA7517', '#9333ea', '#e11d48', '#0d9488', '#6366f1', '#ea580c'];

function ProjectModal({ project, onClose }) {
  const { addProject, updateProject } = useApp();
  const isEdit = !!project;
  const [form, setForm] = useState({
    name: project?.name || '',
    description: project?.description || '',
    color: project?.color || '#378ADD',
    budget: project?.budget || '',
    startDate: project?.startDate || new Date().toISOString().split('T')[0],
    endDate: project?.endDate || '',
    status: project?.status || 'Aktiv',
    archived: project?.archived || false,
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name) return;
    if (isEdit) {
      updateProject(project.id, form);
    } else {
      addProject(form);
    }
    onClose();
  };

  const inputClass = "w-full border rounded px-2 py-1.5 text-[12px] focus:outline-none focus:ring-1 focus:ring-blue-400";

  return (
    <Modal title={isEdit ? 'Projekt bearbeiten' : 'Neues Projekt'} onClose={onClose} accentColor={form.color}>
      <form onSubmit={handleSubmit} className="space-y-3">
        <div>
          <label className="text-[11px] text-gray-500 block mb-0.5">Projektname *</label>
          <input className={inputClass} value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} required />
        </div>
        <div>
          <label className="text-[11px] text-gray-500 block mb-0.5">Beschreibung</label>
          <textarea className={`${inputClass} h-16 resize-none`} value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} />
        </div>
        <div>
          <label className="text-[11px] text-gray-500 block mb-0.5">Farbe</label>
          <div className="flex gap-2 mt-1">
            {defaultColors.map(c => (
              <button key={c} type="button" onClick={() => setForm(f => ({ ...f, color: c }))}
                className={`w-6 h-6 rounded-full border-2 ${form.color === c ? 'border-gray-800 scale-110' : 'border-transparent'}`}
                style={{ backgroundColor: c }} />
            ))}
            <input type="color" value={form.color} onChange={e => setForm(f => ({ ...f, color: e.target.value }))}
              className="w-6 h-6 rounded cursor-pointer border-0 p-0" />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-[11px] text-gray-500 block mb-0.5">Budget (€)</label>
            <input type="number" className={inputClass} value={form.budget} onChange={e => setForm(f => ({ ...f, budget: e.target.value }))} placeholder="z.B. 50000" />
          </div>
          <div>
            <label className="text-[11px] text-gray-500 block mb-0.5">Status</label>
            <select className={inputClass} value={form.status} onChange={e => setForm(f => ({ ...f, status: e.target.value }))}>
              <option>Aktiv</option>
              <option>Pausiert</option>
              <option>Abgeschlossen</option>
            </select>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-[11px] text-gray-500 block mb-0.5">Startdatum</label>
            <input type="date" className={inputClass} value={form.startDate} onChange={e => setForm(f => ({ ...f, startDate: e.target.value }))} />
          </div>
          <div>
            <label className="text-[11px] text-gray-500 block mb-0.5">Enddatum</label>
            <input type="date" className={inputClass} value={form.endDate} onChange={e => setForm(f => ({ ...f, endDate: e.target.value }))} />
          </div>
        </div>
        <div className="flex justify-end gap-2 pt-2">
          <button type="button" onClick={onClose} className="px-3 py-1.5 text-[12px] border rounded hover:bg-gray-50">Abbrechen</button>
          <button type="submit" className="px-3 py-1.5 text-[12px] bg-[#378ADD] text-white rounded hover:bg-blue-600">
            {isEdit ? 'Speichern' : 'Erstellen'}
          </button>
        </div>
      </form>
    </Modal>
  );
}

function ProjectContextMenu({ project, onClose }) {
  const { updateProject, deleteProject } = useApp();
  const navigate = useNavigate();
  const [showEdit, setShowEdit] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  if (showEdit) return <ProjectModal project={project} onClose={() => { setShowEdit(false); onClose(); }} />;

  if (showDeleteConfirm) return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50" onClick={onClose}>
      <div className="bg-white rounded-lg p-4 shadow-xl max-w-sm" onClick={e => e.stopPropagation()}>
        <p className="text-sm mb-1 font-medium">Projekt löschen?</p>
        <p className="text-[12px] text-gray-500 mb-3">"{project.name}" und alle zugehörigen Aufgaben werden unwiderruflich gelöscht.</p>
        <div className="flex justify-end gap-2">
          <button onClick={onClose} className="px-3 py-1 text-[12px] border rounded">Abbrechen</button>
          <button onClick={() => { deleteProject(project.id); navigate('/'); onClose(); }} className="px-3 py-1 text-[12px] bg-red-500 text-white rounded">Löschen</button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="fixed inset-0 z-50" onClick={onClose}>
      <div className="absolute bg-white border rounded-lg shadow-lg py-1 w-40 text-[12px]"
        style={{ left: '180px', top: '50%' }}
        onClick={e => e.stopPropagation()}>
        <button onClick={() => setShowEdit(true)} className="w-full px-3 py-1.5 text-left hover:bg-gray-50 flex items-center gap-2">
          <Pencil size={12} /> Bearbeiten
        </button>
        <button onClick={() => {
          updateProject(project.id, { archived: !project.archived });
          onClose();
        }} className="w-full px-3 py-1.5 text-left hover:bg-gray-50 flex items-center gap-2">
          <Archive size={12} /> {project.archived ? 'Wiederherstellen' : 'Archivieren'}
        </button>
        <hr className="my-1" />
        <button onClick={() => setShowDeleteConfirm(true)} className="w-full px-3 py-1.5 text-left hover:bg-gray-50 flex items-center gap-2 text-red-600">
          <Trash2 size={12} /> Löschen
        </button>
      </div>
    </div>
  );
}

function CollapsibleGroup({ label, children, defaultOpen = true, action }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div>
      <div className="px-3 pt-3 pb-1 flex items-center justify-between">
        <button onClick={() => setOpen(!open)} className="flex items-center gap-1 text-[10px] uppercase text-gray-400 font-semibold tracking-wider hover:text-gray-600">
          {open ? <ChevronDown size={12} /> : <ChevronRight size={12} />}
          {label}
        </button>
        {action}
      </div>
      {open && <nav className="px-2 flex flex-col gap-0.5">{children}</nav>}
    </div>
  );
}

export default function Sidebar() {
  const { projects } = useApp();
  const [showNewProject, setShowNewProject] = useState(false);
  const [contextMenu, setContextMenu] = useState(null);

  const activeProjects = projects.filter(p => !p.archived);
  const archivedProjects = projects.filter(p => p.archived);

  const linkClass = ({ isActive }) =>
    `flex items-center gap-2 px-3 py-1.5 rounded text-[12px] ${isActive ? 'bg-blue-50 text-blue-700 font-medium' : 'text-gray-600 hover:bg-gray-100'}`;

  return (
    <aside className="w-[200px] bg-white border-r border-gray-200 flex flex-col shrink-0 h-screen sticky top-0">
      <div className="px-4 py-3 border-b border-gray-200">
        <span className="text-base font-bold text-[#378ADD]">ProjBoard</span>
      </div>

      <CollapsibleGroup label="Navigation">
        {navItems.map(({ to, icon: Icon, label }) => (
          <NavLink key={to} to={to} end className={linkClass}>
            <Icon size={15} />
            {label}
          </NavLink>
        ))}
      </CollapsibleGroup>

      <CollapsibleGroup label="Projekte" action={
        <button onClick={() => setShowNewProject(true)} className="text-gray-400 hover:text-blue-500 p-0.5 rounded hover:bg-gray-100">
          <Plus size={14} />
        </button>
      }>
        {activeProjects.map(p => (
          <div key={p.id} className="group relative flex items-center">
            <NavLink to={`/projekt/${p.id}`} className={linkClass} style={{ flex: 1 }}>
              <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: p.color }} />
              <span className="truncate">{p.name}</span>
            </NavLink>
            <button onClick={(e) => { e.stopPropagation(); setContextMenu(p); }}
              className="absolute right-1 text-gray-300 hover:text-gray-600 opacity-0 group-hover:opacity-100 p-0.5 rounded hover:bg-gray-100">
              <MoreHorizontal size={14} />
            </button>
          </div>
        ))}
        {activeProjects.length === 0 && <div className="text-[11px] text-gray-400 px-3 py-2">Keine aktiven Projekte</div>}
      </CollapsibleGroup>

      {archivedProjects.length > 0 && (
        <CollapsibleGroup label="Archiv" defaultOpen={false}>
          {archivedProjects.map(p => (
            <div key={p.id} className="group relative flex items-center">
              <NavLink to={`/projekt/${p.id}`} className={linkClass} style={{ flex: 1 }}>
                <span className="w-2.5 h-2.5 rounded-full shrink-0 opacity-50" style={{ backgroundColor: p.color }} />
                <span className="truncate text-gray-400">{p.name}</span>
              </NavLink>
              <button onClick={(e) => { e.stopPropagation(); setContextMenu(p); }}
                className="absolute right-1 text-gray-300 hover:text-gray-600 opacity-0 group-hover:opacity-100 p-0.5 rounded hover:bg-gray-100">
                <MoreHorizontal size={14} />
              </button>
            </div>
          ))}
        </CollapsibleGroup>
      )}

      <div className="flex-1" />

      {showNewProject && <ProjectModal onClose={() => setShowNewProject(false)} />}
      {contextMenu && <ProjectContextMenu project={contextMenu} onClose={() => setContextMenu(null)} />}
    </aside>
  );
}
