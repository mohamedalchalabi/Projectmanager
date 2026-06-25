const statusColors = {
  'Offen': 'bg-gray-100 text-gray-600',
  'In Arbeit': 'bg-blue-100 text-blue-700',
  'Überfällig': 'bg-red-100 text-red-700',
  'Fertig': 'bg-green-100 text-green-700',
};

const priorityColors = {
  'Kritisch': 'bg-red-100 text-red-700',
  'Hoch': 'bg-amber-100 text-amber-700',
  'Mittel': 'bg-blue-100 text-blue-700',
  'Niedrig': 'bg-gray-100 text-gray-500',
};

export function StatusBadge({ status }) {
  return <span className={`px-2 py-0.5 rounded text-[11px] font-medium ${statusColors[status] || 'bg-gray-100 text-gray-600'}`}>{status}</span>;
}

export function PriorityBadge({ priority }) {
  return <span className={`px-2 py-0.5 rounded text-[11px] font-medium ${priorityColors[priority] || 'bg-gray-100 text-gray-500'}`}>{priority}</span>;
}

export function TypeBadge({ type }) {
  const colors = {
    'E-Mail': 'bg-blue-100 text-blue-700',
    'Teams': 'bg-purple-100 text-purple-700',
    'WhatsApp': 'bg-green-100 text-green-700',
    'Telefonat': 'bg-orange-100 text-orange-700',
    'Brief': 'bg-gray-200 text-gray-700',
  };
  return <span className={`px-2 py-0.5 rounded text-[11px] font-medium ${colors[type] || 'bg-gray-100 text-gray-600'}`}>{type}</span>;
}
