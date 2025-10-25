
import React, { useState, useMemo } from 'react';
import { useLocalStorage } from './hooks/useLocalStorage';
import type { User, Visit, School } from './types';
import { USERS, INITIAL_SCHOOLS } from './constants';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import VisitForm from './components/VisitForm';
import VisitView from './components/VisitView';
import HistoryView from './components/HistoryView';

type View = 'DASHBOARD' | 'NEW_VISIT' | 'VIEW_VISIT' | 'HISTORY';

const App: React.FC = () => {
  const [users, setUsers] = useState<User[]>(USERS);
  const [activeUserId, setActiveUserId] = useLocalStorage<string>('activeUserId', 'user-1');
  
  const [visits, setVisits] = useLocalStorage<Visit[]>(`visits_${activeUserId}`, []);
  const [schools, setSchools] = useLocalStorage<School[]>('schools', INITIAL_SCHOOLS);

  const [currentView, setCurrentView] = useState<View>('DASHBOARD');
  const [selectedVisitId, setSelectedVisitId] = useState<string | null>(null);

  const activeUser = useMemo(() => users.find(u => u.id === activeUserId)!, [users, activeUserId]);
  const selectedVisit = useMemo(() => visits.find(v => v.id === selectedVisitId), [visits, selectedVisitId]);

  const handleUserChange = (userId: string) => {
    setActiveUserId(userId);
    setCurrentView('DASHBOARD');
    setSelectedVisitId(null);
  };

  const handleSaveVisit = (visit: Visit) => {
    const existingIndex = visits.findIndex(v => v.id === visit.id);
    if (existingIndex > -1) {
      const updatedVisits = [...visits];
      updatedVisits[existingIndex] = visit;
      setVisits(updatedVisits);
    } else {
      setVisits([...visits, visit]);
    }
    setCurrentView('DASHBOARD');
    setSelectedVisitId(null);
  };

  const navigateTo = (view: View, visitId: string | null = null) => {
    setCurrentView(view);
    setSelectedVisitId(visitId);
  };

  const renderContent = () => {
    switch (currentView) {
      case 'NEW_VISIT':
        return <VisitForm 
                  onSave={handleSaveVisit} 
                  onCancel={() => navigateTo('DASHBOARD')}
                  schools={schools}
                  setSchools={setSchools}
                  user={activeUser}
                />;
      case 'VIEW_VISIT':
        if (selectedVisit) {
          return <VisitView 
                    visit={selectedVisit} 
                    onSave={handleSaveVisit}
                    onBack={() => navigateTo('DASHBOARD')} 
                  />;
        }
        return null;
      case 'HISTORY':
        return <HistoryView visits={visits} navigateTo={navigateTo} />;
      case 'DASHBOARD':
      default:
        return <Dashboard 
                  user={activeUser} 
                  visits={visits} 
                  navigateTo={navigateTo} 
                />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-100">
      <Header 
        user={activeUser} 
        users={users} 
        onUserChange={handleUserChange}
        onNavigate={(view) => navigateTo(view)}
        currentView={currentView}
      />
      <main className="p-4 sm:p-6 lg:p-8">
        {renderContent()}
      </main>
    </div>
  );
};

export default App;
