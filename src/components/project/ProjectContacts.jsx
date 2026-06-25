import { useState } from 'react';
import { Plus } from 'lucide-react';
import Avatar from '../ui/Avatar';
import Modal from '../ui/Modal';
import { useApp } from '../../context/AppContext';

export default function ProjectContacts({ project }) {
  const { addContact } = useApp();
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({ name: '', role: '', type: 'Intern' });

  const handleAdd = (e) => {
    e.preventDefault();
    if (!form.name) return;
    addContact(project.id, form);
    setForm({ name: '', role: '', type: 'Intern' });
    setShowAdd(false);
  };

  return (
    <div className="mt-3">
      <div className="flex justify-end mb-2">
        <button onClick={() => setShowAdd(true)} className="flex items-center gap-1 px-3 py-1.5 bg-[#378ADD] text-white rounded text-[12px] hover:bg-blue-600">
          <Plus size={14} /> Kontakt hinzufügen
        </button>
      </div>
      <div className="grid grid-cols-3 gap-3">
        {project.contacts.map(c => (
          <div key={c.id} className="bg-white rounded-lg border p-3 flex items-center gap-3">
            <Avatar name={c.name} size="lg" />
            <div>
              <div className="text-sm font-medium">{c.name}</div>
              <div className="text-[11px] text-gray-500">{c.role}</div>
              {c.type === 'Extern' && <span className="text-[9px] bg-orange-100 text-orange-600 px-1.5 rounded">Extern</span>}
              {c.type === 'Ich' && <span className="text-[9px] bg-blue-100 text-blue-600 px-1.5 rounded">Ich</span>}
            </div>
          </div>
        ))}
      </div>

      {showAdd && (
        <Modal title="Kontakt hinzufügen" onClose={() => setShowAdd(false)} accentColor={project.color}>
          <form onSubmit={handleAdd} className="space-y-3">
            <input className="w-full border rounded px-2 py-1.5 text-[12px]" placeholder="Name" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} required />
            <input className="w-full border rounded px-2 py-1.5 text-[12px]" placeholder="Funktion / Rolle" value={form.role} onChange={e => setForm(f => ({ ...f, role: e.target.value }))} />
            <select className="w-full border rounded px-2 py-1.5 text-[12px]" value={form.type} onChange={e => setForm(f => ({ ...f, type: e.target.value }))}>
              <option>Intern</option><option>Extern</option><option>Ich</option>
            </select>
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setShowAdd(false)} className="px-3 py-1.5 text-[12px] border rounded">Abbrechen</button>
              <button type="submit" className="px-3 py-1.5 text-[12px] bg-[#378ADD] text-white rounded">Hinzufügen</button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}
