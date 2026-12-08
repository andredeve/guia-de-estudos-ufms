-- ============================================================================
-- Parte 08/10: RLM — Raciocínio Lógico Completo (13 itens)
-- Conteúdo: 3 grupo(s) + 13 tópico(s)/resumo(s) + 39 questão(ões) A–E
-- Arquivo 100% AUTOCONTIDO e IDEMPOTENTE: pode ser executado em qualquer ordem!
-- ============================================================================

BEGIN;

-- Garante disciplina(s) e tópicos necessários (evita erro de FK 23503)
INSERT INTO public.disciplines (id, slug, code, name, question_count, weight, color_hex, icon_name, display_order)
VALUES
    ('10000000-0000-4000-8000-000000000003', 'raciocinio-logico', 'RLM', 'Raciocínio Lógico', 10, 2.00, '#0891B2', 'BrainCircuit', 3)
ON CONFLICT DO NOTHING;

INSERT INTO public.topics (id, discipline_id, parent_topic_id, code, slug, title, description, importance_level, estimated_minutes, display_order)
VALUES
    ('51000000-0000-4000-8000-000003010000', (SELECT id FROM public.disciplines WHERE code = 'RLM' LIMIT 1), NULL, 'ED-RLM-G01', 'edital-rlm-g01-logica-formal-e-argumentacao', 'Lógica Formal e Argumentação', 'Grupo oficial do Edital Verticalizado UFMS 2026 (Cargo 503).', 5, 60, 101),
    ('51000000-0000-4000-8000-000003020000', (SELECT id FROM public.disciplines WHERE code = 'RLM' LIMIT 1), NULL, 'ED-RLM-G02', 'edital-rlm-g02-sequencias-problemas-logicos-e-dedutivos', 'Sequências, Problemas Lógicos e Dedutivos', 'Grupo oficial do Edital Verticalizado UFMS 2026 (Cargo 503).', 5, 60, 102),
    ('51000000-0000-4000-8000-000003030000', (SELECT id FROM public.disciplines WHERE code = 'RLM' LIMIT 1), NULL, 'ED-RLM-G03', 'edital-rlm-g03-contagem-probabilidade-e-matematica-aplicada', 'Contagem, Probabilidade e Matemática Aplicada', 'Grupo oficial do Edital Verticalizado UFMS 2026 (Cargo 503).', 5, 60, 103)
ON CONFLICT (id) DO UPDATE SET
    code = EXCLUDED.code,
    slug = EXCLUDED.slug,
    title = EXCLUDED.title,
    description = EXCLUDED.description,
    importance_level = EXCLUDED.importance_level,
    display_order = EXCLUDED.display_order;

INSERT INTO public.topics (id, discipline_id, parent_topic_id, code, slug, title, description, importance_level, estimated_minutes, display_order)
VALUES
    ('52000000-0000-4000-8000-000003010000', (SELECT id FROM public.disciplines WHERE code = 'RLM' LIMIT 1), '51000000-0000-4000-8000-000003010000', 'ED-RLM-01', 'edital-rlm-01', 'Lógica proposicional: proposições, valores lógicos, sentenças abertas, conectivos lógicos, tabelas-verdade, tautologia, contradição e contingência', 'Item oficial do Edital UFMS 2026 (Lógica Formal e Argumentação).', 5, 12, 1),
    ('52000000-0000-4000-8000-000003020000', (SELECT id FROM public.disciplines WHERE code = 'RLM' LIMIT 1), '51000000-0000-4000-8000-000003010000', 'ED-RLM-02', 'edital-rlm-02', 'Negação de proposições', 'Item oficial do Edital UFMS 2026 (Lógica Formal e Argumentação).', 5, 11, 2),
    ('52000000-0000-4000-8000-000003030000', (SELECT id FROM public.disciplines WHERE code = 'RLM' LIMIT 1), '51000000-0000-4000-8000-000003010000', 'ED-RLM-03', 'edital-rlm-03', 'Equivalências e implicações lógicas', 'Item oficial do Edital UFMS 2026 (Lógica Formal e Argumentação).', 5, 13, 3),
    ('52000000-0000-4000-8000-000003040000', (SELECT id FROM public.disciplines WHERE code = 'RLM' LIMIT 1), '51000000-0000-4000-8000-000003010000', 'ED-RLM-04', 'edital-rlm-04', 'Argumentação lógica: validade de argumentos, inferências e conclusões', 'Item oficial do Edital UFMS 2026 (Lógica Formal e Argumentação).', 5, 12, 4),
    ('52000000-0000-4000-8000-000003050000', (SELECT id FROM public.disciplines WHERE code = 'RLM' LIMIT 1), '51000000-0000-4000-8000-000003010000', 'ED-RLM-05', 'edital-rlm-05', 'Diagramas lógicos e operações com conjuntos', 'Item oficial do Edital UFMS 2026 (Lógica Formal e Argumentação).', 5, 14, 5),
    ('52000000-0000-4000-8000-000003060000', (SELECT id FROM public.disciplines WHERE code = 'RLM' LIMIT 1), '51000000-0000-4000-8000-000003020000', 'ED-RLM-06', 'edital-rlm-06', 'Raciocínio sequencial: sequências numéricas, alfabéticas e figurais', 'Item oficial do Edital UFMS 2026 (Sequências, Problemas Lógicos e Dedutivos).', 5, 12, 1),
    ('52000000-0000-4000-8000-000003070000', (SELECT id FROM public.disciplines WHERE code = 'RLM' LIMIT 1), '51000000-0000-4000-8000-000003020000', 'ED-RLM-07', 'edital-rlm-07', 'Orientação espacial e temporal', 'Item oficial do Edital UFMS 2026 (Sequências, Problemas Lógicos e Dedutivos).', 5, 13, 2),
    ('52000000-0000-4000-8000-000003080000', (SELECT id FROM public.disciplines WHERE code = 'RLM' LIMIT 1), '51000000-0000-4000-8000-000003020000', 'ED-RLM-08', 'edital-rlm-08', 'Resolução de problemas envolvendo relações entre pessoas, objetos, lugares e situações hipotéticas', 'Item oficial do Edital UFMS 2026 (Sequências, Problemas Lógicos e Dedutivos).', 5, 10, 3),
    ('52000000-0000-4000-8000-000003090000', (SELECT id FROM public.disciplines WHERE code = 'RLM' LIMIT 1), '51000000-0000-4000-8000-000003020000', 'ED-RLM-09', 'edital-rlm-09', 'Resolução de problemas lógico-matemáticos e processos dedutivos a partir de hipóteses', 'Item oficial do Edital UFMS 2026 (Sequências, Problemas Lógicos e Dedutivos).', 5, 11, 4),
    ('52000000-0000-4000-8000-000003100000', (SELECT id FROM public.disciplines WHERE code = 'RLM' LIMIT 1), '51000000-0000-4000-8000-000003030000', 'ED-RLM-10', 'edital-rlm-10', 'Princípio fundamental da contagem', 'Item oficial do Edital UFMS 2026 (Contagem, Probabilidade e Matemática Aplicada).', 5, 11, 1),
    ('52000000-0000-4000-8000-000003110000', (SELECT id FROM public.disciplines WHERE code = 'RLM' LIMIT 1), '51000000-0000-4000-8000-000003030000', 'ED-RLM-11', 'edital-rlm-11', 'Análise combinatória: arranjos, permutações e combinações', 'Item oficial do Edital UFMS 2026 (Contagem, Probabilidade e Matemática Aplicada).', 5, 13, 2),
    ('52000000-0000-4000-8000-000003120000', (SELECT id FROM public.disciplines WHERE code = 'RLM' LIMIT 1), '51000000-0000-4000-8000-000003030000', 'ED-RLM-12', 'edital-rlm-12', 'Probabilidade', 'Item oficial do Edital UFMS 2026 (Contagem, Probabilidade e Matemática Aplicada).', 5, 13, 3),
    ('52000000-0000-4000-8000-000003130000', (SELECT id FROM public.disciplines WHERE code = 'RLM' LIMIT 1), '51000000-0000-4000-8000-000003030000', 'ED-RLM-13', 'edital-rlm-13', 'Razões, proporções e porcentagem', 'Item oficial do Edital UFMS 2026 (Contagem, Probabilidade e Matemática Aplicada).', 5, 12, 4)
ON CONFLICT (id) DO UPDATE SET
    parent_topic_id = EXCLUDED.parent_topic_id,
    code = EXCLUDED.code,
    slug = EXCLUDED.slug,
    title = EXCLUDED.title,
    description = EXCLUDED.description,
    importance_level = EXCLUDED.importance_level,
    estimated_minutes = EXCLUDED.estimated_minutes,
    display_order = EXCLUDED.display_order;

