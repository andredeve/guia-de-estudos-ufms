-- ============================================================================
-- Plataforma de Estudos e Simulados — Concurso TAE UFMS 2026
-- Cargo 503: Analista de TI / Gestão de Projetos de Software (Campo Grande - 40h)
-- Etapa 1: Modelagem de Banco de Dados (Supabase / PostgreSQL 15+)
-- ============================================================================

-- Extensões úteis no Supabase
CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- ============================================================================
-- 1. FUNÇÃO AUXILIAR PARA TIMESTAMPS (updated_at)
-- ============================================================================
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$;

-- ============================================================================
-- 2. DISCIPLINAS (Estrutura oficial e pesos do Edital UFMS 2026 - Cargo 503)
-- Regra de negócio: 60 questões | 100 pontos totais
--   - Língua Portuguesa:        15 questões | Peso 1 | 15 pontos
--   - Língua Inglesa:            5 questões | Peso 1 |  5 pontos
--   - Legislação:               10 questões | Peso 2 | 20 pontos
--   - Raciocínio Lógico:        10 questões | Peso 2 | 20 pontos
--   - Conhecimentos Específicos: 20 questões | Peso 2 | 40 pontos
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.disciplines (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    slug TEXT NOT NULL UNIQUE,
    code TEXT NOT NULL UNIQUE,
    name TEXT NOT NULL,
    description TEXT,
    question_count SMALLINT NOT NULL CHECK (question_count > 0),
    weight NUMERIC(4,2) NOT NULL CHECK (weight > 0),
    max_points NUMERIC(6,2) GENERATED ALWAYS AS (question_count * weight) STORED,
    is_high_weight BOOLEAN GENERATED ALWAYS AS (weight >= 2) STORED,
    color_hex TEXT NOT NULL DEFAULT '#2563EB',
    icon_name TEXT NOT NULL DEFAULT 'BookOpen',
    display_order SMALLINT NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

COMMENT ON TABLE public.disciplines IS 'Disciplinas do edital TAE UFMS 2026 (Cargo 503) com quantidade de questões e pesos oficiais.';

CREATE TRIGGER trg_disciplines_updated_at
    BEFORE UPDATE ON public.disciplines
    FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- ============================================================================
-- 3. ÁRVORE DE TÓPICOS (Ementa hierárquica por disciplina)
-- Suporta módulos (parent_topic_id IS NULL) e subtópicos (parent_topic_id -> topics.id)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.topics (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    discipline_id UUID NOT NULL REFERENCES public.disciplines(id) ON DELETE CASCADE,
    parent_topic_id UUID REFERENCES public.topics(id) ON DELETE CASCADE,
    code TEXT NOT NULL UNIQUE,
    slug TEXT NOT NULL UNIQUE,
    title TEXT NOT NULL,
    description TEXT,
    importance_level SMALLINT NOT NULL DEFAULT 3 CHECK (importance_level BETWEEN 1 AND 5),
    estimated_minutes SMALLINT NOT NULL DEFAULT 30 CHECK (estimated_minutes > 0),
    display_order SMALLINT NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT chk_topic_not_self_parent CHECK (parent_topic_id IS NULL OR parent_topic_id <> id)
);

COMMENT ON TABLE public.topics IS 'Árvore de módulos e tópicos da ementa, incluindo os 7 eixos de Conhecimentos Específicos do Cargo 503.';

CREATE INDEX IF NOT EXISTS idx_topics_discipline_order ON public.topics (discipline_id, display_order);
CREATE INDEX IF NOT EXISTS idx_topics_parent ON public.topics (parent_topic_id);

CREATE TRIGGER trg_topics_updated_at
    BEFORE UPDATE ON public.topics
    FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- ============================================================================
-- 4. RESUMOS INTERATIVOS (Markdown, palavras-chave, mapa mental e checklist)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.summaries (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    topic_id UUID NOT NULL UNIQUE REFERENCES public.topics(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    content_markdown TEXT NOT NULL,
    keywords TEXT[] NOT NULL DEFAULT '{}',
    mind_map_markdown TEXT,
    -- Formato esperado: [{"id": "chk-1", "label": "Diferenciar ETP de TR na IN 94/2022"}]
    review_checklist JSONB NOT NULL DEFAULT '[]'::jsonb,
    reading_time_minutes SMALLINT NOT NULL DEFAULT 10 CHECK (reading_time_minutes > 0),
    version INTEGER NOT NULL DEFAULT 1,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT chk_summaries_checklist_array CHECK (jsonb_typeof(review_checklist) = 'array')
);

COMMENT ON TABLE public.summaries IS 'Resumos estruturados em Markdown por tópico, com palavras-chave, mapa mental textual e checklist de revisão.';

CREATE INDEX IF NOT EXISTS idx_summaries_topic ON public.summaries (topic_id);
CREATE INDEX IF NOT EXISTS idx_summaries_keywords_gin ON public.summaries USING GIN (keywords);

CREATE TRIGGER trg_summaries_updated_at
    BEFORE UPDATE ON public.summaries
    FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- ============================================================================
-- 5. BANCO DE QUESTÕES (Fixação rápida por tópico e Simulados completos)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.questions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    discipline_id UUID NOT NULL REFERENCES public.disciplines(id) ON DELETE RESTRICT,
    topic_id UUID NOT NULL REFERENCES public.topics(id) ON DELETE RESTRICT,
    question_usage TEXT NOT NULL DEFAULT 'both' CHECK (question_usage IN ('fixation', 'exam', 'both')),
    difficulty TEXT NOT NULL DEFAULT 'medium' CHECK (difficulty IN ('easy', 'medium', 'hard')),
    source TEXT NOT NULL DEFAULT 'Autoral — Estilo FAPEC/UFMS',
    year SMALLINT CHECK (year IS NULL OR year BETWEEN 2000 AND 2035),
    statement TEXT NOT NULL,
    -- Formato esperado:
    -- [{"key":"A","text":"...","explanation":"Por que está correta/incorreta"}, ...]
    options JSONB NOT NULL,
    correct_option CHAR(1) NOT NULL CHECK (correct_option IN ('A', 'B', 'C', 'D', 'E')),
    general_commentary TEXT NOT NULL,
    legal_or_normative_ref TEXT,
    tags TEXT[] NOT NULL DEFAULT '{}',
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT chk_questions_options_array CHECK (
        jsonb_typeof(options) = 'array' AND jsonb_array_length(options) BETWEEN 2 AND 5
    )
);

COMMENT ON TABLE public.questions IS 'Questões comentadas alternativa por alternativa (padrão 5 alternativas A-E estilo FAPEC/UFMS).';

CREATE INDEX IF NOT EXISTS idx_questions_discipline_active ON public.questions (discipline_id, is_active);
CREATE INDEX IF NOT EXISTS idx_questions_topic_active ON public.questions (topic_id, is_active);
CREATE INDEX IF NOT EXISTS idx_questions_usage_difficulty ON public.questions (question_usage, difficulty) WHERE is_active = TRUE;
CREATE INDEX IF NOT EXISTS idx_questions_tags_gin ON public.questions USING GIN (tags);

CREATE TRIGGER trg_questions_updated_at
    BEFORE UPDATE ON public.questions
    FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- ============================================================================
-- 6. PROGRESSO DO USUÁRIO POR TÓPICO (Leitura, Revisão, Checklist e Notas)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.user_progress (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    topic_id UUID NOT NULL REFERENCES public.topics(id) ON DELETE CASCADE,
    status TEXT NOT NULL DEFAULT 'not_started' CHECK (
        status IN ('not_started', 'in_progress', 'reviewed', 'mastered')
    ),
    is_read BOOLEAN NOT NULL DEFAULT FALSE,
    review_count INTEGER NOT NULL DEFAULT 0 CHECK (review_count >= 0),
    confidence_level SMALLINT CHECK (confidence_level IS NULL OR confidence_level BETWEEN 1 AND 5),
    -- Formato: {"chk-1": true, "chk-2": false}
    checklist_state JSONB NOT NULL DEFAULT '{}'::jsonb,
    personal_notes TEXT NOT NULL DEFAULT '',
    last_reviewed_at TIMESTAMPTZ,
    next_review_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT uq_user_progress_user_topic UNIQUE (user_id, topic_id),
    CONSTRAINT chk_user_progress_checklist_obj CHECK (jsonb_typeof(checklist_state) = 'object')
);

COMMENT ON TABLE public.user_progress IS 'Acompanhamento individual do estudante por tópico: leitura, revisão, confiança, checklist marcado e anotações pessoais.';

CREATE INDEX IF NOT EXISTS idx_user_progress_user_status ON public.user_progress (user_id, status);
CREATE INDEX IF NOT EXISTS idx_user_progress_next_review ON public.user_progress (user_id, next_review_at) WHERE next_review_at IS NOT NULL;

CREATE TRIGGER trg_user_progress_updated_at
    BEFORE UPDATE ON public.user_progress
    FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- ============================================================================
-- 7. SIMULADOS (Prova Real UFMS, Foco Peso 2, Caderno de Erros, Personalizado)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.simulations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    mode TEXT NOT NULL CHECK (
        mode IN ('ufms_real', 'high_weight', 'topic_fixation', 'error_notebook', 'custom')
    ),
    status TEXT NOT NULL DEFAULT 'in_progress' CHECK (
        status IN ('in_progress', 'completed', 'abandoned')
    ),
    -- Ordem exata das questões sorteadas para este simulado (permite retomar de onde parou)
    question_ids UUID[] NOT NULL DEFAULT '{}',
    -- Cronômetro: Prova Real UFMS = 4 horas (14400s); NULL = sem limite de tempo
    time_limit_seconds INTEGER CHECK (time_limit_seconds IS NULL OR time_limit_seconds > 0),
    time_spent_seconds INTEGER NOT NULL DEFAULT 0 CHECK (time_spent_seconds >= 0),
    total_questions INTEGER NOT NULL DEFAULT 0 CHECK (total_questions >= 0),
    correct_count INTEGER NOT NULL DEFAULT 0 CHECK (correct_count >= 0),
    wrong_count INTEGER NOT NULL DEFAULT 0 CHECK (wrong_count >= 0),
    unanswered_count INTEGER NOT NULL DEFAULT 0 CHECK (unanswered_count >= 0),
    weighted_score NUMERIC(6,2) NOT NULL DEFAULT 0 CHECK (weighted_score >= 0),
    max_weighted_score NUMERIC(6,2) NOT NULL DEFAULT 0 CHECK (max_weighted_score >= 0),
    accuracy_percentage NUMERIC(5,2) NOT NULL DEFAULT 0 CHECK (accuracy_percentage BETWEEN 0 AND 100),
    -- Metadados de filtros (ex.: disciplinas/tópicos selecionados no modo custom)
    config JSONB NOT NULL DEFAULT '{}'::jsonb,
    -- Resumo consolidado por disciplina após finalização
    discipline_breakdown JSONB NOT NULL DEFAULT '[]'::jsonb,
    started_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    completed_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

COMMENT ON TABLE public.simulations IS 'Sessões de simulados completos e personalizados com pontuação ponderada oficial e cronômetro.';

CREATE INDEX IF NOT EXISTS idx_simulations_user_started ON public.simulations (user_id, started_at DESC);
CREATE INDEX IF NOT EXISTS idx_simulations_user_mode_status ON public.simulations (user_id, mode, status);

CREATE TRIGGER trg_simulations_updated_at
    BEFORE UPDATE ON public.simulations
    FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- ============================================================================
-- 8. HISTÓRICO DE RESPOSTAS (Unifica Simulados, Fixação e Revisão de Erros)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.user_question_attempts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    question_id UUID NOT NULL REFERENCES public.questions(id) ON DELETE CASCADE,
    simulation_id UUID REFERENCES public.simulations(id) ON DELETE CASCADE,
    context TEXT NOT NULL DEFAULT 'fixation' CHECK (
        context IN ('fixation', 'simulation', 'error_review')
    ),
    selected_option CHAR(1) CHECK (selected_option IS NULL OR selected_option IN ('A', 'B', 'C', 'D', 'E')),
    -- Calculado automaticamente no banco via trigger antes do INSERT/UPDATE
    is_correct BOOLEAN NOT NULL DEFAULT FALSE,
    time_spent_seconds INTEGER NOT NULL DEFAULT 0 CHECK (time_spent_seconds >= 0),
    flagged_for_review BOOLEAN NOT NULL DEFAULT FALSE,
    answered_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

COMMENT ON TABLE public.user_question_attempts IS 'Registro granular de cada tentativa de questão (fixação, simulado ou revisão de erros) para analytics e repetição espaçada.';

CREATE INDEX IF NOT EXISTS idx_attempts_user_answered ON public.user_question_attempts (user_id, answered_at DESC);
CREATE INDEX IF NOT EXISTS idx_attempts_user_question ON public.user_question_attempts (user_id, question_id, answered_at DESC);
CREATE INDEX IF NOT EXISTS idx_attempts_simulation ON public.user_question_attempts (simulation_id) WHERE simulation_id IS NOT NULL;
-- Evita respostas duplicadas para a mesma questão dentro de um mesmo simulado
CREATE UNIQUE INDEX IF NOT EXISTS uq_attempts_simulation_question
    ON public.user_question_attempts (simulation_id, question_id)
    WHERE simulation_id IS NOT NULL;

-- ============================================================================
-- 9. CADERNO DE ERROS COM REPETIÇÃO ESPAÇADA (Automático via Trigger)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.error_notebook (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    question_id UUID NOT NULL REFERENCES public.questions(id) ON DELETE CASCADE,
    status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'resolved')),
    times_wrong INTEGER NOT NULL DEFAULT 1 CHECK (times_wrong >= 1),
    streak_correct SMALLINT NOT NULL DEFAULT 0 CHECK (streak_correct >= 0),
    last_wrong_option CHAR(1) CHECK (last_wrong_option IS NULL OR last_wrong_option IN ('A', 'B', 'C', 'D', 'E')),
    error_reason TEXT CHECK (
        error_reason IS NULL OR error_reason IN ('lacuna_teorica', 'interpretacao', 'desatencao', 'pegadinha_banca', 'chute')
    ),
    reflection_note TEXT NOT NULL DEFAULT '',
    interval_days SMALLINT NOT NULL DEFAULT 1 CHECK (interval_days >= 1),
    last_error_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    last_reviewed_at TIMESTAMPTZ,
    next_review_at TIMESTAMPTZ NOT NULL DEFAULT (NOW() + INTERVAL '1 day'),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT uq_error_notebook_user_question UNIQUE (user_id, question_id)
);

