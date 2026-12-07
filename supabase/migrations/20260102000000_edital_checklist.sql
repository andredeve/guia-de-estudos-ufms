-- ============================================================================
-- Migration 002: Checklist Verticalizado do Edital UFMS 2026 — Cargo 503
-- Persiste o avanço de Teoria, Revisão, Questões e Notas por item do edital
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.user_edital_checklist (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    item_id TEXT NOT NULL,
    theory_done BOOLEAN NOT NULL DEFAULT FALSE,
    review_done BOOLEAN NOT NULL DEFAULT FALSE,
    questions_done BOOLEAN NOT NULL DEFAULT FALSE,
    notes TEXT NOT NULL DEFAULT '',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT uq_user_edital_checklist_user_item UNIQUE (user_id, item_id)
);

COMMENT ON TABLE public.user_edital_checklist IS 'Progresso individual por item do Edital Verticalizado UFMS 2026 (Cargo 503): Teoria, Revisão, Questões e anotações.';

CREATE INDEX IF NOT EXISTS idx_edital_checklist_user ON public.user_edital_checklist (user_id);

CREATE TRIGGER trg_edital_checklist_updated_at
    BEFORE UPDATE ON public.user_edital_checklist
    FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

ALTER TABLE public.user_edital_checklist ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own edital checklist"
    ON public.user_edital_checklist FOR SELECT
    TO authenticated
    USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own edital checklist"
    ON public.user_edital_checklist FOR INSERT
    TO authenticated
    WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own edital checklist"
    ON public.user_edital_checklist FOR UPDATE
    TO authenticated
    USING (auth.uid() = user_id)
    WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own edital checklist"
    ON public.user_edital_checklist FOR DELETE
    TO authenticated
    USING (auth.uid() = user_id);
