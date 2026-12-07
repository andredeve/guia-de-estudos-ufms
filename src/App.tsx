import { useState } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { AuthScreen } from './components/auth/AuthScreen';
import { AppShell, type NavTab } from './components/layout/AppShell';
import { DashboardView } from './components/dashboard/DashboardView';
import { SyllabusView } from './components/study/SyllabusView';
import { SimulationHub } from './components/simulations/SimulationHub';
import { ErrorNotebookView } from './components/errors/ErrorNotebookView';
import { useErrorNotebook } from './hooks/useSimulations';

function AuthenticatedApp() {
  const { user, loading } = useAuth();
  const [activeTab, setActiveTab] = useState<NavTab>('dashboard');
  const [selectedTopicId, setSelectedTopicId] = useState<string | null>(null);
  const { data: errors = [] } = useErrorNotebook();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="text-center">
          <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-sm font-medium text-slate-600 mt-3">
            Carregando plataforma UFMS 2026...
          </p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <AuthScreen />;
  }

  const activeErrorsCount = errors.filter((e) => e.status === 'active').length;

  const handleOpenTopic = (topicId: string) => {
    setSelectedTopicId(topicId);
    setActiveTab('study');
  };

  return (
    <AppShell
      activeTab={activeTab}
      onSelectTab={(tab) => {
        setActiveTab(tab);
        if (tab !== 'study') setSelectedTopicId(null);
      }}
      activeErrorsCount={activeErrorsCount}
    >
      {activeTab === 'dashboard' && (
        <DashboardView
          onOpenTopic={handleOpenTopic}
          onStartSimulationHub={() => setActiveTab('simulations')}
          onOpenErrorNotebook={() => setActiveTab('errors')}
        />
      )}
      {activeTab === 'study' && (
        <SyllabusView
          selectedTopicId={selectedTopicId}
          onSelectTopic={setSelectedTopicId}
        />
      )}
      {activeTab === 'simulations' && <SimulationHub />}
      {activeTab === 'errors' && <ErrorNotebookView />}
    </AppShell>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AuthenticatedApp />
    </AuthProvider>
  );
}
