import { useState, useMemo } from 'react';
import { Plus, Trash2, Pencil, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import Avatar from '../components/ui/Avatar';
import Modal from '../components/ui/Modal';

function PersonModal({ person, projectId, projects, onClose, onSave }) {
  const [form, setForm] = useState({
    name: person?.name || '',
    role: person?.role || '',
    type: person?.type || 'Intern',
    projectId: projectId || person?._projectId || projects[0]?.id || '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.projectId) return;
    onSave(form, person);
    onClose();
  };

  const inputClass = "w-full border rounded px-2 py-1.5 text-[12px] focus:outline-none focus:ring-1 focus:ring-blue-400";
  const project = projects.find(p => p.id === form.projectId);

  return (
    <Modal title={person ? 'Person bearbeiten' : 'Neue Person'} onClose={onClose} accentColor={project?.color}>
      <form onSubmit={handleSubmit} className="space-y-3">
        <div>
          <label className="text-[11px] text-gray-500 block mb-0.5">Name *</label>
          <input className={inputClass} value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} required />
        </div>
        <div>
          <label className="text-[11px] text-gray-500 block mb-0.5">Funktion / Rolle</label>
          <input className={inputClass} value={form.role} onChange={e => setForm(f => ({ ...f, role: e.target.value }))} />
        </div>
        <div>
          <label className="text-[11px] text-gray-500 block mb-0.5">Projekt *</label>
          <select className={inputClass} value={form.projectId} onChange={e => setForm(f => ({ ...f, projectId: e.target.value }))}>
            {projects.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
          </select>
        </div>
        <div>
          <label className="text-[11px] text-gray-500 block mb-0.5">Typ</label>
          <div className="flex gap-4 mt-1">
            {['Intern', 'Extern', 'Ich'].map(t => (
              <label key={t} className="flex items-center gap-1 text-[12px]">
                <input type="radio" name="type" value={t} checked={form.type === t} onChange={e => setForm(f => ({ ...f, type: e.target.value }))} />
                {t}
              </label>
            ))}
          </div>
        </div>
        <div className="flex justify-end gap-2 pt-2">
          <button type="button" onClick={onClose} className="px-3 py-1.5 text-[12px] border rounded hover:bg-gray-50">Abbrechen</button>
          <button type="submit" className="px-3 py-1.5 text-[12px] bg-[#378ADD] text-white rounded hover:bg-blue-600">
            {person ? 'Speichern' : 'Hinzufügen'}
          </button>
        </div>
      </form>
    </Modal>
  );
}

export default function PeoplePage() {
  const { projects, tasks, addContact, updateProject } = useApp();
  const [modal, setModal] = useState(null);
  const [filterProject, setFilterProject] = useState('');
  const [filterType, setFilterType] = useState('');
  const [search, setSearch] = useState('');
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  const allPeople = useMemo(() => {
    const people = [];
    projects.forEach(p => {
      p.contacts.forEach(c => {
        people.push({ ...c, _projectId: p.id, _projectName: p.name, _projectColor: p.color });
      });
    });
    return people;
  }, [projects]);

  const filtered = useMemo(() => {
    let list = [...allPeople];
    if (search) {
      const s = search.toLowerCase();
      list = list.filter(p => p.name.toLowerCase().includes(s) || p.role.toLowerCase().includes(s));
    }
    if (filterProject) list = list.filter(p => p._projectId === filterProject);
    if (filterType) list = list.filter(p => p.type === filterType);
    return list;
  }, [allPeople, search, filterProject, filterType]);

  const taskCountByPerson = useMemo(() => {
    const map = {};
    tasks.forEach(t => {
      if (t.assignee && !t.archived) {
        map[t.assignee] = (map[t.assignee] || 0) + 1;
      }
    });
    return map;
  }, [tasks]);

  const openTasksByPerson = useMemo(() => {
    const map = {};
    tasks.forEach(t => {
      if (t.assignee && !t.archived && t.status !== 'Fertig') {
        map[t.assignee] = (map[t.assignee] || 0) + 1;
      }
    });
    return map;
  }, [tasks]);

  const handleSave = (form, existing) => {
    if (existing) {
      const oldProjectId = existing._projectId;
      if (oldProjectId === form.projectId) {
        updateProject(oldProjectId, {
          contacts: projects.find(p => p.id === oldProjectId).contacts.map(c =>
            c.id === existing.id ? { ...c, name: form.name, role: form.role, type: form.type } : c
          )
        });
      } else {
        updateProject(oldProjectId, {
          contacts: projects.find(p => p.id === oldProjectId).contacts.filter(c => c.id !== existing.id)
        });
        addContact(form.projectId, { name: form.name, role: form.role, type: form.type });
      }
    } else {
      addContact(form.projectId, { name: form.name, role: form.role, type: form.type });
    }
  };

  const handleDelete = (person) => {
    updateProject(person._projectId, {
      contacts: projects.find(p => p.id === person._projectId).contacts.filter(c => c.id !== person.id)
    });
    setDeleteConfirm(null);
  };

  const typeCounts = { total: allPeople.length, Intern: allPeople.filter(p => p.type === 'Intern').length, Extern: allPeople.filter(p => p.type === 'Extern').length, Ich: allPeople.filter(p => p.type === 'Ich').length };

  return (
    <div className="p-4 space-y-3">
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-bold">Personen</h1>
        <button onClick={() => setModal('new')} className="flex items-center gap-1 px-3 py-1.5 bg-[#378ADD] text-white rounded text-[12px] hover:bg-blue-600">
          <Plus size={14} /> Neue Person
        </button>
      </div>

      <div className="flex gap-2">
        {[
          { label: 'Gesamt', value: typeCounts.total, f: '' },
          { label: 'Interne', value: typeCounts.Intern, f: 'Intern' },
          { label: 'Externe', value: typeCounts.Extern, f: 'Extern' },
          { label: 'Ich', value: typeCounts.Ich, f: 'Ich' },
        ].map(k => (
          <button key={k.label} onClick={() => setFilterType(filterType === k.f ? '' : k.f)}
            className={`bg-white border rounded-lg px-3 py-2 text-center flex-1 hover:border-blue-300 ${filterType === k.f ? 'border-blue-400 ring-1 ring-blue-200' : ''}`}>
            <div className="text-lg font-bold">{k.value}</div>
            <div className="text-[10px] text-gray-500">{k.label}</div>
          </button>
        ))}
      </div>

      <div className="flex items-center gap-2">
        <div className="relative">
          <input className="border rounded pl-7 pr-2 py-1 text-[11px] w-48 focus:outline-none focus:ring-1 focus:ring-blue-400" placeholder="Suchen..." value={search} onChange={e => setSearch(e.target.value)} />
          <span className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-400">🔍</span>
        </div>
        <select className="border rounded px-2 py-1 text-[11px] bg-white" value={filterProject} onChange={e => setFilterProject(e.target.value)}>
          <option value="">Alle Projekte</option>
          {projects.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
        </select>
        {(filterProject || filterType) && (
          <button onClick={() => { setFilterProject(''); setFilterType(''); }} className="text-[11px] text-gray-500 hover:text-gray-700">Filter zurücksetzen</button>
        )}
      </div>

      <div className="grid grid-cols-3 gap-3">
        {filtered.map(person => (
          <div key={`${person._projectId}-${person.id}`} className="bg-white rounded-lg border p-3 group relative">
            <div className="flex items-center gap-3">
              <Avatar name={person.name} size="lg" />
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium truncate">{person.name}</div>
                <div className="text-[11px] text-gray-500 truncate">{person.role}</div>
                <div className="flex items-center gap-1.5 mt-1">
                  <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: person._projectColor }} />
                  <span className="text-[10px] text-gray-400 truncate">{person._projectName}</span>
                </div>
              </div>
              <div className="flex flex-col items-end gap-1">
                {person.type === 'Extern' && <span className="text-[9px] bg-orange-100 text-orange-600 px-1.5 rounded">Extern</span>}
                {person.type === 'Ich' && <span className="text-[9px] bg-blue-100 text-blue-600 px-1.5 rounded">Ich</span>}
                {person.type === 'Intern' && <span className="text-[9px] bg-gray-100 text-gray-600 px-1.5 rounded">Intern</span>}
              </div>
            </div>
            <div className="flex items-center gap-3 mt-2 pt-2 border-t text-[10px] text-gray-400">
              <span>{taskCountByPerson[person.name] || 0} Aufgaben</span>
              <span>{openTasksByPerson[person.name] || 0} offen</span>
            </div>
            <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100">
              <button onClick={() => setModal(person)} className="text-gray-300 hover:text-blue-500 p-0.5"><Pencil size={12} /></button>
              <button onClick={() => setDeleteConfirm(person)} className="text-gray-300 hover:text-red-500 p-0.5"><Trash2 size={12} /></button>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && <div className="text-center text-gray-400 text-sm py-8">Keine Personen gefunden</div>}

      {modal === 'new' && <PersonModal projects={projects} onClose={() => setModal(null)} onSave={handleSave} />}
      {modal && modal !== 'new' && <PersonModal person={modal} projects={projects} onClose={() => setModal(null)} onSave={handleSave} />}

      {deleteConfirm && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-4 shadow-xl max-w-sm">
            <p className="text-sm mb-1 font-medium">Person entfernen?</p>
            <p className="text-[12px] text-gray-500 mb-3">"{deleteConfirm.name}" wird aus dem Projekt "{deleteConfirm._projectName}" entfernt.</p>
            <div className="flex justify-end gap-2">
              <button onClick={() => setDeleteConfirm(null)} className="px-3 py-1 text-[12px] border rounded">Abbrechen</button>
              <button onClick={() => handleDelete(deleteConfirm)} className="px-3 py-1 text-[12px] bg-red-500 text-white rounded">Entfernen</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
