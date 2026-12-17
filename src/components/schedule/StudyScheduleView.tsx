import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  Award,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  FileText,
  Info,
  ShieldAlert,
  Sparkles,
  Wallet,
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import {
  CARGO_503_EDITAL_HIGHLIGHTS,
  OFFICIAL_EDITAL_MILESTONES,
  STUDY_SCHEDULE_WEEKS,
  type StudyBlock,
} from '../../data/ufmsScheduleData';
import { ExamCountdownBanner } from './ExamCountdownBanner';
import { AcronymText } from '../common/AcronymText';

type ScheduleTab = 'study_plan' | 'official_dates' | 'edital_xray';

const DISC_BADGE: Record<StudyBlock['disciplineCode'], string> = {
  ESP: 'bg-blue-100 text-blue-800 border-blue-200',
  LEG: 'bg-violet-100 text-violet-800 border-violet-200',
  RLM: 'bg-cyan-100 text-cyan-800 border-cyan-200',
  POR: 'bg-emerald-100 text-emerald-800 border-emerald-200',
  ING: 'bg-amber-100 text-amber-800 border-amber-200',
  SIM: 'bg-slate-900 text-white border-slate-900',
};

const DISC_NAME: Record<StudyBlock['disciplineCode'], string> = {
  ESP: 'Específicos',
  LEG: 'Legislação',
  RLM: 'Raciocínio Lógico',
  POR: 'Português',
  ING: 'Inglês',
  SIM: 'Simulado / Revisão',
};

