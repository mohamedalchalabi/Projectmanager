import { useState, useEffect } from 'react';
import Modal from './ui/Modal';
import { useApp } from '../context/AppContext';

export default function TaskModal({ task, onClose, defaultProjectId }) {
  const { projects, addTask, updateTask } = useApp();
  const isEdit = !!task;

  const [form, setForm] = useState({
    name: '', description: '', projectId: defaultProjectId || projects[0]?.id || '',
    assignee: '', assigneeType: 'Intern',
    startDate: new Date().toISOString().split('T')[0],
    dueDate: '', status: 'Offen', priority: 'Mittel',
    completedDate: '', archived: false,
  });

  useEffect(() => {
    if (task) setForm({ ...task });
  }, [task]);

  const project = projects.find(p => p.id === form.projectId);
  const contacts = project?.contacts || [];

  const handleAssigneeChange = (name) => {
    const contact = contacts.find(c => c.name === name);
    setForm(f => ({ ...f, assignee: name, assigneeType: contact?.type || f.assigneeType }));
  };

  const handleCompletedDateChange = (val) => {
    setForm(f => ({
      ...f,
      completedDate: val,
      status: val ? 'Fertig' : (f.status === 'Fertig' ? 'Offen' : f.status),
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.projectId || !form.dueDate) return;
    if (isEdit) {
      updateTask(task.id, form);
    } else {
      addTask(form);
    }
    onClose();
  };

  const inputClass = "w-full border rounded px-2 py-1.5 text-[12px] focus:outline-none focus:ring-1 focus:ring-blue-400";

  return (
    <Modal title={isEdit ? 'Aufgabe bearbeiten' : 'Neue Aufgabe'} onClose={onClose} accentColor={project?.color}>
      <form onSubmit={handleSubmit} className="space-y-3">
        <div>
          <label className="text-[11px] text-gray-500 block mb-0.5">Aufgabenname *</label>
          <input className={inputClass} value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} required />
        </div>
        <div>
          <label className="text-[11px] text-gray-500 block mb-0.5">Beschreibung</label>
          <textarea className={`${inputClass} h-16 resize-none`} value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-[11px] text-gray-500 block mb-0.5">Projekt *</label>
            <select className={inputClass} value={form.projectId} onChange={e => setForm(f => ({ ...f, projectId: e.target.value, assignee: '' }))}>
              {projects.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
            </select>
          </div>
          <div>
            <label className="text-[11px] text-gray-500 block mb-0.5">Zuständig</label>
            <select className={inputClass} value={form.assignee} onChange={e => handleAssigneeChange(e.target.value)}>
              <option value="">— wählen —</option>
              {contacts.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
            </select>
          </div>
        </div>
        <div>
          <label className="text-[11px] text-gray-500 block mb-0.5">Zuständigkeitstyp</label>
          <div className="flex gap-4 mt-1">
            {['Intern', 'Extern', 'Ich'].map(t => (
              <label key={t} className="flex items-center gap-1 text-[12px]">
                <input type="radio" name="assigneeType" value={t} checked={form.assigneeType === t} onChange={e => setForm(f => ({ ...f, assigneeType: e.target.value }))} />
                {t}
              </label>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-[11px] text-gray-500 block mb-0.5">Startdatum</label>
            <input type="date" className={inputClass} value={form.startDate} onChange={e => setForm(f => ({ ...f, startDate: e.target.value }))} />
          </div>
          <div>
            <label className="text-[11px] text-gray-500 block mb-0.5">Fälligkeitsdatum *</label>
            <input type="date" className={inputClass} value={form.dueDate} onChange={e => setForm(f => ({ ...f, dueDate: e.target.value }))} required />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-[11px] text-gray-500 block mb-0.5">Eintragsdatum</label>
            <input type="date" className={`${inputClass} bg-gray-50`} value={form.createdDate || ''} disabled />
          </div>
          <div>
            <label className="text-[11px] text-gray-500 block mb-0.5">Erledigt am</label>
            <input type="date" className={inputClass} value={form.completedDate || ''} onChange={e => handleCompletedDateChange(e.target.value)} />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-[11px] text-gray-500 block mb-0.5">Status</label>
            <select className={inputClass} value={form.status} onChange={e => setForm(f => ({ ...f, status: e.target.value }))}>
              {['Offen', 'In Arbeit', 'Überfällig', 'Fertig'].map(s => <option key={s}>{s}</option>)}
            </select>
          </div>
          <div>
            <label className="text-[11px] text-gray-500 block mb-0.5">Priorität</label>
            <select className={inputClass} value={form.priority} onChange={e => setForm(f => ({ ...f, priority: e.target.value }))}>
              {['Kritisch', 'Hoch', 'Mittel', 'Niedrig'].map(p => <option key={p}>{p}</option>)}
            </select>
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
