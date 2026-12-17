import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { createPortal } from 'react-dom';
import type { ResolvedAcronym } from '../lib/acronymMatcher';

const STORAGE_KEY = 'ufms_503_acronym_tooltips_enabled';

interface ActiveTooltipState {
  anchor: HTMLElement;
  entry: ResolvedAcronym;
}

interface AcronymTooltipContextValue {
  enabled: boolean;
  setEnabled: (value: boolean) => void;
  toggleEnabled: () => void;
  showTooltip: (anchor: HTMLElement, entry: ResolvedAcronym) => void;
  hideTooltip: (anchor?: HTMLElement) => void;
}

const AcronymTooltipContext = createContext<AcronymTooltipContextValue | null>(null);

function readInitialEnabled(): boolean {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === 'false') return false;
    return true;
  } catch {
    return true;
  }
}

export function AcronymTooltipProvider({ children }: { children: ReactNode }) {
  const [enabled, setEnabledState] = useState<boolean>(readInitialEnabled);
  const [active, setActive] = useState<ActiveTooltipState | null>(null);

  const setEnabled = useCallback((value: boolean) => {
    setEnabledState(value);
    if (!value) setActive(null);
    try {
      window.localStorage.setItem(STORAGE_KEY, String(value));
    } catch {
      // ignora erro de quota/privacidade
    }
  }, []);

  const toggleEnabled = useCallback(() => {
    setEnabled(!enabled);
  }, [enabled, setEnabled]);

  const showTooltip = useCallback(
    (anchor: HTMLElement, entry: ResolvedAcronym) => {
      if (!enabled) return;
      setActive({ anchor, entry });
    },
    [enabled],
  );

  const hideTooltip = useCallback((anchor?: HTMLElement) => {
    setActive((prev) => {
      if (!prev) return null;
      if (anchor && prev.anchor !== anchor) return prev;
      return null;
    });
  }, []);

  // Fecha o tooltip ao rolar, redimensionar, apertar Esc ou trocar de janela
  useEffect(() => {
    if (!active) return;

    const close = () => setActive(null);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
    };

    window.addEventListener('scroll', close, true);
    window.addEventListener('resize', close);
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('blur', close);

    return () => {
      window.removeEventListener('scroll', close, true);
      window.removeEventListener('resize', close);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('blur', close);
    };
  }, [active]);

  return (
    <AcronymTooltipContext.Provider
      value={{ enabled, setEnabled, toggleEnabled, showTooltip, hideTooltip }}
    >
      {children}
      {active && <FloatingAcronymTooltip anchor={active.anchor} entry={active.entry} />}
    </AcronymTooltipContext.Provider>
  );
}

export function useAcronymTooltip() {
  const ctx = useContext(AcronymTooltipContext);
  if (!ctx) {
    throw new Error('useAcronymTooltip deve ser usado dentro de AcronymTooltipProvider');
  }
  return ctx;
}

interface FloatingAcronymTooltipProps {
  anchor: HTMLElement;
  entry: ResolvedAcronym;
}

function FloatingAcronymTooltip({ anchor, entry }: FloatingAcronymTooltipProps) {
  const tooltipRef = useRef<HTMLDivElement | null>(null);
  const [coords, setCoords] = useState<{
    top: number;
    left: number;
    arrowLeft: number;
    placement: 'top' | 'bottom';
    ready: boolean;
  }>({
    top: -9999,
    left: -9999,
    arrowLeft: 24,
    placement: 'top',
    ready: false,
  });

  useLayoutEffect(() => {
    const tipEl = tooltipRef.current;
    if (!tipEl || !anchor.isConnected) return;

    const anchorRect = anchor.getBoundingClientRect();
    const tipRect = tipEl.getBoundingClientRect();
    const margin = 12;
    const gap = 10;

    const anchorCenterX = anchorRect.left + anchorRect.width / 2;
    let left = anchorCenterX - tipRect.width / 2;
    left = Math.max(margin, Math.min(left, window.innerWidth - tipRect.width - margin));

    const spaceAbove = anchorRect.top;
    const spaceBelow = window.innerHeight - anchorRect.bottom;
    const preferTop = spaceAbove >= tipRect.height + gap + margin || spaceAbove >= spaceBelow;

    const placement: 'top' | 'bottom' = preferTop ? 'top' : 'bottom';
    const top =
      placement === 'top'
        ? Math.max(margin, anchorRect.top - tipRect.height - gap)
        : Math.min(window.innerHeight - tipRect.height - margin, anchorRect.bottom + gap);

    const arrowLeft = Math.max(16, Math.min(tipRect.width - 16, anchorCenterX - left));

    setCoords({ top, left, arrowLeft, placement, ready: true });
  }, [anchor, entry]);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <div
      ref={tooltipRef}
      role="tooltip"
      style={{
        top: `${coords.top}px`,
        left: `${coords.left}px`,
        opacity: coords.ready ? 1 : 0,
      }}
      className="fixed z-[9999] pointer-events-none max-w-[min(22rem,calc(100vw-24px))] rounded-xl bg-slate-900/95 text-white border border-slate-700/90 shadow-2xl shadow-slate-950/40 px-3.5 py-2.5 backdrop-blur-md acronym-tooltip-enter"
    >
      {/* Cabeçalho: sigla + categoria */}
      <div className="flex items-center gap-2 flex-wrap">
        <span className="inline-flex items-center px-1.5 py-0.5 rounded-md bg-blue-500/25 border border-blue-400/40 text-blue-200 text-[11px] font-extrabold tracking-wide leading-none">
          {entry.acronym}
        </span>
        <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 leading-none">
          {entry.category}
        </span>
      </div>

      {/* Nome completo */}
      <div className="mt-1.5 text-xs sm:text-[13px] font-bold text-white leading-snug">
        {entry.fullName}
      </div>

      {/* Nota opcional */}
      {entry.note && (
        <div className="mt-1 text-[11px] text-slate-300 leading-relaxed border-t border-slate-700/80 pt-1">
          {entry.note}
        </div>
      )}

      {/* Seta direcional */}
      <span
        aria-hidden="true"
        style={{ left: `${coords.arrowLeft}px` }}
        className={`absolute w-2.5 h-2.5 bg-slate-900/95 border-slate-700/90 -translate-x-1/2 rotate-45 ${
          coords.placement === 'top'
            ? '-bottom-[5px] border-r border-b'
            : '-top-[5px] border-l border-t'
        }`}
      />
    </div>,
    document.body,
  );
}
