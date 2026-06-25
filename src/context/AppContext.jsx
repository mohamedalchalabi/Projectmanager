import { createContext, useContext, useState } from 'react';
import { initialProjects, initialTasks } from '../data';

const AppContext = createContext();

export function AppProvider({ children }) {
  const [projects, setProjects] = useState(initialProjects);
  const [tasks, setTasks] = useState(initialTasks);

  const addTask = (task) => {
    const today = new Date().toISOString().split('T')[0];
    setTasks(prev => [...prev, { ...task, id: 't' + Date.now(), createdDate: today, completedDate: '', archived: false, deleted: false }]);
  };

  const updateTask = (id, updates) => {
    setTasks(prev => prev.map(t => {
      if (t.id !== id) return t;
      const merged = { ...t, ...updates };
      if (merged.completedDate && merged.status !== 'Fertig') merged.status = 'Fertig';
      if (!merged.completedDate && t.completedDate && merged.status === 'Fertig') merged.status = 'Offen';
      return merged;
    }));
  };

  const deleteTask = (id) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  };

  const softDeleteTask = (id) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, deleted: true } : t));
  };

  const restoreTask = (id) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, deleted: false, archived: false } : t));
  };

  const permanentDeleteTask = (id) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  };

  const addProject = (project) => {
    setProjects(prev => [...prev, { ...project, id: 'p' + Date.now(), contacts: [], costs: [], documents: [], messages: [] }]);
  };

  const updateProject = (id, updates) => {
    setProjects(prev => prev.map(p => p.id === id ? { ...p, ...updates } : p));
  };

  const deleteProject = (id) => {
    setProjects(prev => prev.filter(p => p.id !== id));
    setTasks(prev => prev.filter(t => t.projectId !== id));
  };

  const addContact = (projectId, contact) => {
    setProjects(prev => prev.map(p =>
      p.id === projectId ? { ...p, contacts: [...p.contacts, { ...contact, id: 'c' + Date.now() }] } : p
    ));
  };

  const updateMessage = (projectId, messageId, updates) => {
    setProjects(prev => prev.map(p =>
      p.id === projectId ? {
        ...p,
        messages: p.messages.map(m => m.id === messageId ? { ...m, ...updates } : m)
      } : p
    ));
  };

  const addMessage = (projectId, message) => {
    setProjects(prev => prev.map(p =>
      p.id === projectId ? { ...p, messages: [...p.messages, { ...message, id: 'm' + Date.now() }] } : p
    ));
  };

  return (
    <AppContext.Provider value={{
      projects, tasks,
      addTask, updateTask, deleteTask, softDeleteTask, restoreTask, permanentDeleteTask,
      addProject, updateProject, deleteProject,
      addContact, updateMessage, addMessage,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