COMMENT ON TABLE public.error_notebook IS 'Caderno de erros alimentado automaticamente ao errar questões, com agendamento por repetição espaçada.';

CREATE INDEX IF NOT EXISTS idx_error_notebook_due ON public.error_notebook (user_id, status, next_review_at);

CREATE TRIGGER trg_error_notebook_updated_at
    BEFORE UPDATE ON public.error_notebook
    FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- ============================================================================
-- 10. TRIGGERS DE REGRA DE NEGÓCIO (Correção Server-Side + Caderno de Erros)
-- ============================================================================

-- 10.1 Validação server-side da alternativa correta
CREATE OR REPLACE FUNCTION public.compute_attempt_correctness()
RETURNS TRIGGER
LANGUAGE plpgsql
SET search_path = public
AS $$
DECLARE
    v_correct CHAR(1);
BEGIN
    SELECT q.correct_option
      INTO v_correct
      FROM public.questions q
     WHERE q.id = NEW.question_id;

    IF v_correct IS NULL THEN
        RAISE EXCEPTION 'Questão % não encontrada.', NEW.question_id;
    END IF;

    NEW.is_correct := (NEW.selected_option IS NOT NULL AND NEW.selected_option = v_correct);
    RETURN NEW;
END;
$$;

CREATE TRIGGER trg_attempts_compute_correctness
    BEFORE INSERT OR UPDATE OF selected_option, question_id
    ON public.user_question_attempts
    FOR EACH ROW EXECUTE FUNCTION public.compute_attempt_correctness();

