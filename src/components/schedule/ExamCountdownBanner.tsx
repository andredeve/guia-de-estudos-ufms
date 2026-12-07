import { useEffect, useState } from 'react';
import { Calendar, Clock, MapPin } from 'lucide-react';
import {
  UFMS_EXAM_DATE_ISO,
  UFMS_EXAM_DATE_LABEL,
} from '../../data/ufmsScheduleData';

interface TimeLeft {
  totalMs: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function calculateTimeLeft(): TimeLeft {
  const target = new Date(UFMS_EXAM_DATE_ISO).getTime();
  const diff = Math.max(0, target - Date.now());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { totalMs: diff, days, hours, minutes, seconds };
}

interface ExamCountdownBannerProps {
  compact?: boolean;
  onOpenSchedule?: () => void;
}

export function ExamCountdownBanner({
  compact = false,
  onOpenSchedule,
}: ExamCountdownBannerProps) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() => calculateTimeLeft());

  useEffect(() => {
    const interval = window.setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  if (compact) {
    return (
      <button
        type="button"
        onClick={onOpenSchedule}
        className="w-full text-left p-3.5 rounded-xl bg-gradient-to-br from-blue-600/25 to-indigo-600/20 border border-blue-400/30 hover:border-blue-400/60 transition"
      >
        <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-blue-300">
          <span className="flex items-center gap-1">
            <Clock className="w-3 h-3" />
            Prova UFMS
          </span>
          <span>17/01/2027</span>
        </div>
        {timeLeft.totalMs > 0 ? (
          <div className="mt-1.5 grid grid-cols-4 gap-1 text-center">
            {[
              { val: timeLeft.days, unit: 'd' },
              { val: timeLeft.hours, unit: 'h' },
              { val: timeLeft.minutes, unit: 'm' },
              { val: timeLeft.seconds, unit: 's' },
            ].map((item) => (
              <div key={item.unit} className="bg-slate-950/60 rounded-lg py-1">
                <div className="text-sm font-extrabold text-white tabular-nums leading-none">
                  {String(item.val).padStart(2, '0')}
                </div>
                <div className="text-[9px] text-slate-400 uppercase mt-0.5">{item.unit}</div>
              </div>
            ))}
          </div>
        ) : (
          <div className="mt-1 text-xs font-bold text-amber-300">Dia da Prova! Boa sorte!</div>
        )}
      </button>
    );
  }

  return (
    <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-indigo-950 text-white rounded-2xl p-5 sm:p-6 shadow-md border border-slate-800">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-400/15 border border-amber-400/30 text-amber-300 text-[11px] font-bold uppercase tracking-wider">
            <Clock className="w-3.5 h-3.5" />
            Contagem Regressiva Oficial • Edital nº 152/2026
          </div>
          <h2 className="text-lg sm:text-xl font-extrabold tracking-tight">
            Prova Objetiva — Cargo 503 (Nível Superior • Matutino)
          </h2>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-blue-200">
            <span className="inline-flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-blue-300" />
              Portões fecham: <strong className="text-white">{UFMS_EXAM_DATE_LABEL}</strong>
            </span>
            <span className="inline-flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-blue-300" />
              Campo Grande/MS • Duração: 4h
            </span>
          </div>
        </div>

        {/* Blocos do Cronômetro */}
        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 shrink-0">
          {timeLeft.totalMs > 0 ? (
            <>
              {[
                { value: timeLeft.days, label: 'Dias' },
                { value: timeLeft.hours, label: 'Horas' },
                { value: timeLeft.minutes, label: 'Min' },
                { value: timeLeft.seconds, label: 'Seg' },
              ].map((block) => (
                <div
                  key={block.label}
                  className="w-16 sm:w-20 bg-white/10 backdrop-blur border border-white/15 rounded-xl py-2.5 text-center"
                >
                  <div className="text-2xl sm:text-3xl font-extrabold tabular-nums leading-none text-white">
                    {String(block.value).padStart(2, '0')}
                  </div>
                  <div className="text-[10px] uppercase tracking-wider text-blue-200 font-semibold mt-1">
                    {block.label}
                  </div>
                </div>
              ))}
            </>
          ) : (
            <div className="px-4 py-3 rounded-xl bg-emerald-500/20 border border-emerald-400/40 text-emerald-200 font-bold text-sm">
              Chegou o dia da prova! Excelente desempenho!
            </div>
          )}

          {onOpenSchedule && (
            <button
              type="button"
              onClick={onOpenSchedule}
              className="px-4 py-2.5 rounded-xl bg-blue-500 hover:bg-blue-400 text-white text-xs font-bold transition shadow-sm"
            >
              Ver Cronograma
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
