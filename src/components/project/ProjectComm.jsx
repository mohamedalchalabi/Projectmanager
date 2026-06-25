import { useState } from 'react';
import { Plus, Undo2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { TypeBadge } from '../ui/Badge';
import Avatar from '../ui/Avatar';
import Modal from '../ui/Modal';

const folders = ['Entscheidungen', 'Aufgaben & Anfragen', 'Zur Information', 'Archiv'];
const msgTypes = ['Alle', 'E-Mail', 'Teams', 'WhatsApp', 'Telefonat', 'Brief'];

function MessageCard({ msg, projectId, draggable, onReturn }) {
  const handleDragStart = (e) => {
    e.dataTransfer.setData('text/plain', JSON.stringify({ messageId: msg.id, projectId }));
  };

  return (
    <div draggable={draggable} onDragStart={handleDragStart}
      className="bg-white border rounded p-2 text-[12px] cursor-grab active:cursor-grabbing hover:shadow-sm">
      <div className="flex items-center gap-1.5 mb-1">
        <Avatar name={msg.sender} />
        <span className="font-medium truncate flex-1">{msg.sender}</span>
        <TypeBadge type={msg.type} />
      </div>
      <div className="font-medium text-[11px] truncate">{msg.subject}</div>
      <div className="text-[10px] text-gray-500 truncate mt-0.5">{msg.content}</div>
      <div className="flex items-center justify-between mt-1">
        <span className="text-[10px] text-gray-400">{new Date(msg.date).toLocaleDateString('de-DE')}</span>
        {onReturn && (
          <button onClick={onReturn} className="text-gray-400 hover:text-blue-500" title="Zurück in Eingang">
            <Undo2 size={12} />
          </button>
        )}
      </div>
    </div>
  );
}

function DropZone({ label, messages, projectId, onDrop, updateMessage }) {
  const [over, setOver] = useState(false);

  const handleDrop = (e) => {
    e.preventDefault();
    setOver(false);
    try {
      const data = JSON.parse(e.dataTransfer.getData('text/plain'));
      onDrop(data.messageId);
    } catch {}
  };

  return (
    <div className={`border rounded-lg p-2 flex-1 min-w-[180px] ${over ? 'border-blue-400 bg-blue-50/50' : 'border-dashed border-gray-300'}`}
      onDragOver={e => { e.preventDefault(); setOver(true); }} onDragLeave={() => setOver(false)} onDrop={handleDrop}>
      <div className="text-[11px] font-semibold mb-1 flex items-center justify-between">
        <span>{label}</span>
        <span className="bg-gray-100 text-gray-500 rounded-full px-1.5 text-[10px]">{messages.length}</span>
      </div>
      <div className="space-y-1.5 min-h-[60px]">
        {messages.length === 0 && <div className="text-[10px] text-gray-400 text-center py-4">Nachricht hierher ziehen</div>}
        {messages.map(m => (
          <MessageCard key={m.id} msg={m} projectId={projectId}
            onReturn={() => updateMessage(projectId, m.id, { filed: null })} />
        ))}
      </div>
    </div>
  );
}

export default function ProjectComm({ project }) {
  const { updateMessage, addMessage } = useApp();
  const [typeFilter, setTypeFilter] = useState('Alle');
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({ type: 'E-Mail', sender: '', subject: '', content: '', filed: null });

  const inbox = project.messages.filter(m => !m.filed);
  const filteredInbox = typeFilter === 'Alle' ? inbox : inbox.filter(m => m.type === typeFilter);

  const handleFileDrop = (folder) => (messageId) => {
    updateMessage(project.id, messageId, { filed: folder });
  };

  const handleAdd = (e) => {
    e.preventDefault();
    if (!form.sender || !form.subject) return;
    addMessage(project.id, { ...form, date: new Date().toISOString().split('T')[0] });
    setForm({ type: 'E-Mail', sender: '', subject: '', content: '', filed: null });
    setShowAdd(false);
  };

  const inputClass = "w-full border rounded px-2 py-1.5 text-[12px]";

  return (
    <div className="mt-3 space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex gap-1">
          {msgTypes.map(t => (
            <button key={t} onClick={() => setTypeFilter(t)}
              className={`px-2 py-1 text-[11px] rounded ${typeFilter === t ? 'bg-[#378ADD] text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
              {t}
            </button>
          ))}
        </div>
        <button onClick={() => setShowAdd(true)} className="flex items-center gap-1 px-3 py-1.5 bg-[#378ADD] text-white rounded text-[12px] hover:bg-blue-600">
          <Plus size={14} /> Nachricht erfassen
        </button>
      </div>

      <div className="bg-white rounded-lg border p-3">
        <h3 className="text-sm font-semibold mb-2">Eingang ({filteredInbox.length})</h3>
        <div className="grid grid-cols-3 gap-2">
          {filteredInbox.map(m => (
            <MessageCard key={m.id} msg={m} projectId={project.id} draggable />
          ))}
          {filteredInbox.length === 0 && <div className="text-[11px] text-gray-400 col-span-3 text-center py-4">Keine neuen Nachrichten</div>}
        </div>
      </div>

      <div className="flex gap-3">
        {folders.map(f => (
          <DropZone key={f} label={f}
            messages={project.messages.filter(m => m.filed === f)}
            projectId={project.id}
            onDrop={handleFileDrop(f)}
            updateMessage={updateMessage} />
        ))}
      </div>

      {showAdd && (
        <Modal title="Nachricht erfassen" onClose={() => setShowAdd(false)} accentColor={project.color}>
          <form onSubmit={handleAdd} className="space-y-3">
            <select className={inputClass} value={form.type} onChange={e => setForm(f => ({ ...f, type: e.target.value }))}>
              {['E-Mail', 'Teams', 'WhatsApp', 'Telefonat', 'Brief'].map(t => <option key={t}>{t}</option>)}
            </select>
            <input className={inputClass} placeholder="Absender" value={form.sender} onChange={e => setForm(f => ({ ...f, sender: e.target.value }))} required />
            <input className={inputClass} placeholder="Betreff" value={form.subject} onChange={e => setForm(f => ({ ...f, subject: e.target.value }))} required />
            <textarea className={`${inputClass} h-20 resize-none`} placeholder="Inhalt / Notiz" value={form.content} onChange={e => setForm(f => ({ ...f, content: e.target.value }))} />
            <select className={inputClass} value={form.filed || ''} onChange={e => setForm(f => ({ ...f, filed: e.target.value || null }))}>
              <option value="">Eingang (nicht abgelegt)</option>
              {folders.map(f => <option key={f} value={f}>{f}</option>)}
            </select>
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setShowAdd(false)} className="px-3 py-1.5 text-[12px] border rounded">Abbrechen</button>
              <button type="submit" className="px-3 py-1.5 text-[12px] bg-[#378ADD] text-white rounded">Erfassen</button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}