-- 10.2 Atualização automática do Caderno de Erros (Repetição Espaçada: 1d -> 3d -> 7d -> Resolvido)
CREATE OR REPLACE FUNCTION public.sync_error_notebook_on_attempt()
RETURNS TRIGGER
LANGUAGE plpgsql
SET search_path = public
AS $$
DECLARE
    v_existing RECORD;
    v_new_streak SMALLINT;
    v_new_interval SMALLINT;
    v_new_status TEXT;
BEGIN
    -- Ignora questão deixada em branco se não quiser poluir ou registra como erro se desejar;
    -- aqui tratamos erro quando respondeu errado (selected_option IS NOT NULL AND NOT is_correct)
    IF NEW.selected_option IS NOT NULL AND NEW.is_correct = FALSE THEN
        INSERT INTO public.error_notebook (
            user_id,
            question_id,
            status,
            times_wrong,
            streak_correct,
            last_wrong_option,
            interval_days,
            last_error_at,
            next_review_at
        )
        VALUES (
            NEW.user_id,
            NEW.question_id,
            'active',
            1,
            0,
            NEW.selected_option,
            1,
            NEW.answered_at,
            NEW.answered_at + INTERVAL '1 day'
        )
        ON CONFLICT (user_id, question_id) DO UPDATE
        SET
            status = 'active',
            times_wrong = public.error_notebook.times_wrong + 1,
            streak_correct = 0,
            last_wrong_option = EXCLUDED.last_wrong_option,
            interval_days = 1,
            last_error_at = EXCLUDED.last_error_at,
            next_review_at = EXCLUDED.last_error_at + INTERVAL '1 day';

    ELSIF NEW.is_correct = TRUE THEN
        SELECT id, streak_correct, status
          INTO v_existing
          FROM public.error_notebook
         WHERE user_id = NEW.user_id
           AND question_id = NEW.question_id;

        IF FOUND AND v_existing.status = 'active' THEN
            v_new_streak := v_existing.streak_correct + 1;

            -- Progressão de repetição espaçada: 1º acerto -> +3 dias; 2º acerto -> +7 dias; 3º acerto -> resolvido!
            IF v_new_streak >= 3 THEN
                v_new_interval := 14;
                v_new_status := 'resolved';
            ELSIF v_new_streak = 2 THEN
                v_new_interval := 7;
                v_new_status := 'active';
            ELSE
                v_new_interval := 3;
                v_new_status := 'active';
            END IF;

            UPDATE public.error_notebook
               SET streak_correct = v_new_streak,
                   interval_days = v_new_interval,
                   status = v_new_status,
                   last_reviewed_at = NEW.answered_at,
                   next_review_at = NEW.answered_at + (v_new_interval || ' days')::INTERVAL
             WHERE id = v_existing.id;
        END IF;
    END IF;

    RETURN NEW;
