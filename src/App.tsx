import { useMemo, useState } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { AuthScreen } from './components/auth/AuthScreen';
import { AppShell, type NavTab } from './components/layout/AppShell';
import { DashboardView } from './components/dashboard/DashboardView';
import { StudyScheduleView } from './components/schedule/StudyScheduleView';
import { EditalChecklistView } from './components/checklist/EditalChecklistView';
import { SyllabusView } from './components/study/SyllabusView';
import { PastExamsView } from './components/exams/PastExamsView';
import { SimulationHub } from './components/simulations/SimulationHub';
import { ErrorNotebookView } from './components/errors/ErrorNotebookView';
import { useErrorNotebook } from './hooks/useSimulations';
import { useEditalChecklist } from './hooks/useEditalChecklist';
import {
  EDITAL_DISCIPLINE_SECTIONS,
  UFMS_EDITAL_CHECKLIST_ITEMS,
} from './data/ufmsEditalChecklist';

function AuthenticatedApp() {
  const { user, loading } = useAuth();
  const [activeTab, setActiveTab] = useState<NavTab>('dashboard');
  const [selectedTopicId, setSelectedTopicId] = useState<string | null>(null);
  const { data: errors = [] } = useErrorNotebook();
  const { data: checklistData } = useEditalChecklist();

  const editalProgressPct = useMemo(() => {
    const map = checklistData?.items ?? {};
    let weighted = 0;
    for (const sec of EDITAL_DISCIPLINE_SECTIONS) {
      const items = UFMS_EDITAL_CHECKLIST_ITEMS.filter((i) => i.disciplineCode === sec.code);
      if (items.length === 0) continue;
      let sum = 0;
      for (const item of items) {
        const p = map[item.id];
        if (!p) continue;
        const done = [p.theory_done, p.review_done, p.questions_done].filter(Boolean).length;
        sum += done / 3;
      }
      weighted += (sum / items.length) * sec.maxPoints;
    }
    return Math.round(weighted);
  }, [checklistData?.items]);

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
      editalProgressPct={editalProgressPct}
    >
      {activeTab === 'dashboard' && (
        <DashboardView
          onOpenTopic={handleOpenTopic}
          onStartSimulationHub={() => setActiveTab('simulations')}
          onOpenErrorNotebook={() => setActiveTab('errors')}
          onOpenSchedule={() => setActiveTab('schedule')}
        />
      )}
      {activeTab === 'schedule' && <StudyScheduleView />}
      {activeTab === 'checklist' && <EditalChecklistView />}
      {activeTab === 'study' && (
        <SyllabusView
          selectedTopicId={selectedTopicId}
          onSelectTopic={setSelectedTopicId}
        />
      )}
      {activeTab === 'past_exams' && <PastExamsView />}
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