-- Resumos (Teoria + Revisão + Pegadinhas + Flashcards + Mapa Mental + Checklist)
INSERT INTO public.summaries (id, topic_id, title, content_markdown, keywords, mind_map_markdown, review_checklist, reading_time_minutes)
VALUES
    ('53000000-0000-4000-8000-000003010000', '52000000-0000-4000-8000-000003010000', 'Lógica proposicional: proposições, valores lógicos, sentenças abertas, conectivos lógicos, tabelas-verdade, tautologia, contradição e contingência', '# Lógica Proposicional: Proposições, Conectivos e Tabelas-Verdade

## 1. Conceito de Proposição e os Três Princípios Fundamentais
Uma **proposição lógica** é toda frase **declarativa fechada** (com verbo e sentido completo) à qual se pode atribuir, de modo inequívoco, um único valor lógico: **Verdadeiro (V)** ou **Falso (F)**.

A lógica clássica (bivalente) apoia-se em três princípios:
- **Identidade:** toda proposição é idêntica a si mesma (se **p** é verdadeira, então **p** é verdadeira).
- **Não contradição:** uma proposição não pode ser simultaneamente verdadeira e falsa.
- **Terceiro excluído:** uma proposição é verdadeira **ou** falsa, não existindo terceiro valor lógico.

### O que NÃO é proposição?
- **Frases interrogativas:** *"O sistema está no ar?"*
- **Frases exclamativas:** *"Que código excelente!"*
- **Frases imperativas (ordens/pedidos):** *"Reinicie o servidor."*
- **Frases optativas (desejos):** *"Tomara que a entrega atrase menos."*
- **Frases sem verbo:** *"O edital da UFMS 2026."*
- **Sentenças abertas (variável livre sem quantificador):** *"x + 4 = 10"* ou *"Ele foi aprovado."* (Tornam-se proposições ao substituir a variável por um valor ou usar um quantificador como ∀ ou ∃.)
- **Paradoxos (autorreferentes):** *"Esta frase é falsa."*

## 2. Conectivos Lógicos e Tabela-Verdade Completa
Para uma proposição composta com **n** proposições simples **distintas**, o número total de linhas da tabela-verdade é **2ⁿ** (ex.: 3 letras distintas → 2³ = 8 linhas; 4 letras distintas → 2⁴ = 16 linhas).

| p | q | ¬p (Negação) | p ∧ q (e) | p ∨ q (ou) | p ⊻ q (ou... ou) | p → q (se... então) | p ↔ q (se e somente se) |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| V | V | F | V | V | F | V | V |
| V | F | F | F | V | V | **F** | F |
| F | V | V | F | V | V | V | F |
| F | F | V | F | **F** | F | V | V |

**Resumo mnemônico para memorizar em 10 segundos:**
- **Conjunção (p ∧ q):** só é **V** quando **todas** forem V.
- **Disjunção inclusiva (p ∨ q):** só é **F** quando **todas** forem F.
- **Disjunção exclusiva (p ⊻ q):** é **V** quando os valores são **diferentes** (F quando iguais).
- **Condicional (p → q):** só é **F** no caso **V → F** (*regra da Vera Fischer*).
- **Bicondicional (p ↔ q):** é **V** quando os valores são **iguais** (F quando diferentes).

## 3. Tautologia, Contradição e Contingência
- **Tautologia:** coluna final da tabela-verdade é **sempre V** (ex.: p ∨ ¬p).
- **Contradição:** coluna final é **sempre F** (ex.: p ∧ ¬p).
- **Contingência (indeterminação):** coluna final mistura **V e F** (ex.: p → q).

> **Atenção de Prova (FAPEC):** Uma proposição **falsa** (ex.: *"Campo Grande é a capital de Goiás"*) **continua sendo proposição lógica**! Além disso, no cálculo de **2ⁿ**, conte apenas as proposições simples **distintas**, nunca as repetições da mesma letra nem as negações (¬p não gera nova letra).

---

## Revisão Relâmpago (Em 1 Minuto)
- **Proposição:** frase declarativa fechada com verbo e valor lógico único (V ou F) — frase falsa É proposição.
- **Três princípios:** Identidade (p ≡ p), Não contradição (nunca V e F juntos) e Terceiro excluído (só V ou F).
- **Fórmula de linhas:** 2ⁿ, onde n é a quantidade de proposições simples **distintas**.
- **Casos críticos dos conectivos:** ∧ só V em V∧V; ∨ só F em F∨F; → só F em V→F; ⊻ V se diferentes; ↔ V se iguais.
- **Classificação final:** Tautologia (tudo V), Contradição (tudo F) e Contingência (misto de V e F).

## Pegadinhas Clássicas de Prova (FAPEC)
- Confundir proposição **falsa** com "não proposição": *"2 + 2 = 9"* é proposição lógica (valor F).
- Contar letras repetidas ou negações no expoente de 2ⁿ: em (p → q) ∧ (¬p ∨ r), há apenas n = 3 letras distintas (2³ = 8 linhas).
- Tratar sentença aberta (*"x > 5"* ou *"Ele é analista"*) como proposição antes de quantificar ou atribuir valor à variável.
- Esquecer que **p → q** é **Verdadeira** sempre que o antecedente **p** for Falso (F → V = V e F → F = V).

## Flashcards de Fixação
1. **Qual é a diferença entre sentença aberta e proposição lógica?** — A sentença aberta contém variável livre (ex.: "x + 2 = 7" ou "Ele estuda") e não tem valor lógico definido; a proposição é fechada e admite exatamente V ou F.
2. **Em qual único caso a condicional (p → q) resulta em Falso?** — Apenas quando o antecedente p é Verdadeiro (V) e o consequente q é Falso (F) — mnemônico "Vera Fischer é Falsa".
3. **Compare os casos verdadeiros de p ⊻ q (disjunção exclusiva) e p ↔ q (bicondicional).** — p ⊻ q é V quando p e q têm valores DIFERENTES (V/F ou F/V). Já p ↔ q é V quando p e q têm valores IGUAIS (V/V ou F/F).
4. **Quantas linhas tem a tabela-verdade de ((p ∧ ¬q) → (r ∨ p)) ↔ ¬s?** — 16 linhas (2⁴ = 16), pois há 4 proposições simples distintas: p, q, r e s (repetições e negações não aumentam n).', ARRAY['Proposição lógica', 'Sentença aberta', 'Conectivos lógicos', 'Tabela-verdade', 'Tautologia', 'Contradição', 'Contingência', 'Princípios lógicos'], '- Lógica Proposicional
  - Proposição
    - Declarativa fechada + verbo
    - Valor lógico único (V ou F)
    - Não são proposições: ? ! ordem desejo sem verbo sentença aberta paradoxo
  - Princípios Clássicos
    - Identidade
    - Não contradição
    - Terceiro excluído
  - Conectivos e Tabela-Verdade (2ⁿ linhas)
    - ¬ (não): inverte o valor
    - ∧ (e): tudo V → V
    - ∨ (ou): tudo F → F
    - ⊻ (ou... ou): diferentes → V
    - → (se... então): V → F é o único F
    - ↔ (sse): iguais → V
  - Classificação da Composta
    - Tautologia: 100% V
    - Contradição: 100% F
    - Contingência: V e F', '[{"id":"rlm-01-c1","label":"Sei diferenciar proposição fechada de sentença aberta, paradoxo e frases interrogativas/imperativas."},{"id":"rlm-01-c2","label":"Domino de cabeça os 3 princípios da lógica clássica (identidade, não contradição e terceiro excluído)."},{"id":"rlm-01-c3","label":"Reconstruo sem hesitar a tabela-verdade completa dos 6 conectivos (¬, ∧, ∨, ⊻, →, ↔)."},{"id":"rlm-01-c4","label":"Consigo calcular 2ⁿ linhas e classificar uma fórmula em tautologia, contradição ou contingência."}]'::jsonb, 12),
    ('53000000-0000-4000-8000-000003020000', '52000000-0000-4000-8000-000003020000', 'Negação de proposições', '# Negação de Proposições Compostas e Quantificadores

Negar uma proposição **P** significa construir outra proposição **¬P** que possua **exatamente o valor lógico oposto** em todas as linhas da tabela-verdade.

## 1. Leis de De Morgan e Negação dos Conectivos
A tabela abaixo reúne todas as fórmulas de negação cobradas em concursos públicos:

| Proposição Original | Negação Lógica (Equivalente) | Mnemônico / Regra Prática |
| :--- | :--- | :--- |
| ¬p | p | Dupla negação cancela (¬(¬p) ≡ p) |
| p ∧ q (e) | **¬p ∨ ¬q** | **De Morgan:** nega tudo e troca **e** por **ou** |
| p ∨ q (ou) | **¬p ∧ ¬q** | **De Morgan:** nega tudo e troca **ou** por **e** |
| p → q (se... então) | **p ∧ ¬q** | **MANÉ:** **MA**ntém a 1ª, troca por **e**, **NE**ga a 2ª |
| p ↔ q (se e somente se) | **p ⊻ q** ou **(p ∧ ¬q) ∨ (q ∧ ¬p)** | Troca **↔** por **ou... ou (⊻)** (ou mantém 1 e nega o outro) |
| p ⊻ q (ou... ou) | **p ↔ q** ou **(p ∧ q) ∨ (¬p ∧ ¬q)** | Troca **⊻** por **se e somente se (↔)** |

**Exemplo de negação encadeada (MANÉ + De Morgan):**
- Original: *"Se p e q, então r."* → (p ∧ q) → r
- Negação: mantém (p ∧ q), coloca **e**, nega r → **p ∧ q ∧ ¬r**.
- Original: *"Se p, então q ou r."* → p → (q ∨ r)
- Negação: p ∧ ¬(q ∨ r) ≡ **p ∧ ¬q ∧ ¬r**.

## 2. Negação de Quantificadores (Proposições Categóricas)
Os quantificadores universais (**∀**: *todo, qualquer, cada, nenhum*) e existenciais (**∃**: *algum, existe um, pelo menos um* — mnemônico **PEA**) negam-se mutuamente:

| Proposição Categórica | Forma Simbólica | Negação Lógica | Exemplo de Negação |
| :--- | :---: | :--- | :--- |
| **Todo** A é B | ∀x (A(x) → B(x)) | **Algum** A **não** é B (**PEA + não**) | *"Todo código é testado"* → *"Pelo menos um código não é testado."* |
| **Nenhum** A é B | ∀x (A(x) → ¬B(x)) | **Algum** A é B (**PEA sem não**) | *"Nenhum bug é crítico"* → *"Existe algum bug crítico."* |
| **Algum** A é B | ∃x (A(x) ∧ B(x)) | **Nenhum** A é B (ou **Todo** A não é B) | *"Algum servidor caiu"* → *"Nenhum servidor caiu."* |
| **Algum** A **não** é B | ∃x (A(x) ∧ ¬B(x)) | **Todo** A é B | *"Algum aluno não entregou"* → *"Todo aluno entregou."* |

**Negação de desigualdades matemáticas:**
- ¬(x = y) ≡ **x ≠ y**
- ¬(x > y) ≡ **x ≤ y** (não esqueça a igualdade!)
- ¬(x < y) ≡ **x ≥ y**

> **Atenção de Prova (FAPEC):** A negação de **"Se p, então q"** **NUNCA** é outro "Se... então"! O erro mais famoso em prova é marcar *"Se ¬p, então ¬q"*. E a negação de **"Todo A é B"** **NUNCA** é *"Nenhum A é B"* — ambas podem ser falsas ao mesmo tempo (são proposições contrárias, não contraditórias).

---

## Revisão Relâmpago (Em 1 Minuto)
- **De Morgan:** ¬(p ∧ q) ≡ ¬p ∨ ¬q e ¬(p ∨ q) ≡ ¬p ∧ ¬q (nega as partes e inverte ∧ ↔ ∨).
- **MANÉ (condicional):** ¬(p → q) ≡ p ∧ ¬q — nunca use "se... então" para negar uma condicional.
- **Bicondicional e XOR são negações mútuas:** ¬(p ↔ q) ≡ p ⊻ q e ¬(p ⊻ q) ≡ p ↔ q.
- **Todo ↔ PEA + não:** negar *"Todo A é B"* é *"Pelo menos um / Existe / Algum A não é B"*.
- **Nenhum ↔ PEA:** negar *"Nenhum A é B"* é *"Algum / Pelo menos um / Existe A que é B"*.

## Pegadinhas Clássicas de Prova (FAPEC)
- Tentar negar **p → q** com **¬p → ¬q** (inversa) ou **¬q → ¬p** (contrapositiva, que é equivalência!).
- Negar **"Todo A é B"** respondendo **"Nenhum A é B"** — basta UM contraexemplo (PEA + não) para falsificar o "Todo".
- Esquecer de aplicar **De Morgan** no consequente ao negar **p → (q ∨ r)**: o correto é **p ∧ ¬q ∧ ¬r**, não p ∧ (¬q ∨ ¬r).
- Negar **"x > 10"** escrevendo **"x < 10"**, esquecendo o caso **x = 10** (correto: **x ≤ 10**).

## Flashcards de Fixação
1. **Como aplicar a regra do MANÉ para negar ¬(p → q)?** — MAntém o antecedente (p), troca o conectivo por E (∧) e NEga o consequente (¬q): ¬(p → q) ≡ p ∧ ¬q.
2. **Qual é a negação lógica de "Estudo RLM se e somente se reviso SQL" (p ↔ q)?** — "Ou estudo RLM ou reviso SQL" (p ⊻ q), também equivalente a (p ∧ ¬q) ∨ (q ∧ ¬p).
3. **Por que "Nenhum A é B" NÃO é a negação de "Todo A é B"?** — Porque se apenas parte dos A for B, ambas são falsas ao mesmo tempo. A negação exige valores sempre opostos: "Algum A não é B".
4. **Qual é a negação de "Não é verdade que a nota é maior ou igual a 6 e o aluno faltou"?** — Atenção à dupla negação: negar "Não é verdade que P" retorna a própria P ("A nota é ≥ 6 e o aluno faltou"). Já negar apenas P gera "A nota é menor que 6 ou o aluno não faltou".', ARRAY['Negação lógica', 'Leis de De Morgan', 'Regra do MANÉ', 'Bicondicional', 'Disjunção exclusiva', 'Quantificadores', 'Regra do PEA'], '- Negação de Proposições
  - Conectivos
    - De Morgan
      - ¬(p ∧ q) ≡ ¬p ∨ ¬q
      - ¬(p ∨ q) ≡ ¬p ∧ ¬q
    - Condicional (MANÉ)
      - ¬(p → q) ≡ p ∧ ¬q
    - Bicondicional e Exclusiva
      - ¬(p ↔ q) ≡ p ⊻ q
      - ¬(p ⊻ q) ≡ p ↔ q
  - Quantificadores
    - Todo A é B ↔ Algum A não é B (PEA + não)
    - Nenhum A é B ↔ Algum A é B (PEA)
  - Sinais Matemáticos
    - ¬(>) ≡ ≤
    - ¬(<) ≡ ≥
    - ¬(=) ≡ ≠', '[{"id":"rlm-02-c1","label":"Aplico as Leis de De Morgan sem esquecer de trocar ∧ por ∨ e ∨ por ∧."},{"id":"rlm-02-c2","label":"Aplico a regra do MANÉ na negação da condicional, inclusive quando há compostos dentro de p ou q."},{"id":"rlm-02-c3","label":"Sei negar a bicondicional (↔ virando ⊻) e a disjunção exclusiva (⊻ virando ↔)."},{"id":"rlm-02-c4","label":"Nego corretamente Todo, Nenhum, Algum e Algum... não usando a regra do PEA."}]'::jsonb, 11),
    ('53000000-0000-4000-8000-000003030000', '52000000-0000-4000-8000-000003030000', 'Equivalências e implicações lógicas', '# Equivalências e Implicações Lógicas

## 1. Equivalência Lógica (⇔ ou ≡) × Implicação Lógica (⇒)
- **Equivalência lógica (P ⇔ Q ou P ≡ Q):** ocorre quando **P** e **Q** têm **tabelas-verdade idênticas**, ou seja, quando **P ↔ Q é uma tautologia**.
- **Implicação lógica (P ⇒ Q):** ocorre quando **Q é verdadeira sempre que P é verdadeira** (nunca acontece P = V e Q = F), ou seja, quando **P → Q é uma tautologia**.
  - Toda equivalência gera implicação nos dois sentidos (P ⇒ Q e Q ⇒ P), mas uma implicação **não** garante equivalência. Ex.: **(p ∧ q) ⇒ (p ∨ q)**, porém não são equivalentes (para p = V, q = F, p ∧ q = F e p ∨ q = V).

## 2. Principais Equivalências da Condicional e Bicondicional

| Nome da Equivalência | Proposição Original | Forma Equivalente | Regra Prática |
| :--- | :---: | :---: | :--- |
| **Contrapositiva** | p → q | **¬q → ¬p** | Inverte e nega ambas (*volta negando*) |
| **Condicional-Disjunção (NEYMAR)** | p → q | **¬p ∨ q** | **NE**ga a 1ª, troca por **ou**, **MA**ntém a 2ª |
| **Disjunção-Condicional** | p ∨ q | **¬p → q** | Nega a 1ª, troca por **se... então**, mantém a 2ª |
| **Bicondicional** | p ↔ q | **(p → q) ∧ (q → p)** | Ida **e** volta |
| **Exportação-Importação** | (p ∧ q) → r | **p → (q → r)** | Desdobra conjunção no antecedente |

**Cuidado com as falsas equivalências de p → q:**
- **Recíproca (q → p):** NÃO é equivalente a p → q!
- **Inversa / Contrária (¬p → ¬q):** NÃO é equivalente a p → q! (Mas é equivalente à recíproca!)

## 3. Propriedades Algébricas (Álgebra Proposicional)
- **Comutativa:** p ∧ q ≡ q ∧ p | p ∨ q ≡ q ∨ p | p ↔ q ≡ q ↔ p | p ⊻ q ≡ q ⊻ p (**→ NÃO é comutativa!**).
- **Associativa:** (p ∧ q) ∧ r ≡ p ∧ (q ∧ r) | (p ∨ q) ∨ r ≡ p ∨ (q ∨ r).
- **Distributiva:** p ∧ (q ∨ r) ≡ (p ∧ q) ∨ (p ∧ r) | p ∨ (q ∧ r) ≡ (p ∨ q) ∧ (p ∨ r).
- **Absorção:** p ∧ (p ∨ q) ≡ **p** | p ∨ (p ∧ q) ≡ **p**.
- **Idempotência:** p ∧ p ≡ p | p ∨ p ≡ p.

## 4. Condição Suficiente × Condição Necessária
Na condicional **p → q** (*"Se p, então q"*):
- **p** (antecedente) é **condição suficiente** para q.
- **q** (consequente) é **condição necessária** para p.
- Outras leituras equivalentes de **p → q**: *"p implica q"*, *"q, se p"*, *"p **somente se** q"*, *"todo p é q"*.
- Já na **bicondicional (p ↔ q)**: p é condição **necessária e suficiente** para q.

> **Atenção de Prova (FAPEC):** Para não confundir *suficiente* e *necessária*, grave o mnemônico **"Se Su / SÓ Ne"**: **Se** puxa a condição **Su**ficiente (vai antes da seta: **p** → q); **SÓ** (*somente se*) puxa a condição **Ne**cessária (vai depois da seta: p → **q**).

---

## Revisão Relâmpago (Em 1 Minuto)
- **Duas equivalências campeãs de p → q:** Contrapositiva (**¬q → ¬p**) e NEYMAR (**¬p ∨ q**).
- **Falsas equivalências:** recíproca (q → p) e inversa (¬p → ¬q) NÃO equivalem a p → q.
- **Equivalência (⇔) × Implicação (⇒):** P ⇔ Q quando P ↔ Q é tautologia; P ⇒ Q quando P → Q é tautologia.
- **Absorção e Distributiva:** p ∧ (p ∨ q) ≡ p; p ∨ (q ∧ r) ≡ (p ∨ q) ∧ (p ∨ r); condicional NÃO é comutativa.
- **Suficiente × Necessária (p → q):** antecedente p é **suficiente**; consequente q é **necessário** (*p somente se q*).

## Pegadinhas Clássicas de Prova (FAPEC)
- Confundir **"p se q"** (que é **q → p**) com **"p somente se q"** (que é **p → q**).
- Achar que a condicional é comutativa e trocar **p → q** por **q → p** (recíproca).
- Misturar **MANÉ** (negação: p ∧ ¬q) com **NEYMAR** (equivalência: ¬p ∨ q) na hora da pressa.
- Trocar a direção de condição necessária e suficiente: em *"Chove → molha a rua"*, chover é suficiente para molhar, e molhar é necessário para que tenha chovido.

## Flashcards de Fixação
1. **Como reescrever "Estudo ou não passo" (p ∨ ¬q) na forma condicional ("Se... então")?** — Pelo NEYMAR invertido: nega a 1ª, troca por → e mantém a 2ª: "Se não estudo, então não passo" (¬p → ¬q). Pela contrapositiva, também equivale a "Se passo, então estudo" (q → p).
2. **Em "Passar na prova é condição necessária para assumir o cargo", qual é a seta correta?** — Assumir o cargo → Passar na prova (a condição necessária fica sempre na ponta da seta, no consequente).
3. **Qual é a simplificação de p ∨ (p ∧ q) e p ∧ (p ∨ q)?** — Ambas simplificam para p, pela Lei da Absorção.
4. **Dê um exemplo de implicação lógica (P ⇒ Q) que NÃO seja equivalência lógica (P ⇔ Q).** — (p ∧ q) ⇒ p (ou (p ∧ q) ⇒ (p ∨ q)). Sempre que p ∧ q é V, p é V; porém p = V com q = F torna p ∧ q = F, logo não são equivalentes.', ARRAY['Equivalência lógica', 'Contrapositiva', 'Regra do NEYMAR', 'Implicação lógica', 'Condição necessária', 'Condição suficiente', 'Propriedades algébricas'], '- Equivalências e Implicações
  - Diferença Conceitual
    - P ⇔ Q: P ↔ Q é tautologia (mesma tabela)
    - P ⇒ Q: P → Q é tautologia (sem linha V → F)
  - Equivalências de p → q
    - Contrapositiva: ¬q → ¬p (inverte e nega)
    - NEYMAR: ¬p ∨ q (nega 1ª, OU, mantém 2ª)
    - Bicondicional: (p → q) ∧ (q → p)
  - Álgebra Proposicional
    - Comutativa (∧, ∨, ↔, ⊻ — NÃO vale para →)
    - Associativa (∧, ∨)
    - Distributiva: p ∨ (q ∧ r) ≡ (p ∨ q) ∧ (p ∨ r)
    - Absorção: p ∧ (p ∨ q) ≡ p
  - Condições em p → q
    - p = suficiente ("se p")
    - q = necessária ("somente se q")', '[{"id":"rlm-03-c1","label":"Transformo p → q rapidamente em ¬q → ¬p (contrapositiva) e em ¬p ∨ q (NEYMAR), e faço o caminho inverso."},{"id":"rlm-03-c2","label":"Identifico se uma frase usa \"se\", \"somente se\", \"condição suficiente\" ou \"condição necessária\" sem inverter a seta."},{"id":"rlm-03-c3","label":"Reconheço as leis comutativa, associativa, distributiva e de absorção."},{"id":"rlm-03-c4","label":"Sei explicar a diferença entre equivalência lógica (⇔) e implicação lógica (⇒)."}]'::jsonb, 13),
    ('53000000-0000-4000-8000-000003040000', '52000000-0000-4000-8000-000003040000', 'Argumentação lógica: validade de argumentos, inferências e conclusões', '# Argumentação Lógica: Validade, Regras de Inferência e Falácias

## 1. Argumento Válido × Verdadeiro (Sólido)
Um **argumento** é um conjunto de proposições chamado **premissas** (P₁, P₂, ..., Pₖ) do qual se pretende extrair uma **conclusão** (C).

- **Validade (forma lógica):** um argumento é **válido** quando é **impossível** que todas as premissas sejam verdadeiras e a conclusão seja falsa (ou seja, (P₁ ∧ P₂ ∧ ... ∧ Pₖ) → C é uma tautologia).
- **Verdade é propriedade de proposições; validade é propriedade de argumentos!**
  - Um argumento válido **pode** ter premissas falsas e conclusão falsa (ex.: *Todo gato é ave; toda ave nada; logo, todo gato nada* — **válido!**).
  - Um argumento **inválido** pode ter todas as proposições verdadeiras na vida real.
  - Quando o argumento é **válido E possui todas as premissas verdadeiras**, chama-se **sólido** (ou bem-fundado) — e sua conclusão será obrigatoriamente verdadeira.

## 2. Método Prático de Teste (Redução ao Absurdo / Contraexemplo)
1. **Assuma todas as premissas como V** (comece pelas proposições simples ou conjunções, que fixam valores imediatamente).
2. Propague os valores para as demais premissas.
3. Para testar uma conclusão candidata **C**, tente fazê-la **F** mantendo todas as premissas **V**:
   - Se gerar **contradição** (impossível), o argumento é **VÁLIDO**.
   - Se encontrar ao menos **uma linha** com todas as premissas **V** e **C = F**, o argumento é **INVÁLIDO**.

## 3. Regras de Inferência Válidas × Falácias Clássicas

| Estrutura | Premissas | Conclusão | Classificação |
| :--- | :---: | :---: | :--- |
| **Modus Ponens (MP)** | p → q ; p | **q** | **VÁLIDA** |
| **Modus Tollens (MT)** | p → q ; ¬q | **¬p** | **VÁLIDA** |
| **Silogismo Hipotético (SH)** | p → q ; q → r | **p → r** | **VÁLIDA** |
| **Silogismo Disjuntivo (SD)** | p ∨ q ; ¬p | **q** | **VÁLIDA** |
| **Adição / Simplificação** | p  /  (p ∧ q) | **p ∨ q**  /  **p** | **VÁLIDA** |
| **Afirmação do Consequente** | p → q ; q | p | **FALÁCIA (inválida!)** |
| **Negação do Antecedente** | p → q ; ¬p | ¬q | **FALÁCIA (inválida!)** |

**Contraexemplo universal das duas falácias:** atribua **p = F** e **q = V**!
- Na afirmação do consequente: p → q = (F → V) = **V**; q = **V**; mas C = p = **F**.
- Na negação do antecedente: p → q = (F → V) = **V**; ¬p = **V**; mas C = ¬q = **F**.

> **Atenção de Prova (FAPEC):** Na condicional **p → q** verdadeira, **p = F** *não* força q = F, e **q = V** *não* força p = V! Só há dedução forçada em dois caminhos: **afirmar o antecedente (p = V ⇒ q = V)** ou **negar o consequente (q = F ⇒ p = F)**.

---

## Revisão Relâmpago (Em 1 Minuto)
- **Validade ≠ Verdade:** validade depende só da **forma**; nunca pode ocorrer todas as premissas **V** com conclusão **F**.
- **Estratégia de prova:** comece pelas premissas simples (ou ligadas por **e**) e force todas as premissas a serem **V**.
- **4 regras essenciais:** Modus Ponens (p → q, p ⊢ q), Modus Tollens (p → q, ¬q ⊢ ¬p), SH (p → q, q → r ⊢ p → r) e SD (p ∨ q, ¬p ⊢ q).
- **2 falácias campeãs:** afirmação do consequente (p → q, q ⊢ p) e negação do antecedente (p → q, ¬p ⊢ ¬q).
- **Teste do contraexemplo:** se existir uma única valoração com Premissas = V e Conclusão = F, o argumento é inválido.

## Pegadinhas Clássicas de Prova (FAPEC)
- Julgar um argumento como "inválido" só porque as premissas são absurdas ou falsas na realidade fática.
- Cair na **afirmação do consequente**: saber que *"Se chove, a rua molha"* e *"A rua molhou"* NÃO permite concluir que choveu.
- Cair na **negação do antecedente**: saber que *"Se chove, a rua molha"* e *"Não choveu"* NÃO permite concluir que a rua está seca.
- Perder o sinal em **Modus Tollens** quando há negações nas premissas (ex.: ¬p → q com ¬q conclui **p**, não ¬p).

## Flashcards de Fixação
1. **Um argumento com todas as premissas falsas pode ser válido?** — Sim! A validade analisa a estrutura lógica: se as premissas falsas fossem verdadeiras, a conclusão seria obrigatória (ex.: "Todo cão é peixe; todo peixe voa; logo, todo cão voa").
2. **Qual é a diferença entre Modus Ponens e Modus Tollens?** — Em p → q: Modus Ponens afirma o antecedente (p) e conclui o consequente (q). Modus Tollens nega o consequente (¬q) e conclui a negação do antecedente (¬p).
3. **Qual contraexemplo derruba a falácia da afirmação do consequente (p → q ; q ⊢ p)?** — p = F e q = V. Com essa atribuição, p → q = (F → V) = V, q = V, porém a conclusão p é F.
4. **Das premissas "Estudo ou trabalho" (e ∨ t) e "Não trabalho" (¬t), o que se conclui e por qual regra?** — Conclui-se "Estudo" (e), pela regra do Silogismo Disjuntivo.', ARRAY['Argumento válido', 'Solidez', 'Modus Ponens', 'Modus Tollens', 'Silogismo Hipotético', 'Silogismo Disjuntivo', 'Falácias formais'], '- Argumentação Lógica
  - Conceitos-Chave
    - Válido: impossível (Premissas = V e C = F)
    - Sólido: válido + premissas verdadeiras
    - Inválido (sofisma/falácia): existe contraexemplo
  - Regras de Inferência Válidas
    - Modus Ponens: p → q, p ⊢ q
    - Modus Tollens: p → q, ¬q ⊢ ¬p
    - Silogismo Hipotético: p → q, q → r ⊢ p → r
    - Silogismo Disjuntivo: p ∨ q, ¬p ⊢ q
  - Falácias Formais
    - Afirmação do consequente: p → q, q ⊢ p
    - Negação do antecedente: p → q, ¬p ⊢ ¬q
    - Contraexemplo padrão: p = F, q = V', '[{"id":"rlm-04-c1","label":"Sei distinguir argumento válido, inválido e sólido (bem-fundado)."},{"id":"rlm-04-c2","label":"Resolvo cadeias de 4 ou 5 premissas assumindo-as verdadeiras a partir da premissa simples."},{"id":"rlm-04-c3","label":"Reconheço Modus Ponens, Modus Tollens, Silogismo Hipotético e Silogismo Disjuntivo mesmo com letras negadas."},{"id":"rlm-04-c4","label":"Identifico imediatamente as falácias de afirmação do consequente e negação do antecedente com contraexemplo."}]'::jsonb, 12),
    ('53000000-0000-4000-8000-000003050000', '52000000-0000-4000-8000-000003050000', 'Diagramas lógicos e operações com conjuntos', '# Diagramas Lógicos e Operações com Conjuntos

## 1. Diagramas de Euler-Venn (Proposições Categóricas)
Os diagramas traduzem proposições com quantificadores para relações geométricas entre conjuntos:

| Proposição | Relação de Conjuntos | Representação Visual / Significado | Atenção na Prova! |
| :--- | :---: | :--- | :--- |
| **Todo A é B** | **A ⊂ B** | Círculo A totalmente dentro de B (ou A = B) | **Não** implica que todo B é A! |
| **Algum A é B** | **A ∩ B ≠ ∅** | Existe ao menos **um** elemento em comum | Pode incluir o caso A ⊂ B ou B ⊂ A! |
| **Nenhum A é B** | **A ∩ B = ∅** | Círculos disjuntos (sem sobreposição) | É simétrica: *Nenhum B é A*. |
| **Algum A não é B** | **A − B ≠ ∅** | Existe ao menos um elemento em A fora de B | **Não** garante que exista A dentro de B! |

**Dica de ouro:** em silogismos, desenhe **mais de uma configuração possível** (tente "quebrar" cada alternativa). Só é conclusão necessária aquilo que vale em **todos** os desenhos compatíveis com as premissas.

## 2. Operações Fundamentais com Conjuntos
Sejam A e B subconjuntos de um conjunto universo **U**:
- **União (A ∪ B):** elementos que pertencem a A **ou** a B (ou a ambos).
- **Interseção (A ∩ B):** elementos que pertencem a A **e** a B simultaneamente.
- **Diferença (A − B):** elementos que pertencem **apenas** a A (estão em A e **não** estão em B). Atenção: A − B ≠ B − A.
- **Complementar (Aᶜ ou Ā = U − A):** elementos do universo U que **não** pertencem a A.
- **Subconjuntos (conjunto das partes):** um conjunto com **k** elementos possui **2ᵏ** subconjuntos (incluindo ∅ e ele mesmo).

## 3. Princípio da Inclusão-Exclusão (Cardinalidade)
Para evitar contar interseções duas (ou três) vezes:

- **2 conjuntos:**
  **n(A ∪ B) = n(A) + n(B) − n(A ∩ B)**
  Lembre-se do universo: **n(U) = n(A ∪ B) + n(nenhum)**

- **3 conjuntos:**
  **n(A ∪ B ∪ C) = n(A) + n(B) + n(C) − n(A ∩ B) − n(A ∩ C) − n(B ∩ C) + n(A ∩ B ∩ C)**

**Método do preenchimento (de dentro para fora):**
1. Comece sempre pela interseção central **x = n(A ∩ B ∩ C)**.
2. Nas interseções duplas exclusivas ("só A e B"), **subtraia x**: n(A ∩ B) − x.
3. Nas regiões exclusivas ("só A"), subtraia as três interseções que invadem A.
4. Some todas as 7 regiões disjuntas + "nenhum" e iguale ao total **n(U)**.

> **Atenção de Prova (FAPEC):** Leia com lupa a diferença entre **"A e B"** (inclui quem também está em C → **n(A ∩ B)**) e **"apenas A e B"** (exclui C → **n(A ∩ B) − x**). Para somar quem pertence a **exatamente dois** de 3 conjuntos, use: **[n(A ∩ B) + n(A ∩ C) + n(B ∩ C)] − 3·x**!

---

## Revisão Relâmpago (Em 1 Minuto)
- **Todo A é B (A ⊂ B):** todo elemento de A está em B, mas pode haver B fora de A (não inverta!).
- **Algum A é B (A ∩ B ≠ ∅):** significa *pelo menos um* — em lógica, "Todo A é B" (com A ≠ ∅) não contraria "Algum A é B".
- **Inclusão-exclusão (2 conj.):** n(A ∪ B) = n(A) + n(B) − n(A ∩ B); desconte "nenhum" de n(U) antes!
- **Inclusão-exclusão (3 conj.):** soma individuais − soma duplas + tripla (alternância de sinais + − +).
- **Exatamente 2 de 3 conjuntos:** subtraia **3×** a interseção tripla da soma das três interseções duplas.

## Pegadinhas Clássicas de Prova (FAPEC)
- Esquecer de subtrair os elementos que não pertencem a **nenhum** conjunto antes de igualar à união.
- Parar o cálculo na interseção **n(A ∩ B)** quando a questão pede **apenas A** (n(A) − n(A ∩ B)).
- No problema de 3 conjuntos, subtrair a interseção tripla **x** apenas uma vez ao buscar **exatamente dois** (deve-se subtrair 3x).
- Concluir de *"Algum A é B"* que *"Algum A não é B"* — logicamente inválido, pois A pode estar totalmente contido em B.

## Flashcards de Fixação
1. **Qual é o número de subconjuntos de um conjunto A com 5 elementos?** — 2⁵ = 32 subconjuntos (incluindo o conjunto vazio ∅ e o próprio conjunto A). Subconjuntos próprios (excluindo A): 31.
2. **Qual a fórmula de inclusão-exclusão para 3 conjuntos A, B e C?** — n(A ∪ B ∪ C) = n(A) + n(B) + n(C) − n(A ∩ B) − n(A ∩ C) − n(B ∩ C) + n(A ∩ B ∩ C).
3. **De "Todo A é B" e "Nenhum B é C", qual relação entre A e C é obrigatória?** — Nenhum A é C (A ∩ C = ∅), pois A está inteiramente dentro de B, que é disjunto de C.
4. **Em 3 conjuntos com interseção tripla x, qual a diferença entre "exatamente 2" e "pelo menos 2"?** — Exatamente 2 = [n(A∩B)+n(A∩C)+n(B∩C)] − 3x. Pelo menos 2 = (exatamente 2) + x = [n(A∩B)+n(A∩C)+n(B∩C)] − 2x.', ARRAY['Diagramas de Euler-Venn', 'Operações com conjuntos', 'Inclusão-exclusão', 'Interseção', 'União', 'Diferença', 'Complementar'], '- Diagramas e Conjuntos
  - Euler-Venn (Categóricas)
    - Todo A é B → A ⊂ B
    - Algum A é B → A ∩ B ≠ ∅
    - Nenhum A é B → A ∩ B = ∅
    - Algum A não é B → A − B ≠ ∅
  - Operações
    - União (∪): "ou"
    - Interseção (∩): "e"
    - Diferença (A − B): "apenas A"
    - Complementar (Aᶜ): U − A
  - Problemas Numéricos
    - 2 conjuntos: n(A)+n(B)−n(A∩B)
    - 3 conjuntos: sempre preencher de dentro para fora
    - Atenção ao "nenhum": n(U) = n(união) + n(nenhum)', '[{"id":"rlm-05-c1","label":"Traduzo Todo, Algum, Nenhum e Algum... não em diagramas de Euler-Venn e testo casos extremos."},{"id":"rlm-05-c2","label":"Sei executar união (∪), interseção (∩), diferença (−) e complementar (Aᶜ) sem erros."},{"id":"rlm-05-c3","label":"Resolvo problemas com 2 conjuntos diferenciando \"A\", \"apenas A\", \"A e B\" e \"nenhum\"."},{"id":"rlm-05-c4","label":"Aplico a fórmula de inclusão-exclusão para 3 conjuntos e calculo \"exatamente um\", \"exatamente dois\" e \"pelo menos dois\"."}]'::jsonb, 14),
    ('53000000-0000-4000-8000-000003060000', '52000000-0000-4000-8000-000003060000', 'Raciocínio sequencial: sequências numéricas, alfabéticas e figurais', '# Raciocínio Sequencial: Sequências Numéricas, Alfabéticas e Figurais

Questões de sequências exigem identificar a **lei de formação** (recursiva ou termo geral) com método, evitando chutes.

## 1. Principais Padrões Numéricos

| Tipo de Sequência | Como Identificar | Exemplo | Próximo Termo |
| :--- | :--- | :--- | :---: |
| **PA (1ª ordem)** | Diferença constante **r**: aₙ = a₁ + (n−1)·r | 4, 9, 14, 19, 24, ... (+5) | **29** |
| **PG** | Razão multiplicativa **q**: aₙ = a₁·qⁿ⁻¹ | 2, 6, 18, 54, ... (×3) | **162** |
| **PA de 2ª ordem** | As diferenças entre termos formam uma PA | 3, 7, 13, 21, 31, ... (+4, +6, +8, +10) | **43** (+12) |
| **PG de diferenças** | As diferenças formam uma PG | 3, 5, 9, 17, ... (+2, +4, +8) | **33** (+16) |
| **Intercalada (alternada)** | Duas sub-sequências (posições ímpares × pares) | **2**, 20, **4**, 17, **6**, 14, ... | **8** |
| **Fibonacci / soma anterior** | Cada termo é soma dos dois anteriores | 1, 1, 2, 3, 5, 8, 13, ... | **21** |
| **Quadrados / Cubos** | n² (1, 4, 9, 16, 25...) ou n³ (1, 8, 27, 64...) | 2, 5, 10, 17, 26, ... (n² + 1) | **37** |
| **Números primos** | Divisíveis apenas por 1 e por si mesmos | 2, 3, 5, 7, 11, 13, 17, ... | **19** |

## 2. Sequências Alfabéticas (Alfabeto Oficial: 26 Letras A–Z)
Desde o Acordo Ortográfico, o alfabeto oficial brasileiro tem **26 letras — incluindo K, W e Y!**

- **1–9:** A(1), B(2), C(3), D(4), E(5), F(6), G(7), H(8), I(9)
- **10–18:** J(10), **K(11)**, L(12), M(13), N(14), O(15), P(16), Q(17), R(18)
- **19–26:** S(19), T(20), U(21), V(22), **W(23)**, X(24), **Y(25)**, Z(26)

**Dica:** se a prova mostrar um pulo como H → L passando por I, J, **K**, confirma-se visualmente o alfabeto de 26 letras.

## 3. Sequências Cíclicas (Resto da Divisão)
Se um bloco de **k** elementos se repete indefinidamente (ex.: A-G-E-T-I-C, k = 6), para encontrar o elemento na posição **N**, divida **N ÷ k** e olhe o **resto r**:
- **r = 1** → 1º elemento do ciclo; **r = 2** → 2º elemento; ...
- **r = 0** (divisão exata!) → **ÚLTIMO (k-ésimo)** elemento do ciclo!

Quando dois ciclos de períodos **k₁** e **k₂** começam juntos na **1ª posição**, o par inicial se repete pela primeira vez na posição **1 + MMC(k₁, k₂)**.

## 4. Sequências Figurais (Texto/Tabela)
Decomponha cada figura em **atributos independentes** e analise um por vez:
- **Número de lados/elementos** (ex.: triângulo 3 → quadrado 4 → pentágono 5 → hexágono 6).
- **Rotação** (45° ou 90°, horário ou anti-horário).
- **Alternância de preenchimento/cor** (vazio → hachurado → cheio → ciclo de 3).

> **Atenção de Prova (FAPEC):** Na divisão **N ÷ k** de sequências cíclicas, **resto zero NUNCA é o primeiro elemento** — é sempre o **último** elemento do ciclo! E confira sempre se o enunciado pede o **próximo** termo ou **dois termos à frente** (ex.: o 8º quando foram dados 6).

---

## Revisão Relâmpago (Em 1 Minuto)
- **Protocolo numérico:** teste primeiro diferenças de 1ª ordem, depois 2ª ordem, depois razões (PG) e, se oscilar, teste **sequência intercalada**.
- **Fórmulas clássicas:** PA aₙ = a₁ + (n−1)·r; PG aₙ = a₁·qⁿ⁻¹; quadrados n² e cubos n³ (± constante).
- **Alfabeto oficial:** 26 letras, **incluindo K(11), W(23) e Y(25)** — sempre anote os índices no rascunho.
- **Sequências cíclicas:** divida posição N pelo período k; **resto 0 = último elemento** do ciclo.
- **Repetição simultânea de dois ciclos:** a partir da posição 1, o próximo encontro ocorre em **1 + MMC(k₁, k₂)**.

## Pegadinhas Clássicas de Prova (FAPEC)
- Esquecer **K, W ou Y** ao contar saltos em sequências alfabéticas de 26 letras.
- Atribuir **resto 0** ao primeiro termo do ciclo em vez do **último** termo.
- Responder **MMC(k₁, k₂)** em vez de **1 + MMC(k₁, k₂)** quando a contagem começa na posição 1 (e não na 0).
- Calcular o **7º termo** por automatismo quando o enunciado pede o **8º termo** ou a **soma** dos dois próximos.

## Flashcards de Fixação
1. **Qual o primeiro sinal de que uma sequência numérica é intercalada?** — Os valores sobem e descem alternadamente (oscilam) ou as diferenças consecutivas não têm padrão, mas separando posições ímpares e pares surgem duas regras simples.
2. **Na repetição contínua da palavra UFMS (período 4), qual letra está na 100ª posição?** — Letra S! Pois 100 ÷ 4 = 25 com resto 0, e resto 0 corresponde sempre à última letra do ciclo (4ª letra = S).
3. **Quais são as posições oficiais de K, W e Y no alfabeto de 26 letras?** — K = 11ª letra (entre J e L); W = 23ª letra (entre V e X); Y = 25ª letra (entre X e Z).
4. **Dois ciclos de tamanhos 4 e 6 começam alinhados na 1ª posição. Em qual posição se alinham novamente?** — Na 13ª posição! MMC(4, 6) = 12, logo 1 + 12 = 13 (na 12ª ambos estão no último elemento, não no primeiro).', ARRAY['Progressão aritmética', 'Progressão geométrica', 'Diferenças de 2ª ordem', 'Sequência intercalada', 'Fibonacci', 'Sequência cíclica', 'Sequência alfabética'], '- Raciocínio Sequencial
  - Numéricas
    - PA / PG
    - Diferenças de 2ª ordem
    - Intercaladas (pares × ímpares)
    - Fibonacci, primos, n², n³
  - Alfabéticas (26 letras)
    - Atenção especial: K(11), W(23), Y(25)
    - Converter letras em números
  - Cíclicas (Aritmética Modular)
    - Dividir N ÷ k e ler o resto
    - Resto 0 → último elemento (k)
    - Dois ciclos → 1 + MMC(k₁, k₂)
  - Figurais
    - Contagem de lados/pontos
    - Rotação (horária / anti-horária)
    - Cor / preenchimento', '[{"id":"rlm-06-c1","label":"Identifico PA, PG, diferenças de 2ª ordem, Fibonacci e sequências intercaladas com rapidez."},{"id":"rlm-06-c2","label":"Sei numerar o alfabeto de 26 letras de memória sem pular K, W e Y."},{"id":"rlm-06-c3","label":"Uso resto da divisão em sequências cíclicas e lembro que resto 0 indica o último item."},{"id":"rlm-06-c4","label":"Decomponho sequências figurais por atributo (lados, rotação, preenchimento, posição)."}]'::jsonb, 12),
    ('53000000-0000-4000-8000-000003070000', '52000000-0000-4000-8000-000003070000', 'Orientação espacial e temporal', '# Orientação Espacial e Temporal

## 1. Orientação Temporal: Dias da Semana e Anos Bissextos
- **Aritmética modular (mod 7):** a semana se repete a cada **7 dias**. Para avançar **D** dias, divida **D ÷ 7** e some apenas o **resto r** ao dia inicial (para retroceder, subtraia **r**).
- **Salto de anos para a mesma data:**
  - **Ano comum (365 dias):** 365 = 7 × 52 + **1** → avança **+1 dia** da semana.
  - **Ano com 29 de fevereiro no intervalo (366 dias):** 366 = 7 × 52 + **2** → avança **+2 dias** da semana.
- **Regra oficial dos anos bissextos (Calendário Gregoriano):**
  - Múltiplo de 4 → **bissexto** (ex.: 2024, 2028, 2032, 2036).
  - **Exceção:** múltiplo de 100 **não** é bissexto (ex.: 1900, 2100), **salvo** se também for múltiplo de 400 (ex.: 2000, 2400).
- **Relógios e Fusos Horários:**
  - Leste soma horas (+); Oeste subtrai horas (−).
  - **Contexto UFMS:** Mato Grosso do Sul adota **UTC−4** (**1 hora a menos** que o horário oficial de Brasília, **UTC−3**). Ex.: 14h00 em Brasília = **13h00 em Campo Grande**.
  - Ângulo entre ponteiros (hora H, minuto M): **θ = |30·H − 5,5·M|** (se θ > 180°, o menor ângulo é 360° − θ).

## 2. Orientação Espacial: Rosa dos Ventos e Rotações

| Direção | Sigla | Azimute (a partir do Norte, sentido horário) | Oposta (180°) |
| :--- | :---: | :---: | :---: |
| Norte | N | 0° (ou 360°) | Sul (S) |
| Nordeste | NE | 45° | Sudoeste (SO) |
| Leste | L | 90° | Oeste (O) |
| Sudeste | SE | 135° | Noroeste (NO) |
| Sul | S | 180° | Norte (N) |
| Sudoeste | SO | 225° | Nordeste (NE) |
| Oeste | O | 270° | Leste (L) |
| Noroeste | NO | 315° | Sudeste (SE) |

**Atalho para vários giros:** some todos os ângulos no **sentido horário (+)**, subtraia os do **sentido anti-horário (−)** e reduza o saldo módulo **360°**. Cada setor da rosa dos ventos mede **45°** (1/8 de volta).

## 3. Planificação de Dados/Cubos e Posições Relativas
- **Dado comum (honesto):** faces opostas **sempre somam 7** → **(1 ↔ 6)**, **(2 ↔ 5)**, **(3 ↔ 4)**.
- **Regra na planificação (ex.: formato em cruz ou em "Z"):**
  - Faces em linha reta separadas por **exatamente uma face** ("pula uma casa") são **opostas** ao dobrar o cubo.
  - Faces que compartilham aresta ou vértice na planificação **nunca** são opostas (são adjacentes).
- **Posições relativas (direita/esquerda/frente/trás):** coloque-se mentalmente **no ponto de vista do observador** (se a pessoa está **de frente** para você, a direita dela é a sua esquerda!). Em mesas circulares, desenhe e marque setas voltadas para o centro.

> **Atenção de Prova (FAPEC):** Ao avançar datas entre anos, só adicione o **+1 extra do ano bissexto** se o dia **29 de fevereiro** cair **estritamente dentro** do intervalo! Ex.: de 15/01/2035 para 15/01/2036 o salto é apenas **+1** (e não +2), pois 29/02/2036 ainda não passou.

---

## Revisão Relâmpago (Em 1 Minuto)
- **Dias da semana (mod 7):** divida o total de dias por 7 e avance (ou recue) somente o **resto**.
- **Anos bissextos:** ÷4 sim, ÷100 não, ÷400 sim — e só some +1 dia extra se **29/02** estiver dentro do intervalo.
- **Fuso MS × Brasília:** Campo Grande/UFMS é **UTC−4** (1h a menos que Brasília, UTC−3).
- **Rosa dos Ventos e giros:** atribua **N = 0°**, horário = **+**, anti-horário = **−**; cada direção equivale a **45°**.
- **Dado comum e cubos:** faces opostas somam **7** (1-6, 2-5, 3-4) e, na planificação linear, separam-se pulando **uma** face.

## Pegadinhas Clássicas de Prova (FAPEC)
- Contar o dia extra de um ano bissexto quando o intervalo termina em **janeiro ou fevereiro** (antes de 29/02) ou começa em **março** (depois de 29/02).
- Achar que **1900** ou **2100** são bissextos apenas por serem múltiplos de 4 (são múltiplos de 100 e não de 400).
- Inverter o sinal ao converter horário de Brasília (UTC−3) para Mato Grosso do Sul (UTC−4) — MS é sempre **1 hora antes**.
- Em problemas de fila ou mesa, usar a **própria** esquerda/direita do leitor em vez do referencial da pessoa voltada para outra direção.

## Flashcards de Fixação
1. **Os anos 1900, 2000 e 2100 são bissextos?** — Apenas 2000 é bissexto (múltiplo de 400). 1900 e 2100 são múltiplos de 100 mas NÃO de 400, portanto são anos comuns (365 dias).
2. **Em uma prova da UFMS marcada para 14h00 no horário de Brasília (UTC−3), que horas são em Campo Grande/MS (UTC−4)?** — 13h00 (1 hora a menos, pois MS está a oeste de Brasília).
3. **De frente para o Leste (90°), para onde olho após girar 135° no sentido anti-horário?** — Para o Noroeste (NO)! 90° − 135° = −45° ≡ 315° (Noroeste).
4. **Em um dado comum, quais são os pares de faces opostas?** — 1 e 6; 2 e 5; 3 e 4 (a soma das faces opostas é sempre 7).', ARRAY['Aritmética modular', 'Anos bissextos', 'Fusos horários', 'Pontos cardeais', 'Rotações', 'Planificação de cubos', 'Posições relativas'], '- Orientação Espacial e Temporal
  - Temporal
    - Dias da semana: resto de D ÷ 7
    - Salto anual: +1 (comum) / +2 (cruza 29/02)
    - Bissexto: ÷4, exceto ÷100 (salvo ÷400)
    - Fusos: Leste (+) / Oeste (−); MS = BSB − 1h
  - Espacial
    - Rosa dos Ventos (intervalos de 45°)
      - Cardeais: N, L, S, O
      - Colaterais: NE, SE, SO, NO
    - Giros: saldo = Σ(horário) − Σ(anti-horário) mod 360°
    - Cubos e Dados
      - Dado comum: opostas somam 7
      - Planificação: "pula uma casa" = oposta
    - Referencial: direita/esquerda de quem olha', '[{"id":"rlm-07-c1","label":"Calculo qualquer dia da semana passado ou futuro usando resto da divisão por 7."},{"id":"rlm-07-c2","label":"Aplico a regra completa dos anos bissextos (4, 100, 400) e verifico se o 29/02 está no intervalo."},{"id":"rlm-07-c3","label":"Somo giros horários e anti-horários na rosa dos ventos usando azimutes múltiplos de 45°."},{"id":"rlm-07-c4","label":"Identifico faces opostas em planificações de cubos e aplico a soma 7 no dado comum."}]'::jsonb, 13),
    ('53000000-0000-4000-8000-000003080000', '52000000-0000-4000-8000-000003080000', 'Resolução de problemas envolvendo relações entre pessoas, objetos, lugares e situações hipotéticas', '# Relações entre Pessoas, Objetos, Lugares e Situações Hipotéticas

Os problemas de **associação lógica e ordenação** são presença garantida nas provas da FAPEC. Eles não exigem fórmulas avançadas, mas sim **organização visual**, **eliminação sistemática** e atenção rigorosa ao texto das pistas — uma única leitura apressada de "acima" por "imediatamente acima" invalida toda a grade.

## 1. Associação Lógica (Tabela de Dupla Entrada)

Quando o enunciado relaciona conjuntos distintos sem repetição (por exemplo, 3 analistas, 3 campi e 3 sistemas), monte uma **tabela de dupla entrada** usando **✓** (confirmado) e **✗** (eliminado).

**Regra de ouro da propagação:** toda vez que marcar um **✓** em uma célula, preencha imediatamente com **✗** o restante da **mesma linha** e da **mesma coluna** dentro daquele bloco.

| Analista | Java | Python | SQL |
| --- | :---: | :---: | :---: |
| **Ana** (não usa Java nem SQL) | ✗ | ✓ | ✗ |
| **Beto** (não usa SQL) | ✓ | ✗ | ✗ |
| **Caio** (restante) | ✗ | ✗ | ✓ |

Comece sempre pelas **pistas afirmativas diretas** ("Bruno lidera o Siscad"), depois pelas **negativas** ("Ana não atua em Campo Grande") e, por fim, pelas **relacionais/condicionais** ("Quem atua em Corumbá lidera o Passaporte").

## 2. Ordenação Linear, Prédios e Mesas Circulares

| Estrutura | Atenção crítica de leitura | Exemplo prático |
| --- | --- | --- |
| **Fila / Lista** | "À frente de" ≠ "imediatamente à frente de". | Se A está antes de B, pode haver outros entre eles. |
| **Prédio (andares)** | "Exatamente *k* andares entre A e B" implica \|A − B\| = *k* + 1. | Entre o 1º e o 4º andar há 2 andares (2º e 3º). |
| **Mesa circular** | Todos voltados para o centro: use o **referencial da própria pessoa**, nunca o do observador da folha! | Para quem está sentado no topo (12h) olhando o centro, a **direita** aponta para a esquerda da folha (10h). |

## 3. Problemas de Parentesco

Desenhe uma **árvore genealógica** por gerações e leia frases encadeadas **de trás para frente**.

- *"O filho único do pai de Carlos"*: o pai de Carlos tem apenas um filho → é o **próprio Carlos**.
- *"O irmão da única filha da mãe de Ana"*: se Ana é mulher, a única filha da mãe de Ana é a própria Ana → trata-se do **irmão de Ana**.

> **Atenção de Prova (FAPEC):** Nunca assuma restrições que o texto não afirmou. Em problemas de parentesco, "filho de" não impede a existência de irmãos (salvo se houver "filho único"). Em mesas circulares, marque setas voltadas para o centro antes de posicionar "direita" e "esquerda".

---

## Revisão Relâmpago (Em 1 Minuto)
- **Tabela de dupla entrada:** cada **✓** elimina imediatamente toda a linha e toda a coluna do respectivo bloco.
- **Ordem das pistas:** aplique primeiro afirmações diretas, depois negações e por último pistas condicionais/relacionais.
- **Distância em prédios/filas:** exatamente *k* elementos entre X e Y significa diferença de posições igual a *k* + 1.
- **Mesas circulares:** fixe um elemento arbitrário para eliminar rotações e use sempre o referencial de quem olha para o centro.
- **Parentesco:** construa a árvore por gerações e interprete expressões compostas de trás para frente.

## Pegadinhas Clássicas de Prova (FAPEC)
- Confundir "acima de" (qualquer andar superior) com "imediatamente acima de" (exatamente 1 andar acima).
- Usar a direita do observador (leitor da prova) para quem está sentado na parte superior da mesa circular olhando para o centro.
- Interpretar "há 2 andares entre o 1º e o X" como 1 + 2 = 3º andar, quando o correto é 1 + 2 + 1 = 4º andar (o 2º e o 3º ficam no meio).
- Esquecer de testar se restam dois cenários válidos antes de encerrar a dedução; sempre verifique todas as pistas ao final.

## Flashcards de Fixação
1. **Qual é a regra de propagação em uma tabela de associação lógica 1 para 1?** — Sempre que marcar ✓ em uma célula, marque ✗ em todas as demais células da mesma linha e da mesma coluna daquele bloco.
2. **Se há exatamente 2 andares entre a unidade A (no 1º andar) e a unidade B, em qual andar está B?** — No 4º andar! Os 2 andares intermediários são o 2º e o 3º (fórmula: |B − A| = k + 1 → 1 + 2 + 1 = 4).
3. **Em uma mesa circular com todos voltados para o centro, para que lado da folha aponta a direita de quem está às 12h?** — Para a esquerda da folha (sentido 10h / oeste), pois a pessoa olha para baixo (sul).
4. **Quem é "o filho único do pai de Marcos" (sendo Marcos do sexo masculino)?** — O próprio Marcos. Se o pai de Marcos tem um único filho homem e Marcos é filho dele, não pode ser outra pessoa.', ARRAY['associação lógica', 'tabela de dupla entrada', 'parentesco', 'ordenação linear', 'mesa circular', 'eliminação sistemática', 'referencial espacial'], '- Associação e Ordenação Lógica
  - Associação (Dupla Entrada)
    - Símbolos ✓ (sim) e ✗ (não)
    - Propagação: 1 ✓ zera linha e coluna
    - Prioridade: diretas → negativas → relacionais
  - Ordenação Espacial
    - Linear (filas e rankings)
      - Adjacente ("imediatamente") vs não adjacente
    - Vertical (prédios e pilhas)
      - *k* andares entre X e Y → |X − Y| = *k* + 1
    - Circular (mesas redondas)
      - Pares diametralmente opostos (número par de lugares)
      - Direita/esquerda no referencial voltado ao centro
  - Parentesco
    - Desenho em árvore por gerações
    - Leitura regressiva (do fim para o início)
    - Atenção a "único(a)" e gênero implícito', '[{"id":"rlm-08-c1","label":"Sei montar e propagar ✓ e ✗ em uma tabela de dupla entrada com 3 ou mais atributos."},{"id":"rlm-08-c2","label":"Diferencio com segurança pistas de adjacência imediata (\"ao lado\", \"logo acima\") de pistas gerais (\"antes\", \"acima\")."},{"id":"rlm-08-c3","label":"Acerto a direita e a esquerda de qualquer pessoa sentada em mesa circular voltada para o centro."},{"id":"rlm-08-c4","label":"Resolvo relações de parentesco lendo de trás para frente e verificando a unicidade da resposta."}]'::jsonb, 10),
    ('53000000-0000-4000-8000-000003090000', '52000000-0000-4000-8000-000003090000', 'Resolução de problemas lógico-matemáticos e processos dedutivos a partir de hipóteses', '# Problemas Lógico-Matemáticos e Dedução por Hipóteses

Este tópico cobra a capacidade de **formular hipóteses**, **detectar contradições** e **garantir resultados no pior cenário possível**. Três famílias de problemas dominam as provas de concursos: verdades e mentiras, princípio da casa dos pombos e pesagens/travessias.

## 1. Verdades e Mentiras (Dedução por Hipótese)

Quando algumas declarações são verdadeiras (**V**) e outras falsas (**F**), use duas estratégias complementares:

1. **Busque pares contraditórios:** se A afirma *"X é culpado"* e B afirma *"A está mentindo"* (ou *"X é inocente"*), eles **não podem ter o mesmo valor lógico** — um diz **V** e o outro diz **F**. Se o enunciado informar que **apenas 1 pessoa diz a verdade**, todos os demais fora desse par obrigatoriamente **mentem**.
2. **Teste de hipóteses (redução ao absurdo):** suponha cada suspeito como culpado, atribua V ou F a cada frase e verifique qual cenário bate exatamente com a contagem exigida.

## 2. Princípio da Casa dos Pombos (Dirichlet)

Se distribuirmos *n* + 1 objetos ("pombos") em *n* gavetas ("casas"), **pelo menos uma gaveta** conterá **2 ou mais objetos**.

Nos problemas de sorteio "no escuro" que pedem o **mínimo para ter certeza absoluta**, aplique a receita **Pior Caso + 1**:

- **Passo 1:** imagine a **má sorte máxima** — retire o máximo possível de cada categoria *sem* atingir a meta.
- **Passo 2:** **atenção às categorias pequenas!** Se a meta é obter 4 itens da mesma cor, mas uma cor só possui **2 itens**, no pior caso entram apenas **2** (e não 3).
- **Passo 3:** some **+ 1** ao total do pior caso.

## 3. Pesagens em Balança de Dois Pratos e Travessias

Cada pesagem em balança de dois pratos (sem pesos graduados) gera **3 resultados possíveis**: prato esquerdo mais leve (<), equilíbrio (=) ou prato direito mais leve (>). Por isso, para achar **1 item mais leve (ou mais pesado)** entre *n* idênticos, divida sempre em **3 grupos** (não ao meio!).

| Nº de pesagens (*k*) | Máximo de itens distinguíveis (3ᵏ) | Divisão inicial típica |
| :---: | :---: | --- |
| 1 | 3¹ = **3** | 1 vs 1 (1 fora) |
| 2 | 3² = **9** | 3 vs 3 (3 fora) |
| 3 | 3³ = **27** | 9 vs 9 (9 fora) |
| 4 | 3⁴ = **81** | 27 vs 27 (27 fora) |

Em problemas de **travessia** (como lobo, cabra e couve), lembre-se de que **é permitido trazer um item de volta** na viagem de retorno para evitar conflitos nas margens (clássico: 7 travessias).

> **Atenção de Prova (FAPEC):** No Princípio de Dirichlet, "mínimo para ter certeza" NÃO significa "caso de sorte"! Com 4 cores de cabos, a sorte daria 4 iguais em 4 retiradas; a **certeza absoluta** exige esgotar o pior cenário e somar 1.

---

## Revisão Relâmpago (Em 1 Minuto)
- **Pares contraditórios:** duas frases opostas garantem exatamente 1 **V** e 1 **F** dentro do par.
- **Teste de hipóteses:** uma hipótese que gera contradição com as regras do enunciado é descartada por redução ao absurdo.
- **Casa dos Pombos (Dirichlet):** para certeza absoluta, calcule sempre **Pior Caso + 1**.
- **Categoria menor que a meta:** se uma cor tem menos itens que *(meta − 1)*, esgote todos os itens dessa cor no pior caso.
- **Balança de 2 pratos:** cada pesagem gera 3 saídas (<, =, >); com *k* pesagens, identifica-se 1 item mais leve entre até **3ᵏ** itens.

## Pegadinhas Clássicas de Prova (FAPEC)
- Somar (meta − 1) para todas as cores no princípio de Dirichlet sem notar que uma das cores tem quantidade menor que (meta − 1).
- Esquecer de adicionar "+ 1" após calcular o total do pior caso.
- Dividir os objetos ao meio (potências de 2) em vez de em três grupos (potências de 3) na balança de dois pratos, desperdiçando o caso de equilíbrio.
- Em verdades e mentiras, achar que "B está mentindo" implica que B é o culpado — muitas vezes um inocente mente ou o verdadeiro culpado é um terceiro.

## Flashcards de Fixação
1. **Se apenas 1 entre 4 suspeitos diz a verdade e dois deles se contradizem diretamente, o que concluímos sobre os outros dois?** — Que ambos os outros dois estão MENTINDO, pois a única verdade já está obrigatoriamente contida no par contraditório.
2. **Uma gaveta tem 5 meias pretas, 4 brancas e 3 azuis. Qual o mínimo de retiradas no escuro para garantir 1 par da mesma cor?** — 4 meias. Pior caso: 1 preta + 1 branca + 1 azul = 3. A 4ª meia (+1) obrigatoriamente repete uma cor.
3. **Por que a balança de dois pratos resolve até 3ᵏ itens em k pesagens (sabendo que o defeituoso é mais leve)?** — Porque cada pesagem tem 3 resultados possíveis: esquerda mais leve, direita mais leve ou equilíbrio (defeituoso no grupo que ficou fora).
4. **No problema clássico do barqueiro com lobo, cabra e couve (barco leva barqueiro + 1), qual é o mínimo de travessias?** — 7 travessias (o truque decisivo é trazer a cabra de volta na 4ª viagem após levar o lobo ou a couve).', ARRAY['verdades e mentiras', 'redução ao absurdo', 'pares contraditórios', 'casa dos pombos', 'princípio de Dirichlet', 'pesagens', 'pior caso + 1'], '- Dedução por Hipóteses
  - Verdades e Mentiras
    - Pares contraditórios (sempre 1 V e 1 F)
    - Pares equivalentes (ambos V ou ambos F)
    - Tabela de hipóteses + contagem de V e F
  - Casa dos Pombos (Dirichlet)
    - Formulação: *n* + 1 pombos em *n* casas → ≥ 2 em alguma casa
    - Estratégia prática: Pior Caso + 1
    - Cuidado com categorias menores que *(k − 1)*
  - Pesagens e Travessias
    - Balança de 2 pratos (defeito de sentido conhecido)
      - Divisão ternária: capacidade = 3ᵏ
    - Travessias de rio
      - Controle de estados das duas margens
      - Possibilidade de retorno com item', '[{"id":"rlm-09-c1","label":"Identifico rapidamente pares contraditórios em problemas de verdades e mentiras."},{"id":"rlm-09-c2","label":"Sei montar a tabela de hipóteses testando cada suspeito e contando quantos dizem a verdade."},{"id":"rlm-09-c3","label":"Aplico \"Pior Caso + 1\" ajustando corretamente cores ou grupos com poucos elementos."},{"id":"rlm-09-c4","label":"Uso a divisão em 3 grupos (3ᵏ ≥ n) em problemas de balança de dois pratos."}]'::jsonb, 11),
    ('53000000-0000-4000-8000-000003100000', '52000000-0000-4000-8000-000003100000', 'Princípio fundamental da contagem', '# Princípio Fundamental da Contagem (PFC)

O **Princípio Fundamental da Contagem (PFC)** é a base de toda a Análise Combinatória. Antes de decorar qualquer fórmula, domine a diferença entre o **princípio multiplicativo ("E")** e o **princípio aditivo ("OU")**.

## 1. Multiplicativo ("E") vs Aditivo ("OU")

| Princípio | Conectivo | Situação típica | Operação | Exemplo |
| --- | :---: | --- | :---: | --- |
| **Multiplicativo** | **E** | Decisão em **etapas sucessivas** | **×** | 3 rotas de A→B **E** 2 rotas de B→C = 3 × 2 = **6** trajetos |
| **Aditivo** | **OU** | **Casos mutuamente exclusivos** (disjuntos) | **+** | 3 ônibus **OU** 2 trens de A→B = 3 + 2 = **5** opções |

## 2. Regra de Ouro: Comece pela Posição Mais Restrita!

Em problemas de senhas, códigos, placas e formação de números, desenhe um **tracinho** para cada posição e preencha **primeiro** as casas que possuem restrição (paridade, letra inicial, proibição do zero).

- **Placa Mercosul** (*LLLNLNN*, 26 letras e 10 algarismos, com repetição):
  26 × 26 × 26 × 10 × 26 × 10 × 10 = 26⁴ × 10³ = 456.976 × 1.000 = **456.976.000** placas.
- **Atenção:** em **códigos/senhas**, o dígito **0** normalmente *pode* ocupar a primeira casa. Já em **números inteiros de *k* algarismos**, a primeira casa **NUNCA pode ser 0** (pois 042 tem apenas 2 algarismos!).

## 3. O Clássico Perigo: Pares Distintos com o Zero no Conjunto

Com o conjunto **{0, 1, 2, 3}**, quantos números de **3 algarismos distintos** são **pares**?

O dígito **0** disputa duas restrições ao mesmo tempo: **pode** estar no fim (é par), mas **não pode** estar no início. Por isso, **NUNCA faça em uma única conta** — **separe em dois casos disjuntos** (princípio aditivo):

- **Caso 1 — Termina em 0** (1 opção na unidade): centena = 3 opções ({1, 2, 3}); dezena = 2 opções → 3 × 2 × 1 = **6**.
- **Caso 2 — Termina em 2** (1 opção na unidade): centena = 2 opções (não pode 0 nem 2); dezena = 2 opções (agora o 0 volta!) → 2 × 2 × 1 = **4**.
- **Total de pares:** 6 + 4 = **10** (conferência: total geral = 3 × 3 × 2 = 18; ímpares = 2 × 2 × 2 = 8; 10 + 8 = 18 ✓).

> **Atenção de Prova (FAPEC):** Para números **ímpares** distintos com o zero no conjunto, *não* é preciso separar casos, pois nenhum dígito ímpar é zero! Já para números **pares** distintos (ou múltiplos de 5) com zero no conjunto, **separar o caso "termina em 0"** é obrigatório.

---

## Revisão Relâmpago (Em 1 Minuto)
- **Multiplicativo ("E"):** multiplique as possibilidades quando as escolhas ocorrem em etapas sucessivas.
- **Aditivo ("OU"):** some as possibilidades ao dividir o problema em casos disjuntos (sem sobreposição).
- **Ordem de preenchimento:** preencha sempre a posição **mais restrita** primeiro.
- **Zero à esquerda:** números de *k* algarismos não começam por 0; códigos e senhas, em regra, podem começar por 0.
- **Pares distintos com 0:** separe obrigatoriamente em *(termina em 0)* **+** *(termina em par ≠ 0)*.

## Pegadinhas Clássicas de Prova (FAPEC)
- Tentar contar números pares de algarismos distintos com o zero em uma conta única, gerando um valor menor que o real.
- Após proibir o zero na primeira casa (Caso 2), esquecer de devolvê-lo como opção válida na segunda casa.
- Confundir "distintos" (sem repetição) com repetição livre ao ler rapidamente o enunciado de senhas e placas.
- Proibir o zero no início de códigos ou senhas quando o enunciado não trouxe essa restrição — ou permitir o zero no início de um número inteiro de 4 algarismos.

## Flashcards de Fixação
1. **Quando devo usar o princípio aditivo (+) em vez do multiplicativo (×)?** — Quando o problema é dividido em casos alternativos e mutuamente exclusivos ("OU"): um caso impede a ocorrência simultânea do outro.
2. **Por que devemos separar dois casos ao contar números PARES de algarismos distintos quando o 0 está disponível?** — Porque, se o 0 ficar na unidade, ele não reduz as opções da 1ª casa; se outro par ficar na unidade, a 1ª casa perde 2 opções (o 0 e esse par).
3. **Qual a diferença entre "código de 4 algarismos" e "número inteiro de 4 algarismos" quanto ao dígito 0?** — No código, 0123 é válido (o 0 pode abrir). No número inteiro de 4 algarismos, 0123 = 123 (só 3 algarismos), logo a 1ª casa não pode ser 0.
4. **Quantos números ímpares de 3 algarismos distintos existem usando {0, 1, 2, 3}?** — 8 números. Unidade: 2 opções ({1,3}); centena: 2 opções (exclui 0 e a unidade); dezena: 2 opções (0 volta). Total: 2 × 2 × 2 = 8.', ARRAY['princípio fundamental da contagem', 'princípio multiplicativo', 'princípio aditivo', 'restrições', 'algarismos distintos', 'zero na primeira casa', 'números pares e ímpares'], '- Princípio Fundamental da Contagem
  - Dois Pilares
    - Multiplicativo ("E" → etapas sucessivas → ×)
    - Aditivo ("OU" → casos disjuntos → +)
  - Senhas, Códigos e Placas
    - Com repetição: mantém o total de opções
    - Sem repetição (distintos): reduz 1 opção a cada etapa
    - Zero geralmente permitido no início de códigos
  - Formação de Números
    - Proibido 0 na 1ª casa
    - Ímpares distintos com 0: conta direta (começa na unidade)
    - Pares distintos com 0: separar em 2 casos
      - Caso 1: termina em 0
      - Caso 2: termina em par ≠ 0 (lembrar que o 0 volta nas casas internas!)', '[{"id":"rlm-10-c1","label":"Distingo quando multiplicar (\"E\") e quando somar (\"OU\") em problemas de contagem."},{"id":"rlm-10-c2","label":"Sempre começo o preenchimento dos tracinhos pela posição mais restrita."},{"id":"rlm-10-c3","label":"Sei calcular números ímpares distintos contendo 0 em uma única multiplicação."},{"id":"rlm-10-c4","label":"Separo corretamente \"termina em 0\" e \"termina em par ≠ 0\" para pares distintos com o zero."}]'::jsonb, 11),
    ('53000000-0000-4000-8000-000003110000', '52000000-0000-4000-8000-000003110000', 'Análise combinatória: arranjos, permutações e combinações', '# Análise Combinatória: Arranjos, Permutações e Combinações

Para escolher o modelo correto em 5 segundos, faça **duas perguntas** ao problema:
1. **A ordem dos elementos altera o resultado?** (Troque dois elementos de lugar mentalmente: mudou o agrupamento?)
2. **Usamos TODOS os *n* elementos disponíveis ou apenas *p* deles (*p* < *n*)?**

## 1. Quadro Comparativo das Fórmulas

| Modelo | Ordem importa? | Usa todos? | Fórmula | Exemplo clássico |
| --- | :---: | :---: | --- | --- |
| **Permutação simples** | **Sim** | Sim | P(*n*) = *n*! | Fila com 5 pessoas: 5! = **120** |
| **Permutação c/ repetição** | **Sim** | Sim | P*ₙ*^(a,b,...) = *n*! ÷ (*a*! × *b*! × ...) | Anagramas de **BANANA** (A=3, N=2): 6! ÷ (3!×2!) = **60** |
| **Permutação circular** | **Sim** | Sim | PC(*n*) = (*n* − 1)! | 5 pessoas em mesa redonda: (5−1)! = **24** |
| **Arranjo simples** | **Sim** | Não (*p* < *n*) | A(*n*, *p*) = *n*! ÷ (*n* − *p*)! | Pódio (1º e 2º) entre 5: 5×4 = **20** |
| **Combinação simples** | **Não** | Não (*p* < *n*) | C(*n*, *p*) = *n*! ÷ [*p*! × (*n* − *p*)!] | Comissão de 2 entre 5: (5×4)÷2 = **10** |

**Propriedade útil:** combinações complementares são iguais → **C(*n*, *p*) = C(*n*, *n* − *p*)**. Ex.: C(10, 8) = C(10, 2) = (10 × 9) ÷ 2 = **45**.

## 2. Estratégia de "Colar / Amarrar" (Elementos Juntos)

Quando o enunciado exige que certos elementos fiquem **sempre juntos**:
1. **Amarre-os em um único bloco** e conte esse bloco como **1 elemento** na permutação externa.
2. **Multiplique pela permutação interna** dos elementos dentro do bloco (dividindo pelos fatoriais de letras repetidas, se houver!).

*Exemplo:* 4 pessoas (A, B, C, D) em fila com A e B juntos → blocos `[AB], C, D` → 3! × 2! = 6 × 2 = **12**.

## 3. Método Complementar (Total − Proibidos)

Expressões como **"pelo menos um"**, **"ao menos um"** ou **"nunca juntos"** costumam ficar muito mais curtas pelo complemento:

**Válidos = Total irrestrito − Casos proibidos**

No exemplo acima, A e B **nunca juntos** = 4! − 12 = 24 − 12 = **12**.

> **Atenção de Prova (FAPEC):** Para formar equipes com "pelo menos 1 de cada grupo", **NUNCA** faça "escolho 1 de A × escolho 1 de B × escolho os restantes entre todos", pois isso gera **dupla contagem**! Use **Total − Proibidos** ou some os casos disjuntos.

---

## Revisão Relâmpago (Em 1 Minuto)
- **Ordem importa → Arranjo/Permutação:** cargos distintos, pódios, senhas, filas e anagramas.
- **Ordem NÃO importa → Combinação:** comissões sem cargos, equipes, apertos de mão, subconjuntos e jogos de loteria.
- **Anagramas com repetição:** divida *n*! pelo fatorial da quantidade de cada letra repetida.
- **Bloco amarrado:** permute fora (contando o bloco como 1) **×** permute dentro (descontando repetições internas).
- **Complementar ("pelo menos 1"):** calcule *Total − Proibidos* e fuja da armadilha da dupla contagem.

## Pegadinhas Clássicas de Prova (FAPEC)
- Usar Arranjo quando o problema pede uma comissão ou equipe sem hierarquia (e esquecer de dividir por p!).
- Ao "amarrar" elementos juntos, esquecer de multiplicar pela permutação interna do bloco — ou esquecer de descontar letras repetidas dentro do bloco.
- Em "pelo menos 1 de cada grupo", escolher 1 obrigatório de cada grupo e completar com C(restantes, k), multiplicando e gerando contagem duplicada.
- Confundir permutação circular PC(n) = (n − 1)! com permutação linear P(n) = n!.

## Flashcards de Fixação
1. **Qual o teste prático para diferenciar Arranjo de Combinação?** — Inverta dois elementos escolhidos: se gerar um novo agrupamento (ex.: presidente/vice), é Arranjo; se for o mesmo grupo (ex.: comissão), é Combinação.
2. **Por que a permutação circular de n elementos é (n − 1)! e não n!?** — Porque em um círculo sem cadeiras numeradas, girar todos os elementos gera a mesma disposição relativa; dividimos n! pelas n rotações equivalentes → n! ÷ n = (n − 1)!.
3. **Quantos anagramas possui a palavra DADOS?** — 60 anagramas. São 5 letras com repetição do D (2 vezes): 5! ÷ 2! = 120 ÷ 2 = 60.
4. **Qual é o valor de C(6, 4) usando a propriedade das combinações complementares?** — C(6, 4) = C(6, 2) = (6 × 5) ÷ 2 = 15.', ARRAY['análise combinatória', 'arranjo', 'permutação', 'combinação', 'anagramas', 'permutação circular', 'método complementar', 'elementos juntos'], '- Análise Combinatória
  - Ordem IMPORTA
    - Todos os elementos
      - Simples: P(*n*) = *n*!
      - Com repetição: *n*! ÷ (*a*! × *b*! × ...)
      - Circular: PC(*n*) = (*n* − 1)!
    - Parte dos elementos (*p* < *n*)
      - Arranjo: A(*n*, *p*) = *n*! ÷ (*n* − *p*)!
  - Ordem NÃO importa
    - Combinação: C(*n*, *p*) = *n*! ÷ [*p*! × (*n* − *p*)!]
    - Simetria: C(*n*, *p*) = C(*n*, *n* − *p*)
  - Técnicas Especiais
    - Juntos → colar bloco (P externa × P interna)
    - Separados / Pelo menos 1 → Total − Proibidos', '[{"id":"rlm-11-c1","label":"Sei decidir instantaneamente entre Arranjo e Combinação testando a troca de ordem."},{"id":"rlm-11-c2","label":"Calculo anagramas com letras repetidas sem esquecer nenhum fatorial no denominador."},{"id":"rlm-11-c3","label":"Aplico a técnica do bloco amarrado com permutação externa e interna (inclusive com repetição)."},{"id":"rlm-11-c4","label":"Resolvo problemas de \"pelo menos um\" tanto pelo método complementar quanto pela soma de casos disjuntos."}]'::jsonb, 13),
    ('53000000-0000-4000-8000-000003120000', '52000000-0000-4000-8000-000003120000', 'Probabilidade', '# Probabilidade

Em um **espaço amostral equiprovável** Ω (todos os resultados têm a mesma chance), a probabilidade de um evento *A* ocorrer é:

**P(*A*) = *n*(*A*) ÷ *n*(Ω)**, sempre com **0 ≤ P(*A*) ≤ 1** (ou 0% a 100%).

*Exemplo:* ao lançar 2 dados comuns, *n*(Ω) = 6 × 6 = 36. A soma 7 ocorre em 6 pares — (1,6), (2,5), (3,4), (4,3), (5,2), (6,1) — logo P = 6/36 = **1/6**.

## 1. Principais Regras de Probabilidade

| Regra | Fórmula | Quando usar |
| --- | --- | --- |
| **Complementar** | P(*A*ᶜ) = 1 − P(*A*) | Expressões **"pelo menos um"**, **"ao menos um"** |
| **União ("OU")** | P(*A* ∪ *B*) = P(*A*) + P(*B*) − P(*A* ∩ *B*) | Ocorre *A*, ou *B*, ou ambos |
| **Mutuamente exclusivos** | *A* ∩ *B* = ∅ ⇒ P(*A* ∪ *B*) = P(*A*) + P(*B*) | Não podem ocorrer simultaneamente |
| **Independentes ("E")** | P(*A* ∩ *B*) = P(*A*) × P(*B*) | Um não altera a chance do outro (ex.: **com reposição**) |
| **Condicional** | P(*A*\|*B*) = P(*A* ∩ *B*) ÷ P(*B*) | **"Sabendo-se que *B* ocorreu"**, **"dado que *B*"** |

## 2. Evento Complementar ("Pelo Menos Um")

Ao lançar 3 moedas honestas, a probabilidade de sair **pelo menos 1 cara** é:
P = 1 − P(nenhuma cara) = 1 − P(3 coroas) = 1 − (1/2)³ = 1 − 1/8 = **7/8**.

## 3. Probabilidade Condicional e Redução do Espaço Amostral

A frase *"sabendo-se que ocorreu B"* **encolhe o denominador** de Ω para *B*.
*Exemplo:* no lançamento de 1 dado, a chance de sair 2 é 1/6; porém, **sabendo-se que saiu um número par** (*B* = {2, 4, 6}), a chance passa a ser **1/3**.

Em problemas com porcentagens e duas etapas (estilo Teorema de Bayes), **suponha uma base de 100 ou 1.000 elementos** e distribua em uma tabela — o erro aritmético cai a quase zero!

## 4. Com Reposição vs Sem Reposição

- **Com reposição:** o denominador e o numerador **se mantêm** (eventos independentes).
- **Sem reposição:** o denominador **diminui em 1** a cada retirada (eventos dependentes: P(*A* ∩ *B*) = P(*A*) × P(*B*|*A*)).

> **Atenção de Prova (FAPEC):** **NUNCA confunda** eventos *mutuamente exclusivos* com *independentes*! Se P(*A*) > 0 e P(*B*) > 0 e eles são mutuamente exclusivos (P(*A* ∩ *B*) = 0), eles são **fortemente dependentes**, pois a ocorrência de um **impede** o outro (P(*A*) × P(*B*) > 0 ≠ 0).

---

## Revisão Relâmpago (Em 1 Minuto)
- **Definição clássica:** P(*A*) = *n*(*A*) ÷ *n*(Ω), sempre entre 0 e 1 (jamais negativa ou maior que 100%).
- **Complementar:** "pelo menos um" = **1 − P(nenhum)** — economiza casos e evita esquecimentos.
- **União ("OU"):** subtraia a interseção P(*A* ∩ *B*) para não contá-la duas vezes.
- **Mutuamente exclusivos ≠ independentes:** exclusivos têm interseção 0; independentes têm P(*A* ∩ *B*) = P(*A*) × P(*B*).
- **Condicional P(*A*|*B*):** a condição conhecida (*B*) vai **sempre no denominador**; use base 100 em problemas com percentuais.

## Pegadinhas Clássicas de Prova (FAPEC)
- Somar P(A) + P(B) esquecendo de subtrair P(A ∩ B) quando os eventos podem ocorrer ao mesmo tempo.
- Afirmar em questão teórica que "dois eventos mutuamente exclusivos de probabilidade positiva são independentes" (falso!).
- No sorteio sem reposição, esquecer de considerar as diferentes ordens possíveis (ex.: F,C e C,F) ao calcular pelo método direto.
- Inverter P(A|B) com P(B|A) na probabilidade condicional ou deixar de dividir por P(B), respondendo apenas P(A ∩ B).

## Flashcards de Fixação
1. **Dois eventos A e B com P(A) = 0,3 e P(B) = 0,4 são mutuamente exclusivos. Eles são independentes?** — Não! Se são mutuamente exclusivos, P(A ∩ B) = 0. Para serem independentes, seria preciso P(A ∩ B) = 0,3 × 0,4 = 0,12 ≠ 0.
2. **Qual o atalho mais seguro para calcular P("pelo menos um sucesso")?** — Usar o evento complementar: 1 − P("nenhum sucesso").
3. **Na probabilidade condicional P(A|B), qual evento vai no denominador?** — O evento B — isto é, a informação que já SABEMOS ter ocorrido ("dado que B", "sabendo-se que B").
4. **Em uma urna com 4 bolas azuis e 6 brancas, qual a diferença de retirar 2 azuis COM vs SEM reposição?** — Com reposição: (4/10) × (4/10) = 16/100 = 4/25. Sem reposição: (4/10) × (3/9) = 12/90 = 2/15.', ARRAY['probabilidade', 'espaço amostral', 'evento complementar', 'união de eventos', 'eventos independentes', 'mutuamente exclusivos', 'probabilidade condicional', 'sem reposição'], '- Probabilidade
  - Base
    - P(*A*) = *n*(*A*) ÷ *n*(Ω)
    - 0 ≤ P(*A*) ≤ 1
    - Complementar: P(*A*ᶜ) = 1 − P(*A*)
  - Operações
    - União ("OU"): P(*A*) + P(*B*) − P(*A* ∩ *B*)
    - Interseção ("E"): P(*A*) × P(*B*|*A*)
  - Classificação de Eventos
    - Mutuamente exclusivos: *A* ∩ *B* = ∅
    - Independentes: P(*A* ∩ *B*) = P(*A*) × P(*B*)
  - Condicional e Sorteios
    - P(*A*|*B*) = P(*A* ∩ *B*) ÷ P(*B*)
    - Com reposição → denominador fixo
    - Sem reposição → denominador reduz a cada retirada', '[{"id":"rlm-12-c1","label":"Uso P(A ∪ B) = P(A) + P(B) − P(A ∩ B) e sei diferenciá-la de \"exatamente um\"."},{"id":"rlm-12-c2","label":"Sei explicar a diferença entre eventos mutuamente exclusivos e eventos independentes."},{"id":"rlm-12-c3","label":"Aplico P(pelo menos 1) = 1 − P(nenhum) em sorteios com e sem reposição."},{"id":"rlm-12-c4","label":"Calculo probabilidade condicional e Bayes usando redução do espaço amostral (base 100)."}]'::jsonb, 13),
    ('53000000-0000-4000-8000-000003130000', '52000000-0000-4000-8000-000003130000', 'Razões, proporções e porcentagem', '# Razões, Proporções e Porcentagem

Este é um dos assuntos de maior retorno na prova de Raciocínio Lógico da FAPEC, pois mistura interpretação prática com cálculos diretos — e traz pegadinhas clássicas em **divisão inversa**, **regra de três composta** e **percentuais sucessivos**.

## 1. Razão, Proporção e Divisão Proporcional

- **Razão:** quociente *a* ÷ *b* (*b* ≠ 0). **Proporção:** igualdade *a*/*b* = *c*/*d* ⇔ *a* × *d* = *b* × *c*.
- **Divisão diretamente proporcional** a (*a*, *b*, *c*): as partes são *a·k*, *b·k*, *c·k*, onde *k* = Total ÷ (*a* + *b* + *c*).
- **Divisão inversamente proporcional** a (*a*, *b*, *c*): equivale à divisão **diretamente proporcional aos inversos** (1/*a*, 1/*b*, 1/*c*)! Tire o MMC dos denominadores para trabalhar só com inteiros.
  - **Cuidado:** inverter a ordem de (2, 3, 4) para (4, 3, 2) é **ERRADO**! O correto é (1/2, 1/3, 1/4) = (6/12, 4/12, 3/12) → proporcional a **(6, 4, 3)**.

## 2. Regra de Três Composta

Compare **cada grandeza individualmente** com a grandeza da incógnita *x*:
- **Diretamente proporcional (DP):** se dobrar uma, a outra dobra → **mantém** a fração.
- **Inversamente proporcional (IP):** se dobrar uma, a outra cai pela metade → **inverte** a fração (ex.: nº de servidores, horas/dia e produtividade em relação ao nº de dias).

## 3. Fator Multiplicativo, Variações Sucessivas e Retorno

**NUNCA some ou subtraia percentuais sucessivos diretamente!** Multiplique os **fatores**:
- **Aumento de *i*:** multiplique por **(1 + *i*)**. Ex.: +20% → × 1,20.
- **Desconto de *d*:** multiplique por **(1 − *d*)**. Ex.: −20% → × 0,80.
- **Variação percentual:** Δ% = [(*V*_final − *V*_inicial) ÷ ***V*_inicial**] × 100%.

| Operação inicial | Fator | Operação para voltar ao valor original | Conferência |
| --- | :---: | --- | --- |
| Aumento de **25%** | × 1,25 | Desconto de **20%** (*0,25 ÷ 1,25*) | 1,25 × 0,80 = 1,00 |
| Aumento de **100%** | × 2,00 | Desconto de **50%** (*1,00 ÷ 2,00*) | 2,00 × 0,50 = 1,00 |
| Desconto de **20%** | × 0,80 | Aumento de **25%** (*0,20 ÷ 0,80*) | 0,80 × 1,25 = 1,00 |
| Desconto de **50%** | × 0,50 | Aumento de **100%** (*0,50 ÷ 0,50*) | 0,50 × 2,00 = 1,00 |

- Dois aumentos de 10%: 1,10 × 1,10 = 1,21 → **+21%** (não +20%).
- Dois descontos de 10%: 0,90 × 0,90 = 0,81 → **−19%** (não −20%).
- Aumento de 20% seguido de desconto de 20%: 1,20 × 0,80 = 0,96 → **−4%** (não 0%!).

> **Atenção de Prova (FAPEC):** A variação percentual divide **sempre pelo valor INICIAL** (de 80 para 100 = +25%; de 100 para 80 = −20%). E quando a **produtividade** sobe 25% (× 1,25), o **tempo** não cai 25% — ele é dividido por 1,25, caindo **20%**!

---

## Revisão Relâmpago (Em 1 Minuto)
- **Divisão inversa:** nunca apenas troque a ordem dos números; tome os **inversos** (1/*a*, 1/*b*, 1/*c*) e iguale denominadores pelo MMC.
- **Regra de três composta:** compare cada grandeza com a coluna do *x*; mantenha DP e inverta IP.
- **Fator multiplicativo:** aumento de *i* = × (1 + *i*); desconto de *d* = × (1 − *d*). Multiplique os fatores sucessivos!
- **Retorno ao original:** após +*i*, desconto = *i* ÷ (1 + *i*); após −*d*, aumento = *d* ÷ (1 − *d*).
- **Variação percentual:** sempre (*V*_final − *V*_inicial) ÷ *V*_inicial × 100%.

## Pegadinhas Clássicas de Prova (FAPEC)
- Somar ou subtrair percentuais sucessivos diretamente (ex.: achar que +30% e −20% resulta em +10%, quando resulta em 1,30 × 0,80 = 1,04 → +4%).
- Fazer divisão inversamente proporcional a (2, 3, 4) apenas invertendo para (4, 3, 2) em vez de usar os inversos (6, 4, 3).
- Achar que um aumento de 25% na produtividade reduz o prazo em 25% (× 0,75), quando na verdade o prazo divide por 1,25 (reduz 20%).
- Dividir a diferença (V_final − V_inicial) pelo valor FINAL em vez do valor INICIAL ao calcular variação percentual.

## Flashcards de Fixação
1. **Dividir um prêmio de forma inversamente proporcional a 2, 3 e 4 equivale à divisão direta por quais inteiros?** — Por 6, 4 e 3! Pois MMC(2, 3, 4) = 12, logo 1/2 = 6/12, 1/3 = 4/12 e 1/4 = 3/12.
2. **A ordem de um aumento de 30% e um desconto de 20% altera o preço final?** — Não! A multiplicação é comutativa: 1,30 × 0,80 = 0,80 × 1,30 = 1,04 (aumento líquido de 4% nos dois casos).
3. **Após um desconto de 20%, qual aumento percentual faz o preço voltar exatamente ao valor original?** — 25%! Pois 0,20 ÷ (1 − 0,20) = 0,20 ÷ 0,80 = 0,25 = 25% (conferência: 0,80 × 1,25 = 1,00).
4. **Se uma tarifa subiu de R$ 80,00 para R$ 100,00, qual foi o aumento percentual?** — 25%! Pois Δ% = (100 − 80) ÷ 80 = 20 ÷ 80 = 0,25 = 25% (sempre divida pelo valor inicial!).', ARRAY['razão e proporção', 'divisão proporcional', 'inversamente proporcional', 'regra de três composta', 'porcentagem', 'fator multiplicativo', 'variação percentual'], '- Razões, Proporções e Porcentagem
  - Divisão Proporcional
    - Direta: partes = *a·k*, *b·k*, *c·k*
    - Inversa: direta a 1/*a*, 1/*b*, 1/*c* (usar MMC!)
  - Regra de Três
    - Simples (2 grandezas)
    - Composta (≥ 3 grandezas)
      - DP → mantém razão
      - IP → inverte razão (trabalhadores, h/dia, eficiência × tempo)
  - Porcentagem
    - Fatores: (1 + *i*) e (1 − *d*)
    - Variações sucessivas: produto dos fatores (ordem comutativa!)
    - Retorno ao original: *i*÷(1+*i*) ou *d*÷(1−*d*)
    - Δ% = (*V*_f − *V*_i) ÷ *V*_i × 100%', '[{"id":"rlm-13-c1","label":"Sei executar divisão inversamente proporcional usando MMC dos inversos e conferir que valor × peso = constante."},{"id":"rlm-13-c2","label":"Classifico corretamente cada grandeza em DP ou IP na regra de três composta."},{"id":"rlm-13-c3","label":"Calculo aumentos e descontos sucessivos multiplicando fatores (1 + i) e (1 − d)."},{"id":"rlm-13-c4","label":"Determino o percentual exato para retornar ao valor original após um aumento ou desconto."}]'::jsonb, 12)
ON CONFLICT (id) DO UPDATE SET
    title = EXCLUDED.title,
    content_markdown = EXCLUDED.content_markdown,
    keywords = EXCLUDED.keywords,
    mind_map_markdown = EXCLUDED.mind_map_markdown,
    review_checklist = EXCLUDED.review_checklist,
    reading_time_minutes = EXCLUDED.reading_time_minutes;

-- Questões comentadas A–E
INSERT INTO public.questions (id, discipline_id, topic_id, question_usage, difficulty, source, year, statement, options, correct_option, general_commentary, legal_or_normative_ref, tags, is_active)
VALUES
    ('54000000-0000-4000-8000-000003010001', (SELECT id FROM public.disciplines WHERE code = 'RLM' LIMIT 1), '52000000-0000-4000-8000-000003010000', 'both', 'easy', 'Autoral — Estilo FAPEC/UFMS', 2026, 'De acordo com os fundamentos da Lógica Proposicional clássica, assinale a alternativa que apresenta uma **proposição lógica**.', '[{"key":"A","text":"Reinicie imediatamente o servidor de banco de dados da AGETIC!","explanation":"Incorreta. Trata-se de frase imperativa/exclamativa (ordem), à qual não se pode atribuir valor lógico V ou F."},{"key":"B","text":"O número 17 é divisível por 3.","explanation":"Correta! É uma frase declarativa fechada, com verbo e sentido completo, cujo valor lógico é claramente definido (Falso, pois 17 ÷ 3 deixa resto 2). Proposição falsa continua sendo proposição."},{"key":"C","text":"Quantos analistas de TI atuam na UFMS em Campo Grande?","explanation":"Incorreta. Frases interrogativas não declaram nem valoram um fato, logo não são proposições lógicas."},{"key":"D","text":"x + 5 = 12, sendo x um número inteiro.","explanation":"Incorreta. É uma sentença aberta, pois a variável livre x não foi quantificada nem substituída por um valor específico."},{"key":"E","text":"Esta frase é falsa.","explanation":"Incorreta. É o clássico paradoxo do mentiroso (frase autorreferente): se for V, torna-se F; se for F, torna-se V, violando os princípios da lógica bivalente."}]'::jsonb, 'B', 'A pegadinha mais comum da banca é colocar uma afirmação matematicamente falsa como gabarito. Lembre-se: ser proposição exige admitir valor V ou F — não exige ser verdadeira.', 'Edital UFMS 2026 — Raciocínio Lógico (Princípios da Lógica Bivalente; Alencar Filho, Iniciação à Lógica Matemática).', ARRAY['proposição', 'sentença aberta', 'paradoxo', 'princípios lógicos'], TRUE),
    ('54000000-0000-4000-8000-000003010002', (SELECT id FROM public.disciplines WHERE code = 'RLM' LIMIT 1), '52000000-0000-4000-8000-000003010000', 'both', 'medium', 'Autoral — Estilo FAPEC/UFMS', 2026, 'Considere a proposição composta P: ((p → q) ∧ (¬r ∨ p)) ↔ (s ⊻ q), em que p, q, r e s são proposições simples distintas. Sabe-se que, em determinada situação, **p = V**, **q = F**, **r = V** e **s = F**. O número total de linhas da tabela-verdade de P e o valor lógico de P para essa atribuição são, respectivamente:', '[{"key":"A","text":"64 linhas e valor lógico Falso.","explanation":"Incorreta. O candidato contou 6 ocorrências de letras (2⁶ = 64) em vez das 4 distintas (2⁴ = 16) e errou a valoração final da bicondicional."},{"key":"B","text":"64 linhas e valor lógico Verdadeiro.","explanation":"Incorreta. O valor lógico final é Verdadeiro, mas o total de linhas considera apenas proposições simples distintas: 2⁴ = 16, não 2⁶ = 64."},{"key":"C","text":"16 linhas e valor lógico Falso.","explanation":"Incorreta. Embora o número de linhas seja 16, ambos os lados da bicondicional resultam em Falso, e F ↔ F resulta em Verdadeiro."},{"key":"D","text":"16 linhas e valor lógico Verdadeiro.","explanation":"Correta! Como há 4 letras distintas (p, q, r, s), a tabela tem 2⁴ = 16 linhas. Avaliando P: (V → F) = F; (¬V ∨ V) = (F ∨ V) = V; lado esquerdo = F ∧ V = F. Lado direito: (F ⊻ F) = F. Logo, P = (F ↔ F) = V."},{"key":"E","text":"8 linhas e valor lógico Verdadeiro.","explanation":"Incorreta. 8 corresponde a 2 × 4 (ou 2³); a fórmula correta é exponencial: 2ⁿ = 2⁴ = 16 linhas."}]'::jsonb, 'D', 'Resolva sempre de dentro para fora, respeitando os parênteses, e lembre-se: F ⊻ F = F (iguais dão F na disjunção exclusiva) e F ↔ F = V (iguais dão V na bicondicional).', 'Edital UFMS 2026 — Raciocínio Lógico (Conectivos e Tabelas-Verdade).', ARRAY['tabela-verdade', 'conectivos', 'valoração', 'bicondicional'], TRUE),
    ('54000000-0000-4000-8000-000003010003', (SELECT id FROM public.disciplines WHERE code = 'RLM' LIMIT 1), '52000000-0000-4000-8000-000003010000', 'both', 'hard', 'Autoral — Estilo FAPEC/UFMS', 2026, 'Sendo **p** e **q** proposições simples distintas, assinale a alternativa que apresenta uma **tautologia**.', '[{"key":"A","text":"((p → q) ∧ ¬q) → ¬p","explanation":"Correta! Testando as 4 linhas (p,q): (V,V) → (V∧F)→F = F→F = V; (V,F) → (F∧V)→F = F→F = V; (F,V) → (V∧F)→V = F→V = V; (F,F) → (V∧V)→V = V→V = V. Todas são V (tautologia que fundamenta o Modus Tollens)."},{"key":"B","text":"((p → q) ∧ q) → p","explanation":"Incorreta. É uma contingência: para p = F e q = V, temos ((F → V) ∧ V) → F = (V ∧ V) → F = F. Já para p = V e q = V, resulta em V."},{"key":"C","text":"(p ∧ q) ∧ (¬p ∨ ¬q)","explanation":"Incorreta. É uma contradição (sempre F): por De Morgan, ¬p ∨ ¬q ≡ ¬(p ∧ q), resultando na forma X ∧ ¬X."},{"key":"D","text":"(p ∨ q) → (p ∧ q)","explanation":"Incorreta. É uma contingência: para p = V e q = F, temos V → F = F; para p = V e q = V, resulta em V."},{"key":"E","text":"(p ↔ q) ⊻ (¬p ↔ ¬q)","explanation":"Incorreta. É uma contradição (sempre F): como (p ↔ q) e (¬p ↔ ¬q) possuem exatamente o mesmo valor lógico em todas as linhas, a disjunção exclusiva (⊻) entre eles é sempre Falsa."}]'::jsonb, 'A', 'Para testar rapidamente se uma condicional X → Y é tautologia, tente falsificá-la (faça X = V e Y = F). Em ((p → q) ∧ ¬q) → ¬p, exigir ¬p = F dá p = V; exigir ¬q = V dá q = F; mas então p → q = V → F = F, impedindo X = V. Logo, é tautologia!', 'Edital UFMS 2026 — Raciocínio Lógico (Tautologia, Contradição e Contingência).', ARRAY['tautologia', 'contradição', 'contingência', 'tabela-verdade'], TRUE),
    ('54000000-0000-4000-8000-000003020001', (SELECT id FROM public.disciplines WHERE code = 'RLM' LIMIT 1), '52000000-0000-4000-8000-000003020000', 'both', 'easy', 'Autoral — Estilo FAPEC/UFMS', 2026, 'Considere a proposição: *"Se o sistema acadêmico atualiza a matrícula, então o estudante recebe o comprovante."* A negação lógica dessa proposição está corretamente expressa em:', '[{"key":"A","text":"Se o sistema acadêmico não atualiza a matrícula, então o estudante não recebe o comprovante.","explanation":"Incorreta. Essa é a inversa (¬p → ¬q), que não é equivalente à negação de p → q."},{"key":"B","text":"Se o estudante não recebe o comprovante, então o sistema acadêmico não atualiza a matrícula.","explanation":"Incorreta. Essa é a contrapositiva (¬q → ¬p), que é logicamente **equivalente** à proposição original, e não sua negação."},{"key":"C","text":"O sistema acadêmico atualiza a matrícula e o estudante não recebe o comprovante.","explanation":"Correta! Pela regra do MANÉ, ¬(p → q) ≡ p ∧ ¬q: mantém-se a primeira parte, troca-se a condicional por conjunção (\"e\") e nega-se a segunda parte."},{"key":"D","text":"O sistema acadêmico não atualiza a matrícula ou o estudante recebe o comprovante.","explanation":"Incorreta. Trata-se de ¬p ∨ q, que é uma **equivalência** lógica de p → q (regra do NEYMAR), não a sua negação."},{"key":"E","text":"O sistema acadêmico não atualiza a matrícula e o estudante não recebe o comprovante.","explanation":"Incorreta. Representa ¬p ∧ ¬q, erro clássico de negar ambas as partes em vez de manter o antecedente."}]'::jsonb, 'C', 'Uma condicional p → q só é falsa na linha V → F. Portanto, sua negação (que só é verdadeira nessa linha) é exatamente p ∧ ¬q (MANÉ).', 'Edital UFMS 2026 — Raciocínio Lógico (Negação da Condicional).', ARRAY['negação', 'condicional', 'MANÉ', 'proposições'], TRUE),
    ('54000000-0000-4000-8000-000003020002', (SELECT id FROM public.disciplines WHERE code = 'RLM' LIMIT 1), '52000000-0000-4000-8000-000003020000', 'both', 'medium', 'Autoral — Estilo FAPEC/UFMS', 2026, 'Durante uma auditoria de governança de TI na UFMS, um analista registrou duas afirmações:

I. *"Todo servidor de rede da unidade possui backup automatizado."*
II. *"Nenhum módulo legado apresenta vulnerabilidade crítica."*

Assinale a alternativa que apresenta, respectivamente, negações lógicas corretas das afirmações I e II.', '[{"key":"A","text":"I: \"Nenhum servidor de rede da unidade possui backup automatizado.\" / II: \"Todo módulo legado apresenta vulnerabilidade crítica.\"","explanation":"Incorreta. \"Todo\" e \"Nenhum\" são proposições contrárias (podem ser ambas falsas), jamais negações uma da outra."},{"key":"B","text":"I: \"Nenhum servidor de rede da unidade possui backup automatizado.\" / II: \"Algum módulo legado apresenta vulnerabilidade crítica.\"","explanation":"Incorreta. A negação de II está correta, mas a negação de I exige quantificador existencial com negação (\"Algum... não\")."},{"key":"C","text":"I: \"Algum servidor de rede da unidade possui backup automatizado.\" / II: \"Algum módulo legado não apresenta vulnerabilidade crítica.\"","explanation":"Incorreta. Em I faltou o \"não\" no predicado; em II inseriu-se um \"não\" indevido (o que negaria \"Todo módulo legado apresenta vulnerabilidade crítica\")."},{"key":"D","text":"I: \"Pelo menos um servidor de rede da unidade não possui backup automatizado.\" / II: \"Todo módulo legado apresenta vulnerabilidade crítica.\"","explanation":"Incorreta. A negação de I está correta, mas negar \"Nenhum\" exige apenas encontrar um caso afirmativo (\"Algum/Existe\"), não afirmar \"Todo\"."},{"key":"E","text":"I: \"Pelo menos um servidor de rede da unidade não possui backup automatizado.\" / II: \"Existe algum módulo legado que apresenta vulnerabilidade crítica.\"","explanation":"Correta! A negação de \"Todo A é B\" é \"PEA + não\" (Pelo menos um servidor... não possui backup). A negação de \"Nenhum A é B\" é \"PEA sem não\" (Existe algum módulo... que apresenta vulnerabilidade)."}]'::jsonb, 'E', 'Na negação de quantificadores, universal sempre vira existencial (e vice-versa). Use o mnemônico PEA (Pelo menos um, Existe um, Algum) — com "não" para negar TODO, e sem "não" para negar NENHUM.', 'Edital UFMS 2026 — Raciocínio Lógico (Negação de Quantificadores / Lógica de Primeira Ordem).', ARRAY['quantificadores', 'negação', 'todo', 'nenhum', 'PEA'], TRUE),
    ('54000000-0000-4000-8000-000003020003', (SELECT id FROM public.disciplines WHERE code = 'RLM' LIMIT 1), '52000000-0000-4000-8000-000003020000', 'both', 'hard', 'Autoral — Estilo FAPEC/UFMS', 2026, 'Considere a proposição composta: *"Se o sprint foi concluído e os testes foram aprovados, então o módulo entra em produção ou o cliente solicita revisão."* Assinale a alternativa que representa corretamente a **negação lógica** dessa proposição.', '[{"key":"A","text":"O sprint foi concluído ou os testes foram aprovados, e o módulo não entra em produção ou o cliente não solicita revisão.","explanation":"Incorreta. Trocou indevidamente o \"e\" do antecedente por \"ou\" e deixou de aplicar De Morgan no consequente."},{"key":"B","text":"O sprint foi concluído e os testes foram aprovados, e o módulo não entra em produção e o cliente não solicita revisão.","explanation":"Correta! Formalizando: (p ∧ q) → (r ∨ s). Aplicando MANÉ: (p ∧ q) ∧ ¬(r ∨ s). Aplicando De Morgan ao consequente: ¬(r ∨ s) ≡ ¬r ∧ ¬s. Resultado final: p ∧ q ∧ ¬r ∧ ¬s."},{"key":"C","text":"O sprint foi concluído e os testes foram aprovados, e o módulo não entra em produção ou o cliente não solicita revisão.","explanation":"Incorreta. Aplicou o MANÉ corretamente no conectivo principal, mas esqueceu de trocar \"ou\" por \"e\" ao negar (r ∨ s) pela Lei de De Morgan."},{"key":"D","text":"O sprint não foi concluído ou os testes não foram aprovados, ou o módulo entra em produção ou o cliente solicita revisão.","explanation":"Incorreta. Isso é ¬(p ∧ q) ∨ (r ∨ s) ≡ (¬p ∨ ¬q) ∨ (r ∨ s), que é **equivalente** à proposição original (NEYMAR), e não a sua negação."},{"key":"E","text":"Se o módulo não entra em produção e o cliente não solicita revisão, então o sprint não foi concluído ou os testes não foram aprovados.","explanation":"Incorreta. Trata-se de ¬(r ∨ s) → ¬(p ∧ q), ou seja, a contrapositiva (**equivalência**) da proposição original."}]'::jsonb, 'B', 'Em negações compostas, ataque primeiro o conectivo principal (aqui, a condicional → via MANÉ) e só depois distribua a negação interna com De Morgan. Confira: (p ∧ q) → (r ∨ s) só é F quando p=V, q=V, r=F e s=F.', 'Edital UFMS 2026 — Raciocínio Lógico (Leis de De Morgan e Negação da Condicional).', ARRAY['De Morgan', 'MANÉ', 'negação composta', 'condicional'], TRUE),
    ('54000000-0000-4000-8000-000003030001', (SELECT id FROM public.disciplines WHERE code = 'RLM' LIMIT 1), '52000000-0000-4000-8000-000003030000', 'both', 'easy', 'Autoral — Estilo FAPEC/UFMS', 2026, 'Considere verdadeira a seguinte regra de segurança da rede da UFMS: *"Se um pacote de rede possui certificado digital válido, então ele é aceito pelo gateway."* Com base apenas nessa proposição, assinale a alternativa **correta**.', '[{"key":"A","text":"Possuir certificado digital válido é condição suficiente para que o pacote seja aceito pelo gateway, e ser aceito pelo gateway é condição necessária para que o pacote possua certificado digital válido.","explanation":"Correta! Em p → q, o antecedente p (certificado válido) é condição suficiente para o consequente q (ser aceito), e o consequente q é condição necessária para o antecedente p."},{"key":"B","text":"Possuir certificado digital válido é condição necessária para que o pacote seja aceito pelo gateway.","explanation":"Incorreta. Isso corresponderia à recíproca q → p (\"Se é aceito, então possui certificado válido\"), que não decorre da regra dada (pode haver outra via de aceitação, como lista branca interna)."},{"key":"C","text":"Ser aceito pelo gateway é condição suficiente para que o pacote possua certificado digital válido.","explanation":"Incorreta. Também corresponde à recíproca q → p, invertendo a seta da condicional."},{"key":"D","text":"Possuir certificado digital válido é condição necessária e suficiente para que o pacote seja aceito pelo gateway.","explanation":"Incorreta. \"Necessária e suficiente\" exige uma bicondicional (p ↔ q), mas o enunciado fornece apenas uma condicional simples (p → q)."},{"key":"E","text":"Não possuir certificado digital válido é condição suficiente para que o pacote não seja aceito pelo gateway.","explanation":"Incorreta. Isso equivale à inversa ¬p → ¬q, que não é logicamente equivalente a p → q."}]'::jsonb, 'A', 'Nunca leia "se p, então q" como se fosse bicondicional. Na seta p → q: o que vem **antes** é suficiente; o que vem **depois** é necessário.', 'Edital UFMS 2026 — Raciocínio Lógico (Condição Necessária e Condição Suficiente).', ARRAY['condição suficiente', 'condição necessária', 'condicional', 'equivalência'], TRUE),
    ('54000000-0000-4000-8000-000003030002', (SELECT id FROM public.disciplines WHERE code = 'RLM' LIMIT 1), '52000000-0000-4000-8000-000003030000', 'both', 'medium', 'Autoral — Estilo FAPEC/UFMS', 2026, 'Assinale a alternativa que apresenta uma proposição logicamente **equivalente** a: *"O pull request não é aprovado no code review ou ele é mesclado à branch principal."*', '[{"key":"A","text":"Se o pull request não é aprovado no code review, então ele é mesclado à branch principal.","explanation":"Incorreta. Representa ¬p → q ≡ p ∨ q. Se p = F e q = F, a original (¬p ∨ q) é V, mas esta alternativa é F."},{"key":"B","text":"Se o pull request é mesclado à branch principal, então ele é aprovado no code review.","explanation":"Incorreta. Representa q → p (a recíproca). Se p = F e q = V, a original é V, mas q → p é F."},{"key":"C","text":"Se o pull request não é mesclado à branch principal, então ele não é aprovado no code review.","explanation":"Correta! A original tem forma ¬p ∨ q. Pela regra do NEYMAR, ¬p ∨ q ≡ p → q. Aplicando a contrapositiva, p → q ≡ ¬q → ¬p (\"Se não é mesclado, então não é aprovado\")."},{"key":"D","text":"O pull request é aprovado no code review e não é mesclado à branch principal.","explanation":"Incorreta. Representa p ∧ ¬q, que é a **negação** de ¬p ∨ q (por De Morgan), e não uma equivalência."},{"key":"E","text":"Se o pull request não é aprovado no code review, então ele não é mesclado à branch principal.","explanation":"Incorreta. Representa ¬p → ¬q ≡ p ∨ ¬q (a inversa). Se p = F e q = V, a original é V, mas esta é F."}]'::jsonb, 'C', 'Questão clássica em duas etapas: quando a banca der ¬p ∨ q e não houver p → q entre as alternativas, aplique imediatamente a contrapositiva (¬q → ¬p)!', 'Edital UFMS 2026 — Raciocínio Lógico (Equivalências da Condicional: Contrapositiva e Disjunção).', ARRAY['equivalência', 'NEYMAR', 'contrapositiva', 'disjunção'], TRUE),
    ('54000000-0000-4000-8000-000003030003', (SELECT id FROM public.disciplines WHERE code = 'RLM' LIMIT 1), '52000000-0000-4000-8000-000003030000', 'both', 'hard', 'Autoral — Estilo FAPEC/UFMS', 2026, 'Julgue as assertivas a seguir sobre equivalência lógica (≡), implicação lógica (⇒) e propriedades algébricas das proposições:

I. p ∧ (p ∨ q) ≡ p (Lei da Absorção).
II. (p ∧ q) ⇒ (p ∨ q), porém (p ∧ q) não é logicamente equivalente a (p ∨ q).
III. p ∨ (q ∧ r) ≡ (p ∨ q) ∧ (p ∨ r) (Lei Distributiva).
IV. (p → q) ≡ (q → p), pois a condicional satisfaz a propriedade comutativa.

Assinale a alternativa correta.', '[{"key":"A","text":"Apenas I e III estão corretas.","explanation":"Incorreta. A assertiva II também está correta, pois ((p ∧ q) → (p ∨ q)) é uma tautologia (implicação lógica), mas os conectivos diferem quando p e q têm valores distintos."},{"key":"B","text":"Apenas II e IV estão corretas.","explanation":"Incorreta. I e III estão corretas, enquanto IV é falsa porque a condicional não é comutativa."},{"key":"C","text":"Apenas I e II estão corretas.","explanation":"Incorreta. A assertiva III também está correta — a disjunção distribui sobre a conjunção."},{"key":"D","text":"Apenas I, II e III estão corretas.","explanation":"Correta! I é a Lei da Absorção (sempre igual a p); II mostra que toda linha em que p ∧ q é V também torna p ∨ q = V, sem reciprocidade; III é a distributiva de ∨ sobre ∧; IV é falsa (para p = F e q = V, p → q = V, mas q → p = F)."},{"key":"E","text":"Todas (I, II, III e IV) estão corretas.","explanation":"Incorreta. A assertiva IV é falsa: a condicional (→) é o único conectivo binário clássico que **não** é comutativo."}]'::jsonb, 'D', 'Na álgebra proposicional, diferentemente da aritmética comum (em que só × distribui sobre +), na lógica **tanto ∧ distribui sobre ∨ quanto ∨ distribui sobre ∧**. Já a condicional não é comutativa nem associativa.', 'Edital UFMS 2026 — Raciocínio Lógico (Álgebra Proposicional, Equivalência e Implicação).', ARRAY['absorção', 'distributiva', 'implicação lógica', 'comutativa'], TRUE),
    ('54000000-0000-4000-8000-000003040001', (SELECT id FROM public.disciplines WHERE code = 'RLM' LIMIT 1), '52000000-0000-4000-8000-000003040000', 'both', 'easy', 'Autoral — Estilo FAPEC/UFMS', 2026, 'A respeito da validade de argumentos dedutivos na Lógica Formal, assinale a alternativa **correta**.', '[{"key":"A","text":"Todo argumento composto por premissas verdadeiras e conclusão verdadeira é necessariamente válido.","explanation":"Incorreta. A verdade isolada das frases não garante nexo dedutivo; ex.: \"Campo Grande é capital de MS (V); logo, 2 + 2 = 4 (V)\" ou uma afirmação do consequente com p = V e q = V continuam formalmente inválidos."},{"key":"B","text":"Um argumento válido não pode conter premissas falsas.","explanation":"Incorreta. A validade diz respeito apenas à forma lógica. Um argumento válido pode ter premissas falsas (embora nesse caso não seja chamado de sólido)."},{"key":"C","text":"Um argumento válido apresenta sempre conclusão verdadeira na realidade fática.","explanation":"Incorreta. Só há garantia de conclusão verdadeira quando o argumento é **válido e tem todas as premissas verdadeiras** (argumento sólido)."},{"key":"D","text":"Um argumento inválido possui sempre conclusão falsa.","explanation":"Incorreta. Um argumento inválido pode ter conclusão verdadeira por mera coincidência; a invalidade significa apenas que a conclusão não decorre obrigatoriamente das premissas."},{"key":"E","text":"Um argumento é válido se, e somente se, for impossível que todas as suas premissas sejam verdadeiras e, simultaneamente, sua conclusão seja falsa.","explanation":"Correta! Essa é a definição exata de validade dedutiva: a verdade conjunta das premissas preserva necessariamente a verdade da conclusão."}]'::jsonb, 'E', 'Guarde a combinação proibida em argumentos válidos: **Premissas = V e Conclusão = F**. Todas as outras combinações (F→F, F→V, V→V) podem ocorrer em argumentos válidos.', 'Edital UFMS 2026 — Raciocínio Lógico (Teoria da Argumentação Dedutiva).', ARRAY['validade', 'solidez', 'argumento', 'lógica dedutiva'], TRUE),
    ('54000000-0000-4000-8000-000003040002', (SELECT id FROM public.disciplines WHERE code = 'RLM' LIMIT 1), '52000000-0000-4000-8000-000003040000', 'both', 'medium', 'Autoral — Estilo FAPEC/UFMS', 2026, 'Considere verdadeiras as cinco premissas abaixo sobre o fluxo de desenvolvimento de um sistema da UFMS:

- P1: Se o requisito é aprovado pelo PO, então a tarefa entra na Sprint.
- P2: Se a tarefa entra na Sprint, então o desenvolvedor cria o branch de código.
- P3: Se o servidor Git está em manutenção, então o desenvolvedor não cria o branch de código.
- P4: O analista de QA libera a homologação ou o servidor Git está em manutenção.
- P5: O analista de QA não libera a homologação.

A partir dessas premissas, conclui-se **necessariamente** que:', '[{"key":"A","text":"O servidor Git não está em manutenção e a tarefa entra na Sprint.","explanation":"Incorreta. Ambas as afirmações são falsas: por P4 e P5, o servidor Git **está** em manutenção; e a tarefa **não** entra na Sprint."},{"key":"B","text":"O requisito não é aprovado pelo PO e a tarefa não entra na Sprint.","explanation":"Correta! Encadeando: P5 dá ¬h (h = F). Em P4 (h ∨ m), como h = F, segue m = V (Silogismo Disjuntivo). Em P3 (m → ¬b), segue ¬b = V, isto é, b = F (Modus Ponens). Em P2 (s → b), segue s = F (Modus Tollens). Em P1 (r → s), segue r = F (Modus Tollens). Logo, ¬r ∧ ¬s é verdadeira."},{"key":"C","text":"O desenvolvedor cria o branch de código e o requisito é aprovado pelo PO.","explanation":"Incorreta. Como m = V e P3 (m → ¬b) é verdadeira, o desenvolvedor **não** cria o branch (b = F), o que derruba s e r."},{"key":"D","text":"O requisito é aprovado pelo PO, mas a tarefa não entra na Sprint.","explanation":"Incorreta. Essa conjunção (r ∧ ¬s) falsificaria P1 (r → s), pois geraria V → F = F."},{"key":"E","text":"A tarefa não entra na Sprint, mas o desenvolvedor cria o branch de código.","explanation":"Incorreta. A segunda parte (b = V) contradiz P3, já que o servidor Git está em manutenção (m = V)."}]'::jsonb, 'B', 'Comece sempre de baixo para cima quando a premissa simples estiver no final! A valoração única encontrada foi: h = F, m = V, b = F, s = F, r = F.', 'Edital UFMS 2026 — Raciocínio Lógico (Regras de Inferência: SD, MP e MT).', ARRAY['Modus Tollens', 'Modus Ponens', 'silogismo disjuntivo', 'dedução'], TRUE),
    ('54000000-0000-4000-8000-000003040003', (SELECT id FROM public.disciplines WHERE code = 'RLM' LIMIT 1), '52000000-0000-4000-8000-000003040000', 'both', 'hard', 'Autoral — Estilo FAPEC/UFMS', 2026, 'Assinale a alternativa que apresenta um argumento formalmente **INVÁLIDO** (falácia lógica).', '[{"key":"A","text":"P1: Se o firewall não bloqueia a porta, então o tráfego é permitido. P2: O tráfego não é permitido. Conclusão: O firewall bloqueia a porta.","explanation":"Incorreta. O argumento é VÁLIDO: tem forma ¬p → q; ¬q ⊢ p, uma aplicação correta de Modus Tollens com dupla negação ¬(¬p) ≡ p."},{"key":"B","text":"P1: O cache expirou ou a consulta não foi otimizada. P2: A consulta foi otimizada. Conclusão: O cache expirou.","explanation":"Incorreta. O argumento é VÁLIDO: tem forma p ∨ ¬q; q ⊢ p. Como q = V torna ¬q = F, o Silogismo Disjuntivo obriga p = V."},{"key":"C","text":"P1: Se o usuário tem permissão de administrador, então o log de auditoria não é suprimido. P2: O log de auditoria não foi suprimido. Conclusão: O usuário tem permissão de administrador.","explanation":"Correta! Este argumento é **INVÁLIDO** — trata-se da **falácia da afirmação do consequente** (p → ¬q; ¬q ⊢ p). Contraexemplo: se o usuário for comum (p = F) e o log não for suprimido (¬q = V), P1 = (F → V) = V e P2 = V, mas a conclusão p é F!"},{"key":"D","text":"P1: Se a API retorna erro 500, então o monitoramento abre chamado. P2: Se o monitoramento abre chamado, então a equipe não encerra o plantão. Conclusão: Se a equipe encerra o plantão, então a API não retorna erro 500.","explanation":"Incorreta. O argumento é VÁLIDO: por Silogismo Hipotético, P1 e P2 dão p → ¬r, e a conclusão é r → ¬p, sua contrapositiva equivalente."},{"key":"E","text":"P1: Se o token expirou, então a sessão é encerrada. P2: O token expirou. Conclusão: A sessão é encerrada ou o servidor reinicia.","explanation":"Incorreta. O argumento é VÁLIDO: por Modus Ponens obtém-se q (\"sessão encerrada\"); pela regra da Adição, se q = V, então q ∨ r é necessariamente V para qualquer r."}]'::jsonb, 'C', 'Quando há negações no meio das frases, traduza tudo para símbolos (p, q, r) antes de julgar. A estrutura (X → Y ; Y ⊢ X) é sempre a falácia da afirmação do consequente, mesmo quando Y é uma frase negada (¬q).', 'Edital UFMS 2026 — Raciocínio Lógico (Validade de Argumentos e Falácias Formais).', ARRAY['falácia', 'afirmação do consequente', 'contraexemplo', 'regras de inferência'], TRUE),
    ('54000000-0000-4000-8000-000003050001', (SELECT id FROM public.disciplines WHERE code = 'RLM' LIMIT 1), '52000000-0000-4000-8000-000003050000', 'both', 'easy', 'Autoral — Estilo FAPEC/UFMS', 2026, 'Em uma capacitação promovida pela UFMS para **120 servidores técnico-administrativos**, **75** participaram da oficina de Scrum, **62** participaram da oficina de Kanban e **15** não participaram de nenhuma das duas oficinas. Quantos servidores participaram **apenas** da oficina de Scrum?', '[{"key":"A","text":"17","explanation":"Incorreta. Esse valor surge ao ignorar os 15 servidores que não participaram de nenhuma oficina (75 + 62 − 120 = 17)."},{"key":"B","text":"30","explanation":"Incorreta. 30 é a quantidade de servidores que participaram **apenas** da oficina de Kanban (62 − 32 = 30)."},{"key":"C","text":"32","explanation":"Incorreta. 32 é a interseção n(S ∩ K), ou seja, quem participou de **ambas** as oficinas — falta subtrair de 75."},{"key":"D","text":"43","explanation":"Correta! Total na união: n(S ∪ K) = 120 − 15 = 105. Interseção: n(S ∩ K) = 75 + 62 − 105 = 137 − 105 = 32. Apenas Scrum: 75 − 32 = 43. Conferência: 43 + 32 + 30 + 15 = 120."},{"key":"E","text":"58","explanation":"Incorreta. Resultado de calcular 75 − 17, usando a interseção errada obtida ao esquecer os 15 servidores de fora."}]'::jsonb, 'D', 'Sempre faça a prova real somando as quatro regiões disjuntas: só A + ambos + só B + nenhum = total (43 + 32 + 30 + 15 = 120).', 'Edital UFMS 2026 — Raciocínio Lógico (Operações com Conjuntos e Inclusão-Exclusão).', ARRAY['conjuntos', 'Venn', 'inclusão-exclusão', 'diferença'], TRUE),
    ('54000000-0000-4000-8000-000003050002', (SELECT id FROM public.disciplines WHERE code = 'RLM' LIMIT 1), '52000000-0000-4000-8000-000003050000', 'both', 'medium', 'Autoral — Estilo FAPEC/UFMS', 2026, 'Considere verdadeiras as seguintes afirmações sobre uma equipe de TI:

I. *"Todo analista de requisitos é servidor efetivo."*
II. *"Algum desenvolvedor é analista de requisitos."*
III. *"Nenhum estagiário é servidor efetivo."*

Com base nos diagramas de Euler-Venn, é **necessariamente verdadeiro** concluir que:', '[{"key":"A","text":"Algum desenvolvedor não é estagiário.","explanation":"Correta! Por II, existe ao menos um indivíduo x que é desenvolvedor e analista de requisitos (x ∈ D ∩ R). Por I (R ⊂ E), esse x é servidor efetivo (x ∈ E). Por III (G ∩ E = ∅), como x ∈ E, segue que x ∉ G. Logo, x é desenvolvedor e não é estagiário!"},{"key":"B","text":"Nenhum desenvolvedor é estagiário.","explanation":"Incorreta. Nada impede que exista outro desenvolvedor y fora de E que seja estagiário (ex.: R = {1}, E = {1, 2}, D = {1, 3}, G = {3} satisfaz I, II e III)."},{"key":"C","text":"Todo servidor efetivo é analista de requisitos.","explanation":"Incorreta. Inversão indevida de R ⊂ E para E ⊂ R; podem existir servidores efetivos que não são analistas de requisitos."},{"key":"D","text":"Todo desenvolvedor é servidor efetivo.","explanation":"Incorreta. A premissa II garante apenas que **algum** desenvolvedor pertence a R (e, logo, a E), não todos."},{"key":"E","text":"Algum estagiário é analista de requisitos.","explanation":"Incorreta. Como R ⊂ E e G ∩ E = ∅, conclui-se justamente o oposto: **nenhum** estagiário é analista de requisitos (G ∩ R = ∅)."}]'::jsonb, 'A', 'Uma técnica infalível para validar silogismos é montar um conjunto numérico mínimo de teste. Com R = {1}, E = {1, 2}, D = {1, 3} e G = {3}, todas as premissas são verdadeiras e apenas a alternativa A sobrevive!', 'Edital UFMS 2026 — Raciocínio Lógico (Diagramas de Euler-Venn e Silogismos Categóricos).', ARRAY['Euler-Venn', 'silogismo', 'diagramas lógicos', 'quantificadores'], TRUE),
    ('54000000-0000-4000-8000-000003050003', (SELECT id FROM public.disciplines WHERE code = 'RLM' LIMIT 1), '52000000-0000-4000-8000-000003050000', 'both', 'hard', 'Autoral — Estilo FAPEC/UFMS', 2026, 'Uma pesquisa com **200 profissionais de TI** avaliou o domínio de três linguagens — Python (P), Java (J) e SQL (S) — obtendo os seguintes dados:

- 90 dominam Python; 70 dominam Java; 100 dominam SQL;
- 32 dominam Python e Java; 40 dominam Python e SQL; 30 dominam Java e SQL;
- 24 não dominam nenhuma das três linguagens.

Quantos profissionais dominam **exatamente duas** dessas três linguagens?', '[{"key":"A","text":"18","explanation":"Incorreta. 18 corresponde a n(P ∩ J ∩ S), isto é, os profissionais que dominam **as três** linguagens simultaneamente."},{"key":"B","text":"84","explanation":"Incorreta. Resulta de fazer (32 + 40 + 30) − 18 = 84, erro clássico de subtrair a interseção tripla apenas uma vez em vez de três."},{"key":"C","text":"66","explanation":"Incorreta. 66 = 48 + 18 corresponde aos profissionais que dominam **pelo menos duas** linguagens (inclui os 18 que dominam todas as três)."},{"key":"D","text":"102","explanation":"Incorreta. 102 = 32 + 40 + 30 é a soma bruta das interseções duplas, contando a interseção tripla (18) três vezes."},{"key":"E","text":"48","explanation":"Correta! Primeiro achamos a união: n(P ∪ J ∪ S) = 200 − 24 = 176. Pela inclusão-exclusão: 176 = 90 + 70 + 100 − 32 − 40 − 30 + x → 176 = 158 + x → x = 18. Regiões de exatamente duas linguagens: só P e J = 32 − 18 = 14; só P e S = 40 − 18 = 22; só J e S = 30 − 18 = 12. Total = 14 + 22 + 12 = 48."}]'::jsonb, 'E', 'Conferência completa das 8 regiões: só P = 36, só J = 26, só S = 48 (soma = 110); exatamente duas = 14 + 22 + 12 = 48; todas as três = 18; nenhuma = 24. Total: 110 + 48 + 18 + 24 = 200!', 'Edital UFMS 2026 — Raciocínio Lógico (Princípio da Inclusão-Exclusão para 3 Conjuntos).', ARRAY['três conjuntos', 'inclusão-exclusão', 'exatamente dois', 'Venn'], TRUE),
    ('54000000-0000-4000-8000-000003060001', (SELECT id FROM public.disciplines WHERE code = 'RLM' LIMIT 1), '52000000-0000-4000-8000-000003060000', 'both', 'easy', 'Autoral — Estilo FAPEC/UFMS', 2026, 'Observe a sequência numérica a seguir, composta segundo uma regra lógica bem definida:

**3, 7, 13, 21, 31, 43, ...**

Mantendo-se o mesmo padrão, qual é o **8º termo** dessa sequência?', '[{"key":"A","text":"55","explanation":"Incorreta. Obtém-se 55 somando +12 novamente a 43, ignorando que a diferença cresce de 2 em 2."},{"key":"B","text":"57","explanation":"Incorreta. Atenção ao comando! 57 (= 43 + 14) é o **7º termo**, mas a questão pede o **8º termo**."},{"key":"C","text":"73","explanation":"Correta! As diferenças de 1ª ordem são: +4, +6, +8, +10, +12 (PA de razão +2 — sequência de 2ª ordem). Assim, o 7º termo é 43 + 14 = 57 e o 8º termo é 57 + 16 = 73. (Conferência pela fórmula aₙ = n² + n + 1: 8² + 8 + 1 = 73.)"},{"key":"D","text":"71","explanation":"Incorreta. Repetiu a diferença +14 do 7º para o 8º termo (57 + 14 = 71) em vez de avançar para +16."},{"key":"E","text":"69","explanation":"Incorreta. Somou +12 e +14 a partir do 6º termo (43 + 12 + 14 = 69), esquecendo que +12 já havia sido usado para chegar a 43."}]'::jsonb, 'C', 'Quando as diferenças de 1ª ordem não forem constantes, calcule as diferenças das diferenças (2ª ordem). E sempre marque os índices a₁, a₂, ..., a₈ acima dos números para não errar a posição pedida.', 'Edital UFMS 2026 — Raciocínio Lógico (Sequências Numéricas / PA de 2ª Ordem).', ARRAY['sequência numérica', 'segunda ordem', 'PA', 'termo geral'], TRUE),
    ('54000000-0000-4000-8000-000003060002', (SELECT id FROM public.disciplines WHERE code = 'RLM' LIMIT 1), '52000000-0000-4000-8000-000003060000', 'both', 'medium', 'Autoral — Estilo FAPEC/UFMS', 2026, 'Um sistema de versionamento identifica pacotes de atualização segundo a sequência alfanumérica abaixo (considere o alfabeto oficial de **26 letras**, incluindo **K, W e Y**):

**H3, L5, P9, T17, ?**

Seguindo rigorosamente o padrão, qual código substitui a interrogação?', '[{"key":"A","text":"W33","explanation":"Incorreta. O número 33 está correto, mas W ocupa a 23ª posição (salto de apenas +3 a partir de T = 20, em vez de +4)."},{"key":"B","text":"Y33","explanation":"Incorreta. Erro clássico de desconsiderar a letra W no alfabeto de 26 letras ao saltar 3 letras após T."},{"key":"C","text":"X31","explanation":"Incorreta. A letra X está correta, mas o número deveria ser 17 + 16 = 33 (as diferenças dobram: +2, +4, +8, +16)."},{"key":"D","text":"X33","explanation":"Correta! Letras (+4 no alfabeto de 26 letras, pulando 3): H(8) → L(12, pula I,J,K) → P(16, pula M,N,O) → T(20, pula Q,R,S) → **X(24, pula U,V,W)**. Números: 3 → 5 (+2) → 9 (+4) → 17 (+8) → **33 (+16)** (também aₙ = 2·aₙ₋₁ − 1 = 2ⁿ + 1)."},{"key":"E","text":"Z35","explanation":"Incorreta. Tanto a letra (Z = 26) quanto o número (35) violam as leis de formação da sequência."}]'::jsonb, 'D', 'Em sequências alfanuméricas, resolva letras e números separadamente. Numerar as letras elimina erros de contagem — especialmente ao atravessar K(11), W(23) e Y(25).', 'Edital UFMS 2026 — Raciocínio Lógico (Sequências Alfabéticas e Numéricas).', ARRAY['sequência alfabética', 'alfanumérico', 'PG de diferenças', '26 letras'], TRUE),
    ('54000000-0000-4000-8000-000003060003', (SELECT id FROM public.disciplines WHERE code = 'RLM' LIMIT 1), '52000000-0000-4000-8000-000003060000', 'both', 'hard', 'Autoral — Estilo FAPEC/UFMS', 2026, 'Um painel de monitoramento gera etiquetas combinando simultaneamente dois ciclos independentes que se repetem indefinidamente a partir da **1ª posição**:

- **Ciclo de letras (período 6):** A, G, E, T, I, C, A, G, E, T, I, C, ...
- **Ciclo figural (período 5):** Triângulo, Quadrado, Pentágono, Hexágono, Heptágono, Triângulo, ...

Assim, a 1ª etiqueta é **(A, Triângulo)**, a 2ª é **(G, Quadrado)**, e assim por diante. Qual etiqueta aparecerá na **2028ª posição** e em qual posição o par **(A, Triângulo)** se repetirá pela **primeira vez** após o início?', '[{"key":"A","text":"Par (C, Pentágono) na 2028ª posição; primeira repetição na 31ª posição.","explanation":"Correta! Letras: 2028 ÷ 6 = 338 com **resto 0** → última letra do ciclo = **C**. Figuras: 2028 ÷ 5 = 405 com **resto 3** → 3ª figura = **Pentágono**. Repetição de (A, Triângulo): MMC(6, 5) = 30; como o início está na posição 1, a primeira repetição ocorre em 1 + 30 = **31ª posição**."},{"key":"B","text":"Par (A, Pentágono) na 2028ª posição; primeira repetição na 30ª posição.","explanation":"Incorreta. Cometeu as duas pegadinhas clássicas: associou resto 0 à 1ª letra (A) em vez da última (C) e esqueceu de somar 1 ao MMC(6, 5)."},{"key":"C","text":"Par (C, Pentágono) na 2028ª posição; primeira repetição na 30ª posição.","explanation":"Incorreta. A etiqueta da 2028ª posição está correta, mas a 30ª posição tem resto 0 em ambos os ciclos, exibindo **(C, Heptágono)** — o reinício **(A, Triângulo)** só ocorre na 31ª."},{"key":"D","text":"Par (C, Hexágono) na 2028ª posição; primeira repetição na 31ª posição.","explanation":"Incorreta. Como 2028 = 5 × 405 + 3, a figura correta é a 3ª (Pentágono), e não a 4ª (Hexágono)."},{"key":"E","text":"Par (I, Quadrado) na 2028ª posição; primeira repetição na 12ª posição.","explanation":"Incorreta. Errou ambos os restos e somou os períodos (6 + 5 + 1 = 12) em vez de calcular o MMC(6, 5) = 30."}]'::jsonb, 'A', 'Conferência rápida de divisibilidade: 2028 é par e a soma dos dígitos é 2 + 0 + 2 + 8 = 12 (múltiplo de 3), logo 2028 é múltiplo de 6 (resto 0 → última letra C). E 2028 termina em 8 → resto 3 na divisão por 5 (Pentágono).', 'Edital UFMS 2026 — Raciocínio Lógico (Sequências Cíclicas, Figurais e Aritmética Modular).', ARRAY['sequência cíclica', 'resto da divisão', 'MMC', 'sequência figural'], TRUE),
    ('54000000-0000-4000-8000-000003070001', (SELECT id FROM public.disciplines WHERE code = 'RLM' LIMIT 1), '52000000-0000-4000-8000-000003070000', 'both', 'easy', 'Autoral — Estilo FAPEC/UFMS', 2026, 'O desenvolvimento de um novo portal da UFMS começou em uma **quinta-feira**, e o contrato estipula a entrega exatamente **165 dias** corridos após a data de início. Em qual dia da semana ocorrerá a entrega?', '[{"key":"A","text":"Domingo.","explanation":"Incorreta. Domingo corresponde a avançar 3 dias a partir de quinta-feira, mas o resto de 165 ÷ 7 é 4."},{"key":"B","text":"Segunda-feira.","explanation":"Correta! Dividindo 165 ÷ 7, obtemos quociente 23 (23 × 7 = 161) e **resto 4**. Avançando 4 dias a partir de quinta-feira: sexta (+1), sábado (+2), domingo (+3), **segunda-feira (+4)**."},{"key":"C","text":"Terça-feira.","explanation":"Incorreta. Terça-feira corresponde a avançar 5 dias (resto 5), e não 4."},{"key":"D","text":"Quarta-feira.","explanation":"Incorreta. Quarta-feira corresponde a avançar 6 dias (ou recuar 1 dia)."},{"key":"E","text":"Sexta-feira.","explanation":"Incorreta. Sexta-feira corresponde a resto 1, erro comum de divisão incorreta."}]'::jsonb, 'B', 'Todo múltiplo de 7 retorna exatamente ao dia inicial (dia 161 = quinta-feira). Conte os 4 dias restantes um a um nos dedos para zerar o risco de erro por distração.', 'Edital UFMS 2026 — Raciocínio Lógico (Orientação Temporal / Aritmética Modular mod 7).', ARRAY['dias da semana', 'módulo 7', 'orientação temporal', 'calendário'], TRUE),
    ('54000000-0000-4000-8000-000003070002', (SELECT id FROM public.disciplines WHERE code = 'RLM' LIMIT 1), '52000000-0000-4000-8000-000003070000', 'both', 'medium', 'Autoral — Estilo FAPEC/UFMS', 2026, 'Um técnico de redes está no pátio da UFMS voltado inicialmente para o **Norte (N)**. Sem sair do lugar, ele executa, em sequência, quatro giros:

1. **135°** no sentido **horário**;
2. **90°** no sentido **anti-horário**;
3. **225°** no sentido **horário**;
4. **45°** no sentido **anti-horário**.

Ao término da sequência, para qual direção o técnico estará voltado?', '[{"key":"A","text":"Noroeste (NO).","explanation":"Incorreta. Noroeste corresponde a 315° (ou −45°), resultado de errar a soma dos giros."},{"key":"B","text":"Sudeste (SE).","explanation":"Incorreta. Sudeste corresponde a +135° (horário); o saldo líquido é **−135°** (anti-horário), equivalente a +225°."},{"key":"C","text":"Oeste (O).","explanation":"Incorreta. Oeste (270°) é a direção ao final do 3º giro — faltou aplicar o 4º giro de 45° no sentido anti-horário."},{"key":"D","text":"Nordeste (NE).","explanation":"Incorreta. Nordeste (45°) é apenas a posição intermediária após o 2º giro (135° − 90° = 45°)."},{"key":"E","text":"Sudoeste (SO).","explanation":"Correta! Somando os giros a partir de N = 0°: horários = 135° + 225° = +360°; anti-horários = −90° − 45° = −135°. Saldo = 360° − 135° = **225°**, que corresponde a **Sudoeste (SO)**. Passo a passo: N(0°) → SE(135°) → NE(45°) → O(270°) → SO(225°)."}]'::jsonb, 'E', 'Faça sempre pelos dois métodos (saldo algébrico e passo a passo): como 135° + 225° = 360° (uma volta completa, volta ao Norte), bastou girar 90° + 45° = 135° no sentido anti-horário a partir do Norte → Sudoeste!', 'Edital UFMS 2026 — Raciocínio Lógico (Orientação Espacial, Rosa dos Ventos e Rotações).', ARRAY['rosa dos ventos', 'rotações', 'pontos colaterais', 'orientação espacial'], TRUE),
    ('54000000-0000-4000-8000-000003070003', (SELECT id FROM public.disciplines WHERE code = 'RLM' LIMIT 1), '52000000-0000-4000-8000-000003070000', 'both', 'hard', 'Autoral — Estilo FAPEC/UFMS', 2026, 'Sabendo que **15 de janeiro de 2026** cai em uma **quinta-feira**, em qual dia da semana cairá **15 de janeiro de 2036**?', '[{"key":"A","text":"Domingo.","explanation":"Incorreta. Esse resultado ignora completamente os anos bissextos: 10 ≡ 3 (mod 7), levando quinta + 3 = domingo."},{"key":"B","text":"Segunda-feira.","explanation":"Incorreta. Contabiliza apenas 1 dia bissexto no período (10 + 1 = 11 ≡ 4 mod 7 → segunda), quando na verdade o intervalo cruza **dois** dias 29 de fevereiro (2028 e 2032)."},{"key":"C","text":"Terça-feira.","explanation":"Correta! De 15/01/2026 a 15/01/2036 passam-se 10 anos. Os dias 29 de fevereiro **dentro** desse intervalo são apenas **29/02/2028** e **29/02/2032** (29/02/2036 ainda não ocorreu em 15/01/2036!). Deslocamento total: 10 + 2 = 12 dias (ou 3652 dias). Como 12 ≡ **5 (mod 7)**, quinta-feira + 5 = **terça-feira**."},{"key":"D","text":"Quarta-feira.","explanation":"Incorreta. Pegadinha clássica! Surge ao somar indevidamente o dia 29/02/2036 (10 + 3 = 13 ≡ 6 mod 7 → quarta), esquecendo que 15 de janeiro vem **antes** de 29 de fevereiro."},{"key":"E","text":"Quinta-feira.","explanation":"Incorreta. Exigiria um deslocamento de 14 dias (múltiplo de 7), o que só ocorreria se houvesse 4 dias bissextos no intervalo."}]'::jsonb, 'C', 'Verificação em dias corridos: 8 anos comuns × 365 + 2 anos com 29/02 × 366 = 2920 + 732 = 3652 dias. Dividindo 3652 ÷ 7 = 521 com resto 5 → quinta + 5 = terça-feira (equivalente a recuar 2 dias da quinta!).', 'Edital UFMS 2026 — Raciocínio Lógico (Calendário Gregoriano, Anos Bissextos e Aritmética Modular).', ARRAY['ano bissexto', 'calendário', 'módulo 7', 'orientação temporal'], TRUE),
    ('54000000-0000-4000-8000-000003080001', (SELECT id FROM public.disciplines WHERE code = 'RLM' LIMIT 1), '52000000-0000-4000-8000-000003080000', 'both', 'easy', 'Autoral — Estilo FAPEC/UFMS', 2026, 'Três analistas de TI da UFMS — Ana, Bruno e Carla — atuam em três campi distintos (Campo Grande, Corumbá e Três Lagoas) e lideram, cada um, um sistema diferente (Passaporte, SIGProj e Siscad), sem repetições. Sabe-se que:

I. Bruno lidera o Siscad e não atua em Campo Grande.
II. Quem atua em Corumbá lidera o Passaporte.
III. Carla não atua em Corumbá.

Com base nessas informações, é correto afirmar que:', '[{"key":"A","text":"Ana atua em Três Lagoas e lidera o Passaporte.","explanation":"Incorreta. Ana realmente lidera o Passaporte, mas atua em Corumbá (pista II), e não em Três Lagoas."},{"key":"B","text":"Carla atua em Campo Grande e lidera o SIGProj.","explanation":"Correta! Como Bruno lidera o Siscad (I), ele não está em Corumbá (pois Corumbá é Passaporte, por II) nem em Campo Grande (I), logo Bruno atua em Três Lagoas. Como Carla não está em Corumbá (III), Ana está em Corumbá (e lidera o Passaporte, por II). Sobra para Carla o campus Campo Grande e o sistema SIGProj."},{"key":"C","text":"Bruno atua em Corumbá e lidera o Siscad.","explanation":"Incorreta. Quem atua em Corumbá lidera o Passaporte (pista II); como Bruno lidera o Siscad, ele não pode atuar em Corumbá."},{"key":"D","text":"Ana atua em Campo Grande e lidera o SIGProj.","explanation":"Incorreta. Essa alternativa inverte completamente as atribuições de Ana (Corumbá / Passaporte) e Carla (Campo Grande / SIGProj)."},{"key":"E","text":"Carla atua em Três Lagoas e lidera o Passaporte.","explanation":"Incorreta. Três Lagoas pertence a Bruno (Siscad) e o Passaporte pertence a Ana (Corumbá)."}]'::jsonb, 'B', 'Em associações 3×3, combine pistas negativas com pistas relacionais: "Bruno = Siscad" + "Corumbá = Passaporte" gera imediatamente a negação oculta "Bruno ≠ Corumbá".', 'Edital UFMS 2026 — Raciocínio Lógico (Associação Lógica)', ARRAY['associação lógica', 'tabela de dupla entrada', 'eliminação'], TRUE),
    ('54000000-0000-4000-8000-000003080002', (SELECT id FROM public.disciplines WHERE code = 'RLM' LIMIT 1), '52000000-0000-4000-8000-000003080000', 'both', 'medium', 'Autoral — Estilo FAPEC/UFMS', 2026, 'Um edifício administrativo da UFMS possui 5 andares (numerados do 1º ao 5º, de baixo para cima). Cada andar abriga exatamente uma unidade: AGETIC, PROECE, PROGEP, PROGRAD e PROPP. Considere as seguintes pistas:

I. A AGETIC está imediatamente acima da PROGEP.
II. A PROPP está em um andar acima da AGETIC, mas não ocupa o 5º andar.
III. Há exatamente dois andares entre a PROGEP e a PROECE.
IV. A PROGRAD não ocupa o 1º andar.

Assinale a alternativa que apresenta as unidades situadas, respectivamente, no 3º e no 4º andares.', '[{"key":"A","text":"AGETIC e PROPP.","explanation":"Incorreta. Isso ocorreria se a PROGEP estivesse no 2º andar, AGETIC no 3º, PROPP no 4º e PROECE no 5º — mas aí a PROGRAD ficaria no 1º andar, violando a pista IV."},{"key":"B","text":"AGETIC e PROECE.","explanation":"Incorreta. A AGETIC ocupa o 2º andar (imediatamente acima da PROGEP, no 1º), e não o 3º andar."},{"key":"C","text":"PROECE e PROPP.","explanation":"Incorreta. A ordem está invertida: a PROPP ocupa o 3º andar e a PROECE ocupa o 4º andar."},{"key":"D","text":"PROPP e PROECE.","explanation":"Correta! Pelas pistas I e II (AGETIC = PROGEP + 1 e AGETIC < PROPP ≤ 4), só há três triplas possíveis para (PROGEP, AGETIC, PROPP): (1,2,3), (1,2,4) e (2,3,4). Em (1,2,4), a pista III exige PROECE no 4º andar (conflito com PROPP). Em (2,3,4), a pista III põe PROECE no 5º andar, forçando PROGRAD no 1º (viola IV). Logo, vale (1,2,3): 1º PROGEP, 2º AGETIC, 3º PROPP, 4º PROECE (2º e 3º ficam entre 1º e 4º) e 5º PROGRAD."},{"key":"E","text":"PROPP e PROGRAD.","explanation":"Incorreta. A PROPP está no 3º andar, mas a PROGRAD ocupa o 5º andar (o 4º andar é da PROECE)."}]'::jsonb, 'D', 'Teste exaustivamente as posições do bloco colado (PROGEP, AGETIC) e lembre-se de que "2 andares entre X e Y" significa |Y − X| = 3.', 'Edital UFMS 2026 — Raciocínio Lógico (Ordenação Vertical)', ARRAY['ordenação', 'prédios', 'eliminação de casos'], TRUE),
    ('54000000-0000-4000-8000-000003080003', (SELECT id FROM public.disciplines WHERE code = 'RLM' LIMIT 1), '52000000-0000-4000-8000-000003080000', 'both', 'hard', 'Autoral — Estilo FAPEC/UFMS', 2026, 'Seis servidores da AGETIC (Daniel, Elisa, Fábio, Gisele, Heitor e Iara) sentam-se igualmente espaçados ao redor de uma mesa circular, todos voltados para o centro. Sabe-se que:

I. Daniel senta-se diametralmente oposto a Elisa.
II. Fábio senta-se imediatamente à direita de Daniel.
III. Gisele senta-se diametralmente oposta a Heitor.
IV. Heitor não se senta ao lado de Daniel.

Considerando sempre o referencial de quem está sentado e voltado para o centro, quem se senta imediatamente à direita de Elisa e quem se senta imediatamente à esquerda de Daniel, respectivamente?', '[{"key":"A","text":"Iara e Gisele.","explanation":"Correta! Numerando os assentos de 1 a 6 no sentido anti-horário (de modo que, olhando para o centro, a direita de k é k + 1 e a esquerda é k − 1): fixe Daniel = 1 (6h). Por I, Elisa = 4 (12h). Por II, Fábio = 2 (4h). Os pares opostos são (1,4), (2,5) e (3,6); como 2 já é Fábio, por III {Gisele, Heitor} = {3,6}, restando Iara = 5 (oposta a Fábio). Por IV, Heitor ≠ 6 (vizinho de Daniel), logo Heitor = 3 e Gisele = 6. Assim, à direita de Elisa (4) está o assento 5 (Iara), e à esquerda de Daniel (1) está o assento 6 (Gisele)."},{"key":"B","text":"Heitor e Gisele.","explanation":"Incorreta. Armadilha clássica de referencial: Heitor (assento 3, 2h) está à direita do observador da folha, mas à ESQUERDA de Elisa (que está às 12h olhando para baixo)."},{"key":"C","text":"Iara e Heitor.","explanation":"Incorreta. Heitor não pode estar à esquerda de Daniel, pois a pista IV proíbe que Heitor se sente ao lado de Daniel."},{"key":"D","text":"Heitor e Iara.","explanation":"Incorreta. Iara está diametralmente oposta a Fábio (ao lado de Elisa e Gisele), e não ao lado de Daniel; além disso, Heitor está à esquerda de Elisa."},{"key":"E","text":"Gisele e Iara.","explanation":"Incorreta. Inverte os assentos 5 (Iara, ao lado de Elisa) e 6 (Gisele, ao lado de Daniel)."}]'::jsonb, 'A', 'Em mesas circulares com todos voltados para o centro, o sentido "ir para a direita" é sempre o sentido ANTI-HORÁRIO. Memorizar essa correspondência elimina erros de referencial sob pressão.', 'Edital UFMS 2026 — Raciocínio Lógico (Ordenação Circular)', ARRAY['mesa circular', 'referencial', 'pares opostos'], TRUE),
    ('54000000-0000-4000-8000-000003090001', (SELECT id FROM public.disciplines WHERE code = 'RLM' LIMIT 1), '52000000-0000-4000-8000-000003090000', 'both', 'easy', 'Autoral — Estilo FAPEC/UFMS', 2026, 'No almoxarifado de TI da UFMS, uma caixa opaca contém cabos de rede de quatro cores: 10 azuis, 8 vermelhos, 6 verdes e 2 amarelos. Um técnico retira cabos ao acaso, sem reposição e sem olhar. Qual é o número mínimo de cabos que ele deve retirar para ter certeza absoluta de obter pelo menos 4 cabos de uma mesma cor?', '[{"key":"A","text":"5 cabos.","explanation":"Incorreta. 5 cabos garantem apenas 2 cabos da mesma cor (1 de cada uma das 4 cores + 1), não 4 cabos da mesma cor."},{"key":"B","text":"11 cabos.","explanation":"Incorreta. 11 é exatamente o pior caso (3 azuis + 3 vermelhos + 3 verdes + 2 amarelos), no qual nenhuma cor atingiu 4 unidades. Faltou somar + 1."},{"key":"C","text":"12 cabos.","explanation":"Correta! Pelo Princípio da Casa dos Pombos (pior caso + 1), tentamos evitar 4 de qualquer cor: retiramos no máximo 3 azuis, 3 vermelhos, 3 verdes e todos os 2 amarelos (pois só existem 2!), totalizando 3 + 3 + 3 + 2 = 11 cabos. O 12º cabo obrigatoriamente será azul, vermelho ou verde, completando 4 da mesma cor."},{"key":"D","text":"13 cabos.","explanation":"Incorreta. Pegadinha clássica: quem calcula 3 × 4 + 1 = 13 esquece que há apenas 2 cabos amarelos na caixa, não sendo possível retirar 3 amarelos."},{"key":"E","text":"23 cabos.","explanation":"Incorreta. Esse valor seria necessário apenas se o técnico exigisse 4 cabos de uma cor específica (por exemplo, verdes: 10 + 8 + 2 + 3 = 23 ainda daria 3 verdes; para 4 verdes seriam 24). O enunciado pede qualquer cor."}]'::jsonb, 'C', 'Distinga sempre "4 cabos de uma mesma cor (qualquer)" de "4 cabos de uma cor específica" — e nunca coloque mais itens no pior caso do que a quantidade existente na caixa.', 'Edital UFMS 2026 — Raciocínio Lógico (Princípio de Dirichlet)', ARRAY['casa dos pombos', 'Dirichlet', 'pior caso'], TRUE),
    ('54000000-0000-4000-8000-000003090002', (SELECT id FROM public.disciplines WHERE code = 'RLM' LIMIT 1), '52000000-0000-4000-8000-000003090000', 'both', 'medium', 'Autoral — Estilo FAPEC/UFMS', 2026, 'Um deploy indevido tirou do ar o portal de inscrições da UFMS. Sabe-se que exatamente um entre quatro desenvolvedores — Lucas, Marina, Nícolas e Otávio — executou o deploy. Ao serem ouvidos, fizeram as seguintes declarações:

• Lucas: "Foi a Marina."
• Marina: "Foi o Otávio."
• Nícolas: "Não fui eu."
• Otávio: "A Marina está mentindo."

Sabendo que exatamente um dos quatro disse a verdade (e os outros três mentiram), assinale a alternativa correta.', '[{"key":"A","text":"Marina realizou o deploy indevido, e Lucas disse a verdade.","explanation":"Incorreta. Se Marina fosse a culpada, Lucas (V), Nícolas (V) e Otávio (V) diriam a verdade — totalizando 3 verdades, contra a regra de apenas 1 verdade."},{"key":"B","text":"Otávio realizou o deploy indevido, e Marina disse a verdade.","explanation":"Incorreta. Se Otávio fosse o culpado, tanto Marina (\"Foi o Otávio\") quanto Nícolas (\"Não fui eu\") diriam a verdade — totalizando 2 verdades."},{"key":"C","text":"Lucas realizou o deploy indevido, e Nícolas disse a verdade.","explanation":"Incorreta. Se Lucas fosse o culpado, Nícolas (\"Não fui eu\") e Otávio (\"A Marina está mentindo\") diriam a verdade — totalizando 2 verdades."},{"key":"D","text":"Nícolas realizou o deploy indevido, e Marina disse a verdade.","explanation":"Incorreta. O culpado realmente é Nícolas, mas Marina afirmou \"Foi o Otávio\", portanto Marina mentiu (quem disse a verdade foi Otávio)."},{"key":"E","text":"Nícolas realizou o deploy indevido, e Otávio disse a verdade.","explanation":"Correta! Marina e Otávio formam um par contraditório (\"Foi o Otávio\" vs \"Marina está mentindo\"), logo exatamente 1 deles diz V e o outro F. Como só há 1 verdade no total, Lucas e Nícolas necessariamente MENTEM. Sendo falsa a fala de Nícolas (\"Não fui eu\"), conclui-se que Nícolas é o culpado. Conferindo: Lucas (F), Marina (F), Nícolas (F) e Otávio (V) — exatamente 1 verdade!"}]'::jsonb, 'E', 'Localizar o par contraditório (Marina × Otávio) resolve o problema em segundos: se há apenas 1 verdade, todos fora do par mentem.', 'Edital UFMS 2026 — Raciocínio Lógico (Verdades e Mentiras)', ARRAY['verdades e mentiras', 'par contraditório', 'dedução'], TRUE),
    ('54000000-0000-4000-8000-000003090003', (SELECT id FROM public.disciplines WHERE code = 'RLM' LIMIT 1), '52000000-0000-4000-8000-000003090000', 'both', 'hard', 'Autoral — Estilo FAPEC/UFMS', 2026, 'Um laboratório da UFMS recebeu 25 módulos de memória RAM visualmente idênticos. Sabe-se que exatamente 1 módulo está defeituoso e apresenta massa ligeiramente menor que a dos demais 24 módulos (que possuem massas rigorosamente iguais). Dispondo apenas de uma balança mecânica de dois pratos, sem pesos graduados, qual é o número mínimo de pesagens necessário para garantir, em qualquer cenário, a identificação exata do módulo defeituoso?', '[{"key":"A","text":"2 pesagens.","explanation":"Incorreta. Cada pesagem oferece apenas 3 resultados (<, =, >). Logo, 2 pesagens distinguem no máximo 3² = 9 módulos, número insuficiente para 25."},{"key":"B","text":"3 pesagens.","explanation":"Correta! Como 3² = 9 < 25 ≤ 27 = 3³, são necessárias no mínimo 3 pesagens. Estratégia garantida: 1ª pesagem — divida em 9, 9 e 7 e pese 9 vs 9 (o grupo suspeito terá no máximo 9 módulos). 2ª pesagem — se restaram 9, pese 3 vs 3 (3 fora); se restaram 7, pese 3 vs 3 (1 fora); em ambos os casos restarão no máximo 3 suspeitos. 3ª pesagem — pese 1 vs 1 (1 fora): o mais leve é o defeituoso; se equilibrar, é o que ficou fora."},{"key":"C","text":"4 pesagens.","explanation":"Incorreta. Esse é o erro de quem divide ao meio na 1ª pesagem (12 vs 12 + 1 fora → 6 vs 6 → 3 vs 3 → 1 vs 1), deixando de aproveitar a divisão ternária ótima."},{"key":"D","text":"5 pesagens.","explanation":"Incorreta. Esse erro ocorre ao aplicar potências de 2 (2⁴ = 16 < 25 ≤ 32 = 2⁵), ignorando que a balança tem 3 estados possíveis, e não 2."},{"key":"E","text":"12 pesagens.","explanation":"Incorreta. 12 seria o pior caso da estratégia ineficiente de comparar módulos aos pares (1 vs 1): 12 pares cobrem 24 módulos e, se todos equilibrarem, o 25º é o defeituoso."}]'::jsonb, 'B', 'Guarde o limite da balança de 2 pratos (quando se sabe se o defeituoso é mais leve ou mais pesado): k pesagens resolvem até 3ᵏ objetos. Para garantir o passo a passo, nunca deixe nenhum dos 3 grupos com mais de 3^(k−1) itens.', 'Edital UFMS 2026 — Raciocínio Lógico (Problemas de Pesagem)', ARRAY['pesagens', 'balança de dois pratos', 'estratégia ternária'], TRUE),
    ('54000000-0000-4000-8000-000003100001', (SELECT id FROM public.disciplines WHERE code = 'RLM' LIMIT 1), '52000000-0000-4000-8000-000003100000', 'both', 'easy', 'Autoral — Estilo FAPEC/UFMS', 2026, 'A AGETIC da UFMS cria códigos patrimoniais para equipamentos de rede formados por 2 letras distintas escolhidas entre as 5 vogais {A, E, I, O, U}, seguidas por 3 algarismos escolhidos entre {0, 1, 2, 3, 4, 5, 6, 7, 8, 9}, sendo permitida a repetição de algarismos (inclusive podendo iniciar a parte numérica por zero). Quantos códigos distintos podem ser gerados?', '[{"key":"A","text":"20.000","explanation":"Correta! Pelo princípio multiplicativo: 1ª letra (5 opções) × 2ª letra distinta (4 opções) × 1º algarismo (10 opções) × 2º algarismo (10 opções) × 3º algarismo (10 opções) = 5 × 4 × 10 × 10 × 10 = 20 × 1.000 = 20.000."},{"key":"B","text":"25.000","explanation":"Incorreta. Esse resultado (5 × 5 × 10³ = 25.000) permite repetir vogais, contrariando a exigência de \"2 letras distintas\"."},{"key":"C","text":"14.400","explanation":"Incorreta. Esse resultado (5 × 4 × 10 × 9 × 8 = 14.400) impede a repetição de algarismos, mas o enunciado permite repeti-los."},{"key":"D","text":"18.000","explanation":"Incorreta. Esse resultado (5 × 4 × 9 × 10 × 10 = 18.000) exclui o zero do 1º algarismo, embora o enunciado autorize expressamente iniciar a parte numérica por zero."},{"key":"E","text":"1.020","explanation":"Incorreta. Somou indevidamente a parte das letras com a parte numérica (5 × 4 + 10³ = 20 + 1.000 = 1.020); como o código exige letras E algarismos, deve-se multiplicar."}]'::jsonb, 'A', 'Leia separadamente a regra de repetição para cada bloco do código: é muito comum a banca exigir letras distintas e algarismos com repetição (ou vice-versa).', 'Edital UFMS 2026 — Raciocínio Lógico (Princípio Multiplicativo)', ARRAY['PFC', 'códigos', 'princípio multiplicativo'], TRUE),
    ('54000000-0000-4000-8000-000003100002', (SELECT id FROM public.disciplines WHERE code = 'RLM' LIMIT 1), '52000000-0000-4000-8000-000003100000', 'both', 'medium', 'Autoral — Estilo FAPEC/UFMS', 2026, 'Utilizando apenas os algarismos do conjunto {0, 1, 2, 3, 4, 5}, quantos números inteiros ímpares de 4 algarismos distintos podem ser formados?', '[{"key":"A","text":"108","explanation":"Incorreta. Resulta de 4 × 3 × 3 × 3 = 108, erro cometido por quem esquece de devolver o algarismo 0 como opção válida na casa das centenas."},{"key":"B","text":"120","explanation":"Incorreta. Resulta de 5 × 4 × 3 × 2 = 120, usando contagem incorreta de opções para a unidade ímpar e para o milhar."},{"key":"C","text":"144","explanation":"Correta! Começamos pelas posições mais restritas: unidade (4ª casa) deve ser ímpar → {1, 3, 5} = 3 opções. Milhar (1ª casa) não pode ser 0 nem o dígito usado na unidade → 6 − 2 = 4 opções. Centena (2ª casa): o 0 agora é permitido → 6 − 2 = 4 opções. Dezena (3ª casa) → 6 − 3 = 3 opções. Total = 4 × 4 × 3 × 3 = 16 × 9 = 144."},{"key":"D","text":"156","explanation":"Incorreta. 156 é a quantidade de números PARES de 4 algarismos distintos (60 terminados em 0 + 96 terminados em 2 ou 4). Note que 144 + 156 = 300 (total geral)."},{"key":"E","text":"180","explanation":"Incorreta. Resulta de 5 × 4 × 3 × 3 = 180, pois não proibiu o zero na casa dos milhares (1ª posição)."}]'::jsonb, 'C', 'Para números ímpares distintos com 0 no conjunto, basta preencher Unidade → 1ª casa → demais casas, sempre devolvendo o zero após a 1ª casa.', 'Edital UFMS 2026 — Raciocínio Lógico (Contagem com Restrições)', ARRAY['PFC', 'números ímpares', 'algarismos distintos', 'zero'], TRUE),
    ('54000000-0000-4000-8000-000003100003', (SELECT id FROM public.disciplines WHERE code = 'RLM' LIMIT 1), '52000000-0000-4000-8000-000003100000', 'both', 'hard', 'Autoral — Estilo FAPEC/UFMS', 2026, 'Utilizando apenas os algarismos do conjunto {0, 1, 2, 3, 4, 5, 6}, quantos números inteiros pares de 4 algarismos distintos podem ser formados?', '[{"key":"A","text":"300","explanation":"Incorreta. 300 representa apenas o Caso 2 (números terminados em 2, 4 ou 6: 5 × 5 × 4 × 3 = 300) — faltou somar os 120 números terminados em 0. (300 também é o total de ímpares.)"},{"key":"B","text":"360","explanation":"Incorreta. Quem calcula 120 + (5 × 4 × 4 × 3) = 120 + 240 = 360 esqueceu de reincluir o zero como opção válida na casa das centenas no Caso 2."},{"key":"C","text":"400","explanation":"Incorreta. Armadilha clássica de não separar os casos e fazer 5 × 5 × 4 × 4 = 400 (subestimando as opções do milhar quando a unidade é 0)."},{"key":"D","text":"420","explanation":"Correta! Como o 0 é par e não pode abrir o número, dividimos em dois casos disjuntos: Caso 1 (termina em 0): unidade = 1; milhar = 6; centena = 5; dezena = 4 → 6 × 5 × 4 × 1 = 120. Caso 2 (termina em 2, 4 ou 6): unidade = 3; milhar = 5 (exclui 0 e a unidade); centena = 5 (0 volta!); dezena = 4 → 5 × 5 × 4 × 3 = 300. Total = 120 + 300 = 420. Conferência pelo total geral: (6 × 6 × 5 × 4) − ímpares = 720 − 300 = 420."},{"key":"E","text":"480","explanation":"Incorreta. Resulta de 6 × 5 × 4 × 4 = 480, permitindo indevidamente o algarismo 0 na casa dos milhares."}]'::jsonb, 'D', 'Dica de conferência ultrarrápida na prova: Total de pares = Total geral − Total de ímpares. Aqui: 720 − 300 = 420, confirmando a soma 120 + 300 = 420 sem margem de erro!', 'Edital UFMS 2026 — Raciocínio Lógico (Princípios Aditivo e Multiplicativo)', ARRAY['PFC', 'números pares', 'separação de casos', 'zero'], TRUE),
    ('54000000-0000-4000-8000-000003110001', (SELECT id FROM public.disciplines WHERE code = 'RLM' LIMIT 1), '52000000-0000-4000-8000-000003110000', 'both', 'easy', 'Autoral — Estilo FAPEC/UFMS', 2026, 'Em uma divisão da AGETIC/UFMS composta por 7 analistas de TI, pretende-se, inicialmente, formar uma comissão de 3 analistas (sem hierarquia ou distinção de cargos) para emitir parecer técnico. Em um segundo momento, dentre os mesmos 7 analistas, serão escolhidos 1 coordenador e 1 vice-coordenador (cargos distintos). Os números de maneiras distintas de formar a comissão e de escolher a dupla de coordenação são, respectivamente:', '[{"key":"A","text":"210 e 21.","explanation":"Incorreta. Inverteu os conceitos: aplicou Arranjo A(7,3) = 210 na comissão (onde a ordem não importa) e Combinação C(7,2) = 21 na coordenação (onde os cargos diferenciam a ordem)."},{"key":"B","text":"210 e 42.","explanation":"Incorreta. Aplicou Arranjo em ambas as situações, desconsiderando que a comissão não possui cargos distintos."},{"key":"C","text":"35 e 21.","explanation":"Incorreta. Aplicou Combinação em ambas as situações, ignorando que {Ana coordenadora, Beto vice} ≠ {Beto coordenador, Ana vice}."},{"key":"D","text":"21 e 14.","explanation":"Incorreta. Multiplicou diretamente 7 × 3 = 21 e 7 × 2 = 14, erro incompatível com a formação de agrupamentos."},{"key":"E","text":"35 e 42.","explanation":"Correta! Na comissão (sem hierarquia, ordem NÃO importa), usamos Combinação: C(7,3) = 7! ÷ (3! × 4!) = (7 × 6 × 5) ÷ 6 = 35. Na dupla coordenador/vice (cargos distintos, ordem IMPORTA), usamos Arranjo: A(7,2) = 7! ÷ 5! = 7 × 6 = 42."}]'::jsonb, 'E', 'Palavras-chave de Combinação: "comissão", "equipe", "grupo", "dupla sem distinção". Palavras-chave de Arranjo: "cargos distintos", "coordenador e vice", "1º, 2º e 3º lugares".', 'Edital UFMS 2026 — Raciocínio Lógico (Arranjo e Combinação)', ARRAY['combinação', 'arranjo', 'comissão'], TRUE),
    ('54000000-0000-4000-8000-000003110002', (SELECT id FROM public.disciplines WHERE code = 'RLM' LIMIT 1), '52000000-0000-4000-8000-000003110000', 'both', 'medium', 'Autoral — Estilo FAPEC/UFMS', 2026, 'Quantos anagramas da palavra PROJETO podem ser formados de modo que todas as suas vogais permaneçam sempre juntas (em qualquer ordem entre si)?', '[{"key":"A","text":"120","explanation":"Incorreta. Calculou apenas a permutação externa dos 5 blocos (5! = 120), esquecendo de permutar internamente as vogais O, O e E."},{"key":"B","text":"360","explanation":"Correta! A palavra PROJETO tem 7 letras: 4 consoantes distintas (P, R, J, T) e 3 vogais com repetição (O, O, E). Amarrando as vogais em um bloco [OOE], permutamos 5 elementos distintos ([OOE], P, R, J, T) de 5! = 120 modos. Internamente, as vogais O, O, E permutam de 3! ÷ 2! = 6 ÷ 2 = 3 modos (OOE, OEO, EOO). Total = 120 × 3 = 360."},{"key":"C","text":"720","explanation":"Incorreta. Fez 5! × 3! = 120 × 6 = 720, esquecendo de dividir por 2! pela repetição da letra O dentro do bloco das vogais."},{"key":"D","text":"2.520","explanation":"Incorreta. 7! ÷ 2! = 5.040 ÷ 2 = 2.520 é o total de anagramas de PROJETO sem a restrição de manter as vogais juntas."},{"key":"E","text":"144","explanation":"Incorreta. Calculou 4! × 3! = 24 × 6 = 144, deixando de incluir o bloco de vogais na permutação externa e ainda ignorando a repetição do O."}]'::jsonb, 'B', 'Ao amarrar letras em anagramas, verifique SEMPRE duas coisas: (1) o bloco entra na contagem externa (+1 elemento) e (2) se há letras repetidas dentro do bloco.', 'Edital UFMS 2026 — Raciocínio Lógico (Permutação com Repetição)', ARRAY['anagramas', 'permutação com repetição', 'elementos juntos'], TRUE),
    ('54000000-0000-4000-8000-000003110003', (SELECT id FROM public.disciplines WHERE code = 'RLM' LIMIT 1), '52000000-0000-4000-8000-000003110000', 'both', 'hard', 'Autoral — Estilo FAPEC/UFMS', 2026, 'Para conduzir um novo projeto de software na UFMS, será formada uma equipe com 4 profissionais escolhidos dentre 6 desenvolvedores e 4 analistas de qualidade (QA). De quantas maneiras distintas essa equipe pode ser composta de modo a conter pelo menos 1 desenvolvedor e pelo menos 1 analista de QA?', '[{"key":"A","text":"194","explanation":"Correta! Pelo método complementar: Total irrestrito = C(10,4) = (10 × 9 × 8 × 7) ÷ 24 = 210. Casos proibidos: só desenvolvedores = C(6,4) = C(6,2) = 15; só analistas de QA = C(4,4) = 1. Logo, 210 − 15 − 1 = 194. Conferência direta: (3 dev, 1 QA) = C(6,3)×C(4,1) = 20×4 = 80; (2 dev, 2 QA) = C(6,2)×C(4,2) = 15×6 = 90; (1 dev, 3 QA) = C(6,1)×C(4,3) = 6×4 = 24 → 80 + 90 + 24 = 194."},{"key":"B","text":"195","explanation":"Incorreta. Subtraiu apenas as 15 equipes formadas só por desenvolvedores (210 − 15 = 195), esquecendo de excluir a equipe formada só pelos 4 analistas de QA: C(4,4) = 1."},{"key":"C","text":"209","explanation":"Incorreta. Subtraiu apenas a equipe exclusiva de QA (210 − 1 = 209), esquecendo de excluir as 15 equipes exclusivas de desenvolvedores."},{"key":"D","text":"210","explanation":"Incorreta. 210 = C(10,4) é o total de equipes sem nenhuma restrição de composição."},{"key":"E","text":"672","explanation":"Incorreta. Pegadinha famosíssima da dupla contagem: 6 × 4 × C(8,2) = 24 × 28 = 672. Perceba o absurdo lógico: o valor ultrapassa até o total irrestrito de 210 equipes!"}]'::jsonb, 'A', 'Quando o resultado de uma contagem com restrição ultrapassar o total sem restrição (como 672 > 210), acione o alerta vermelho: você certamente cometeu dupla contagem!', 'Edital UFMS 2026 — Raciocínio Lógico (Combinação e Método Complementar)', ARRAY['combinação', 'método complementar', 'pelo menos um'], TRUE),
    ('54000000-0000-4000-8000-000003120001', (SELECT id FROM public.disciplines WHERE code = 'RLM' LIMIT 1), '52000000-0000-4000-8000-000003120000', 'both', 'easy', 'Autoral — Estilo FAPEC/UFMS', 2026, 'Em uma pesquisa com 100 servidores da UFMS participantes de uma capacitação em gestão de projetos, verificou-se que 55 utilizam a ferramenta Jira, 40 utilizam a ferramenta Trello e 15 utilizam ambas as ferramentas. Sorteando-se ao acaso um desses servidores, qual é a probabilidade de ele utilizar pelo menos uma dessas duas ferramentas?', '[{"key":"A","text":"20%","explanation":"Incorreta. 20% é o evento complementar: a probabilidade de o servidor NÃO utilizar nenhuma das duas ferramentas (100% − 80% = 20%)."},{"key":"B","text":"65%","explanation":"Incorreta. 65% corresponde a utilizar EXATAMENTE uma ferramenta (40 só Jira + 25 só Trello = 65), erro de quem subtrai a interseção duas vezes (55 + 40 − 30)."},{"key":"C","text":"73%","explanation":"Incorreta. Esse valor (0,55 + 0,40 − 0,55 × 0,40 = 0,73) pressupõe indevidamente independência entre os eventos, mas o enunciado informou P(J ∩ T) = 0,15 (≠ 0,22)."},{"key":"D","text":"80%","explanation":"Correta! Pela regra da união: P(J ∪ T) = P(J) + P(T) − P(J ∩ T) = 55% + 40% − 15% = 80%. Pelo diagrama de Venn: 40 (só Jira) + 15 (ambos) + 25 (só Trello) = 80 de 100 servidores."},{"key":"E","text":"95%","explanation":"Incorreta. Somou 55% + 40% = 95% sem descontar os 15% da interseção (contou duas vezes quem usa ambas as ferramentas)."}]'::jsonb, 'D', 'Sempre cheque se há interseção antes de somar probabilidades! No diagrama de Venn, preencha primeiro a interseção central (15) e depois subtraia para achar as partes exclusivas.', 'Edital UFMS 2026 — Raciocínio Lógico (União de Eventos)', ARRAY['probabilidade', 'união', 'diagrama de Venn'], TRUE),
    ('54000000-0000-4000-8000-000003120002', (SELECT id FROM public.disciplines WHERE code = 'RLM' LIMIT 1), '52000000-0000-4000-8000-000003120000', 'both', 'medium', 'Autoral — Estilo FAPEC/UFMS', 2026, 'Em um lote de 10 servidores virtuais recém-provisionados na nuvem da UFMS, sabe-se que 3 apresentam falha de configuração e 7 estão configurados corretamente. Um analista seleciona 2 servidores ao acaso, sem reposição, para auditoria. Qual é a probabilidade de que pelo menos 1 dos servidores selecionados apresente falha de configuração?', '[{"key":"A","text":"1/15","explanation":"Incorreta. (3/10) × (2/9) = 6/90 = 1/15 é a probabilidade de AMBOS apresentarem falha, e não de pelo menos 1."},{"key":"B","text":"7/15","explanation":"Incorreta. (7/10) × (6/9) = 42/90 = 7/15 é a probabilidade de NENHUM apresentar falha (faltou fazer 1 − 7/15). Curiosamente, 7/15 também equivale a exatamente 1 falha (21/90 + 21/90)."},{"key":"C","text":"8/15","explanation":"Correta! Pelo evento complementar: P(pelo menos 1 falha) = 1 − P(ambos corretos). Sem reposição: P(ambos corretos) = (7/10) × (6/9) = 42/90 = 7/15. Logo, P = 1 − 7/15 = 8/15. Conferência por combinações: [C(10,2) − C(7,2)] ÷ C(10,2) = (45 − 21) ÷ 45 = 24/45 = 8/15."},{"key":"D","text":"3/5","explanation":"Incorreta. Resulta de somar indevidamente 3/10 + 3/10 = 6/10 = 3/5, ignorando tanto a interseção (ambos com falha) quanto a ausência de reposição."},{"key":"E","text":"14/15","explanation":"Incorreta. 1 − 1/15 = 14/15 é o complementar de \"ambos falhos\", ou seja, a probabilidade de pelo menos 1 estar configurado CORRETAMENTE."}]'::jsonb, 'C', 'Atenção máxima ao complementar correto: o oposto de "pelo menos 1 com falha" é "NENHUM com falha" (ambos corretos), e não "ambos com falha"!', 'Edital UFMS 2026 — Raciocínio Lógico (Evento Complementar e Sorteio sem Reposição)', ARRAY['probabilidade', 'complementar', 'sem reposição'], TRUE),
    ('54000000-0000-4000-8000-000003120003', (SELECT id FROM public.disciplines WHERE code = 'RLM' LIMIT 1), '52000000-0000-4000-8000-000003120000', 'both', 'hard', 'Autoral — Estilo FAPEC/UFMS', 2026, 'A central de serviços de TI da UFMS atende chamados de dois sistemas acadêmicos: 60% dos chamados são do Siscad e 40% são do SIGProj. Sabe-se que 25% dos chamados do Siscad e 50% dos chamados do SIGProj são classificados como de alta prioridade. Selecionando-se um chamado ao acaso e sabendo-se que ele é de alta prioridade, qual é a probabilidade de que pertença ao SIGProj?', '[{"key":"A","text":"1/5","explanation":"Incorreta. 0,40 × 0,50 = 0,20 = 1/5 é P(SIGProj ∩ Alta) em relação ao total geral de chamados — faltou dividir pelo espaço amostral reduzido P(Alta) = 0,35."},{"key":"B","text":"7/20","explanation":"Incorreta. 0,15 + 0,20 = 0,35 = 7/20 é a probabilidade total P(Alta), ou seja, apenas o denominador da probabilidade condicional."},{"key":"C","text":"2/5","explanation":"Incorreta. 40% = 2/5 é apenas P(SIGProj) sem levar em conta a informação adicional de que o chamado é de alta prioridade."},{"key":"D","text":"3/7","explanation":"Incorreta. 15/35 = 3/7 é a probabilidade condicional de o chamado pertencer ao SISCAD (e não ao SIGProj), dado que é de alta prioridade."},{"key":"E","text":"4/7","explanation":"Correta! Supondo uma base de 100 chamados: Siscad tem 60, dos quais 25% são de alta prioridade (15 chamados); SIGProj tem 40, dos quais 50% são de alta prioridade (20 chamados). Total de chamados de alta prioridade = 15 + 20 = 35. Entre esses 35, 20 são do SIGProj: P(SIGProj | Alta) = 20/35 = 4/7."}]'::jsonb, 'E', 'Em questões de Teorema de Bayes / probabilidade condicional com percentuais, adotar 100 (ou 1.000) casos fictícios substitui a fórmula longa por uma divisão simples e à prova de erros.', 'Edital UFMS 2026 — Raciocínio Lógico (Probabilidade Condicional / Bayes)', ARRAY['probabilidade condicional', 'Bayes', 'espaço reduzido'], TRUE),
    ('54000000-0000-4000-8000-000003130001', (SELECT id FROM public.disciplines WHERE code = 'RLM' LIMIT 1), '52000000-0000-4000-8000-000003130000', 'both', 'easy', 'Autoral — Estilo FAPEC/UFMS', 2026, 'Durante o planejamento de uma compra de notebooks para a UFMS, o preço unitário de referência sofreu um aumento de 30% devido à variação cambial. Posteriormente, na fase de lances do pregão, a universidade obteve um desconto de 20% sobre o preço reajustado. Em relação ao preço original, o valor final apresentou:', '[{"key":"A","text":"redução de 6%.","explanation":"Incorreta. Multiplicou apenas as taxas (0,30 × 0,20 = 0,06) e atribuiu sinal negativo, ignorando a parcela (+0,30 − 0,20 = +0,10)."},{"key":"B","text":"redução de 4%.","explanation":"Incorreta. Inverteu o sinal da variação: o fator acumulado é 1,04 (maior que 1), o que representa aumento de 4%, não redução."},{"key":"C","text":"aumento de 4%.","explanation":"Correta! Aplicando os fatores multiplicativos: (1 + 0,30) × (1 − 0,20) = 1,30 × 0,80 = 1,04. Como 1,04 − 1 = +0,04, houve aumento líquido de 4%. (Ex.: R$ 100 → R$ 130 → R$ 104.)"},{"key":"D","text":"aumento de 6%.","explanation":"Incorreta. 6% é apenas o produto 0,30 × 0,20 = 0,06, que deve ser subtraído da diferença 10% (30% − 20% − 6% = 4%)."},{"key":"E","text":"aumento de 10%.","explanation":"Incorreta. Pegadinha clássica de subtrair percentuais diretamente (30% − 20% = 10%), ignorando que o desconto de 20% incide sobre o valor já aumentado (130), e não sobre o original (100)."}]'::jsonb, 'C', 'Quando o enunciado não informar o valor inicial, adote R$ 100,00: o resultado final já mostra a variação percentual diretamente (104 → +4%; 96 → −4%).', 'Edital UFMS 2026 — Raciocínio Lógico (Aumentos e Descontos Sucessivos)', ARRAY['porcentagem', 'fator multiplicativo', 'variações sucessivas'], TRUE),
    ('54000000-0000-4000-8000-000003130002', (SELECT id FROM public.disciplines WHERE code = 'RLM' LIMIT 1), '52000000-0000-4000-8000-000003130000', 'both', 'medium', 'Autoral — Estilo FAPEC/UFMS', 2026, 'Uma verba de R$ 23.400,00 destinada à renovação tecnológica será dividida entre três laboratórios de informática da UFMS — Alfa, Beta e Gama — de forma inversamente proporcional à quantidade de computadores novos que cada laboratório já possui: 2, 3 e 4 computadores, respectivamente. Quanto receberá o laboratório Alfa?', '[{"key":"A","text":"R$ 10.800,00","explanation":"Correta! Dividir inversamente a (2, 3, 4) equivale a dividir diretamente por (1/2, 1/3, 1/4). Com MMC(2, 3, 4) = 12, temos (6/12, 4/12, 3/12), ou seja, partes proporcionais a 6, 4 e 3. Soma = 6 + 4 + 3 = 13. Cada parte vale 23.400 ÷ 13 = R$ 1.800,00. Logo, Alfa recebe 6 × 1.800 = R$ 10.800,00 (Beta: 4 × 1.800 = R$ 7.200,00; Gama: 3 × 1.800 = R$ 5.400,00). Conferência: 10.800 × 2 = 7.200 × 3 = 5.400 × 4 = 21.600."},{"key":"B","text":"R$ 10.400,00","explanation":"Incorreta. Armadilha clássica: inverteu apenas a ordem de (2, 3, 4) para (4, 3, 2), dividindo 23.400 ÷ 9 = 2.600 e fazendo 4 × 2.600 = 10.400. Note que os produtos não permanecem constantes: Alfa daria 10.400 × 2 = 20.800, enquanto Beta daria 7.800 × 3 = 23.400."},{"key":"C","text":"R$ 7.800,00","explanation":"Incorreta. Corresponde à divisão igualitária (23.400 ÷ 3 = 7.800), ou à cota do laboratório Beta em uma divisão diretamente proporcional."},{"key":"D","text":"R$ 7.200,00","explanation":"Incorreta. R$ 7.200,00 é a parcela do laboratório Beta (4 × 1.800), e não do laboratório Alfa."},{"key":"E","text":"R$ 5.200,00","explanation":"Incorreta. Calculou divisão DIRETAMENTE proporcional para Alfa: 2 × (23.400 ÷ 9) = 2 × 2.600 = R$ 5.200,00."}]'::jsonb, 'A', 'Prova real infalível da divisão inversamente proporcional: o produto (valor recebido × grandeza original) deve ser rigorosamente IGUAL para TODOS os participantes.', 'Edital UFMS 2026 — Raciocínio Lógico (Divisão Proporcional)', ARRAY['divisão proporcional', 'inversamente proporcional', 'MMC'], TRUE),
    ('54000000-0000-4000-8000-000003130003', (SELECT id FROM public.disciplines WHERE code = 'RLM' LIMIT 1), '52000000-0000-4000-8000-000003130000', 'both', 'hard', 'Autoral — Estilo FAPEC/UFMS', 2026, 'No projeto de digitalização do acervo acadêmico da UFMS, 6 servidores, trabalhando 4 horas por dia, durante 10 dias, digitalizam 1.200 processos. Com a aquisição de novos scanners que aumentam o rendimento individual em 25%, em quantos dias 8 servidores, trabalhando 5 horas por dia, digitalizarão 3.000 processos?', '[{"key":"A","text":"6 dias.","explanation":"Incorreta. Resulta de 10 × (6/8) × (4/5) = 6 dias, desconsiderando tanto o aumento da demanda (de 1.200 para 3.000 processos) quanto o ganho de produtividade de 25%."},{"key":"B","text":"10 dias.","explanation":"Incorreta. Supõe indevidamente que os acréscimos de equipe, jornada e produtividade compensam exatamente o salto de 1.200 para 3.000 processos."},{"key":"C","text":"11,25 dias.","explanation":"Incorreta. Armadilha muito frequente: encontrou corretamente 15 dias sem o novo scanner, mas multiplicou por 0,75 (desconto de 25%: 15 × 0,75 = 11,25) em vez de dividir por 1,25."},{"key":"D","text":"12 dias.","explanation":"Correta! Comparando com DIAS: servidores (IP: 8/6), horas/dia (IP: 5/4), rendimento (IP: 125/100 = 5/4) e processos (DP: 1.200/3.000 = 2/5). Logo: 10/x = (8/6) × (5/4) × (5/4) × (2/5) = (4/3) × (5/4) × (5/4) × (2/5) = 10/12 ⇒ x = 12 dias. Conferência por taxa: antes, 1.200 ÷ (6×4×10) = 5 proc/serv·h; depois, 5 × 1,25 = 6,25 proc/serv·h → 8 × 5 × 12 × 6,25 = 3.000 processos."},{"key":"E","text":"15 dias.","explanation":"Incorreta. 15 dias seria o prazo mantendo o rendimento anterior (sem os novos scanners): 10 × (6/8) × (4/5) × (3.000/1.200) = 15. Faltou dividir por 1,25."}]'::jsonb, 'D', 'Aumento de 25% no rendimento equivale a multiplicar a velocidade por 1,25 — e, portanto, DIVIDIR o tempo por 1,25 (o que reduz o prazo em 20%, pois 1 ÷ 1,25 = 0,80).', 'Edital UFMS 2026 — Raciocínio Lógico (Regra de Três Composta e Porcentagem)', ARRAY['regra de três composta', 'porcentagem', 'grandezas inversas'], TRUE)
ON CONFLICT (id) DO UPDATE SET
    difficulty = EXCLUDED.difficulty,
    source = EXCLUDED.source,
    statement = EXCLUDED.statement,
    options = EXCLUDED.options,
    correct_option = EXCLUDED.correct_option,
    general_commentary = EXCLUDED.general_commentary,
    legal_or_normative_ref = EXCLUDED.legal_or_normative_ref,
    tags = EXCLUDED.tags,
    is_active = EXCLUDED.is_active;

COMMIT;