END;
$$;

CREATE TRIGGER trg_attempts_sync_error_notebook
    AFTER INSERT OR UPDATE OF selected_option, is_correct
    ON public.user_question_attempts
    FOR EACH ROW EXECUTE FUNCTION public.sync_error_notebook_on_attempt();

-- ============================================================================
-- 11. RPC: FINALIZAR SIMULADO COM CÁLCULO PONDERADO OFICIAL DA PROVA UFMS
-- ============================================================================
CREATE OR REPLACE FUNCTION public.finalize_simulation(
    p_simulation_id UUID,
    p_time_spent_seconds INTEGER DEFAULT NULL
)
RETURNS public.simulations
LANGUAGE plpgsql
SET search_path = public
AS $$
DECLARE
    v_sim public.simulations;
    v_total INTEGER := 0;
    v_correct INTEGER := 0;
    v_wrong INTEGER := 0;
    v_unanswered INTEGER := 0;
    v_weighted_score NUMERIC(6,2) := 0;
    v_max_weighted NUMERIC(6,2) := 0;
    v_accuracy NUMERIC(5,2) := 0;
    v_breakdown JSONB := '[]'::jsonb;
BEGIN
    SELECT *
      INTO v_sim
      FROM public.simulations
     WHERE id = p_simulation_id
       AND user_id = auth.uid();

    IF NOT FOUND THEN
        RAISE EXCEPTION 'Simulado não encontrado ou sem permissão de acesso.';
    END IF;

    -- Calcula métricas ponderadas usando a lista de questões do simulado (question_ids)
    -- ou, caso esteja vazia, as tentativas já vinculadas ao simulado
    WITH sim_questions AS (
        SELECT DISTINCT q_id AS question_id
        FROM unnest(v_sim.question_ids) AS q_id
        UNION
        SELECT a.question_id
        FROM public.user_question_attempts a
        WHERE a.simulation_id = p_simulation_id
    ),
    joined AS (
        SELECT
            sq.question_id,
            d.id AS discipline_id,
            d.name AS discipline_name,
            d.code AS discipline_code,
            d.weight,
            a.selected_option,
            COALESCE(a.is_correct, FALSE) AS is_correct
        FROM sim_questions sq
        JOIN public.questions q ON q.id = sq.question_id
        JOIN public.disciplines d ON d.id = q.discipline_id
        LEFT JOIN public.user_question_attempts a
               ON a.simulation_id = p_simulation_id
              AND a.question_id = sq.question_id
              AND a.user_id = auth.uid()
    ),
    by_discipline AS (
        SELECT
            discipline_id,
            discipline_code,
            discipline_name,
            weight,
            COUNT(*) AS total_q,
            COUNT(*) FILTER (WHERE is_correct) AS correct_q,
            COUNT(*) FILTER (WHERE selected_option IS NOT NULL AND NOT is_correct) AS wrong_q,
            COUNT(*) FILTER (WHERE selected_option IS NULL) AS unanswered_q,
            SUM(CASE WHEN is_correct THEN weight ELSE 0 END)::NUMERIC(6,2) AS earned_points,
            SUM(weight)::NUMERIC(6,2) AS max_points
        FROM joined
        GROUP BY discipline_id, discipline_code, discipline_name, weight
    )
    SELECT
        COALESCE(SUM(total_q), 0),
        COALESCE(SUM(correct_q), 0),
        COALESCE(SUM(wrong_q), 0),
        COALESCE(SUM(unanswered_q), 0),
        COALESCE(SUM(earned_points), 0),
        COALESCE(SUM(max_points), 0),
        COALESCE(
            jsonb_agg(
                jsonb_build_object(
                    'discipline_id', discipline_id,
                    'discipline_code', discipline_code,
                    'discipline_name', discipline_name,
                    'weight', weight,
                    'total_questions', total_q,
                    'correct_count', correct_q,
                    'wrong_count', wrong_q,
                    'unanswered_count', unanswered_q,
                    'earned_points', earned_points,
                    'max_points', max_points,
                    'accuracy_percentage', CASE WHEN total_q > 0 THEN ROUND((correct_q::NUMERIC / total_q) * 100, 2) ELSE 0 END
                )
                ORDER BY weight DESC, discipline_name ASC
            ),
            '[]'::jsonb
        )
      INTO v_total, v_correct, v_wrong, v_unanswered, v_weighted_score, v_max_weighted, v_breakdown
      FROM by_discipline;

    IF v_total > 0 THEN
        v_accuracy := ROUND((v_correct::NUMERIC / v_total) * 100, 2);
    END IF;

    UPDATE public.simulations
       SET status = 'completed',
           total_questions = v_total,
           correct_count = v_correct,
           wrong_count = v_wrong,
           unanswered_count = v_unanswered,
           weighted_score = v_weighted_score,
           max_weighted_score = v_max_weighted,
           accuracy_percentage = v_accuracy,
           discipline_breakdown = v_breakdown,
           time_spent_seconds = COALESCE(p_time_spent_seconds, time_spent_seconds),
           completed_at = COALESCE(completed_at, NOW())
     WHERE id = p_simulation_id
       AND user_id = auth.uid()
    RETURNING * INTO v_sim;

    RETURN v_sim;
