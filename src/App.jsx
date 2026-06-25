import { Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import AllTasks from './pages/AllTasks';
import CalendarPage from './pages/CalendarPage';
import TotalCosts from './pages/TotalCosts';
import PeoplePage from './pages/PeoplePage';
import ProjectDetail from './pages/ProjectDetail';

export default function App() {
  return (
    <>
      <Sidebar />
      <main className="flex-1 overflow-y-auto h-screen">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/aufgaben" element={<AllTasks />} />
          <Route path="/kalender" element={<CalendarPage />} />
          <Route path="/kosten" element={<TotalCosts />} />
          <Route path="/personen" element={<PeoplePage />} />
          <Route path="/projekt/:id" element={<ProjectDetail />} />
        </Routes>
      </main>
    </>
  );
}
