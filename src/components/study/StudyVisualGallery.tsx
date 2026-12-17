import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ChevronDown,
  ChevronUp,
  Lightbulb,
  Maximize2,
  Sparkles,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import type { StudyVisualDiagram } from '../../types/studyVisuals';
import { AcronymText } from '../common/AcronymText';

interface StudyVisualGalleryProps {
  visuals: StudyVisualDiagram[];
  /** Modo compacto opcional (ex.: na aba Revisão) */
  compact?: boolean;
}

export function StudyVisualGallery({ visuals, compact = false }: StudyVisualGalleryProps) {
  const [expanded, setExpanded] = useState(true);
  const [lightboxVisual, setLightboxVisual] = useState<StudyVisualDiagram | null>(null);
  const [zoomPct, setZoomPct] = useState(100);

  useEffect(() => {
    if (!lightboxVisual) return;
    setZoomPct(100);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxVisual(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxVisual]);

  if (!visuals || visuals.length === 0) return null;

  return (
    <section className={compact ? 'space-y-3' : 'mb-7 space-y-4'}>
      {/* Cabeçalho do bloco de esquemas visuais */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex items-center gap-2">
          <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-sm">
            <Sparkles className="w-4 h-4" />
          </span>
          <div>
            <h2 className="text-sm sm:text-base font-extrabold text-slate-900 leading-tight">
              {visuals.length > 1
                ? `Esquemas Visuais & Desenhos Didáticos (${visuals.length})`
                : 'Esquema Visual & Desenho Didático'}
            </h2>
            <p className="text-[11px] text-slate-500">
              Clique na ilustração para ampliar em tela cheia e fixar o mapa mental visual.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-semibold text-slate-600 transition"
        >
          {expanded ? (
            <>
              <ChevronUp className="w-3.5 h-3.5" />
              Ocultar desenho
            </>
          ) : (
            <>
              <ChevronDown className="w-3.5 h-3.5" />
              Mostrar desenho
            </>
          )}
        </button>
      </div>

      {expanded && (
        <div className="space-y-4">
          {visuals.map((visual) => (
            <figure
              key={visual.id}
              className="rounded-2xl border border-blue-200/80 bg-gradient-to-b from-blue-50/55 via-white to-slate-50/60 shadow-sm overflow-hidden"
            >
              {/* Barra superior do cartão visual */}
              <div className="px-4 sm:px-5 py-3 border-b border-slate-200/80 flex flex-wrap items-start justify-between gap-3 bg-white/80">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2 py-0.5 rounded-md bg-blue-100 text-blue-800 border border-blue-200 text-[10px] font-extrabold uppercase tracking-wider">
                      {visual.badge}
                    </span>
                  </div>
                  <figcaption className="text-sm sm:text-base font-extrabold text-slate-900 mt-1 leading-snug">
                    <AcronymText text={visual.title} discipline={visual.discipline} />
                  </figcaption>
                  <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                    <AcronymText text={visual.subtitle} discipline={visual.discipline} />
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setLightboxVisual(visual)}
                  title="Ampliar desenho em tela cheia"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-blue-700 text-white text-xs font-bold transition shadow-sm shrink-0"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                  Ampliar
                </button>
              </div>

              {/* Palco do desenho SVG */}
              <div
                role="button"
                tabIndex={0}
                onClick={() => setLightboxVisual(visual)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setLightboxVisual(visual);
                  }
                }}
                aria-label={`Ampliar ilustração: ${visual.title}`}
                className="p-2.5 sm:p-4 cursor-zoom-in group relative overflow-x-auto"
              >
                <div className="min-w-[540px] sm:min-w-0 mx-auto rounded-xl bg-white border border-slate-200/90 shadow-inner p-1.5 sm:p-2.5 transition group-hover:border-blue-400">
                  {visual.renderSvg()}
                </div>
              </div>

              {/* Dica de Ouro de Prova */}
              <div className="px-4 sm:px-5 py-3 bg-amber-50/75 border-t border-amber-200/70 flex items-start gap-2.5">
                <Lightbulb className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <p className="text-xs text-amber-950 leading-relaxed">
                  <strong className="font-extrabold">Para gravar na prova: </strong>
                  <AcronymText text={visual.takeaway} discipline={visual.discipline} />
                </p>
              </div>
            </figure>
          ))}
        </div>
      )}

      {/* Lightbox Fullscreen via Portal */}
      {lightboxVisual &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={lightboxVisual.title}
            onClick={() => setLightboxVisual(null)}
            className="fixed inset-0 z-[9998] bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-6xl max-h-[92vh] bg-white rounded-2xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden"
            >
              {/* Cabeçalho do modal */}
              <div className="px-4 sm:px-6 py-3.5 bg-slate-900 text-white flex flex-wrap items-center justify-between gap-3 shrink-0">
                <div className="min-w-0 flex-1">
                  <span className="inline-block px-2 py-0.5 rounded bg-blue-500/25 border border-blue-400/40 text-blue-200 text-[10px] font-extrabold uppercase tracking-wider">
                    {lightboxVisual.badge}
                  </span>
                  <h3 className="text-sm sm:text-base font-extrabold text-white mt-1 leading-snug">
                    <AcronymText
                      text={lightboxVisual.title}
                      discipline={lightboxVisual.discipline}
                      tone="dark"
                    />
                  </h3>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    disabled={zoomPct <= 100}
                    onClick={() => setZoomPct((z) => Math.max(100, z - 25))}
                    title="Reduzir zoom"
                    className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-slate-200 transition"
                  >
                    <ZoomOut className="w-4 h-4" />
                  </button>
                  <span className="px-2 text-xs font-bold text-slate-300 tabular-nums">
                    {zoomPct}%
                  </span>
                  <button
                    type="button"
                    disabled={zoomPct >= 175}
                    onClick={() => setZoomPct((z) => Math.min(175, z + 25))}
                    title="Aumentar zoom"
                    className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-slate-200 transition"
                  >
                    <ZoomIn className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightboxVisual(null)}
                    title="Fechar (Esc)"
                    className="ml-1 p-2 rounded-lg bg-rose-600 hover:bg-rose-500 text-white transition"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Área com scroll e zoom */}
              <div className="flex-1 overflow-auto p-4 sm:p-6 bg-slate-100">
                <div
                  style={{ width: `${zoomPct}%` }}
                  className="mx-auto bg-white rounded-xl border border-slate-200 shadow-md p-2 sm:p-4 transition-[width] duration-200"
                >
                  {lightboxVisual.renderSvg()}
                </div>
              </div>

              {/* Rodapé dica */}
              <div className="px-4 sm:px-6 py-3 bg-amber-50 border-t border-amber-200 flex items-start gap-2.5 shrink-0">
                <Lightbulb className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <p className="text-xs sm:text-sm text-amber-950 leading-relaxed">
                  <strong className="font-extrabold">Para gravar na prova: </strong>
                  <AcronymText
                    text={lightboxVisual.takeaway}
                    discipline={lightboxVisual.discipline}
                  />
                </p>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </section>
  );
}