END;
$$;

-- ============================================================================
-- 12. VIEWS DE ANALYTICS PARA O DASHBOARD DE DESEMPENHO PONDERADO
-- Usando security_invoker = true para respeitar rigorosamente o RLS do usuário
-- ============================================================================

-- 12.1 Desempenho e Nota Projetada por Disciplina (escala oficial de 0 a 100 pontos)
CREATE OR REPLACE VIEW public.v_user_discipline_performance
WITH (security_invoker = true) AS
WITH user_attempts AS (
    SELECT
        a.user_id,
        q.discipline_id,
        COUNT(*) AS total_attempts,
        COUNT(*) FILTER (WHERE a.is_correct) AS correct_attempts,
        COUNT(DISTINCT a.question_id) AS unique_questions_answered,
        MAX(a.answered_at) AS last_activity_at
    FROM public.user_question_attempts a
    JOIN public.questions q ON q.id = a.question_id
    WHERE a.user_id = auth.uid()
    GROUP BY a.user_id, q.discipline_id
),
topic_stats AS (
    SELECT
        t.discipline_id,
        COUNT(*) AS total_topics,
        COUNT(up.id) FILTER (WHERE up.is_read = TRUE OR up.status IN ('reviewed', 'mastered')) AS studied_topics
    FROM public.topics t
    LEFT JOIN public.user_progress up
           ON up.topic_id = t.id
          AND up.user_id = auth.uid()
    GROUP BY t.discipline_id
)
SELECT
    d.id AS discipline_id,
    d.code,
    d.slug,
    d.name,
    d.question_count,
    d.weight,
    d.max_points,
    d.is_high_weight,
    d.color_hex,
    d.display_order,
    COALESCE(ts.total_topics, 0) AS total_topics,
    COALESCE(ts.studied_topics, 0) AS studied_topics,
    COALESCE(ua.total_attempts, 0) AS total_attempts,
    COALESCE(ua.correct_attempts, 0) AS correct_attempts,
    COALESCE(ua.unique_questions_answered, 0) AS unique_questions_answered,
    CASE
        WHEN COALESCE(ua.total_attempts, 0) > 0
        THEN ROUND((ua.correct_attempts::NUMERIC / ua.total_attempts) * 100, 2)
        ELSE 0::NUMERIC(5,2)
    END AS accuracy_percentage,
    -- Projeção ponderada na escala oficial da prova UFMS (soma máxima = 100 pontos)
    CASE
        WHEN COALESCE(ua.total_attempts, 0) > 0
        THEN ROUND((ua.correct_attempts::NUMERIC / ua.total_attempts) * d.max_points, 2)
        ELSE 0::NUMERIC(6,2)
    END AS projected_points,
    ua.last_activity_at
