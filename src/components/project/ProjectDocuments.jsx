import { useState } from 'react';
import { Upload, FileText, FileSpreadsheet, Presentation, FileArchive, File } from 'lucide-react';

const typeIcons = {
  pdf: { icon: FileText, color: 'text-red-500' },
  docx: { icon: FileText, color: 'text-blue-500' },
  xlsx: { icon: FileSpreadsheet, color: 'text-green-600' },
  pptx: { icon: Presentation, color: 'text-orange-500' },
  zip: { icon: FileArchive, color: 'text-gray-500' },
};

const categories = ['Alle', 'Planung', 'Design', 'Finanzen', 'Verträge', 'Schulung'];

export default function ProjectDocuments({ project }) {
  const [filter, setFilter] = useState('Alle');
  const docs = filter === 'Alle' ? project.documents : project.documents.filter(d => d.category === filter);

  return (
    <div className="mt-3 space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex gap-1">
          {categories.map(c => (
            <button key={c} onClick={() => setFilter(c)}
              className={`px-2 py-1 text-[11px] rounded ${filter === c ? 'bg-[#378ADD] text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
              {c}
            </button>
          ))}
        </div>
        <button className="flex items-center gap-1 px-3 py-1.5 bg-[#378ADD] text-white rounded text-[12px] hover:bg-blue-600">
          <Upload size={14} /> Hochladen
        </button>
      </div>

      <div className="bg-white rounded-lg border overflow-hidden">
        <table className="w-full text-[12px]">
          <thead>
            <tr className="bg-gray-50 text-left text-[11px] text-gray-500">
              <th className="px-2 py-1.5 w-8"></th>
              <th className="px-2 py-1.5">Dateiname</th>
              <th className="px-2 py-1.5 w-28">Autor</th>
              <th className="px-2 py-1.5 w-20">Datum</th>
              <th className="px-2 py-1.5 w-20">Kategorie</th>
              <th className="px-2 py-1.5 w-16 text-right">Grösse</th>
            </tr>
          </thead>
          <tbody>
            {docs.map(d => {
              const ti = typeIcons[d.type] || { icon: File, color: 'text-gray-400' };
              const Icon = ti.icon;
              return (
                <tr key={d.id} className="border-t hover:bg-gray-50">
                  <td className="px-2 py-1.5"><Icon size={16} className={ti.color} /></td>
                  <td className="px-2 py-1.5 font-medium">{d.name}</td>
                  <td className="px-2 py-1.5 text-gray-600">{d.author}</td>
                  <td className="px-2 py-1.5 text-[11px] text-gray-500">{new Date(d.date).toLocaleDateString('de-DE')}</td>
                  <td className="px-2 py-1.5"><span className="bg-gray-100 text-gray-600 px-1.5 py-0.5 rounded text-[10px]">{d.category}</span></td>
                  <td className="px-2 py-1.5 text-right text-gray-500">{d.size}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