export function StudyScheduleView() {
  const { user } = useAuth();
  const storageKey = `ufms_503_schedule_done_${user?.id ?? 'guest'}`;

  const [activeTab, setActiveTab] = useState<ScheduleTab>('study_plan');
  const [dailyHours, setDailyHours] = useState<number>(3);
  const [completedBlocks, setCompletedBlocks] = useState<Record<string, boolean>>({});

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(storageKey);
      if (raw) setCompletedBlocks(JSON.parse(raw) as Record<string, boolean>);
    } catch {
      // ignora erro de leitura
    }
  }, [storageKey]);

  const toggleBlock = (blockId: string) => {
    setCompletedBlocks((prev) => {
      const next = { ...prev, [blockId]: !prev[blockId] };
      try {
        window.localStorage.setItem(storageKey, JSON.stringify(next));
      } catch {
        // ignora erro de quota
      }
      return next;
    });
  };

  const totalBlocks = useMemo(
    () => STUDY_SCHEDULE_WEEKS.reduce((acc, w) => acc + w.blocks.length, 0),
    [],
  );
  const completedCount = useMemo(
    () => Object.values(completedBlocks).filter(Boolean).length,
    [completedBlocks],
  );
  const schedulePct = totalBlocks > 0 ? Math.round((completedCount / totalBlocks) * 100) : 0;

  const todayIso = new Date().toISOString().slice(0, 10);

  return (
    <div className="space-y-6">
      {/* Banner de Contagem Regressiva */}
      <ExamCountdownBanner />

      {/* Navegação interna */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3">
        <div className="flex flex-wrap gap-2">
          {(
            [
              { id: 'study_plan', label: 'Plano de Estudos (6 Semanas)', icon: Sparkles },
              { id: 'official_dates', label: 'Cronograma Oficial (Anexo II)', icon: Calendar },
              { id: 'edital_xray', label: 'Raio-X do Edital (Cargo 503)', icon: FileText },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition ${
                  active
                    ? 'bg-slate-900 text-white shadow-sm'
                    : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {activeTab === 'study_plan' && (
          <div className="flex items-center gap-3 text-xs">
            <label className="inline-flex items-center gap-2 font-semibold text-slate-700 bg-white border border-slate-200 px-3 py-1.5 rounded-xl">
              <Clock className="w-3.5 h-3.5 text-blue-600" />
              Meta diária:
              <select
                value={dailyHours}
                onChange={(e) => setDailyHours(Number(e.target.value))}
                className="font-bold text-blue-700 bg-transparent focus:outline-none"
              >
                <option value={2}>2h / dia</option>
                <option value={3}>3h / dia</option>
                <option value={4}>4h / dia</option>
                <option value={5}>5h / dia</option>
              </select>
            </label>
            <span className="font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-xl">
              {completedCount}/{totalBlocks} dias ({schedulePct}%)
            </span>
          </div>
        )}
      </div>

      {/* ==================== ABA 1: PLANO DE ESTUDOS 6 SEMANAS ==================== */}
      {activeTab === 'study_plan' && (
        <div className="space-y-5">
          <div className="bg-blue-50/80 border border-blue-200 rounded-2xl p-4 text-xs sm:text-sm text-blue-950 flex items-start gap-3">
            <Info className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
            <div>
              <strong>Estratégia Reta Final (41 dias • 07/12/2026 a 17/01/2027):</strong> como o
              Cargo 503 tem <strong>1 vaga</strong> e cláusula de barreira de{' '}
              <strong>5 homologados</strong>, este cronograma concentra ~80% do tempo nas
              disciplinas de <strong>Peso 2</strong> (Específicos, Legislação e RLM), sem zerar
              Português e Inglês. Com sua meta atual de <strong>{dailyHours}h/dia</strong>, você
              acumulará cerca de <strong>{dailyHours * 41} horas líquidas</strong> até a prova.
            </div>
          </div>

          {STUDY_SCHEDULE_WEEKS.map((week) => {
            const doneInWeek = week.blocks.filter((b) => completedBlocks[b.id]).length;
            const weekPct = Math.round((doneInWeek / week.blocks.length) * 100);

            return (
              <section
                key={week.weekNumber}
                className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden"
              >
                <div className="p-5 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 bg-slate-50/70">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-blue-600 text-white">
                        {week.periodLabel}
                      </span>
                      <span className="text-xs font-semibold text-slate-500">
                        ~{dailyHours * 7}h previstas
                      </span>
                    </div>
                    <h3 className="font-extrabold text-slate-900 text-base sm:text-lg mt-1.5">
                      <AcronymText text={week.theme} />
                    </h3>
                    <p className="text-xs text-slate-600 mt-0.5">
                      <AcronymText text={week.goal} />
                    </p>
                  </div>

                  <div className="w-full sm:w-36 shrink-0">
                    <div className="flex justify-between text-[11px] font-bold text-slate-600 mb-1">
                      <span>Concluído</span>
                      <span>
                        {doneInWeek}/{week.blocks.length}
                      </span>
                    </div>
                    <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-emerald-500 rounded-full transition-all"
                        style={{ width: `${weekPct}%` }}
                      />
                    </div>
                  </div>
                </div>

                <div className="divide-y divide-slate-100">
                  {week.blocks.map((block) => {
                    const done = Boolean(completedBlocks[block.id]);
                    return (
                      <div
                        key={block.id}
                        onClick={() => toggleBlock(block.id)}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') toggleBlock(block.id);
                        }}
                        className={`p-4 sm:px-5 flex items-start gap-3.5 cursor-pointer transition ${
                          done ? 'bg-emerald-50/50' : 'hover:bg-slate-50'
                        }`}
                      >
                        <div
                          className={`mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition ${
                            done
                              ? 'bg-emerald-600 border-emerald-600 text-white'
                              : 'bg-white border-slate-300'
                          }`}
                        >
                          {done && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-xs font-extrabold text-slate-700 w-24">
                              {block.dayLabel}
                            </span>
                            <span
                              className={`px-2 py-0.5 rounded-full text-[11px] font-bold border ${DISC_BADGE[block.disciplineCode]}`}
                            >
                              {DISC_NAME[block.disciplineCode]}
                            </span>
                            <span className="text-[11px] font-semibold text-slate-500">
                              {block.weightLabel} • {dailyHours}h
                            </span>
                          </div>
                          <div
                            className={`text-sm font-bold mt-1 ${
                              done ? 'text-emerald-950 line-through opacity-75' : 'text-slate-900'
                            }`}
                          >
                            <AcronymText
                              text={block.focusTitle}
                              discipline={block.disciplineCode === 'SIM' ? undefined : block.disciplineCode}
                            />
                          </div>
                          <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                            <AcronymText
                              text={block.details}
                              discipline={block.disciplineCode === 'SIM' ? undefined : block.disciplineCode}
                            />
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      )}

      {/* ==================== ABA 2: CRONOGRAMA OFICIAL (ANEXO II) ==================== */}
      {activeTab === 'official_dates' && (
        <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-sm">
          <div className="mb-5">
            <h2 className="font-extrabold text-slate-900 text-lg">
              Anexo II — Cronograma Oficial Consolidado (Edital nº 152/2026)
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Todas as datas consideram o horário oficial do Estado de Mato Grosso do Sul (UTC-4).
            </p>
          </div>

          <div className="space-y-3">
            {OFFICIAL_EDITAL_MILESTONES.map((m) => {
              const isPast = m.isoDate < todayIso;
              const isToday = m.isoDate === todayIso;
              return (
                <div
                  key={m.id}
                  className={`p-4 rounded-xl border flex flex-col sm:flex-row sm:items-center gap-3 ${
                    isToday
                      ? 'bg-amber-50 border-amber-300 ring-1 ring-amber-300'
                      : m.highlight
                        ? 'bg-blue-50/70 border-blue-200'
                        : isPast
                          ? 'bg-slate-50 border-slate-200 opacity-75'
                          : 'bg-white border-slate-200'
                  }`}
                >
                  <div className="sm:w-44 shrink-0 flex items-center gap-2">
                    {isPast ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    ) : isToday ? (
                      <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                    ) : (
                      <Calendar className="w-4 h-4 text-blue-600 shrink-0" />
                    )}
                    <span className="text-xs font-extrabold text-slate-900">{m.dateLabel}</span>
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-bold text-slate-900">{m.title}</span>
                      {isToday && (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-amber-500 text-white uppercase">
                          Hoje!
                        </span>
                      )}
                    </div>
                    {m.description && (
                      <p className="text-xs text-slate-600 mt-0.5">
                        <AcronymText text={m.description} />
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ==================== ABA 3: RAIO-X DO EDITAL (CARGO 503) ==================== */}
      {activeTab === 'edital_xray' && (
        <div className="space-y-5">
          {/* Alerta de retificação encontrada no PDF */}
          <div className="p-4 rounded-2xl bg-violet-50 border border-violet-200 text-violet-950 text-xs sm:text-sm flex items-start gap-3">
            <ShieldAlert className="w-5 h-5 text-violet-700 shrink-0 mt-0.5" />
            <div>
              <strong>Retificação Oficial Identificada no PDF (Pág. 69):</strong> em Legislação, o
              antigo item <em>Resolução nº 426-Coun/UFMS</em> foi <strong>tachado/excluído</strong>{' '}
              e substituído pelo{' '}
              <strong>
                Código de Conduta Ética dos Servidores da Fundação UFMS (Resolução nº
                496-COUN/UFMS, de 1º/04/2026)
              </strong>
              . Também houve inclusão da <strong>função de jurado</strong> como 2º critério de
              desempate (item 10.4, pág. 22). Seu Checklist já foi atualizado!
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {/* Remuneração e Carreira */}
            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
              <div className="flex items-center gap-2">
                <Wallet className="w-5 h-5 text-emerald-600" />
                <h3 className="font-extrabold text-slate-900 text-base">
                  Remuneração &amp; Incentivo à Qualificação (Anexo I)
                </h3>
              </div>

              <div className="grid grid-cols-3 gap-2.5 text-center">
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="text-[11px] text-slate-500 font-semibold">Vencimento Base</div>
                  <div className="text-sm font-extrabold text-slate-900 mt-1">
                    {CARGO_503_EDITAL_HIGHLIGHTS.remuneracao.vencimentoBasico}
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="text-[11px] text-slate-500 font-semibold">Alimentação</div>
                  <div className="text-sm font-extrabold text-slate-900 mt-1">
                    {CARGO_503_EDITAL_HIGHLIGHTS.remuneracao.auxilioAlimentacao}
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200">
                  <div className="text-[11px] text-emerald-700 font-semibold">Inicial (40h)</div>
                  <div className="text-sm font-extrabold text-emerald-800 mt-1">
                    {CARGO_503_EDITAL_HIGHLIGHTS.remuneracao.totalInicial}
                  </div>
                </div>
              </div>

              <div className="space-y-2 pt-2 border-t border-slate-100">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Projeção com Incentivo à Qualificação (IQ + Alimentação)
                </div>
                {CARGO_503_EDITAL_HIGHLIGHTS.remuneracao.iq.map((row) => (
                  <div
                    key={row.label}
                    className="flex items-center justify-between text-xs py-1.5 border-b border-slate-100 last:border-0"
                  >
                    <span className="text-slate-700 font-medium">{row.label}</span>
                    <span className="font-extrabold text-emerald-700">{row.total}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Vagas, Barreira e Desempate */}
            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
              <div className="flex items-center gap-2">
                <Award className="w-5 h-5 text-blue-600" />
                <h3 className="font-extrabold text-slate-900 text-base">
                  Vagas, Cláusula de Barreira &amp; Desempate (Itens 10 e 11)
                </h3>
              </div>

              <div className="p-3.5 rounded-xl bg-blue-50 border border-blue-200 text-xs text-blue-950 space-y-1">
                <div>
                  <strong>Cargo:</strong> {CARGO_503_EDITAL_HIGHLIGHTS.cargo}
                </div>
                <div>
                  <strong>Vagas / Barreira:</strong> {CARGO_503_EDITAL_HIGHLIGHTS.vagas}
                </div>
                <div>
                  <strong>Banca:</strong> {CARGO_503_EDITAL_HIGHLIGHTS.banca}
                </div>
              </div>

              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                  Ordem Oficial de Desempate (Retificada)
                </div>
                <ul className="space-y-1 text-xs text-slate-700">
                  {CARGO_503_EDITAL_HIGHLIGHTS.desempateRetificado.map((item) => (
                    <li key={item} className="py-0.5">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Regras do Dia da Prova */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
            <h3 className="font-extrabold text-slate-900 text-base mb-3 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-amber-500" />
              Checklist de Regras Críticas do Dia da Prova (Item 9)
            </h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs text-slate-700">
              {CARGO_503_EDITAL_HIGHLIGHTS.regrasProva.map((rule) => (
                <li
                  key={rule}
                  className="p-3 rounded-xl bg-slate-50 border border-slate-200 leading-relaxed"
                >
                  <AcronymText text={rule} />
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