FROM public.disciplines d
LEFT JOIN user_attempts ua ON ua.discipline_id = d.id
LEFT JOIN topic_stats ts ON ts.discipline_id = d.id
ORDER BY d.display_order ASC;

-- 12.2 Alertas de Tópicos com Menor Rendimento (Priorizado por Peso 2 e Baixa Acurácia)
CREATE OR REPLACE VIEW public.v_user_topic_performance
WITH (security_invoker = true) AS
SELECT
    t.id AS topic_id,
    t.code AS topic_code,
    t.title AS topic_title,
    t.importance_level,
    d.id AS discipline_id,
    d.name AS discipline_name,
    d.weight AS discipline_weight,
    COALESCE(up.status, 'not_started') AS study_status,
    COALESCE(up.is_read, FALSE) AS is_read,
    COUNT(a.id) AS total_attempts,
    COUNT(a.id) FILTER (WHERE a.is_correct) AS correct_attempts,
    CASE
        WHEN COUNT(a.id) > 0
        THEN ROUND((COUNT(a.id) FILTER (WHERE a.is_correct)::NUMERIC / COUNT(a.id)) * 100, 2)
        ELSE NULL
    END AS accuracy_percentage,
    (
        SELECT COUNT(*)
        FROM public.error_notebook en
        JOIN public.questions eq ON eq.id = en.question_id
        WHERE en.user_id = auth.uid()
          AND en.status = 'active'
          AND eq.topic_id = t.id
    ) AS active_errors_count,
    CASE
        WHEN COUNT(a.id) >= 3 AND (COUNT(a.id) FILTER (WHERE a.is_correct)::NUMERIC / COUNT(a.id)) < 0.60
            THEN 'critical'
        WHEN COUNT(a.id) >= 1 AND (COUNT(a.id) FILTER (WHERE a.is_correct)::NUMERIC / COUNT(a.id)) < 0.75
            THEN 'attention'
        WHEN COUNT(a.id) = 0 AND d.weight >= 2
            THEN 'not_practiced_high_weight'
        ELSE 'healthy'
    END AS performance_alert
