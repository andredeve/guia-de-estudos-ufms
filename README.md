# Plataforma de Estudo & Simulados — TAE UFMS 2026 (Cargo 503)

Guia de Estudo Pessoal e Plataforma de Simulados focada no **Concurso Público TAE UFMS 2026 — Cargo 503: Analista de Tecnologia da Informação / Gestão de Projetos de Software (Campo Grande - 40h)**.

## Matriz Oficial da Prova (60 questões | 100 pontos)

| Disciplina | Questões | Peso | Pontos |
| :--- | :---: | :---: | :---: |
| **Conhecimentos Específicos** | 20 | 2 | **40 pts** |
| **Legislação** | 10 | 2 | **20 pts** |
| **Raciocínio Lógico** | 10 | 2 | **20 pts** |
| Língua Portuguesa | 15 | 1 | 15 pts |
| Língua Inglesa | 5 | 1 | 5 pts |

## Configuração do Supabase

1. Acesse o **SQL Editor** do seu projeto Supabase.
2. Execute primeiro `supabase/migrations/20260101000000_initial_schema.sql` (tabelas, triggers, RPC `finalize_simulation`, views ponderadas e políticas RLS).
3. Execute `supabase/migrations/20260102000000_edital_checklist.sql` (sincronização em nuvem do Checklist do Edital).
4. Execute `supabase/seed.sql` (disciplinas, árvore inicial de tópicos, resumos e questões iniciais).
5. *(Opcional — recomendado para Simulados e Caderno de Erros)* Para popular os **87 tópicos oficiais**, **87 resumos/revisões** e **261 questões comentadas A–E** no Supabase:
   - **Pelo SQL Editor web (recomendado):** execute os arquivos menores (`< 180 KB` cada) em `supabase/seed_edital_parts/` (`02_` até `10_`). Cada arquivo `02`–`10` já é **100% autocontido e idempotente** (cria/atualiza as próprias disciplinas, macrotópicos, subtópicos, resumos e questões, podendo ser rodado em qualquer ordem sem erro de chave estrangeira). O `01_topicos.sql` fica opcional caso queira criar apenas a árvore de tópicos antes.
   - **Via `psql` / CLI:** você pode usar o arquivo único `supabase/seed_edital_completo.sql`.
   - O **Checklist do Edital** já funciona de imediato no app via carregamento local sob demanda; ao aplicar os SQLs, as questões respondidas no checklist passam também a sincronizar com o Dashboard e o Caderno de Erros.

> Para regerar os SQLs (`seed_edital_completo.sql` e `seed_edital_parts/*.sql`) após editar algum arquivo em `src/data/editalContent/`, execute `node scripts/generate-edital-sql.mjs`.
6. *(Opcional — Provas Anteriores Oficiais FAPEC no Supabase)* A aba **Provas FAPEC** já funciona no app sem SQL (`60q` UFMS 2022 + `50q` UFGD 2025). Para incluir também as questões válidas nos **Simulados UFMS** e **Caderno de Erros** em nuvem, execute os arquivos autocontidos em `supabase/seed_provas_fapec/`:
   - `01_ufms_2022_basicas_q01_a_q30.sql` e `02_ufms_2022_rlm_e_especificas_q31_a_q60.sql` *(UFMS 2022 — Gestão de Projetos, 59 válidas; Q31 anulada)*
   - `03_ufgd_2025_portugues_e_legislacao.sql` *(UFGD 2025 — Português e Legislação)*
   - `04_ufgd_2025_especificas_infra_opcional.sql` *(opcional: só rode se quiser incluir Infra/Redes/Datacenter nos simulados)*
   - Para regerar: `node scripts/generate-past-exams-sql.mjs`.

## Execução Local

```bash
npm install
npm run dev
```

Variáveis no `.env.local`:

```env
VITE_SUPABASE_URL=https://SEU-PROJETO.supabase.co
VITE_SUPABASE_ANON_KEY=sb_publishable_SUA_CHAVE
```

## Deploy no Netlify

O projeto já possui `netlify.toml` configurado com `npm run build`, diretório `dist` e fallback SPA (`/* -> /index.html`).

No painel do Netlify, configure em **Site configuration → Environment variables**:
- `VITE_SUPABASE_URL` (URL base do projeto Supabase, sem `/rest/v1/`)
- `VITE_SUPABASE_ANON_KEY` (Publishable key ou anon key)
