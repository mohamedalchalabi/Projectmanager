import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import ProjectDashboard from '../components/project/ProjectDashboard';
import ProjectContacts from '../components/project/ProjectContacts';
import ProjectSchedule from '../components/project/ProjectSchedule';
import ProjectCosts from '../components/project/ProjectCosts';
import ProjectDocuments from '../components/project/ProjectDocuments';
import ProjectComm from '../components/project/ProjectComm';

const tabs = [
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'contacts', label: 'Kontakte' },
  { id: 'schedule', label: 'Terminplan' },
  { id: 'costs', label: 'Kosten' },
  { id: 'documents', label: 'Unterlagen' },
  { id: 'comm', label: 'Kommunikation' },
];

export default function ProjectDetail() {
  const { id } = useParams();
  const { projects } = useApp();
  const [activeTab, setActiveTab] = useState('dashboard');
  const project = projects.find(p => p.id === id);

  if (!project) return <div className="p-4 text-gray-500">Projekt nicht gefunden</div>;

  const tabContent = {
    dashboard: <ProjectDashboard project={project} />,
    contacts: <ProjectContacts project={project} />,
    schedule: <ProjectSchedule project={project} />,
    costs: <ProjectCosts project={project} />,
    documents: <ProjectDocuments project={project} />,
    comm: <ProjectComm project={project} />,
  };

  return (
    <div className="p-4 space-y-3">
      <div className="flex items-center gap-2">
        <span className="w-3 h-3 rounded-full" style={{ backgroundColor: project.color }} />
        <h1 className="text-lg font-bold">{project.name}</h1>
      </div>
      <div className="flex gap-0 border-b">
        {tabs.map(t => (
          <button key={t.id} onClick={() => setActiveTab(t.id)}
            className={`px-3 py-1.5 text-[12px] border-b-2 ${activeTab === t.id ? 'border-current font-medium' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
            style={activeTab === t.id ? { color: project.color } : {}}>
            {t.label}
          </button>
        ))}
      </div>
      {tabContent[activeTab]}
    </div>
  );
}