FROM public.topics t
JOIN public.disciplines d ON d.id = t.discipline_id
LEFT JOIN public.user_progress up
       ON up.topic_id = t.id
      AND up.user_id = auth.uid()
LEFT JOIN public.questions q ON q.topic_id = t.id
LEFT JOIN public.user_question_attempts a
       ON a.question_id = q.id
      AND a.user_id = auth.uid()
GROUP BY t.id, t.code, t.title, t.importance_level, d.id, d.name, d.weight, up.status, up.is_read;

-- ============================================================================
-- 13. ROW LEVEL SECURITY (RLS) — PRIVACIDADE E SEGURANÇA
-- ============================================================================

-- Habilitar RLS em TODAS as tabelas
ALTER TABLE public.disciplines ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.topics ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.summaries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.simulations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_question_attempts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.error_notebook ENABLE ROW LEVEL SECURITY;

-- ----------------------------------------------------------------------------
-- 13.1 Tabelas de Conteúdo Curado (Somente leitura para usuários autenticados)
-- Escrita/manutenção ocorre apenas via service_role / migrations / SQL Editor
-- ----------------------------------------------------------------------------
CREATE POLICY "Authenticated users can read disciplines"
    ON public.disciplines FOR SELECT
    TO authenticated
    USING (true);

CREATE POLICY "Authenticated users can read topics"
    ON public.topics FOR SELECT
    TO authenticated
    USING (true);

