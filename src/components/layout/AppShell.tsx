import { useState, type ReactNode } from 'react';
import {
  AlertTriangle,
  BookA,
  BookOpen,
  CalendarClock,
  ClipboardList,
  FileCheck2,
  GraduationCap,
  LayoutDashboard,
  ListChecks,
  LogOut,
  Menu,
  PlayCircle,
  X,
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useAcronymTooltip } from '../../contexts/AcronymTooltipContext';
import { ExamCountdownBanner } from '../schedule/ExamCountdownBanner';

export type NavTab =
  | 'dashboard'
  | 'schedule'
  | 'checklist'
  | 'videos'
  | 'study'
  | 'past_exams'
  | 'simulations'
  | 'errors';

interface AppShellProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  activeErrorsCount: number;
  editalProgressPct: number;
  watchedVideosCount: number;
  totalVideosCount: number;
  children: ReactNode;
}

export function AppShell({
  activeTab,
  onSelectTab,
  activeErrorsCount,
  editalProgressPct,
  watchedVideosCount,
  totalVideosCount,
  children,
}: AppShellProps) {
  const { user, signOut } = useAuth();
  const { enabled: acronymHintsEnabled, toggleEnabled: toggleAcronymHints } = useAcronymTooltip();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: {
    id: NavTab;
    label: string;
    icon: typeof LayoutDashboard;
    badge?: string | number;
    badgeTone?: 'error' | 'progress';
  }[] = [
    { id: 'dashboard', label: 'Dashboard Ponderado', icon: LayoutDashboard },
    { id: 'schedule', label: 'Cronograma & Prova', icon: CalendarClock },
    {
      id: 'checklist',
      label: 'Checklist Edital UFMS',
      icon: ListChecks,
      badge: `${editalProgressPct}%`,
      badgeTone: 'progress',
    },
    {
      id: 'videos',
      label: 'Videoaulas IA',
      icon: PlayCircle,
      badge: watchedVideosCount > 0 ? `${watchedVideosCount}/${totalVideosCount}` : `${totalVideosCount}`,
      badgeTone: 'progress',
    },
    { id: 'study', label: 'Ementa & Resumos', icon: BookOpen },
    {
      id: 'past_exams',
      label: 'Provas FAPEC',
      icon: FileCheck2,
      badge: '110q',
      badgeTone: 'progress',
    },
    { id: 'simulations', label: 'Simulados UFMS', icon: ClipboardList },
    {
      id: 'errors',
      label: 'Caderno de Erros',
      icon: AlertTriangle,
      badge: activeErrorsCount > 0 ? activeErrorsCount : undefined,
      badgeTone: 'error',
    },
  ];

  const handleNav = (id: NavTab) => {
    onSelectTab(id);
    setMobileMenuOpen(false);
  };

  const displayName =
    (user?.user_metadata?.full_name as string | undefined) || user?.email?.split('@')[0] || 'Candidato';

  return (
    <div className="min-h-screen flex bg-slate-50">
      {/* Sidebar Desktop */}
      <aside className="hidden lg:flex lg:flex-col lg:w-68 lg:fixed lg:inset-y-0 bg-slate-900 text-slate-100 border-r border-slate-800 w-64 z-30">
        <div className="p-5 border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-blue-600 flex items-center justify-center shrink-0">
              <GraduationCap className="w-5 h-5 text-white" />
            </div>
            <div className="min-w-0">
              <div className="text-sm font-bold tracking-tight truncate">TAE UFMS 2026</div>
              <div className="text-[11px] text-blue-300 font-medium truncate">Cargo 503 • Analista TI</div>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-3 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition ${
                  active
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <Icon className="w-4 h-4 shrink-0" />
                  {item.label}
                </span>
                {item.badge !== undefined && (
                  <span
                    className={`px-2 py-0.5 text-[11px] font-bold rounded-full ${
                      active
                        ? 'bg-white/20 text-white'
                        : item.badgeTone === 'progress'
                          ? 'bg-emerald-500/20 text-emerald-300'
                          : 'bg-rose-500/20 text-rose-300'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="px-3 pb-2 space-y-2">
          <ExamCountdownBanner compact onOpenSchedule={() => handleNav('schedule')} />
          <button
            type="button"
            onClick={toggleAcronymHints}
            title="Ao passar o mouse nas siglas do conteúdo, exibe o nome completo"
            className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl border text-xs font-semibold transition ${
              acronymHintsEnabled
                ? 'bg-blue-500/15 border-blue-400/35 text-blue-200 hover:bg-blue-500/25'
                : 'bg-slate-800/70 border-slate-700/80 text-slate-400 hover:text-slate-200 hover:bg-slate-800'
            }`}
          >
            <span className="inline-flex items-center gap-2 truncate">
              <BookA className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">Siglas ao passar mouse</span>
            </span>
            <span
              className={`px-1.5 py-0.5 rounded text-[10px] font-extrabold uppercase shrink-0 ${
                acronymHintsEnabled
                  ? 'bg-emerald-500/25 text-emerald-300'
                  : 'bg-slate-700 text-slate-400'
              }`}
            >
              {acronymHintsEnabled ? 'ON' : 'OFF'}
            </span>
          </button>
        </div>

        <div className="p-4 mx-3 mb-3 rounded-xl bg-slate-800/80 border border-slate-700/70 text-xs">
          <div className="text-slate-400 font-semibold uppercase tracking-wider text-[10px]">
            Regra do Edital
          </div>
          <div className="mt-1.5 text-slate-200 font-semibold">60 Questões • 100 Pontos</div>
          <div className="mt-1 text-slate-400 leading-snug">
            Específicos (40 pts), Legislação (20 pts) e RLM (20 pts) têm <strong className="text-violet-300">Peso 2</strong>.
          </div>
        </div>

        <div className="p-4 border-t border-slate-800 flex items-center justify-between gap-2">
          <div className="min-w-0">
            <div className="text-xs font-semibold text-white truncate">{displayName}</div>
            <div className="text-[11px] text-slate-400 truncate">{user?.email}</div>
          </div>
          <button
            type="button"
            onClick={() => void signOut()}
            title="Sair"
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </aside>

      {/* Header Mobile */}
      <div className="lg:hidden fixed top-0 inset-x-0 h-14 bg-slate-900 text-white px-4 flex items-center justify-between z-40 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <GraduationCap className="w-5 h-5 text-blue-400" />
          <span className="font-bold text-sm">UFMS 2026 • Cargo 503</span>
        </div>
        <button
          type="button"
          onClick={() => setMobileMenuOpen((v) => !v)}
          className="p-2 rounded-lg hover:bg-slate-800"
          aria-label="Abrir menu"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Drawer Mobile */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 top-14 bg-slate-900/95 text-white z-30 p-4 flex flex-col justify-between">
          <nav className="space-y-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-lg text-sm font-semibold ${
                    active ? 'bg-blue-600 text-white' : 'text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <Icon className="w-4 h-4" />
                    {item.label}
                  </span>
                  {item.badge !== undefined && (
                    <span className="px-2 py-0.5 text-xs rounded-full bg-rose-500 text-white">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          <div className="space-y-2">
            <button
              type="button"
              onClick={toggleAcronymHints}
              className={`flex items-center justify-between w-full px-4 py-2.5 rounded-lg border text-sm font-semibold ${
                acronymHintsEnabled
                  ? 'bg-blue-500/20 border-blue-400/40 text-blue-100'
                  : 'bg-slate-800 border-slate-700 text-slate-300'
              }`}
            >
              <span className="inline-flex items-center gap-2.5">
                <BookA className="w-4 h-4" />
                Siglas ao passar o mouse
              </span>
              <span className="text-xs font-extrabold uppercase">
                {acronymHintsEnabled ? 'ON' : 'OFF'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => void signOut()}
              className="flex items-center justify-center gap-2 w-full py-3 rounded-lg bg-slate-800 text-slate-200 text-sm font-semibold"
            >
              <LogOut className="w-4 h-4" />
              Sair ({user?.email})
            </button>
          </div>
        </div>
      )}

      {/* Conteúdo principal */}
      <main className="flex-1 lg:pl-64 pt-14 lg:pt-0 min-w-0">
        <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">{children}</div>
      </main>
    </div>
  );
}