CREATE POLICY "Authenticated users can read summaries"
    ON public.summaries FOR SELECT
    TO authenticated
    USING (true);

CREATE POLICY "Authenticated users can read active questions"
    ON public.questions FOR SELECT
    TO authenticated
    USING (is_active = TRUE);

-- ----------------------------------------------------------------------------
-- 13.2 user_progress (Isolamento estrito por usuário)
-- ----------------------------------------------------------------------------
CREATE POLICY "Users can view own progress"
    ON public.user_progress FOR SELECT
    TO authenticated
    USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own progress"
    ON public.user_progress FOR INSERT
    TO authenticated
    WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own progress"
    ON public.user_progress FOR UPDATE
    TO authenticated
    USING (auth.uid() = user_id)
    WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own progress"
    ON public.user_progress FOR DELETE
    TO authenticated
    USING (auth.uid() = user_id);

-- ----------------------------------------------------------------------------
-- 13.3 simulations (Isolamento estrito por usuário)
-- ----------------------------------------------------------------------------
CREATE POLICY "Users can view own simulations"
    ON public.simulations FOR SELECT
    TO authenticated
    USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own simulations"
    ON public.simulations FOR INSERT
    TO authenticated
    WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own simulations"
    ON public.simulations FOR UPDATE
    TO authenticated
    USING (auth.uid() = user_id)
    WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own simulations"
    ON public.simulations FOR DELETE
    TO authenticated
    USING (auth.uid() = user_id);

-- ----------------------------------------------------------------------------
-- 13.4 user_question_attempts (Isolamento estrito + validação de posse do simulado)
-- ----------------------------------------------------------------------------
CREATE POLICY "Users can view own question attempts"
    ON public.user_question_attempts FOR SELECT
    TO authenticated
    USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own question attempts"
    ON public.user_question_attempts FOR INSERT
    TO authenticated
    WITH CHECK (
        auth.uid() = user_id
        AND (
            simulation_id IS NULL
            OR EXISTS (
                SELECT 1 FROM public.simulations s
                WHERE s.id = simulation_id AND s.user_id = auth.uid()
            )
        )
    );

CREATE POLICY "Users can update own question attempts"
    ON public.user_question_attempts FOR UPDATE
    TO authenticated
    USING (auth.uid() = user_id)
    WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own question attempts"
    ON public.user_question_attempts FOR DELETE
    TO authenticated
    USING (auth.uid() = user_id);

-- ----------------------------------------------------------------------------
-- 13.5 error_notebook (Isolamento estrito por usuário)
-- ----------------------------------------------------------------------------
CREATE POLICY "Users can view own error notebook"
    ON public.error_notebook FOR SELECT
    TO authenticated
    USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own error notebook"
    ON public.error_notebook FOR INSERT
    TO authenticated
    WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own error notebook"
    ON public.error_notebook FOR UPDATE
    TO authenticated
    USING (auth.uid() = user_id)
    WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own error notebook"
    ON public.error_notebook FOR DELETE
    TO authenticated
    USING (auth.uid() = user_id);
