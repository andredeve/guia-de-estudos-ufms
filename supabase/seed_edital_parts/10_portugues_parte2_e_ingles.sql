-- ============================================================================
-- Parte 10/10: POR Parte 2 (Sintaxe: por-12 a por-19) + ING Completo (ing-01 a ing-04)
-- Conteúdo: 2 grupo(s) + 12 tópico(s)/resumo(s) + 36 questão(ões) A–E
-- Arquivo 100% AUTOCONTIDO e IDEMPOTENTE: pode ser executado em qualquer ordem!
-- ============================================================================

BEGIN;

-- Garante disciplina(s) e tópicos necessários (evita erro de FK 23503)
INSERT INTO public.disciplines (id, slug, code, name, question_count, weight, color_hex, icon_name, display_order)
VALUES
    ('10000000-0000-4000-8000-000000000004', 'lingua-portuguesa', 'POR', 'Língua Portuguesa', 15, 1.00, '#059669', 'BookOpen', 4),
    ('10000000-0000-4000-8000-000000000005', 'lingua-inglesa', 'ING', 'Língua Inglesa', 5, 1.00, '#D97706', 'Languages', 5)
ON CONFLICT DO NOTHING;

INSERT INTO public.topics (id, discipline_id, parent_topic_id, code, slug, title, description, importance_level, estimated_minutes, display_order)
VALUES
    ('51000000-0000-4000-8000-000004030000', (SELECT id FROM public.disciplines WHERE code = 'POR' LIMIT 1), NULL, 'ED-POR-G03', 'edital-por-g03-sintaxe-concordancia-regencia-e-pontuacao', 'Sintaxe, Concordância, Regência e Pontuação', 'Grupo oficial do Edital Verticalizado UFMS 2026 (Cargo 503).', 4, 60, 103),
    ('51000000-0000-4000-8000-000005010000', (SELECT id FROM public.disciplines WHERE code = 'ING' LIMIT 1), NULL, 'ED-ING-G01', 'edital-ing-g01-leitura-e-compreensao-em-lingua-inglesa', 'Leitura e Compreensão em Língua Inglesa', 'Grupo oficial do Edital Verticalizado UFMS 2026 (Cargo 503).', 4, 60, 101)
ON CONFLICT (id) DO UPDATE SET
    code = EXCLUDED.code,
    slug = EXCLUDED.slug,
    title = EXCLUDED.title,
    description = EXCLUDED.description,
    importance_level = EXCLUDED.importance_level,
    display_order = EXCLUDED.display_order;

INSERT INTO public.topics (id, discipline_id, parent_topic_id, code, slug, title, description, importance_level, estimated_minutes, display_order)
VALUES
    ('52000000-0000-4000-8000-000004120000', (SELECT id FROM public.disciplines WHERE code = 'POR' LIMIT 1), '51000000-0000-4000-8000-000004030000', 'ED-POR-12', 'edital-por-12', 'Sintaxe da oração e do período: termos essenciais, integrantes e acessórios da oração', 'Item oficial do Edital UFMS 2026 (Sintaxe, Concordância, Regência e Pontuação).', 3, 14, 1),
    ('52000000-0000-4000-8000-000004130000', (SELECT id FROM public.disciplines WHERE code = 'POR' LIMIT 1), '51000000-0000-4000-8000-000004030000', 'ED-POR-13', 'edital-por-13', 'Período composto por coordenação e subordinação', 'Item oficial do Edital UFMS 2026 (Sintaxe, Concordância, Regência e Pontuação).', 3, 15, 2),
    ('52000000-0000-4000-8000-000004140000', (SELECT id FROM public.disciplines WHERE code = 'POR' LIMIT 1), '51000000-0000-4000-8000-000004030000', 'ED-POR-14', 'edital-por-14', 'Orações reduzidas', 'Item oficial do Edital UFMS 2026 (Sintaxe, Concordância, Regência e Pontuação).', 3, 10, 3),
    ('52000000-0000-4000-8000-000004150000', (SELECT id FROM public.disciplines WHERE code = 'POR' LIMIT 1), '51000000-0000-4000-8000-000004030000', 'ED-POR-15', 'edital-por-15', 'Concordância verbal e nominal', 'Item oficial do Edital UFMS 2026 (Sintaxe, Concordância, Regência e Pontuação).', 3, 16, 4),
    ('52000000-0000-4000-8000-000004160000', (SELECT id FROM public.disciplines WHERE code = 'POR' LIMIT 1), '51000000-0000-4000-8000-000004030000', 'ED-POR-16', 'edital-por-16', 'Regência verbal e nominal', 'Item oficial do Edital UFMS 2026 (Sintaxe, Concordância, Regência e Pontuação).', 3, 15, 5),
    ('52000000-0000-4000-8000-000004170000', (SELECT id FROM public.disciplines WHERE code = 'POR' LIMIT 1), '51000000-0000-4000-8000-000004030000', 'ED-POR-17', 'edital-por-17', 'Emprego do sinal indicativo de crase', 'Item oficial do Edital UFMS 2026 (Sintaxe, Concordância, Regência e Pontuação).', 3, 14, 6),
    ('52000000-0000-4000-8000-000004180000', (SELECT id FROM public.disciplines WHERE code = 'POR' LIMIT 1), '51000000-0000-4000-8000-000004030000', 'ED-POR-18', 'edital-por-18', 'Colocação pronominal', 'Item oficial do Edital UFMS 2026 (Sintaxe, Concordância, Regência e Pontuação).', 3, 13, 7),
    ('52000000-0000-4000-8000-000004190000', (SELECT id FROM public.disciplines WHERE code = 'POR' LIMIT 1), '51000000-0000-4000-8000-000004030000', 'ED-POR-19', 'edital-por-19', 'Pontuação', 'Item oficial do Edital UFMS 2026 (Sintaxe, Concordância, Regência e Pontuação).', 3, 14, 8),
    ('52000000-0000-4000-8000-000005010000', (SELECT id FROM public.disciplines WHERE code = 'ING' LIMIT 1), '51000000-0000-4000-8000-000005010000', 'ED-ING-01', 'edital-ing-01', 'Compreensão e interpretação de texto: sentido global do texto', 'Item oficial do Edital UFMS 2026 (Leitura e Compreensão em Língua Inglesa).', 3, 10, 1),
    ('52000000-0000-4000-8000-000005020000', (SELECT id FROM public.disciplines WHERE code = 'ING' LIMIT 1), '51000000-0000-4000-8000-000005010000', 'ED-ING-02', 'edital-ing-02', 'Localização de determinada ideia e palavras cognatas', 'Item oficial do Edital UFMS 2026 (Leitura e Compreensão em Língua Inglesa).', 3, 12, 2),
    ('52000000-0000-4000-8000-000005030000', (SELECT id FROM public.disciplines WHERE code = 'ING' LIMIT 1), '51000000-0000-4000-8000-000005010000', 'ED-ING-03', 'edital-ing-03', 'Conhecimento de vocabulário fundamental', 'Item oficial do Edital UFMS 2026 (Leitura e Compreensão em Língua Inglesa).', 3, 13, 3),
    ('52000000-0000-4000-8000-000005040000', (SELECT id FROM public.disciplines WHERE code = 'ING' LIMIT 1), '51000000-0000-4000-8000-000005010000', 'ED-ING-04', 'edital-ing-04', 'Aspectos gramaticais em nível funcional (acessório à compreensão do texto)', 'Item oficial do Edital UFMS 2026 (Leitura e Compreensão em Língua Inglesa).', 3, 14, 4)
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
    ('53000000-0000-4000-8000-000004120000', '52000000-0000-4000-8000-000004120000', 'Sintaxe da oração e do período: termos essenciais, integrantes e acessórios da oração', '# Sintaxe da Oração: Termos Essenciais, Integrantes e Acessórios

A análise sintática examina a função que cada termo desempenha dentro da oração. Pela **Nomenclatura Gramatical Brasileira (NGB)**, os termos dividem-se em **essenciais**, **integrantes** e **acessórios**, além do **vocativo**, que é termo independente.

## 1. Termos Essenciais: Sujeito e Predicado
- **Sujeito simples:** um único núcleo (*A **equipe** concluiu o módulo*).
- **Sujeito composto:** dois ou mais núcleos (*O **gestor** e a **analista** assinaram o termo*).
- **Sujeito oculto (desinencial/elíptico):** não expresso, mas identificável pela desinência verbal ou contexto (*Validamos o código ontem* → nós).
- **Sujeito indeterminado:** existe um agente, mas não se quer ou não se pode identificá-lo. Ocorre com: (a) verbo na **3ª pessoa do plural** sem referente (*Publicaram o aviso*); (b) **VTI, VI ou VL na 3ª pessoa do singular + `se`** (Índice de Indeterminação do Sujeito — IIS: *Precisa-se de técnicos*; *Vive-se bem aqui*; *Era-se feliz*); ou (c) infinitivo impessoal (*É prudente revisar os logs*).
- **Oração sem sujeito (sujeito inexistente):** verbos impessoais — fenômenos naturais em sentido próprio (*Choveu no campus*), **haver** (= existir, acontecer ou tempo decorrido: *Há erros*), **fazer** (tempo decorrido ou clima: *Faz dois meses*) e **ser/estar** (tempo/clima/distância).

**Predicado:**
- **Verbal:** núcleo é verbo significativo (*O sistema processou os dados*).
- **Nominal:** verbo de ligação (VL: *ser, estar, permanecer, ficar, parecer, continuar, andar, tornar-se*) + predicativo do sujeito (*A rede está estável*).
- **Verbo-nominal:** dois núcleos — verbo significativo + predicativo do sujeito ou do objeto (*A banca julgou **adequada** a proposta*).

## 2. Transitividade Verbal e Termos Integrantes
A transitividade depende do **contexto**: **VI** (intransitivo: sentido completo), **VTD** (exige **objeto direto — OD**, sem preposição obrigatória), **VTI** (exige **objeto indireto — OI**, com preposição obrigatória), **VTDI** (exige OD e OI) e **VL** (liga sujeito ao estado).

Os **termos integrantes** completam o sentido de verbos e nomes: **OD**, **OI**, **complemento nominal (CN)** e **agente da passiva** (*O relatório foi auditado **pela comissão***).

## 3. Termos Acessórios e Vocativo
- **Adjunto adnominal (AA):** caracteriza/determina substantivo (artigos, adjetivos, locuções adjetivas, pronomes adjetivos, numerais).
- **Adjunto adverbial (AAdv):** exprime circunstância (tempo, modo, lugar, causa, meio, finalidade e intensidade).
- **Aposto:** explica, resume, enumera ou especifica um termo anterior (*A UFMS, **instituição federal de ensino**, abriu concurso*).
- **Vocativo:** **termo independente** (não integra sujeito nem predicado); serve para chamar/interpelar e vem sempre isolado por pontuação (*Colegas, revisem o edital*).

## 4. Comparativo Clássico: Adjunto Adnominal × Complemento Nominal

| Critério | Adjunto Adnominal (AA) | Complemento Nominal (CN) |
| :--- | :--- | :--- |
| **Classe do termo a que se liga** | **Somente substantivo** (concreto ou abstrato) | Substantivo **abstrato**, **adjetivo** ou **advérbio** |
| **Presença de preposição** | Facultativa (obrigatória apenas em locuções adjetivas) | **Sempre preposicionado** |
| **Com substantivo concreto** | **Sempre AA** (*o cabo de rede*) | Nunca ocorre |
| **Com substantivo abstrato + preposição `de`** | Sentido **ativo / agente** ou posse (*a análise do servidor* → o servidor analisa) | Sentido **passivo / alvo** (*a análise do código* → o código é analisado) |
| **Com substantivo abstrato + outra preposição** | Em regra não ocorre | **Sempre CN** (*respeito às normas*; *acesso ao portal*) |

> **Atenção de Prova (FAPEC):** Não confunda **VTD + `se`** (partícula apassivadora, com **sujeito paciente**: *Alugam-se salas* = *Salas são alugadas*) com **VTI/VI/VL + `se`** (índice de indeterminação, **sujeito indeterminado**: *Confia-se em backups*). Observe também o teste do **predicativo do objeto**: ao trocar o OD por pronome oblíquo, o predicativo fica fora (*A banca julgou-a adequada*), enquanto o AA é absorvido.

---

## Revisão Relâmpago (Em 1 Minuto)
- **Sujeito indeterminado vs. inexistente:** *Precisa-se de apoio* (indeterminado, VTI + IIS) ≠ *Há pendências* (inexistente, *haver* impessoal).
- **Predicado verbo-nominal:** reúne verbo significativo (ação) + predicativo (estado/qualidade) do sujeito ou do objeto.
- **Vocativo é termo independente:** não pertence ao sujeito nem ao predicado e nunca deve ser confundido com aposto.
- **AA × CN com substantivo abstrato:** agente/posse = Adjunto Adnominal; paciente/alvo = Complemento Nominal.
- **Termo ligado a adjetivo ou advérbio:** se vier preposicionado completando sentido, é **sempre** Complemento Nominal.

## Pegadinhas Clássicas de Prova (FAPEC)
- Classificar sujeito paciente com `se` apassivador (*Implantaram-se novos módulos*) como sujeito indeterminado.
- Confundir vocativo com sujeito ou aposto quando o chamamento aparece no início da frase (*Servidores, entreguem os relatórios*).
- Tratar qualquer expressão com `de` após substantivo abstrato como complemento nominal, ignorando se o termo é agente (AA) ou paciente (CN).
- Classificar predicativo do objeto (*considerou o prazo curto*) como adjunto adnominal — aplique o teste do pronome (*considerou-o curto*).

## Flashcards de Fixação
1. **Qual a diferença sintática entre "Vendem-se licenças" e "Precisa-se de licenças"?** — Em "Vendem-se licenças", "vender" é VTD + "se" (partícula apassivadora) e "licenças" é sujeito paciente. Em "Precisa-se de licenças", "precisar" é VTI + "se" (IIS), o sujeito é indeterminado e "de licenças" é objeto indireto.
2. **Em "a crítica do auditor" vs. "a crítica ao sistema", qual é AA e qual é CN?** — "do auditor" é Adjunto Adnominal (agente que critica, ligado a substantivo abstrato). "ao sistema" é Complemento Nominal (alvo/paciente da crítica, preposição "a").
3. **O vocativo é classificado como termo essencial, integrante ou acessório?** — Nenhum dos três: pela NGB, o vocativo é termo independente (ou à parte), pois não pertence ao sujeito nem ao predicado.
4. **Como testar se um adjetivo é predicativo do objeto ou adjunto adnominal do OD?** — Substitua o núcleo do OD por pronome oblíquo (o/a/os/as). Se o adjetivo permanecer fora do pronome ("julgou-a excelente"), é predicativo do objeto; se for absorvido ("leu o livro extenso" → "leu-o"), é adjunto adnominal.', ARRAY['Sujeito', 'Predicado', 'Transitividade Verbal', 'Complemento Nominal', 'Adjunto Adnominal', 'Aposto e Vocativo', 'Agente da Passiva'], '- Sintaxe da Oração
  - Termos Essenciais
    - Sujeito: simples, composto, oculto, indeterminado (3ª pl. ou VTI/VI/VL + se), inexistente
    - Predicado: verbal, nominal (VL + PS), verbo-nominal (V. signif. + PS ou PO)
  - Termos Integrantes
    - Complementos verbais: OD (sem prep.) e OI (com prep.)
    - Complemento nominal: completa subst. abstrato (alvo), adjetivo ou advérbio
    - Agente da passiva: pratica a ação na voz passiva analítica (por/de)
  - Termos Acessórios
    - Adjunto adnominal: acompanha substantivo (concreto ou abstrato agente)
    - Adjunto adverbial: indica circunstância (tempo, modo, lugar, causa, finalidade)
    - Aposto: explicativo, enumerativo, resumidor, especificativo
  - Termo Independente
    - Vocativo: chamamento/interpelação (sempre pontuado)', '[{"id":"por-12-c1","label":"Sei diferenciar sujeito indeterminado (VTI/VI/VL + se) de voz passiva sintética (VTD + se) e oração sem sujeito."},{"id":"por-12-c2","label":"Consigo identificar os três tipos de predicado e localizar predicativo do sujeito e do objeto."},{"id":"por-12-c3","label":"Domino a distinção entre Adjunto Adnominal (agente/concreto) e Complemento Nominal (paciente/adjetivo/advérbio)."},{"id":"por-12-c4","label":"Sei separar corretamente vocativo (termo independente) de aposto (termo acessório)."}]'::jsonb, 14),
    ('53000000-0000-4000-8000-000004130000', '52000000-0000-4000-8000-000004130000', 'Período composto por coordenação e subordinação', '# Período Composto por Coordenação e Subordinação

O período composto contém **duas ou mais orações** (determinadas pelo número de verbos ou locuções verbais). Elas se articulam por **coordenação** (independência sintática) ou **subordinação** (dependência sintática).

## 1. Orações Coordenadas
- **Assindéticas:** justapostas sem conjunção (*Analisamos os requisitos, modelamos o banco, iniciamos os testes*).
- **Sindéticas:** ligadas por conjunção coordenativa:
  1. **Aditivas:** soma (*e, nem, não só... mas também, bem como*).
  2. **Adversativas:** oposição/contraste (*mas, porém, contudo, todavia, entretanto, no entanto*).
  3. **Alternativas:** alternância/exclusão (*ou, ou... ou, ora... ora, quer... quer, seja... seja*).
  4. **Conclusivas:** conclusão (*logo, portanto, por conseguinte, assim, então, **pois** posposto ao verbo*).
  5. **Explicativas:** justificativa/motivo de ordem ou afirmação (*porque, que, porquanto, **pois** anteposto ao verbo*).

## 2. Orações Subordinadas Substantivas
Exercem funções típicas de substantivo e vêm introduzidas, em regra, por **conjunção integrante** (`que` / `se`). **Teste rápido:** substitua a oração inteira por **ISSO**.
- **Subjetiva:** sujeito da principal (*Convém **que atualizem o sistema*** = Convém ISSO).
- **Objetiva direta (OD):** *A equipe confirmou **que o backup funcionou***.
- **Objetiva indireta (OI):** *Necessitamos **de que aprovem a verba***.
- **Completiva nominal (CN):** *Temos certeza **de que venceremos o prazo***.
- **Predicativa:** após verbo de ligação com sujeito expresso (*O objetivo é **que todos participem***).
- **Apositiva:** explica termo anterior, geralmente após dois-pontos (*Só peço uma coisa: **que revisem o edital***).

## 3. Orações Subordinadas Adjetivas
Introduzidas por **pronome relativo** (`que, o qual, quem, cujo, onde`), funcionam como adjetivo/adjunto adnominal de um antecedente:
- **Restritivas (sem vírgula):** delimitam parte do conjunto (*Os servidores **que fizeram o curso** receberam bônus* — apenas alguns).
- **Explicativas (com vírgula):** esclarecem característica atribuída à totalidade (*Os servidores, **que fizeram o curso**, receberam bônus* — todos).

## 4. Orações Subordinadas Adverbiais — As 9 do Mnemônico "6C + FTP"

| Tipo | Ideia Expressa | Principais Conjunções / Locuções |
| :--- | :--- | :--- |
| **Causal (C)** | Motivo / causa real | *porque, já que, visto que, uma vez que, como* (anteposto) |
| **Comparativa (C)** | Comparação | *como, mais... (do) que, menos... que, tão... quanto* |
| **Concessiva (C)** | Fato contrário que não impede a ação | *embora, ainda que, mesmo que, **conquanto**, posto que, se bem que* |
| **Condicional (C)** | Hipótese / condição | *se, caso, **contanto que**, desde que, a menos que, salvo se* |
| **Conformativa (C)** | Acordo / conformidade | *conforme, segundo, consoante, como* |
| **Consecutiva (C)** | Efeito / consequência | *tão/tal/tanto/tamanho... que, de modo que* (resultado) |
| **Final (F)** | Objetivo / finalidade | *para que, a fim de que, que* (= para que) |
| **Temporal (T)** | Tempo / momento | *quando, enquanto, assim que, logo que, mal, antes que, sempre que* |
| **Proporcional (P)** | Simultaneidade gradual | *à medida que, à proporção que, quanto mais... (mais)* |

> **Atenção de Prova (FAPEC):** Cuidado com o trio parônimo de conjunções: **conquanto** = concessiva (*embora*); **contanto que** = condicional (*desde que*); **porquanto** = explicativa/causal (*porque*). E atenção ao **`pois`**: **anteposto** ao verbo = explicativa; **posposto** ao verbo (entre vírgulas) = conclusiva (*= portanto*).

---

## Revisão Relâmpago (Em 1 Minuto)
- **Substantivas = ISSO:** introduzidas por conjunção integrante (`que`/`se`), assumem 6 funções (subjetiva, OD, OI, CN, predicativa, apositiva).
- **Adjetivas = pronome relativo:** sem vírgula **restringem** (parte); com vírgula **explicam** (totalidade).
- **Adverbiais = 6C + FTP:** causal, comparativa, concessiva, condicional, conformativa, consecutiva, final, temporal, proporcional.
- **Conjunção `pois`:** antes do verbo → **explicativa**; depois do verbo (entre vírgulas) → **conclusiva** (`= portanto`).
- **Trio clássico de pegadinha:** `conquanto` (concessiva) ≠ `contanto que` (condicional) ≠ `porquanto` (explicativa/causal).

## Pegadinhas Clássicas de Prova (FAPEC)
- Confundir `conquanto` (concessiva = *embora*) com `porquanto` (explicativa/causal) ou `contanto que` (condicional).
- Classificar `se` integrante (*Não sei **se** haverá reunião* = Não sei ISSO, subst. OD) como conjunção condicional.
- Confundir subordinada substantiva objetiva indireta (completa verbo) com completiva nominal (completa nome: substantivo, adjetivo ou advérbio).
- Achar que existe "subordinada adverbial conclusiva" ou "coordenada concessiva": conclusiva é coordenada; concessiva é subordinada adverbial.

## Flashcards de Fixação
1. **Qual a classificação de "conquanto", "contanto que" e "porquanto"?** — Conquanto = concessiva (= embora); contanto que = condicional (= desde que); porquanto = explicativa/causal (= porque).
2. **Como diferenciar oração subordinada substantiva objetiva indireta de completiva nominal?** — A objetiva indireta completa um verbo transitivo indireto ("Necessito de que venha"). A completiva nominal completa um nome — substantivo abstrato, adjetivo ou advérbio ("Tenho necessidade de que venha").
3. **Quando a conjunção "pois" tem valor conclusivo?** — Quando aparece posposta ao verbo (ou ao auxiliar), isolada por vírgulas, podendo ser substituída por "portanto" ("Os testes falharam; o lançamento será, pois, adiado").
4. **Diferencie "posto que" e "visto que" em concursos públicos.** — Na norma gramatical tradicional, "posto que" é concessiva (= embora, exige subjuntivo) e "visto que" é causal (= porque/já que).', ARRAY['Coordenação', 'Subordinação', 'Orações Substantivas', 'Orações Adjetivas', 'Orações Adverbiais', 'Conjunções', 'Pronome Relativo'], '- Período Composto
  - Coordenação (independência)
    - Assindética (sem conectivo)
    - Sindética: aditiva, adversativa, alternativa, conclusiva, explicativa
  - Subordinação (dependência)
    - Substantivas (conj. integrante que/se → ISSO)
      - Subjetiva, OD, OI, CN, Predicativa, Apositiva
    - Adjetivas (pronome relativo)
      - Restritiva (sem vírgula) vs. Explicativa (com vírgula)
    - Adverbiais (6C + FTP)
      - 6C: causal, comparativa, concessiva, condicional, conformativa, consecutiva
      - FTP: final, temporal, proporcional', '[{"id":"por-13-c1","label":"Sei distinguir as 5 coordenadas sindéticas e o duplo valor da conjunção \"pois\"."},{"id":"por-13-c2","label":"Aplico o teste do \"ISSO\" para diferenciar conjunção integrante (substantiva) de pronome relativo (adjetiva)."},{"id":"por-13-c3","label":"Sei explicar a mudança de sentido entre adjetiva restritiva (sem vírgula) e explicativa (com vírgula)."},{"id":"por-13-c4","label":"Memorizei as 9 subordinadas adverbiais (6C + FTP) e o trio conquanto / contanto que / porquanto."}]'::jsonb, 15),
    ('53000000-0000-4000-8000-000004140000', '52000000-0000-4000-8000-000004140000', 'Orações reduzidas', '# Orações Reduzidas

As **orações reduzidas** são orações subordinadas cujo verbo aparece em uma das **três formas nominais** — **infinitivo** (`-r`), **gerúndio** (`-ndo`) ou **particípio** (`-do`) — e que, em regra, **não** são introduzidas por conjunção nem pronome relativo.

> **Importante:** Embora não tragam conjunção, as reduzidas (especialmente de infinitivo) podem vir precedidas de **preposição** ou locução prepositiva: *ao chegar, por estudar, para concluir, sem avisar, antes de sair, apesar de tentar*.

## 1. Como Classificar uma Oração Reduzida?
O método seguro é **desenvolver (desdobrar)** a oração: insira o conectivo adequado e flexione o verbo em modo e tempo compatíveis com a oração principal.

| Forma Nominal | Exemplo Reduzido | Forma Desenvolvida | Classificação |
| :--- | :--- | :--- | :--- |
| **Infinitivo** | *É essencial **revisar o código**.* | *É essencial **que se revise o código**.* | Substantiva subjetiva reduzida de infinitivo |
| **Infinitivo** | *Ele foi o único **a propor ajustes**.* | *Ele foi o único **que propôs ajustes**.* | Adjetiva restritiva reduzida de infinitivo |
| **Infinitivo** | ***Ao concluir o curso**, recebeu o diploma.* | ***Quando concluiu o curso**, recebeu o diploma.* | Adverbial temporal reduzida de infinitivo |
| **Gerúndio** | ***Estudando com método**, passará.* | ***Se estudar com método**, passará.* | Adverbial condicional reduzida de gerúndio |
| **Gerúndio** | *Vi servidores **organizando as salas**.* | *Vi servidores **que organizavam as salas**.* | Adjetiva restritiva reduzida de gerúndio |
| **Particípio** | ***Encerrada a votação**, apuraram-se os votos.* | ***Assim que foi encerrada a votação**...* | Adverbial temporal reduzida de particípio |
| **Particípio** | *Os arquivos **excluídos ontem** voltaram.* | *Os arquivos **que foram excluídos ontem**...* | Adjetiva restritiva reduzida de particípio |

## 2. Possibilidades por Forma Nominal
- **Infinitivo:** pode formar orações **substantivas**, **adjetivas** ou **adverbiais**.
- **Gerúndio:** em regra, forma **adverbiais** ou **adjetivas**.
- **Particípio:** em regra, forma **adverbiais** ou **adjetivas**.

## 3. Pontuação em Orações Reduzidas
- **Adverbiais reduzidas antepostas ou intercaladas:** **vírgula obrigatória** (*Terminado o prazo, o sistema bloqueou envios*).
- **Adjetivas reduzidas:** sem vírgula se restritivas; com vírgula se explicativas.
- **Substantivas reduzidas:** **nunca** separam sujeito de verbo nem verbo de complemento (*Convém validar os dados*; *O edital exige apresentar o diploma*).

## 4. Múltiplos Valores do Gerúndio
O mesmo gerúndio muda de sentido conforme o **contexto** e o **tempo verbal** da oração principal:
- **Condicional** (principal no futuro): ***Adotando** backups diários, evitaremos perdas* (= *Se adotarmos...*).
- **Concessivo** (ideia de oposição, às vezes com *mesmo/ainda*): ***Mesmo trabalhando** sem pausa, não concluiu* (= *Ainda que trabalhasse...*).
- **Causal** (motivo de fato ocorrido): ***Prevendo** a sobrecarga, ampliamos o servidor* (= *Porque previmos...*).
- **Temporal** (simultaneidade/anterioridade): ***Chegando** ao setor, ligue os monitores* (= *Quando chegar...*).

> **Atenção de Prova (FAPEC):** Para distinguir gerúndio **condicional** de **causal/temporal**, olhe o verbo da oração principal! Futuro do presente/pretérito (*evitaremos, evitaria*) sinaliza **condição**; pretérito perfeito (*ampliamos, ocorreu*) costuma indicar **causa** ou **tempo**. Evite também o **gerundismo** (*"vamos estar analisando"* → *"analisaremos"*).

---

## Revisão Relâmpago (Em 1 Minuto)
- **Marca estrutural:** verbo no infinitivo, gerúndio ou particípio, sem conjunção nem pronome relativo (pode haver preposição).
- **Técnica de classificação:** desdobre a oração com conectivo + verbo flexionado, mantendo o sentido original.
- **Abrangência:** infinitivo gera substantivas, adjetivas e adverbiais; gerúndio e particípio geram, em regra, adjetivas e adverbiais.
- **Pontuação obrigatória:** vírgula após oração subordinada adverbial reduzida anteposta ou intercalada.
- **Gerúndio camaleão:** verifique o tempo do verbo principal para distinguir condição (futuro) de causa/tempo (passado).

## Pegadinhas Clássicas de Prova (FAPEC)
- Achar que a presença de preposição (*para, por, ao, sem*) descaracteriza a oração como reduzida — apenas conjunções e relativos formam orações desenvolvidas.
- Separar por vírgula uma oração reduzida substantiva subjetiva ou objetiva direta (*O gestor pediu, revisar os termos* — errado!).
- Classificar toda oração de gerúndio como temporal, ignorando valores condicionais, concessivos ou causais.
- Confundir locução verbal (*está analisando*) com período composto por oração reduzida (*vi o técnico analisando* = 2 sujeitos/ações distintas).

## Flashcards de Fixação
1. **Em "Sem testar o código, não publique a versão", qual a classificação da oração reduzida?** — Oração subordinada adverbial condicional reduzida de infinitivo ("Se não testar o código / Caso não teste o código...").
2. **A presença de preposição ("para", "ao", "por") impede que uma oração seja reduzida?** — Não! Orações reduzidas não têm conjunção nem pronome relativo, mas podem ser encabeçadas por preposição (comum nas de infinitivo e em "em + gerúndio").
3. **Desdobre e classifique: "Vencido o prazo, o edital será arquivado."** — "Quando/Assim que for vencido o prazo, o edital será arquivado" → subordinada adverbial temporal reduzida de particípio.
4. **Qual o valor de "Apesar de possuir pouca memória, o servidor respondeu rápido"?** — Oração subordinada adverbial concessiva reduzida de infinitivo ("Embora possuísse pouca memória...").', ARRAY['Orações Reduzidas', 'Infinitivo', 'Gerúndio', 'Particípio', 'Desdobramento Oracional', 'Formas Nominais'], '- Orações Reduzidas
  - Características
    - Formas nominais: infinitivo (-r), gerúndio (-ndo), particípio (-do)
    - Sem conjunção/relativo (aceita preposição)
  - Classificação (via desdobramento)
    - Substantivas (infinitivo: subjetiva, OD, OI, CN, predicativa, apositiva)
    - Adjetivas (restritivas sem vírgula / explicativas com vírgula)
    - Adverbiais (temporal, causal, condicional, concessiva, final, consecutiva)
  - Pontuação & Pegadinhas
    - Adverbial anteposta → vírgula obrigatória
    - Substantiva subjetiva/OD → sem vírgula
    - Gerúndio polissêmico (tempo verbal da principal decide)', '[{"id":"por-14-c1","label":"Reconheço as três formas nominais e sei quando formam oração reduzida (e não simples locução verbal)."},{"id":"por-14-c2","label":"Consigo desdobrar qualquer oração reduzida em desenvolvida mantendo modo, tempo e sentido."},{"id":"por-14-c3","label":"Distingo gerúndio com valor condicional, concessivo, causal e temporal pelo contexto."},{"id":"por-14-c4","label":"Aplico a vírgula corretamente em reduzidas adverbiais antepostas e evito vírgula nas substantivas."}]'::jsonb, 10),
    ('53000000-0000-4000-8000-000004150000', '52000000-0000-4000-8000-000004150000', 'Concordância verbal e nominal', '# Concordância Verbal e Nominal

A concordância é a harmonia de flexão entre termos da oração: **verbal** (verbo concorda em número e pessoa com o sujeito) e **nominal** (artigos, adjetivos, pronomes e numerais concordam em gênero e número com o substantivo).

## 1. Concordância Verbal — Regras de Alta Incidência
- **Sujeito posposto simples:** o verbo concorda normalmente (*Faltaram dois relatórios*).
- **Sujeito composto anteposto:** verbo no **plural** (*O diretor e o técnico viajaram*).
- **Sujeito composto posposto:** vai ao **plural** ou concorda com o **núcleo mais próximo** (*Compareceu / Compareceram o diretor e o técnico*).
- **Expressões partitivas** (*a maioria de, grande parte de, metade de*) + plural: **singular ou plural** (*A maioria dos alunos aprovou / aprovaram*).
- **Porcentagens:** concorda com o numeral (*1% votou; 25% votaram*) ou com o especificador (*25% da turma aprovou/aprovaram*). Se houver **artigo/pronome determinante** antes, concorda com ele (*Os 25% da verba **foram** usados*).
- **`Mais de um`:** **singular** em regra (*Mais de um técnico compareceu*); **plural** se houver **reciprocidade** (*Mais de um colega se cumprimentaram*) ou repetição (*Mais de um aluno, mais de um docente reclamaram*).
- **Pronome relativo `que` × `quem`:** com **`que`**, concorda com o antecedente (*Fui eu **que fiz***); com **`quem`**, fica na **3ª pessoa do singular** (preferencial) ou concorda com o antecedente (*Fui eu **quem fez / fiz***).
- **Verbos impessoais `haver` e `fazer`:** **sempre na 3ª p. do singular** (*haver* = existir/acontecer/tempo decorrido; *fazer* = tempo decorrido/clima). Em locuções, **contaminam o auxiliar** (*Deve haver soluções*; *Vai fazer dois anos*). Já **`existir, ocorrer, acontecer`** são **pessoais** (*Devem existir soluções*).
- **Voz passiva sintética × IIS:** `VTD/VTDI + se` → concorda com o sujeito paciente (*Alugam-se casas*). `VTI/VI/VL + se` → **sempre 3ª p. do singular** (*Precisa-se de técnicos*; *Trata-se de normas*).
- **Verbo `ser` (horas, datas, distâncias):** concorda com o numeral (*É uma hora; São duas horas; Hoje são 10 de maio / é dia 10; São cinco quilômetros*). Os verbos *dar, bater, soar* concordam com as horas quando *relógio/sino* vem preposicionado (*Bateram três horas no relógio*).

## 2. Concordância Nominal — Tabela de Bolso

| Termo / Construção | Regra na Norma-Padrão | Exemplo Correto |
| :--- | :--- | :--- |
| **Adjetivo posposto** a 2+ substantivos | Concorda com o mais próximo **ou** plural (masc. se gêneros diferentes) | *Computador e impressora **nova / novos*** |
| **Adjetivo anteposto** (AA) | Concorda com o **mais próximo** | *Escolheu **boa** estratégia e prazo* |
| **anexo, incluso, obrigado, mesmo, próprio, quite** | **Variáveis** (obs.: *em anexo* é invariável!) | *Seguem **anexas** as notas; estamos **quites*** |
| **bastante, meio, caro, barato, só** | **Variáveis** como adjetivo/pronome; **invariáveis** como advérbio | ***Bastantes** dados; porta **meio** aberta* (não *"meia"*) |
| **é proibido, é necessário, é bom, é permitido** | **Sem determinante** → invariável; **com determinante** → concorda | *É **proibido** entrada / É **proibida a** entrada* |
| **menos, alerta, pseudo** | **Sempre invariáveis** (*alerta* como advérbio) | ***Menos** vagas; fiquem **alerta**; **pseudo**-regras* |

> **Atenção de Prova (FAPEC):** Troque **bastante** por **muito**: se admitir plural (*muitos*), escreva **bastantes** (*Havia **bastantes** motivos*). Troque **meio** por **um pouco** (invariável: *Ela está **meio** cansada*) ou **metade** (variável: *Comprou **meia** dúzia*). E **jamais** escreva *"menas"* ou *"devem haver"*!

---

## Revisão Relâmpago (Em 1 Minuto)
- **`Haver` (= existir) e `fazer` (tempo):** impessoais (3ª p. sing.) e transmitem impessoalidade ao auxiliar (*Deve haver erros*).
- **`Existir, ocorrer, acontecer`:** são verbos pessoais e concordam normalmente com o sujeito (*Devem existir erros*).
- **`Se` PA × IIS:** *Revisam-se contratos* (VTD + PA, plural) ≠ *Trata-se de contratos* (VTI + IIS, singular obrigatório).
- **Concordância nominal campeã:** *anexas, inclusas, quites, obrigadas, mesmas* variam; *menos* e *em anexo* são invariáveis.
- **`É proibido / necessário / bom`:** só flexionam quando o substantivo vem precedido de determinante (*É necessária **a** assinatura*).

## Pegadinhas Clássicas de Prova (FAPEC)
- Flexionar o verbo auxiliar junto a `haver` impessoal (*Devem haver*, *Podem haver*, *Vão haver* — todos errados!).
- Flexionar `tratar-se de` no plural (*Tratam-se de regras* — errado! Correto: *Trata-se de regras*).
- Flexionar `meio` quando equivale a "um pouco" (*Ela ficou meia nervosa* — errado! Correto: *meio nervosa*).
- Esquecer que `bastantes` existe e é obrigatório como pronome indefinido plural (*bastantes evidências* = *muitas evidências*).

## Flashcards de Fixação
1. **Corrija: "Podem haver divergências, pois fazem dois meses que não revisam o plano."** — "Pode haver divergências, pois faz dois meses que não revisam o plano." (Haver impessoal contamina o auxiliar; fazer de tempo decorrido é impessoal.)
2. **Quando "mais de um" leva o verbo para o plural?** — Em dois casos: quando indica reciprocidade ("Mais de um colega se abraçaram") ou quando a expressão é repetida ("Mais de um aluno, mais de um professor protestaram").
3. **Por que "É proibido entrada" e "É proibida a entrada" estão ambas corretas?** — Na primeira não há determinante antes de "entrada" (expressão fica no masculino singular invariável). Na segunda, o artigo "a" determina o substantivo, exigindo concordância no feminino.
4. **Qual a diferença entre "elas estão sós", "só elas vieram" e "ficaram a sós"?** — "sós" = sozinhas (adjetivo variável); "só" = somente (advérbio invariável); "a sós" = locução adverbial invariável.', ARRAY['Concordância Verbal', 'Concordância Nominal', 'Verbos Impessoais', 'Partícula Apassivadora', 'Expressões Partitivas', 'Anexo e Bastante'], '- Concordância
  - Verbal
    - Sujeito composto: anteposto (plural) / posposto (plural ou atrativo)
    - Partitivas (a maioria de): singular ou plural
    - Porcentagem: numeral ou especificador (com determinante → concorda com ele)
    - Impessoais: haver (= existir) e fazer (tempo) → 3ª sing. + contaminam auxiliar
    - Partícula se: PA (concorda) vs. IIS (3ª sing.)
    - Ser / bater / dar / soar: concordam com horas/numeral
  - Nominal
    - Variáveis: anexo, incluso, obrigado, mesmo, próprio, quite
    - Duplo papel: bastante, meio, caro, barato, só (adj. varia / adv. não)
    - É proibido / bom / necessário: varia só com determinante
    - Invariáveis: menos, alerta (adv.), pseudo, em anexo', '[{"id":"por-15-c1","label":"Sei distinguir locuções com haver/fazer impessoais (singular) de locuções com existir/ocorrer (concordam)."},{"id":"por-15-c2","label":"Aplico corretamente a concordância com \"se\" apassivador, \"se\" IIS, porcentagens e \"mais de um\"."},{"id":"por-15-c3","label":"Flexiono corretamente anexo, incluso, quite, obrigado, mesmo e próprio, mantendo invariáveis menos e em anexo."},{"id":"por-15-c4","label":"Uso os testes de substituição para bastante (= muito/muitos), meio (= um pouco/metade) e só (= somente/sozinho)."}]'::jsonb, 16),
    ('53000000-0000-4000-8000-000004160000', '52000000-0000-4000-8000-000004160000', 'Regência verbal e nominal', '# Regência Verbal e Nominal

A **regência** estuda a relação de dependência entre um termo **regente** (verbo ou nome) e seu termo **regido** (complemento), definindo a necessidade — e a escolha correta — da **preposição**.

## 1. Regência Verbal — Verbos Clássicos de Concurso

| Verbo | Sentido | Transitividade / Preposição | Exemplo Correto |
| :--- | :--- | :--- | :--- |
| **Assistir** | Ver, presenciar / Caber (direito) | **VTI (`a`)** (*ver* não aceita `lhe` → *a ele*) | *Assisti **ao** debate; assiste-lhe o direito.* |
| **Assistir** | Ajudar, prestar assistência | **VTD** (ou VTI `a`) | *O médico assistiu **o** paciente.* |
| **Aspirar** | Desejar, almejar | **VTI (`a`)** (não aceita `lhe` → *a ele*) | *Aspirava **ao** cargo público.* |
| **Aspirar** | Cheirar, inalar | **VTD** | *Aspirou **o** ar puro.* |
| **Visar** | Almejar, ter por objetivo | **VTI (`a`)** (norma rigorosa) | *A medida visa **ao** equilíbrio.* |
| **Visar** | Mirar / Dar visto (rubricar) | **VTD** | *O chefe visou **o** cheque.* |
| **Preferir** | Escolher antes | **VTDI** (algo **a** outro) | *Prefiro chá **a** café.* (nunca *"do que"* / *"mais"*) |
| **Implicar** | Acarretar, resultar em | **VTD** (sem `em`!) | *A falta implica **sanções**.* |
| **Obedecer / Desobedecer** | Cumprir / descumprir | **VTI (`a`)** (aceita `lhe`) | *Obedeça **às** normas.* |
| **Pagar / Perdoar** | Coisa = **OD**; Pessoa = **OI (`a`)** | **VTD / VTI / VTDI** | *Pagou **o boleto ao** banco.* |
| **Chegar / Ir** | Destino / movimento | **VI** + prep. **`a`** (não `em`!) | *Chegamos **ao** campus.* |
| **Esquecer / Lembrar** | Sem pronome = **VTD**; Pronominal = **VTI (`de`)** | Simetria obrigatória | *Esqueci **a** senha / Esqueci-**me da** senha.* |
| **Informar / Avisar / Cientificar** | Comunicar | **VTDI**: alguém **de** algo **OU** algo **a** alguém | *Informou-**o do** prazo / Informou-**lhe o** prazo.* |
| **Namorar** | Ter relacionamento | **VTD** (sem `com`!) | *Ela namora **o** colega.* |
| **Simpatizar / Antipatizar** | Ter afinidade / aversão | **VTI (`com`)** — **não pronominal!** | *Simpatizei **com** a equipe.* |

## 2. Regência com Pronome Relativo
Sempre que o verbo (ou nome) da oração subordinada adjetiva exigir preposição, ela deve ser **deslocada para antes do pronome relativo**:
- *A palestra **a que** assisti* (assistir **a**).
- *A cláusula **de que** discordo* (discordar **de**).
- *O setor **em que** (ou **onde**) trabalho* (trabalhar **em**).
- *O gestor **a cujo** parecer me referi* (referir-se **a**; **nunca** use artigo após *cujo*!).

## 3. Regência Nominal — Lista Essencial
- **acessível a** (*acessível a todos*)
- **adepto de** (*adepto de métodos ágeis*)
- **afável com / para com** (*afável com os colegas*)
- **alheio a** (*alheio aos fatos*)
- **análogo a** (*caso análogo ao anterior*)
- **apto a / para** (*apto ao / para o cargo*)
- **compatível com** (*compatível com o sistema*)
- **passível de** (*passível de penalidade*)
- **residente em / domiciliado em / sito em** (*residente **na** Rua X*, *sito **na** Av. Y* — **não** use *à*!).

> **Atenção de Prova (FAPEC):** Com **informar, avisar, cientificar e notificar**, nunca combine dois objetos diretos nem dois objetos indiretos! *"Informou-**lhe de que**..."* está **errado** (dois OIs); o correto é *"Informou-**lhe que**..."* ou *"Informou-**o de que**..."*.

---

## Revisão Relâmpago (Em 1 Minuto)
- **Trio do VTI `a` (sem `lhe`):** *assistir* (ver), *aspirar* (desejar) e *visar* (almejar) exigem `a` e formas tônicas (*a ele/a ela*).
- **`Preferir` e `implicar`:** prefere-se algo **a** outro (sem *"mais"* nem *"do que"*); *implicar* (= acarretar) é VTD (sem *"em"*).
- **`Esquecer / lembrar`:** ou tem pronome **e** `de` (*lembrei-me do prazo*), ou não tem nenhum dos dois (*lembrei o prazo*).
- **Pronome relativo:** a preposição exigida pelo verbo/nome vem **antes** de `que`, `o qual`, `quem`, `cujo` (*a que assisti*, *de cujo texto*).
- **Regência nominal fixa:** *passível **de***, *alheio **a***, *compatível **com***, *análogo **a***, *residente/sito **em***.

## Pegadinhas Clássicas de Prova (FAPEC)
- Usar `implicar em` com sentido de acarretar (*A falha implica em multa* — errado! Correto: *implica multa*).
- Duplicar objeto indireto com `informar/avisar` (*Avisei-lhe de que...* — errado! Correto: *Avisei-lhe que...* ou *Avisei-o de que...*).
- Usar `lhe` com `assistir` (ver) ou `aspirar` (desejar): *Assisti-lhe* (errado!) → *Assisti a ele*.
- Omitir a preposição antes do pronome relativo (*O filme que assisti* — errado! Correto: *O filme **a que** assisti*).

## Flashcards de Fixação
1. **Por que "Prefiro mais trabalhar de manhã do que à tarde" tem dois erros?** — Porque "preferir" já contém ideia de comparação/primazia (dispensa "mais") e rege preposição "a" (não "do que"). Correto: "Prefiro trabalhar de manhã a trabalhar à tarde."
2. **Corrija: "O projeto cujo o autor me simpatizei visa o sucesso."** — "O projeto com cujo autor simpatizei visa ao sucesso." (Sem artigo após "cujo"; "simpatizar" não é pronominal e rege "com"; "visar" = almejar rege "a".)
3. **Qual preposição é exigida por "residente", "domiciliado" e "sito"?** — Preposição "em" ("residente na Rua...", "sito na Avenida..."), e não "a/à".
4. **Qual a regra de regência de "pagar" e "perdoar"?** — Objeto direto para coisa ("pagou a dívida", "perdoou o erro") e objeto indireto com "a" para pessoa ou instituição ("pagou ao fornecedor", "perdoou ao colega").', ARRAY['Regência Verbal', 'Regência Nominal', 'Preposições', 'Pronome Relativo', 'Assistir e Visar', 'Preferir e Implicar'], '- Regência
  - Verbal
    - Mudam de sentido: assistir (ver=a / ajudar=OD), aspirar (desejar=a / cheirar=OD), visar (almejar=a / mirar=OD)
    - Clássicos de erro coloquial: preferir (A), implicar (VTD), chegar/ir (A), namorar (VTD), simpatizar (sem "se", COM)
    - Simetria: esquecer/lembrar (sem pron. = VTD / com pron. = DE)
    - Pagar/perdoar: coisa (OD) / pessoa (OI - A)
    - Informar/avisar: alguém DE algo OU algo A alguém
  - Com Pronome Relativo
    - Preposição deslocada antes de que / o qual / cujo / quem
    - Nunca usar artigo após cujo ("cujo o" = erro!)
  - Nominal
    - Prep. A: acessível, alheio, análogo, apto (a/para)
    - Prep. DE: adepto, passível
    - Prep. COM: compatível, afável (com/para com)
    - Prep. EM: residente, domiciliado, sito', '[{"id":"por-16-c1","label":"Sei diferenciar as regências e sentidos de assistir, aspirar, visar, pagar, perdoar e implicar."},{"id":"por-16-c2","label":"Aplico corretamente a dupla regência de informar/avisar/cientificar e a simetria de esquecer/lembrar."},{"id":"por-16-c3","label":"Posiciono a preposição antes dos pronomes relativos (a que, de que, em que, a cujo) sem artigo após cujo."},{"id":"por-16-c4","label":"Memorizei as preposições de acessível, adepto, alheio, análogo, apto, compatível, passível, residente e sito."}]'::jsonb, 15),
    ('53000000-0000-4000-8000-000004170000', '52000000-0000-4000-8000-000004170000', 'Emprego do sinal indicativo de crase', '# Emprego do Sinal Indicativo de Crase

**Crase** é a fusão de dois `as` idênticos, indicada pelo **acento grave** (como em **à, às, àquele**):
- preposição **`a`** + artigo definido feminino **`a(s)`** (*Fui **à** reitoria*);
- preposição **`a`** + **`a`** inicial de **`aquele(s), aquela(s), aquilo`** (*Refiro-me **àquele** edital*);
- preposição **`a`** + **`a`** de **`a qual / as quais`** (*A norma **à qual** obedecemos*);
- preposição **`a`** + pronome demonstrativo **`a(s)`** (= *aquela(s)*: *Nota igual **à** que tirei*).

> **Teste rápido:** troque o substantivo feminino por um masculino equivalente. Se surgir **`ao(s)`**, há crase (*Refiro-me à diretora* → *ao diretor*).

## 1. Quadro-Resumo: Obrigatória, Proibida e Facultativa

| Categoria | Casos Principais | Exemplos |
| :--- | :--- | :--- |
| **Obrigatória** | Substantivo feminino determinado após termo que exige `a` | *Obedecer **à** resolução.* |
| **Obrigatória** | **Locuções adverbiais, prepositivas e conjuntivas femininas** | ***às vezes, à noite, à toa, à frente de, à medida que, à proporção que*** |
| **Obrigatória** | **Horas exatas** (sem outra preposição antes) | *Início **às** 14h; **à** meia-noite; das 8h **às** 12h.* |
| **Obrigatória** | **`à moda de`** implícita (mesmo antes de masculino) | *Bife **à** milanesa; texto **à** Machado de Assis.* |
| **Proibida** | Antes de **masculino**, **verbo** e **artigo indefinido** | ***a** prazo, **a** pé, **a** partir de, **a** uma colega* |
| **Proibida** | Antes de **pronomes** pessoais, indefinidos, *esta/essa*, *que/quem/cujo* e **tratamento** (*exceto senhora, senhorita, dona*) | ***a** ela, **a** qualquer, **a** esta regra, **a** Vossa Excelência* (mas ***à** senhora*) |
| **Proibida** | Entre **palavras repetidas** | *face **a** face, dia **a** dia, frente **a** frente* |
| **Proibida** | **`a` no singular + palavra no plural** | *Refiro-me **a** normas antigas.* (ou ***às** normas*) |
| **Proibida** | **`casa`** (próprio lar), **`terra`** (chão firme) e **`distância`** **não especificadas** | *Voltei **a** casa; foi **a** terra; curso **a** distância.* |
| **Facultativa** | **Po-No-Até:** **Po**ssessivo fem. sing. (adjetivo), **No**me próprio fem. e após **Até** | ***a / à** minha chefe; **a / à** Maria; até **a / à** sala.* |

## 2. Especificação e Topônimos
- **`casa`, `terra` e `distância` especificadas** → **crase obrigatória** (*Voltei **à** casa de meus pais*; *Fui **à** terra natal*; ***à** distância de 20 metros*).
- **Topônimos (lugares):** aplique a rima clássica — ***"Vou a, volto DA → crase há! Vou a, volto DE → crase pra quê?"***
  - *Vou **à** Bahia* (volto **da** Bahia).
  - *Vou **a** Campo Grande / Corumbá / Curitiba* (volto **de**).
  - Se o topônimo vier **especificado**, ocorre crase: *Vou **à** bela Curitiba*.
- **Outras preposições + horas:** com *para, desde, após, entre*, **não** há crase (*após **as** 14h*, *desde **as** 8h*). Mantenha o **paralelismo**: *das 8h **às** 12h* **OU** *de 8h **a** 12h*.

> **Atenção de Prova (FAPEC):** Cuidado com o **possessivo feminino plural**: antes de *minhas/suas*, o `a` singular **proíbe** crase (*a suas colegas*), enquanto o `às` plural **exige** (*às suas colegas*). E se o possessivo vier **sem** substantivo expresso (pronome substantivo), a crase é obrigatória (*Refiro-me **à** minha*).

---

## Revisão Relâmpago (Em 1 Minuto)
- **Natureza da crase:** fusão da preposição `a` + artigo `a(s)` ou demonstrativo `a/aquele(s)/aquela(s)/aquilo` ou `a qual`.
- **Obrigatória:** locuções femininas (*às vezes, à medida que*), horas exatas (*às 9h*), *à moda de* implícita e *aquele* após termo que exige `a`.
- **Proibida:** masculino, verbo, *Vossa Senhoria/Excelência*, palavras repetidas, `a` singular + plural, *casa/terra/distância* sem especificador.
- **Facultativa (Po-No-Até):** possessivo fem. sing. + substantivo, nome próprio feminino e depois da preposição *até*.
- **Topônimos e paralelismo:** *volto da → à* / *volto de → a* (com especificador → *à*); *das 8h às 12h* ou *de 8h a 12h*.

## Pegadinhas Clássicas de Prova (FAPEC)
- Usar crase em `a partir de` (*à partir* — erro gravíssimo, pois *partir* é verbo!) e `a prazo` (masculino).
- Quebrar o paralelismo em intervalos de horas: *de 8h às 12h* (errado! Use *das 8h às 12h* ou *de 8h a 12h*).
- Colocar crase após outra preposição diante de horas (*após às 14h*, *desde às 8h* — errado! Correto: *após as*, *desde as*).
- Usar crase em `a` no singular antes de plural (*refiro-me à pessoas* — errado! Use *a pessoas* ou *às pessoas*).

## Flashcards de Fixação
1. **Quais são os 3 casos clássicos de crase facultativa (Po-No-Até)?** — 1) Antes de pronome possessivo feminino singular adjetivo (a/à minha chefe); 2) Antes de nome próprio feminino de pessoa (a/à Ana); 3) Depois da preposição "até" antes de feminino com artigo (até a/à porta).
2. **Quais pronomes de tratamento admitem crase?** — Apenas senhora, senhorita e dona (além de madame), pois aceitam artigo definido feminino ("à senhora", "à dona Maria"). Vossa Excelência, Vossa Senhoria e Você NÃO admitem crase.
3. **Quando ocorre crase antes da palavra "distância"?** — Sem especificação, não há crase ("ensino a distância", "observar a distância"). Quando a distância é determinada/especificada, a crase é obrigatória ("à distância de 10 metros").
4. **Por que "Fui à Brasília de Juscelino" tem crase, mas "Fui a Brasília" não tem?** — Quem vai a Brasília volta DE Brasília (sem artigo → sem crase). Quando o topônimo é especificado ("de Juscelino"), passa a admitir/exigir artigo ("volto DA Brasília de Juscelino" → crase obrigatória).', ARRAY['Crase', 'Acento Grave', 'Casos Obrigatórios', 'Casos Proibidos', 'Casos Facultativos', 'Topônimos', 'Paralelismo'], '- Crase (Acento Grave)
  - Obrigatória
    - Regência "a" + artigo fem. "a(s)"
    - Demonstrativos: àquele(s), àquela(s), àquilo, à qual
    - Locuções adv./prep./conj. femininas (às vezes, à medida que)
    - Horas exatas (às 14h) e "à moda de" implícita
  - Proibida
    - Masculino, verbo, artigo indefinido (uma)
    - Pronomes (exceto senhora, senhorita, dona)
    - Palavras repetidas (face a face)
    - "a" singular + palavra no plural
    - Casa, terra e distância sem especificação
  - Facultativa (Po-No-Até)
    - Possessivo feminino singular adjetivo
    - Nome próprio feminino de pessoa
    - Após a preposição "até"
  - Topônimos
    - Volto DA → crase há / Volto DE → sem crase (especificado → com crase)', '[{"id":"por-17-c1","label":"Aplico o teste do masculino (\"ao\") e verifico a fusão com aquele/aquela/aquilo e a qual."},{"id":"por-17-c2","label":"Reconheço todas as proibições (verbo, masculino, tratamento, repetidas, singular + plural, após preposições)."},{"id":"por-17-c3","label":"Domino a diferença de crase em casa, terra e distância (sem especificador vs. especificadas)."},{"id":"por-17-c4","label":"Sei os 3 casos facultativos (Po-No-Até) e a regra prática dos topônimos."}]'::jsonb, 14),
    ('53000000-0000-4000-8000-000004180000', '52000000-0000-4000-8000-000004180000', 'Colocação pronominal', '# Colocação Pronominal

A colocação pronominal define a posição dos **pronomes oblíquos átonos** (`me, te, se, o, a, os, as, lhe, lhes, nos, vos`) em relação ao verbo:
- **Próclise:** antes do verbo (*Não **me** avisaram*).
- **Mesóclise:** no meio do verbo (*Avisar-**me**-ão*).
- **Ênclise:** depois do verbo (*Avisaram-**me***).

> **Ordem de prioridade na norma-padrão:** 1º verifique se há **fator de próclise** (soberana!) → 2º sem fator de próclise, se o verbo estiver no **futuro do presente ou do pretérito**, use **mesóclise** → 3º nos demais casos (especialmente início de oração ou após pausa), use **ênclise**.

## 1. Fatores Atrativos de Próclise
- **Palavras negativas:** *não, nunca, jamais, nada, ninguém, nem, tampouco* (*Jamais **se** omitiu*).
- **Advérbios sem vírgula:** *já, sempre, hoje, aqui, ainda, talvez, só, bem* (*Sempre **nos** auxiliou*). **Atenção:** havendo **vírgula** após o advérbio, a pausa anula a atração e impõe **ênclise** (*Hoje, enviaram-**me** o termo*).
- **Pronomes:** relativos (*que, quem, onde, o qual, cujo*), indefinidos (*tudo, todos, alguém, vários*), interrogativos (*quem, qual, quanto*) e demonstrativos (*isso, isto, aquilo*).
- **Conjunções subordinativas:** *que, se, quando, embora, porque, caso, conforme* (*Embora **se** dedique...*).
- **`em` + gerúndio:** ***Em se tratando*** *de licitação...*.
- **Frases exclamativas, interrogativas e optativas (desejo):** *Deus **te** proteja!*

## 2. Proibições Absolutas da Norma Culta
1. **Não iniciar período** (ou oração após pausa) com pronome oblíquo átono (*~~Me envie~~* → ***Envie-me***).
2. **Nunca usar ênclise em futuros** do indicativo (*~~entregarei-lhe~~* → ***entregar-lhe-ei***; *~~faria-se~~* → ***far-se-ia***).
3. **Nunca usar ênclise em particípio** (*~~tinha avisado-me~~* → ***tinha-me avisado***).

## 3. Adaptação Gráfica de `o, a, os, as`
- Após verbos terminados em **`r, s, z`** → suprime-se a consoante e usa-se **`lo, la, los, las`** (*analisar + o = **analisá-lo***; *fez + a = **fê-la***; *submeter + o + ia = **submetê-lo-ia***).
- Após som nasal (**`-m, -ão, -õe`**) → usa-se **`no, na, nos, nas`** (*enviaram + o = **enviaram-no***; *põe + a = **põe-na***).

## 4. Colocação em Locuções Verbais

| Estrutura | Sem Fator Atrativo | Com Fator Atrativo (ex.: `não`) |
| :--- | :--- | :--- |
| **Auxiliar + Infinitivo / Gerúndio** | *Quero-**lhe** dizer* / *Quero **lhe** dizer* (PB) / *Quero dizer-**lhe*** | *Não **lhe** quero dizer* **OU** *Não quero dizer-**lhe*** |
| **Auxiliar + Particípio** | *Tinha-**me** avisado* (ou *Ele **me** tinha avisado*) | *Não **me** tinham avisado* (**nunca** após o particípio!) |

> **Atenção de Prova (FAPEC):** Com sujeito explícito substantivo ou pronome reto (sem fator atrativo), tanto a próclise quanto a ênclise são aceitas no português culto (*O analista **se** retirou* / *O analista retirou-**se***). Mas se o verbo estiver no futuro **com palavra atrativa**, a **próclise vence a mesóclise**: *Não **se** farão cortes* (nunca *~~Não far-se-ão~~*!).

---

## Revisão Relâmpago (Em 1 Minuto)
- **Hierarquia:** 1º próclise (palavra atrativa); 2º mesóclise (futuro sem atrativo); 3º ênclise (início de frase ou após pausa).
- **3 proibições absolutas:** iniciar frase com átono; ênclise em futuro do presente/pretérito; ênclise em particípio.
- **Vírgula após advérbio:** anula a atração proclítica e exige ênclise (*Ontem, entregaram-me o relatório*).
- **Locuções com infinitivo/gerúndio:** mesmo com palavra atrativa, a ênclise ao verbo principal continua válida (*Não pôde analisá-lo*).
- **Formas `lo/no`:** após `r, s, z` → `lo(s)/la(s)` (atente à acentuação de oxítonas!); após nasal → `no(s)/na(s)`.

## Pegadinhas Clássicas de Prova (FAPEC)
- Usar mesóclise mesmo havendo palavra atrativa antes (*Nunca entregar-se-ão* — errado! Correto: *Nunca se entregarão*).
- Ignorar a vírgula após advérbio deslocado: *Hoje me disseram* (certo) × *Hoje, disseram-me* (certo) × *Hoje, me disseram* (errado!).
- Colocar ênclise hifenizada ao verbo auxiliar com palavra atrativa (*Não devem-se atrasar* — errado! Use *Não se devem atrasar* ou *Não devem atrasar-se*).
- Usar `o/a` após verbo terminado em `-m` (*fizeram-o* — errado! Correto: *fizeram-no*).

## Flashcards de Fixação
1. **Qual a diferença entre "Ontem me ligaram" e "Ontem, ligaram-me"?** — Ambas estão corretas! Sem vírgula, o advérbio "ontem" atrai a próclise. Com vírgula, a pausa anula a atração, exigindo a ênclise.
2. **Como fica "enviar + os + ei" na mesóclise?** — "Enviá-los-ei." Suprime-se o "-r" de "enviar"; a forma "envia" comporta-se como oxítona terminada em "a" e recebe acento agudo antes de "-los-ei".
3. **Por que "Não tinham informado-me" está errado e qual a forma correta?** — Porque nunca se usa ênclise após particípio. Com o atrativo "não", a única forma padrão clássica é a próclise ao auxiliar: "Não me tinham informado".
4. **Com palavra atrativa, quais são as duas posições válidas em "não + poder + analisar + o"?** — Próclise ao auxiliar ("não o pôde analisar") OU ênclise ao infinitivo ("não pôde analisá-lo"). Nunca use ênclise hifenizada ao auxiliar ("não pôde-o").', ARRAY['Colocação Pronominal', 'Próclise', 'Mesóclise', 'Ênclise', 'Palavras Atrativas', 'Locuções Verbais'], '- Colocação Pronominal
  - Próclise (antes) — Palavras Atrativas
    - Negativas (não, nunca, jamais, ninguém)
    - Advérbios SEM vírgula (já, sempre, hoje)
    - Pronomes: relativos, indefinidos, interrogativos, demonstrativos
    - Conjunções subordinativas (que, se, embora, quando)
    - "Em" + gerúndio / frases exclamativas e optativas
  - Mesóclise (meio)
    - Futuro do presente e futuro do pretérito SEM fator atrativo
    - Próclise sempre vence a mesóclise
  - Ênclise (depois)
    - Início de período ou após pausa (vírgula, ponto e vírgula)
    - Proibida em futuros e no particípio
  - Locuções Verbais
    - Aux + inf./ger.: atrativo → próclise ao aux. OU ênclise ao principal
    - Aux + particípio: atrativo → próclise ao aux. (jamais após particípio!)', '[{"id":"por-18-c1","label":"Memorizei todas as classes de palavras atrativas de próclise, inclusive \"em + gerúndio\"."},{"id":"por-18-c2","label":"Sei quando a vírgula bloqueia a atração do advérbio e impõe a ênclise."},{"id":"por-18-c3","label":"Identifico de imediato ênclise proibida em futuros e em particípios, além de início de frase."},{"id":"por-18-c4","label":"Domino a colocação em locuções verbais (com e sem fator atrativo) e as formas lo/la/no/na."}]'::jsonb, 13),
    ('53000000-0000-4000-8000-000004190000', '52000000-0000-4000-8000-000004190000', 'Pontuação', '# Pontuação

A pontuação no português é guiada prioritariamente por critérios **sintáticos**, e não apenas por "pausas para respirar".

## 1. A Regra de Ouro da Vírgula
**NUNCA** separe por **vírgula isolada** termos em relação sintática direta na ordem canônica:
- ~~**Sujeito, verbo**~~ (*~~Os servidores da agência de tecnologia, atualizaram o portal~~*).
- ~~**Verbo, complemento (OD/OI)**~~ (*~~A diretoria decidiu, que o prazo será prorrogado~~*).
- ~~**Nome, complemento nominal / adjunto adnominal**~~ (*~~A entrega, de equipamentos atrasou~~*).

> **Atenção:** Um **par de vírgulas** isolando elemento **intercalado** entre sujeito e verbo é plenamente correto (*Os servidores, **durante o plantão**, atualizaram o portal*).

## 2. Usos Obrigatórios da Vírgula
- **Enumeração** de termos de mesma função (*Planejamos escopo, prazo, custo e riscos*).
- **Aposto explicativo** (*A AGETIC, **agência de TI da UFMS**, publicou a norma*). *(Aposto especificativo **não** leva vírgula: A cidade de Campo Grande.)*
- **Vocativo** (*Prezada comissão, segue o parecer*).
- **Adjunto adverbial deslocado de longa extensão** (em concursos, 3+ palavras; se curto, a vírgula é facultativa: *Ontem(,) fizemos a reunião*).
- **Orações intercaladas** (*O módulo, **segundo informou o gestor**, já está ativo*).
- **Oração subordinada adjetiva explicativa** (com vírgulas = totalidade) × **restritiva** (sem vírgulas = parte).
- **Oração subordinada adverbial anteposta** ou intercalada (*Quando o teste terminar, liberaremos o acesso*).
- **Elipse / zeugma do verbo** (*A equipe de dados revisou os gráficos; a de redes, os logs*).
- **Conjunções adversativas e conclusivas deslocadas** (*O orçamento, **porém**, foi mantido*). *(Lembrete: **`mas`** não se desloca!)*

## 3. Vírgula Antes da Conjunção `e`
Em regra, **não** se usa. **É legítima/recomendada** em três casos:
1. **Sujeitos diferentes** nas orações coordenadas (*A banca publicou o edital, e os candidatos iniciaram os estudos*).
2. **Polissíndeto** (repetição enfática: *Analisa, e testa, e corrige, e entrega*).
3. **Valor adversativo** (= *mas*: *Prometeu agilidade, e atrasou a entrega*).

## 4. Demais Sinais de Pontuação

| Sinal | Funções Principais |
| :--- | :--- |
| **Ponto e vírgula (`;`)** | Separa orações coordenadas extensas ou que **já contêm vírgulas internas**; separa itens de enumerações verticais; antecede conjunções adversativas/conclusivas deslocadas. |
| **Dois-pontos (`:`)** | Anunciam **citação/fala**, **enumeração**, **aposto explicativo/enumerativo** ou **esclarecimento/consequência**. |
| **Travessão (`—`)** | Em **par**, isola aposto explicativo ou intercalação (mais ênfase que vírgulas); simples, marca fala ou destaca aposto final. |
| **Parênteses (`( )`)** | Inserem explicações acessórias, siglas, datas, referências ou digressões. |
| **Aspas (`" "`)** | Marcam citações literais, estrangeirismos não aportuguesados, neologismos, gírias, **ironia** ou uso metalinguístico. |

> **Atenção de Prova (FAPEC):** Quando um termo intercalado está entre vírgulas, é **erro grave** omitir apenas uma delas! Se a questão propuser trocar o **par de vírgulas** de um aposto explicativo por **par de travessões** ou **parênteses**, a correção sintática se mantém (altera-se apenas o grau de ênfase).

---

## Revisão Relâmpago (Em 1 Minuto)
- **Regra de ouro:** jamais separe sujeito–verbo, verbo–complemento ou nome–complemento por vírgula isolada (mesmo se o sujeito for longo!).
- **Par de vírgulas:** termos ou orações intercaladas exigem **abertura e fechamento** (nunca deixe apenas uma vírgula).
- **Adverbial deslocado:** oração adverbial anteposta exige vírgula; adjunto adverbial longo deslocado exige vírgula (curto = facultativa).
- **Vírgula antes de `e`:** admitida com sujeitos distintos, polissíndeto ou `e` com valor adversativo (`= mas`).
- **Zeugma e ponto e vírgula:** vírgula marca a omissão de verbo anterior; `;` organiza orações coordenadas que já têm vírgulas internas.

## Pegadinhas Clássicas de Prova (FAPEC)
- Achar que sujeito muito extenso pede vírgula antes do verbo para "respirar" — erro clássico de pontuação!
- Esquecer a segunda vírgula de um adjunto adverbial ou aposto intercalado entre sujeito e verbo.
- Afirmar que "nunca" se usa vírgula antes da conjunção `e`, ignorando sujeitos diferentes, polissíndeto e valor adversativo.
- Substituir `porém/todavia` deslocado por `mas` na mesma posição — `mas` só pode iniciar a oração adversativa.

## Flashcards de Fixação
1. **Em "A equipe de TI revisou os servidores; a de compras, os contratos", qual a função da vírgula?** — Indicar a elipse (zeugma) do verbo "revisou", já mencionado na oração anterior.
2. **Em quais 3 situações a vírgula antes da conjunção "e" é admitida na norma-padrão?** — 1) Orações com sujeitos diferentes; 2) Polissíndeto (repetição enfática do "e"); 3) Quando "e" assume valor adversativo (= mas).
3. **Qual a diferença entre "Os alunos que estudaram passaram" e "Os alunos, que estudaram, passaram"?** — Sem vírgulas (restritiva): apenas os alunos que estudaram passaram. Com vírgulas (explicativa): todos os alunos mencionados estudaram e todos passaram.
4. **Podemos escrever "O projeto, mas, atrasou"? Por quê?** — Não! Diferentemente de porém, contudo, todavia, entretanto e no entanto, a conjunção "mas" tem posição fixa no início da oração adversativa e não pode ser deslocada.', ARRAY['Pontuação', 'Vírgula', 'Ponto e Vírgula', 'Dois-Pontos', 'Travessão', 'Zeugma', 'Oração Adjetiva'], '- Pontuação
  - Vírgula Proibida (isolada)
    - Sujeito , verbo
    - Verbo , OD / OI
    - Nome , complemento nominal / adjunto adnominal
  - Vírgula Obrigatória
    - Enumeração, aposto explicativo, vocativo
    - Intercalações (par obrigatório!)
    - Adjunto adverbial longo deslocado / oração adverbial anteposta
    - Adjetiva explicativa (altera sentido vs. restritiva)
    - Elipse/zeugma verbal e conjunção adversativa/conclusiva deslocada
  - Vírgula antes de "e"
    - Sujeitos distintos / polissíndeto / valor adversativo (= mas)
  - Outros Sinais
    - Ponto e vírgula (;): pausa intermediária / vírgulas internas
    - Dois-pontos (:): citação, enumeração, explicação
    - Travessão (—) e Parênteses ( ): intercalação / ênfase / acessório
    - Aspas (" "): citação, ironia, estrangeirismo, metalinguagem', '[{"id":"por-19-c1","label":"Identifico imediatamente vírgula proibida entre sujeito-verbo e verbo-complemento."},{"id":"por-19-c2","label":"Confiro sempre se termos intercalados têm o par completo de vírgulas, travessões ou parênteses."},{"id":"por-19-c3","label":"Reconheço vírgula de zeugma (elipse verbal) e os 3 casos legítimos de vírgula antes de \"e\"."},{"id":"por-19-c4","label":"Sei a função de ponto e vírgula, dois-pontos, travessão, parênteses e aspas, e o efeito de sentido nas adjetivas."}]'::jsonb, 14),
    ('53000000-0000-4000-8000-000005010000', '52000000-0000-4000-8000-000005010000', 'Compreensão e interpretação de texto: sentido global do texto', '# Compreensão e Interpretação de Texto: Sentido Global

Em provas de **Inglês Instrumental** (*English for Specific Purposes* — ESP), como a da banca **FAPEC/UFMS**, o objetivo não é traduzir palavra por palavra, mas extrair rapidamente a **ideia central** e avaliar inferências sustentadas pelo texto.

## 1. Estratégias de Leitura Global

- **Predição (*Prediction*):** antes de ler o corpo do texto, observe título, subtítulo, fonte, data, layout, negritos, itálicos, aspas, gráficos e cognatos. Elementos tipográficos ativam seu conhecimento prévio e antecipam o gênero (notícia, resumo científico, relatório técnico ou artigo de opinião).
- **Skimming (leitura panorâmica):** leitura ágil voltada ao **sentido global** (*main idea / gist*). Foque em: título + primeiro parágrafo + primeira e última frases de cada parágrafo intermediário + parágrafo conclusivo.
- **Tópico Frasal (*Topic Sentence*):** em textos acadêmicos e tecnológicos em inglês, a ideia nuclear de cada parágrafo costuma aparecer logo na **primeira frase** (estrutura dedutiva), seguida por exemplos, dados ou justificativas (*supporting details*).

## 2. Propósito Comunicativo e Tom do Autor

| Dimensão | Pergunta-guia | Exemplos em inglês (*markers*) |
| :--- | :--- | :--- |
| **Propósito (*Purpose*)** | *Para que o texto foi escrito?* | *Inform / report* (notícia), *argue / advocate* (opinião), *warn / caution* (alerta), *explain / instruct* (manual), *compare / evaluate* (revisão técnica). |
| **Tom (*Tone*)** | *Qual a atitude do autor?* | *Objective / neutral* (imparcial), *cautious / measured* (ponderado), *critical / skeptical* (crítico), *optimistic / enthusiastic* (favorável), *ironic / sarcastic* (irônico). |

## 3. Inferência Autorizada × Vícios de Interpretação

- **Compreensão (*explicit*):** informação dita diretamente no texto (muitas vezes por **paráfrase** — mesmas ideias com sinônimos).
- **Inferência autorizada (*valid inference*):** conclusão **logicamente decorrente** de pistas textuais, sem acrescentar fatos externos não comprovados.
- **Extrapolação:** viajar além do texto (trazer crenças pessoais, leis brasileiras não citadas ou previsões não sugeridas).
- **Redução / Foco restrito:** tomar um exemplo isolado como se fosse a tese principal.
- **Contradição:** inverter a relação de causa/efeito ou trocar o alcance (*some / often* → *all / always / never*).

**Exemplo prático:** se o texto afirma *"Some agencies gradually adopt agile methods"*, é incorreto marcar *"Todas as agências já abandonaram o modelo tradicional"* (extrapolação + generalização absoluta).

> **Atenção de Prova (FAPEC):** desconfie de alternativas com termos absolutistas (*sempre, nunca, todos, apenas, exclusivamente, definitivamente*) quando o texto original usar **atenuadores (*hedging*)** como *may, might, tend to, often, gradually, some, partially*.

---

## Revisão Relâmpago (Em 1 Minuto)
- **Predição primeiro:** título, fonte, subtítulo e tipografia revelam o gênero e o tema antes da leitura detalhada.
- **Skimming = visão global:** leia título, introdução, tópicos frasais e conclusão para captar a ideia central sem travar em vocabulário desconhecido.
- **Topic sentence:** no inglês acadêmico/técnico, o núcleo do parágrafo geralmente abre o período e é detalhado depois.
- **Propósito e tom:** identifique verbos e adjetivos avaliativos (*cautious, neutral, critical*) para distinguir texto informativo de opinativo.
- **Inferência ≠ extrapolação:** inferir exige lastro textual explícito; extrapolar adiciona informações ou generalizações ausentes no trecho.

## Pegadinhas Clássicas de Prova (FAPEC)
- Confundir um exemplo secundário (supporting detail) com a ideia central (main idea / gist) do texto.
- Aceitar uma afirmação verdadeira no mundo real (ex.: norma de TI que você conhece), mas ausente no texto (extrapolação).
- Ignorar marcadores de atenuação (may, often, some, gradually) e marcar alternativas absolutistas (sempre, todos, jamais, elimina totalmente).
- Trocar skimming (sentido global/ideia principal) por scanning (busca rápida por dado específico como data, sigla ou percentual).

## Flashcards de Fixação
1. **Qual é o foco da estratégia de leitura chamada skimming?** — Captar rapidamente o sentido global / ideia central (main idea) do texto, observando título, introdução, tópicos frasais (primeiras frases) e conclusão.
2. **O que é o topic sentence e onde ele costuma aparecer em textos acadêmicos em inglês?** — É a frase que sintetiza a ideia nuclear do parágrafo. Na escrita acadêmica/técnica em inglês (dedutiva), aparece normalmente logo na primeira frase.
3. **Qual é a diferença entre inferência autorizada e extrapolação?** — A inferência autorizada decorre logicamente de pistas presentes no texto; a extrapolação acrescenta conclusões, causas ou generalizações sem respaldo textual.
4. **Como os marcadores de hedging (may, might, tend to, partially) ajudam a eliminar distratores?** — Eles indicam cautela e grau moderado de certeza, permitindo descartar alternativas absolutistas com "sempre", "nunca", "todos" ou "garante 100%".', ARRAY['skimming', 'sentido global', 'topic sentence', 'predição textual', 'propósito comunicativo', 'tom do autor', 'inferência autorizada', 'extrapolação'], '- Sentido Global do Texto (ing-01)
  - Pré-leitura e Predição
    - Título, subtítulo e fonte
    - Layout, gráficos e tipografia (negrito, itálico, aspas)
    - Ativação de conhecimento prévio
  - Skimming (Ideia Central)
    - Introdução e conclusão
    - Topic sentence (1ª frase do parágrafo)
    - Supporting details (exemplos e provas)
  - Propósito e Tom
    - Propósito: informar, argumentar, alertar, avaliar, instruir
    - Tom: neutro, cauteloso, crítico, otimista, irônico
    - Hedging (atenuadores: may, tend to, often)
  - Interpretação Segura
    - Paráfrase (sinônimos fiéis)
    - Inferência autorizada (lógica ancorada no texto)
    - Erros clássicos: extrapolação, redução e contradição', '[{"id":"ing-01-c1","label":"Consigo explicar a diferença prática entre predição, skimming e tópico frasal (topic sentence)?"},{"id":"ing-01-c2","label":"Sei identificar o propósito comunicativo e o tom do autor a partir de pistas lexicais (hedging e adjetivos)?"},{"id":"ing-01-c3","label":"Reconheço quando uma alternativa traz paráfrase fiel em vez de cópia literal de palavras do texto?"},{"id":"ing-01-c4","label":"Distingo inferência autorizada de extrapolação, redução indevida e contradição em questões A–E?"}]'::jsonb, 10),
    ('53000000-0000-4000-8000-000005020000', '52000000-0000-4000-8000-000005020000', 'Localização de determinada ideia e palavras cognatas', '# Localização de Ideias e Palavras Cognatas

Depois de captar o sentido global (*skimming*), o candidato precisa localizar rapidamente informações pontuais (*scanning*) e aproveitar o vocabulário transparente — sem cair nas armadilhas dos **falsos cognatos**.

## 1. Scanning (Busca Dirigida)

Enquanto o *skimming* busca a **floresta** (ideia geral), o *scanning* procura a **árvore** (dado exato). Use-o para localizar:
- **Datas, anos e prazos** (*March 2023, Q4, 2026*);
- **Números, percentuais e valores** (*38%, 14 portals, BRL 4.2 million*);
- **Nomes próprios e siglas** (*WCAG 2.1, SSO, UNESCO, UFMS*);
- **Palavras-chave do enunciado** e seus sinônimos (ex.: enunciado fala em *custo*, busque *cost, budget, fee, expense*).

## 2. Cognatos Verdadeiros (*Transparent Words*)

Palavras com origem comum (geralmente latina ou grega), grafia semelhante e **mesmo sentido** em português: *system* (sistema), *database* (base de dados), *architecture* (arquitetura), *vulnerable* (vulnerável), *institution* (instituição), *automatic* (automático). Em textos de TI, chegam a representar **30% a 50%** do vocabulário.

## 3. Falsos Cognatos (*False Friends*) Mais Cobrados em TI e Concursos Federais

| Termo em Inglês | Significado Real | NÃO significa (armadilha) |
| :--- | :--- | :--- |
| **actually** | na verdade, de fato | atualmente (*currently*) |
| **currently** | atualmente, no momento | correntemente (fluente) |
| **eventually** | por fim, finalmente | eventualmente (*occasionally*) |
| **pretend** | fingir | pretender (*intend*) |
| **intend** | pretender, tencionar | entender (*understand*) |
| **attend** | comparecer a, participar de | atender (*serve / assist*) |
| **support** | apoiar, dar suporte, sustentar | suportar/tolerar (*bear / stand*) |
| **push** / **pull** | empurrar / puxar (em Git: enviar / baixar) | puxar / pular |
| **resume** | retomar, recomeçar (ou currículo: *résumé*) | resumir (*summarize*) |
| **data** | dados (informações processáveis) | data de calendário (*date*) |
| **library** | biblioteca (física ou de código/API) | livraria (*bookstore*) |
| **policy** | política, diretriz, apólice | polícia (*police*) |
| **comprehensive** | abrangente, completo, amplo | compreensivo (*understanding*) |
| **implement** | implementar, executar (subst.: ferramenta) | apenas "incrementar" |
| **sensible** × **sensitive** | **sensato/razoável** × **sensível/sigiloso** | inverter o par! |
| **novel** | novo, inédito (subst.: romance literário) | novela de TV (*soap opera*) |
| **notice** | notar, perceber (subst.: aviso/edital) | notícia (*news*) |
| **realize** | perceber, dar-se conta (ou concretizar meta) | apenas "realizar tarefa" (*carry out*) |
| **prejudice** | preconceito | prejuízo financeiro (*loss / damage*) |
| **fabric** | tecido; em TI: malha/infraestrutura integrada | fábrica (*factory*) |
| **parents** | pais (pai e mãe) | parentes (*relatives*) |
| **application** | aplicativo/software; inscrição/candidatura | apenas "aplicação financeira" |

> **Atenção de Prova (FAPEC):** em questões de tradução contextual ou substituição lexical, **nunca** julgue um falso cognato isolado. Verifique a classe gramatical e o contexto: *novel approach* = "abordagem inédita"; *security notice* = "aviso de segurança"; *cloud fabric* = "malha de nuvem"; *job application* = "candidatura a vaga" (≠ *web application* = "aplicativo web").

---

## Revisão Relâmpago (Em 1 Minuto)
- **Scanning = busca cirúrgica:** localize primeiro a âncora (data, número, sigla ou palavra-chave) no texto e só então leia a frase inteira ao redor.
- **Inversão de dados:** bancas trocam números entre duas entidades vizinhas (ex.: alunos × servidores, Fase 1 × Fase 2) — confira sujeito e complemento.
- **Actually ≠ currently:** *actually* = "na verdade"; "atualmente" é *currently* ou *nowadays*.
- **Sensible ≠ sensitive:** *sensible* = "sensato/razoável"; *sensitive* = "sensível" (como *sensitive data* = dados sensíveis na LGPD).
- **Polissemia em TI:** *library* (biblioteca de software), *policy* (diretriz de segurança), *resume* (retomar execução), *application* (aplicativo ou candidatura), *fabric* (malha).

## Pegadinhas Clássicas de Prova (FAPEC)
- Traduzir "actually" como "atualmente" e "eventually" como "por acaso / de vez em quando" (o sentido correto é "na verdade" e "por fim/finalmente").
- Inverter o par parônimo "sensible" (sensato) e "sensitive" (sensível) em trechos sobre orçamento ou privacidade de dados.
- Confundir "pretend" (fingir) com "intend" (pretender), ou "attend" (comparecer/participar) com "atender alguém".
- No scanning, achar o número certo no texto e marcar a alternativa sem notar que a banca trocou a fase, a unidade ou a entidade associada.

## Flashcards de Fixação
1. **Qual é a diferença entre sensible e sensitive?** — Sensible = sensato, prudente, razoável (ex.: sensible choice). Sensitive = sensível, delicado, sigiloso (ex.: sensitive personal data).
2. **O que significam actually, currently e eventually?** — Actually = na verdade / de fato; currently = atualmente / no momento; eventually = por fim / finalmente / com o tempo.
3. **Traduza os falsos cognatos: comprehensive, novel, prejudice, parents e fabric.** — Comprehensive = abrangente/completo; novel = novo/inédito (ou romance); prejudice = preconceito; parents = pais (pai e mãe); fabric = tecido (ou malha/estrutura em TI).
4. **O que significam os verbos pretend, intend, attend, resume e realize?** — Pretend = fingir; intend = pretender; attend = comparecer/participar de; resume = retomar/recomeçar; realize = perceber/dar-se conta (ou concretizar).', ARRAY['scanning', 'localização de ideias', 'cognatos verdadeiros', 'transparent words', 'falsos cognatos', 'false friends', 'sensible vs sensitive'], '- Localização de Ideias e Cognatos (ing-02)
  - Scanning (Busca Dirigida)
    - Âncoras visuais: datas, números, siglas, nomes próprios
    - Mapeamento por sinônimos do enunciado
    - Conferência da frase completa (evitar inversões)
  - Cognatos Verdadeiros
    - Origem latino-grega (30%–50% em textos de TI)
    - Ex.: architecture, database, protocol, institution
  - Falsos Cognatos (False Friends)
    - Tempo/fato: actually, currently, eventually
    - Ação/verbo: pretend, intend, attend, resume, realize, notice, support, implement, push/pull
    - Substantivos de TI/gerais: data, library, policy, application, fabric, prejudice, parents
    - Adjetivos críticos: comprehensive, novel, sensible × sensitive', '[{"id":"ing-02-c1","label":"Consigo localizar datas, siglas, percentuais e valores rapidamente usando scanning e conferir a quem pertencem?"},{"id":"ing-02-c2","label":"Domino a diferença entre actually, currently e eventually sem hesitar?"},{"id":"ing-02-c3","label":"Sei diferenciar sensible × sensitive, pretend × intend e push × pull em contextos de TI?"},{"id":"ing-02-c4","label":"Reconheço o significado real de comprehensive, novel, resume, library, policy, notice, realize, prejudice, fabric, parents e data?"}]'::jsonb, 12),
    ('53000000-0000-4000-8000-000005030000', '52000000-0000-4000-8000-000005030000', 'Conhecimento de vocabulário fundamental', '# Conhecimento de Vocabulário Fundamental

O domínio de **conectores** (*discourse markers*), ***phrasal verbs*** e **formação de palavras** (afixos) multiplica sua capacidade de deduzir o sentido de trechos inéditos sem depender de dicionário.

## 1. Conectores (*Discourse Markers*) de Altíssima Incidência

| Relação Lógica | Conectores em Inglês | Atenção Sintática / Equivalência |
| :--- | :--- | :--- |
| **Contraste / Concessão** | *however, nevertheless, yet, although, even though, though, whereas, while, despite, in spite of* | *Although / even though / though* + **oração** (sujeito + verbo). *Despite / in spite of* + **substantivo ou verbo em -ing**. *Whereas / while* marcam contraste direto ("enquanto que"). |
| **Causa / Motivo** | *because, since, as, due to* | *Because / since / as* + **oração**. *Due to* ("devido a") + **sintagma nominal**. Cuidado: *since* também pode indicar tempo ("desde"). |
| **Efeito / Conclusão** | *therefore, thus, hence, consequently* | Introduzem resultado lógico ("portanto, logo, consequentemente"). |
| **Adição** | *moreover, furthermore, besides, in addition* | Somam argumentos na mesma direção ("além disso, ademais"). |
| **Condição** | *unless, provided that, as long as, otherwise* | *Unless* = "a menos que / salvo se" (condição negativa). *Provided that / as long as* = "desde que". *Otherwise* = "caso contrário". |

## 2. Phrasal Verbs Essenciais (Gerais e de TI)

| Phrasal Verb | Significado Principal | Exemplo em TI / Gestão |
| :--- | :--- | :--- |
| **carry out** | executar, realizar | *carry out a security audit* |
| **find out** | descobrir, averiguar | *find out the root cause* |
| **point out** | apontar, destacar | *point out usability flaws* |
| **set up** | configurar, instalar, montar | *set up a staging server* |
| **roll out** | lançar, implantar gradualmente | *roll out a software update* |
| **shut down** | desligar, encerrar | *shut down legacy nodes* |
| **look into** | investigar, examinar | *look into incident logs* |
| **give up** | desistir, abandonar | *give up manual deploys* |
| **come up with** | propor, criar, idear (solução) | *come up with a workaround* |
| **deal with** | lidar com, tratar | *deal with technical debt* |

## 3. Formação de Palavras (Prefixos e Sufixos)

- **Prefixos (alteram o sentido):**
  - **un-** (negação/oposto): *reliable → **un**reliable* (não confiável); *available → **un**available*.
  - **dis-** (negação/reversão): *agree → **dis**agree*; *connect → **dis**connect*; *able → **dis**able*.
  - **mis-** (erro/modo incorreto): *configure → **mis**configure*; *lead → **mis**lead* (induzir ao erro).
- **Sufixos (geralmente mudam a classe gramatical):**
  - **-less** (adj. — ausência/sem): *seam**less*** (sem falhas/contínuo), *wire**less*** (sem fio), *harm**less***.
  - **-ful** (adj. — cheio de/com): *use**ful*** (útil), *care**ful*** (cuidadoso), *success**ful***.
  - **-ness** / **-ment** / **-tion** (substantivos): *dark**ness***, *aware**ness***, *deploy**ment***, *manage**ment***, *migra**tion***.
  - **-able** (adj. — capacidade/passível de): *scal**able*** (escalável), *maintain**able*** (manutenível).
  - **-ly** (advérbio de modo): *quick**ly***, *gradual**ly***, *safe**ly*** (atenção: *costly* e *friendly* são adjetivos!).

> **Atenção de Prova (FAPEC):** duas trocas adoradas em concurso: (1) substituir *despite* por *although* sem reestruturar a frase (erro sintático!); e (2) confundir *unless* ("a menos que" = *if ... not*) com *until* ("até que") ou *besides* ("além disso") com *beside* ("ao lado de").

---

## Revisão Relâmpago (Em 1 Minuto)
- **Although × despite:** *although / even though* exigem oração (sujeito + verbo); *despite / in spite of* exigem substantivo ou *-ing*.
- **Polissemia de conectores:** *since* e *as* podem indicar causa ("já que"); *while* pode indicar contraste ("ao passo que"); *yet* no início de frase significa "no entanto".
- **Unless = if not:** traduz-se por "a menos que / salvo se"; *provided that* e *as long as* = "desde que"; *otherwise* = "caso contrário".
- **Phrasal verbs têm sentido idiomático:** não traduza literalmente *carry out* (realizar), *roll out* (implantar), *look into* (investigar) ou *come up with* (propor/criar).
- **Afixos revelam sentido e classe:** *un-/dis-* (negação), *mis-* (erro), *-less* (sem), *-ful* (com), *-ness/-ment/-tion* (substantivo), *-able* (adjetivo), *-ly* (advérbio).

## Pegadinhas Clássicas de Prova (FAPEC)
- Substituir "despite" / "in spite of" por "although" diretamente antes de um substantivo (sem incluir sujeito e verbo).
- Traduzir "yet" sempre como "ainda": quando atua como conector entre orações, equivale a "contudo / no entanto".
- Traduzir "therefore / thus / hence" como causa em vez de consequência/conclusão (inversão lógica!).
- Achar que o prefixo "mis-" significa apenas negação neutra, quando ele expressa erro ou execução inadequada (ex.: misconfiguration = configuração incorreta).

## Flashcards de Fixação
1. **Qual é a diferença sintática entre although e despite (ou in spite of)?** — Although exige oração completa (sujeito + verbo). Despite / in spite of exigem substantivo, pronome ou verbo em -ing (nunca "despite of"!).
2. **Traduza os conectores de condição: unless, provided that, as long as e otherwise.** — Unless = a menos que; provided that / as long as = desde que; otherwise = caso contrário.
3. **O que significam os phrasal verbs roll out, look into, come up with e shut down?** — Roll out = lançar/implantar gradualmente; look into = investigar; come up with = criar/propor (ideia ou solução); shut down = desligar/encerrar.
4. **Que ideias e classes gramaticais os afixos mis-, -less, -ness e -able conferem às palavras?** — mis- = erro/incorreção (prefixo); -less = ausência/"sem" (adjetivo); -ness = estado/qualidade (substantivo); -able = capacidade/possibilidade (adjetivo).', ARRAY['discourse markers', 'conectores', 'phrasal verbs', 'formação de palavras', 'prefixos e sufixos', 'contraste e concessão', 'causa e efeito'], '- Vocabulário Fundamental (ing-03)
  - Conectores (Discourse Markers)
    - Contraste: however, although, even though, though, whereas, while, despite, in spite of, nevertheless, yet
    - Causa: because, since, as, due to
    - Efeito: therefore, thus, hence, consequently
    - Adição: moreover, furthermore, besides, in addition
    - Condição: unless, provided that, as long as, otherwise
  - Phrasal Verbs de TI e Gerais
    - Execução/operação: carry out, set up, roll out, shut down
    - Análise/descoberta: find out, point out, look into
    - Gestão/solução: deal with, come up with, give up
  - Formação de Palavras (Afixos)
    - Prefixos: un-, dis- (negação), mis- (erro)
    - Sufixos adjetivos: -less, -ful, -able
    - Sufixos substantivos: -ness, -ment, -tion
    - Sufixo adverbial: -ly', '[{"id":"ing-03-c1","label":"Sei classificar rapidamente os conectores de contraste, causa, consequência, adição e condição?"},{"id":"ing-03-c2","label":"Distingo o uso sintático de although/because (oração) frente a despite/in spite of/due to (sintagma nominal)?"},{"id":"ing-03-c3","label":"Lembro o sentido idiomático dos 10 phrasal verbs essenciais (carry out, find out, point out, set up, roll out, shut down, look into, give up, come up with, deal with)?"},{"id":"ing-03-c4","label":"Consigo deduzir palavras desconhecidas usando os afixos un-, dis-, mis-, -less, -ful, -ness, -ment, -tion, -able e -ly?"}]'::jsonb, 13),
    ('53000000-0000-4000-8000-000005040000', '52000000-0000-4000-8000-000005040000', 'Aspectos gramaticais em nível funcional (acessório à compreensão do texto)', '# Aspectos Gramaticais em Nível Funcional

No edital UFMS 2026, a gramática é cobrada **de forma acessória à compreensão do texto**: não importa decorar nomenclatura isolada, mas entender *quem faz o quê*, *quando*, com *qual grau de certeza* e *a que termo um pronome se refere*.

## 1. Referência Pronominal (*Anaphoric Reference*)

Identifique o antecedente conferindo **número** (singular/plural) e **natureza** (pessoa/coisa):
- **it** (coisa/ideia singular), **they / them / their** (plural — pessoas ou coisas).
- **this / that** (singular: este/esse/aquele) × **these / those** (plural: estes/aqueles).
- **which** (coisa ou oração anterior), **that** (pessoa ou coisa), **whose** (posse = "cujo/cuja").
- **the former** (o primeiro citado) × **the latter** (o último/segundo citado).

## 2. Tempos Verbais Essenciais e Voz Passiva

| Estrutura | Forma | Valor na Leitura |
| :--- | :--- | :--- |
| **Simple Present** | *writes / do(es)* | Fatos, rotinas, definições técnicas. |
| **Simple Past** | *migrated / wrote* | Ação **concluída** em tempo passado definido (*in 2021, last July*). |
| **Present Perfect** | *has/have + particípio* | Ação passada **sem data fechada** ou iniciada no passado com **efeito/continuidade no presente** (*since 2022*). |
| **Past Perfect** | *had + particípio* | "Passado do passado": ocorreu **antes** de outro fato no Simple Past. |
| **Future** | *will + verbo / be going to* | Previsão, decisão ou plano futuro (*will unify / is going to launch*). |
| **Voz Passiva** | *be (conjugado) + particípio* | Muito frequente em textos científicos/técnicos para destacar o **processo/objeto** (*data are encrypted; logs had been backed up*). |

## 3. Verbos Modais (Grau de Certeza e Obrigação)

- **Obrigação / necessidade:** **must** (forte/norma), **have to** (exigência externa). Atenção: *mustn''t* = proibição; *don''t have to* = falta de obrigação ("não precisa").
- **Recomendação / conselho:** **should**, **ought to** ("deveria").
- **Capacidade / permissão:** **can** (presente), **could** (passado ou pedido/possibilidade).
- **Possibilidade / hipótese:** **may** (moderada/formal), **might** (mais remota), **could** (eventual).

## 4. Quatro Funções das Formas em *-ing*

1. **Substantivo / gerúndio (sujeito ou objeto):** ***Testing** reduces bugs* ("Testar / A testagem reduz falhas").
2. **Pós-preposição:** *by **analyzing*** ("ao analisar"), *before **deploying*** ("antes de implantar").
3. **Adjetivo (pré-modificador):** ***recurring** bottlenecks* ("gargalos recorrentes").
4. **Tempo contínuo (*be + -ing*):** *engineers **are testing*** ("estão testando").

## 5. Sintagma Nominal (*Noun Phrases*) e Comparação

- **Ordem inversa:** em inglês, os modificadores vêm **antes** do núcleo (leia da **direita para a esquerda**):
  *public software project management **policy*** → **política** pública de gestão de projetos de software.
- **Comparativos e superlativos:**
  - Adjetivos **curtos:** *-er ... than* (*faster than* = mais rápido que) / *the -est* (*the fastest* = o mais rápido).
  - Adjetivos **longos:** *more ... than* (*more transparent than*) / *the most* (*the most consistent*).
  - **Irregulares:** *good → better → the best*; *bad → worse → the worst*; *far → farther/further → the farthest/furthest*.

> **Atenção de Prova (FAPEC):** em *had been backed up*, há **dupla marcação** (Past Perfect + voz passiva). E jamais traduza toda palavra em *-ing* como "-ndo": só vira gerúndio contínuo em português quando acompanhada do verbo *to be* (ou equivalente progressivo)!

---

## Revisão Relâmpago (Em 1 Minuto)
- **Former × latter:** *the former* retoma o primeiro de dois elementos citados; *the latter* retoma o segundo/último.
- **Present Perfect × Simple Past:** *has/have + V3* conecta passado ao presente (ou tempo indefinido); *Simple Past* encerra a ação em momento específico.
- **Voz passiva técnica (*be + V3*):** foque no objeto/processo recebido, não procure um agente humano obrigatório.
- **Modais calibram força:** *must / have to* (obrigação) > *should / ought to* (recomendação) > *may / could / might* (possibilidade).
- **Ordem inversa nos noun phrases:** o núcleo é o **último** substantivo da sequência (*public software project management **policy*** = política...).

## Pegadinhas Clássicas de Prova (FAPEC)
- Inverter "the former" (1º citado) e "the latter" (2º citado) em questões de referência anafórica.
- Confundir "mustn’t" (proibição: "não deve/não pode") com "don’t have to" (ausência de obrigação: "não precisa").
- Traduzir "noun phrases" longos da esquerda para a direita, elegendo um adjetivo ou modificador como núcleo em vez do último substantivo.
- Traduzir toda palavra terminada em -ing como verbo no gerúndio ("-ndo"), ignorando seu papel de substantivo, adjetivo ou forma pós-preposição.

## Flashcards de Fixação
1. **Qual é a diferença entre the former e the latter em um parágrafo?** — Dados dois elementos mencionados anteriormente, "the former" retoma o primeiro e "the latter" retoma o segundo (último).
2. **Qual é a diferença de sentido entre mustn’t e don’t have to?** — Mustn’t expressa proibição ("é proibido / não pode"). Don’t have to expressa falta de obrigação ("não precisa / é facultativo").
3. **Como traduzir o sintagma nominal "public software project management policy"?** — Comece pelo núcleo (último substantivo: policy) e volte: "política pública de gestão de projetos de software".
4. **Cite as quatro funções principais da terminação -ing em inglês.** — 1) Substantivo/gerúndio (sujeito ou objeto); 2) Após preposição (by analyzing); 3) Adjetivo pré-modificador (recurring errors); 4) Tempo verbal contínuo (be + -ing).', ARRAY['referência pronominal', 'tempos verbais', 'voz passiva', 'verbos modais', 'formas em -ing', 'noun phrases', 'comparativos e superlativos'], '- Gramática Funcional (ing-04)
  - Referência Pronominal
    - Pessoais/possessivos: it, they, them, their
    - Demonstrativos: this/these, that/those
    - Relativos: which, that, whose (posse)
    - Ordinais textuais: the former (1º) × the latter (2º)
  - Verbos e Voz Passiva
    - Tempos: Simple Present, Simple Past, Present Perfect, Past Perfect, will / going to
    - Voz passiva: be + particípio passado (destaque no processo)
    - Modais: must, have to, should, ought to, can, could, may, might
  - Formas em -ing
    - Substantivo/gerúndio (sujeito/objeto)
    - Após preposição (by, before, after, without)
    - Adjetivo (antes de substantivo)
    - Tempo contínuo (be + -ing)
  - Sintagma Nominal e Grau
    - Noun phrases: leitura da direita para a esquerda
    - Comparativos (-er / more ... than) e superlativos (the -est / the most)', '[{"id":"ing-04-c1","label":"Consigo rastrear o antecedente de it, they, them, their, which, whose, that, this/these/those e former/latter?"},{"id":"ing-04-c2","label":"Diferencio Simple Past, Present Perfect, Past Perfect e voz passiva na leitura de textos técnicos?"},{"id":"ing-04-c3","label":"Sei distinguir o grau de obrigação/certeza de must, have to, should, ought to, can, could, may e might?"},{"id":"ing-04-c4","label":"Traduzo corretamente sintagmas nominais longos (ordem inversa), as 4 funções do -ing e comparativos/superlativos?"}]'::jsonb, 14)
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
    ('54000000-0000-4000-8000-000004120001', (SELECT id FROM public.disciplines WHERE code = 'POR' LIMIT 1), '52000000-0000-4000-8000-000004120000', 'both', 'easy', 'Autoral — Estilo FAPEC/UFMS', 2026, 'Assinale a alternativa em que a oração apresenta **sujeito indeterminado**.', '[{"key":"A","text":"Havia três pendências críticas no backlog da sprint.","explanation":"Incorreta. O verbo \"haver\", no sentido de existir, é impessoal; trata-se de oração sem sujeito (sujeito inexistente). \"Três pendências críticas\" é objeto direto."},{"key":"B","text":"Implantaram-se novos protocolos de autenticação no portal da UFMS.","explanation":"Incorreta. \"Implantar\" é VTD acompanhado de \"se\" (partícula apassivadora). Há sujeito simples paciente: \"novos protocolos de autenticação\" (= foram implantados)."},{"key":"C","text":"Necessita-se de analistas experientes em arquitetura de nuvem.","explanation":"Correta! O verbo \"necessitar\" é transitivo indireto (rege \"de\"), está na 3ª pessoa do singular e vem acompanhado de \"se\" como índice de indeterminação do sujeito (IIS)."},{"key":"D","text":"Choveu intensamente durante a manutenção preventiva dos servidores.","explanation":"Incorreta. Verbo indicativo de fenômeno natural em sentido próprio configura oração sem sujeito (sujeito inexistente)."},{"key":"E","text":"Concluímos a homologação do módulo financeiro antes do prazo.","explanation":"Incorreta. O sujeito é oculto (desinencial/elíptico): \"nós\", perfeitamente identificável pela desinência \"-mos\"."}]'::jsonb, 'C', 'Na classificação do sujeito com "se", verifique sempre a transitividade verbal: VTD/VTDI + "se" forma voz passiva sintética (com sujeito paciente); VTI/VI/VL + "se" (na 3ª pessoa do singular) indica sujeito indeterminado.', 'NGB (Portaria MEC nº 36/1959); Cunha & Cintra, Nova Gramática do Português Contemporâneo.', ARRAY['sintaxe', 'sujeito-indeterminado', 'indice-de-indeterminacao'], TRUE),
    ('54000000-0000-4000-8000-000004120002', (SELECT id FROM public.disciplines WHERE code = 'POR' LIMIT 1), '52000000-0000-4000-8000-000004120000', 'both', 'medium', 'Autoral — Estilo FAPEC/UFMS', 2026, 'Classifique os termos destacados em cada oração como **adjunto adnominal (AA)** ou **complemento nominal (CN)**:

I. A validação **do código** ocorreu no ambiente de testes.
II. A validação **do arquiteto** agilizou a entrega do projeto.
III. O sistema permanece compatível **com dispositivos móveis**.
IV. O cabo **de rede** foi substituído pelo setor de suporte.

A sequência correta, de I a IV, é:', '[{"key":"A","text":"CN – AA – CN – AA.","explanation":"Correta! Em I, \"do código\" sofre a validação (paciente de substantivo abstrato → CN). Em II, \"do arquiteto\" pratica a validação (agente → AA). Em III, completa o adjetivo \"compatível\" (→ CN). Em IV, especifica o substantivo concreto \"cabo\" (→ AA)."},{"key":"B","text":"AA – CN – CN – AA.","explanation":"Incorreta. Inverte I e II: o código é validado (paciente = CN), enquanto o arquiteto valida (agente = AA)."},{"key":"C","text":"CN – CN – AA – AA.","explanation":"Incorreta. Em II, o termo tem valor ativo (AA); em III, termo preposicionado ligado a adjetivo nunca é adjunto adnominal, mas sempre complemento nominal."},{"key":"D","text":"CN – AA – CN – CN.","explanation":"Incorreta. Em IV, \"cabo\" é substantivo concreto; substantivos concretos não admitem complemento nominal, apenas adjunto adnominal."},{"key":"E","text":"AA – AA – CN – CN.","explanation":"Incorreta. Erra em I (alvo da ação = CN) e em IV (substantivo concreto = AA)."}]'::jsonb, 'A', 'Regra de ouro AA × CN: (1) adjetivo/advérbio → sempre CN; (2) substantivo concreto → sempre AA; (3) substantivo abstrato + "de" → agente é AA, paciente é CN.', 'NGB (Portaria MEC nº 36/1959); Rocha Lima, Gramática Normativa da Língua Portuguesa.', ARRAY['adjunto-adnominal', 'complemento-nominal', 'sintaxe'], TRUE),
    ('54000000-0000-4000-8000-000004120003', (SELECT id FROM public.disciplines WHERE code = 'POR' LIMIT 1), '52000000-0000-4000-8000-000004120000', 'both', 'hard', 'Autoral — Estilo FAPEC/UFMS', 2026, 'Analise sintaticamente o período: *"Colegas, a comissão técnica considerou satisfatória a proposta do consórcio."* Assinale a alternativa **correta**.', '[{"key":"A","text":"\"Colegas\" exerce função de aposto explicativo, e o predicado é verbal.","explanation":"Incorreta. \"Colegas\" não explica termo anterior, mas interpela os interlocutores (vocativo). Além disso, há predicativo do objeto, tornando o predicado verbo-nominal."},{"key":"B","text":"\"satisfatória\" é adjunto adnominal do objeto direto, e o predicado possui núcleo único.","explanation":"Incorreta. Ao substituir o OD por pronome oblíquo (\"considerou-a satisfatória\"), \"satisfatória\" permanece fora do pronome, comprovando que é predicativo do objeto, não adjunto adnominal."},{"key":"C","text":"\"considerou\" atua como verbo de ligação, e \"satisfatória\" é predicativo do sujeito.","explanation":"Incorreta. \"Considerar\" é verbo transitivo direto (verbo significativo transobjetivo), e \"satisfatória\" qualifica \"a proposta\" (objeto direto), não \"a comissão técnica\"."},{"key":"D","text":"\"Colegas\" é vocativo (termo independente), \"satisfatória\" é predicativo do objeto direto e o predicado é verbo-nominal.","explanation":"Correta! \"Colegas\" é chamamento isolado por vírgula (termo independente); \"considerou\" (VTD) + \"satisfatória\" (predicativo do OD \"a proposta do consórcio\") formam predicado verbo-nominal com dois núcleos."},{"key":"E","text":"\"a proposta do consórcio\" é sujeito posposto, e \"a comissão técnica\" é agente da passiva.","explanation":"Incorreta. A oração está na voz ativa: \"a comissão técnica\" é sujeito simples agente e \"a proposta do consórcio\" é objeto direto."}]'::jsonb, 'D', 'Verbos de julgamento ou atribuição (*considerar, julgar, achar, eleger, nomear, declarar*) na voz ativa costumam construir predicado verbo-nominal com OD + predicativo do objeto.', 'NGB (Portaria MEC nº 36/1959); Bechara, Moderna Gramática Portuguesa.', ARRAY['predicado-verbo-nominal', 'predicativo-do-objeto', 'vocativo'], TRUE),
    ('54000000-0000-4000-8000-000004130001', (SELECT id FROM public.disciplines WHERE code = 'POR' LIMIT 1), '52000000-0000-4000-8000-000004130000', 'both', 'easy', 'Autoral — Estilo FAPEC/UFMS', 2026, 'No período *"Conquanto o orçamento tenha sido reduzido, a equipe da UFMS entregou o módulo de matrícula no prazo"*, a oração subordinada destacada (*"Conquanto o orçamento tenha sido reduzido"*) classifica-se como:', '[{"key":"A","text":"adverbial causal.","explanation":"Incorreta. A redução orçamentária não causou a entrega no prazo; pelo contrário, é um obstáculo superado. Não confunda \"conquanto\" com \"porquanto\" (causal/explicativa)."},{"key":"B","text":"adverbial concessiva.","explanation":"Correta! A conjunção \"conquanto\" equivale a \"embora / ainda que / mesmo que\", introduzindo uma concessão com verbo no subjuntivo (\"tenha sido\")."},{"key":"C","text":"adverbial condicional.","explanation":"Incorreta. Não expressa hipótese ou requisito. Não confunda \"conquanto\" com \"contanto que\" (condicional)."},{"key":"D","text":"adverbial conclusiva.","explanation":"Incorreta. Na NGB não existe oração subordinada adverbial conclusiva; a relação de conclusão pertence às orações coordenadas sindéticas."},{"key":"E","text":"adverbial conformativa.","explanation":"Incorreta. Não indica conformidade ou acordo, como ocorreria com \"conforme\", \"segundo\" ou \"consoante\"."}]'::jsonb, 'B', '"Conquanto" é uma das conjunções concessivas mais cobradas em concursos justamente por parecer visualmente com "contanto que" (condicional) e "porquanto" (causal/explicativa).', 'NGB (Portaria MEC nº 36/1959); Cunha & Cintra, Nova Gramática do Português Contemporâneo.', ARRAY['periodo-composto', 'conjuncoes', 'oracao-concessiva'], TRUE),
    ('54000000-0000-4000-8000-000004130002', (SELECT id FROM public.disciplines WHERE code = 'POR' LIMIT 1), '52000000-0000-4000-8000-000004130000', 'both', 'medium', 'Autoral — Estilo FAPEC/UFMS', 2026, 'Classifique as orações subordinadas substantivas destacadas:

1. Convém **que os logs sejam auditados semanalmente**.
2. A diretoria tinha certeza **de que o cronograma seria cumprido**.
3. O grande desafio do projeto é **que todos os campi adotem o padrão**.

Respectivamente, as orações 1, 2 e 3 são:', '[{"key":"A","text":"objetiva direta, objetiva indireta e subjetiva.","explanation":"Incorreta. \"Convém\" é verbo unipessoal (pede sujeito, não OD); \"certeza\" é nome (pede CN, não OI); e na 3 o sujeito já está expresso (\"O grande desafio do projeto\")."},{"key":"B","text":"subjetiva, objetiva indireta e predicativa.","explanation":"Incorreta. Na frase 2, a oração completa o substantivo abstrato \"certeza\" (ter certeza de algo), logo é completiva nominal, não objetiva indireta."},{"key":"C","text":"objetiva direta, completiva nominal e apositiva.","explanation":"Incorreta. Na 1, o sujeito é a própria oração (\"ISSO convém\"); na 3, o verbo de ligação \"é\" conecta sujeito e predicativo."},{"key":"D","text":"subjetiva, completiva nominal e subjetiva.","explanation":"Incorreta. Na 3, como o sujeito \"O grande desafio do projeto\" antecede o verbo de ligação \"é\", a oração posterior é predicativa, não subjetiva."},{"key":"E","text":"subjetiva, completiva nominal e predicativa.","explanation":"Correta! Em 1: \"ISSO convém\" → subjetiva. Em 2: completa o substantivo abstrato \"certeza\" → completiva nominal. Em 3: liga-se ao sujeito expresso via verbo de ligação \"é\" → predicativa."}]'::jsonb, 'E', 'Verbos unipessoais como *convir, importar, urgir, parecer, acontecer* (3ª p. sing.) introduzem oração subjetiva. Já VL após sujeito explícito introduz oração predicativa.', 'NGB (Portaria MEC nº 36/1959); Rocha Lima, Gramática Normativa da Língua Portuguesa.', ARRAY['oracoes-substantivas', 'subordinacao', 'sintaxe-do-periodo'], TRUE),
    ('54000000-0000-4000-8000-000004130003', (SELECT id FROM public.disciplines WHERE code = 'POR' LIMIT 1), '52000000-0000-4000-8000-000004130000', 'both', 'hard', 'Autoral — Estilo FAPEC/UFMS', 2026, 'Assinale a alternativa em que a classificação da oração destacada e a justificativa sintático-semântica estão **integralmente corretas**.', '[{"key":"A","text":"\"Os testes falharam repetidamente; **a publicação do sistema foi, pois, adiada**.\" — coordenada sindética explicativa, pois justifica a falha dos testes.","explanation":"Incorreta. A conjunção \"pois\" posposta ao verbo e isolada por vírgulas equivale a \"portanto\", formando oração coordenada sindética **conclusiva**."},{"key":"B","text":"\"Os módulos, **que apresentaram vulnerabilidades**, foram bloqueados pela segurança.\" — subordinada adjetiva restritiva, pois indica que apenas parte dos módulos foi bloqueada.","explanation":"Incorreta. Isolada por vírgulas, a oração é subordinada adjetiva **explicativa**, informando que *todos* os módulos mencionados apresentaram vulnerabilidades e foram bloqueados."},{"key":"C","text":"\"A carga de acessos foi tamanha **que o balanceador ativou instâncias extras**.\" — subordinada adverbial consecutiva, pois exprime a consequência da intensidade anunciada por \"tamanha\".","explanation":"Correta! A correlação \"tamanha... que\" (assim como *tão/tal/tanto... que*) introduz oração subordinada adverbial consecutiva, indicando o efeito da causa expressa na principal."},{"key":"D","text":"\"Não sei **se o contrato prevê suporte presencial**.\" — subordinada adverbial condicional, pois o conectivo \"se\" introduz uma hipótese.","explanation":"Incorreta. Aqui, \"se\" é conjunção integrante (\"Não sei ISSO\"), introduzindo oração subordinada substantiva **objetiva direta** (interrogativa indireta)."},{"key":"E","text":"\"Desligue o nobreak com cautela, **que os bancos de dados ainda sincronizam**.\" — coordenada sindética conclusiva, por encerrar a instrução.","explanation":"Incorreta. Após verbo no imperativo (\"Desligue\"), a oração introduzida por \"que\" (= porque/pois anteposto) justifica a ordem e classifica-se como coordenada sindética **explicativa**."}]'::jsonb, 'C', 'Fique atento às correlações de intensidade (*tão/tal/tanto/tamanho... que* → consecutiva), à posição do *pois* e às vírgulas nas adjetivas: são os três pontos de maior incidência em período composto.', 'NGB (Portaria MEC nº 36/1959); Bechara, Moderna Gramática Portuguesa.', ARRAY['oracoes-adverbiais', 'oracoes-coordenadas', 'oracoes-adjetivas'], TRUE),
    ('54000000-0000-4000-8000-000004140001', (SELECT id FROM public.disciplines WHERE code = 'POR' LIMIT 1), '52000000-0000-4000-8000-000004140000', 'both', 'easy', 'Autoral — Estilo FAPEC/UFMS', 2026, 'No período *"Homologado o sistema pela pró-reitoria, a equipe liberou o acesso aos discentes"*, a oração destacada (*"Homologado o sistema pela pró-reitoria"*) classifica-se como:', '[{"key":"A","text":"subordinada adverbial temporal reduzida de particípio.","explanation":"Correta! O verbo está no particípio (\"homologado\") e a oração desdobra-se em \"Assim que / Quando o sistema foi homologado pela pró-reitoria...\", indicando anterioridade temporal."},{"key":"B","text":"subordinada adverbial final reduzida de infinitivo.","explanation":"Incorreta. \"Homologado\" é particípio (não infinitivo) e expressa tempo, não finalidade."},{"key":"C","text":"subordinada substantiva subjetiva reduzida de particípio.","explanation":"Incorreta. A oração principal já possui sujeito simples explícito (\"a equipe\"), e orações substantivas não se reduzem em particípio."},{"key":"D","text":"subordinada adjetiva restritiva reduzida de particípio.","explanation":"Incorreta. A oração não restringe um substantivo antecedente; ela modifica o verbo da principal (\"liberou\") e vem anteposta com vírgula obrigatória."},{"key":"E","text":"coordenada sindética conclusiva reduzida de gerúndio.","explanation":"Incorreta. Não há conjunção coordenativa nem verbo no gerúndio."}]'::jsonb, 'A', 'Orações reduzidas de particípio antepostas (*Homologado o sistema, Encerrada a sessão, Feito o acordo*) trazem frequentemente valor temporal (ou causal) e exigem vírgula obrigatória.', 'NGB (Portaria MEC nº 36/1959); Cunha & Cintra, Nova Gramática do Português Contemporâneo.', ARRAY['oracoes-reduzidas', 'participio', 'adverbial-temporal'], TRUE),
    ('54000000-0000-4000-8000-000004140002', (SELECT id FROM public.disciplines WHERE code = 'POR' LIMIT 1), '52000000-0000-4000-8000-000004140000', 'both', 'medium', 'Autoral — Estilo FAPEC/UFMS', 2026, 'Assinale a alternativa em que a oração reduzida de gerúndio expressa valor **condicional**.', '[{"key":"A","text":"Mesmo operando com equipe reduzida, a divisão cumpriu todas as metas.","explanation":"Incorreta. Expressa valor **concessivo** (\"Embora / Ainda que operasse com equipe reduzida...\")."},{"key":"B","text":"Percebendo a lentidão no banco de dados, o analista otimizou a consulta.","explanation":"Incorreta. Como a ação principal já ocorreu (\"otimizou\"), o gerúndio expressa valor **causal** ou **temporal** (\"Como/Quando percebeu a lentidão...\")."},{"key":"C","text":"Encontramos os estagiários revisando a documentação técnica.","explanation":"Incorreta. Trata-se de reduzida de gerúndio com valor adjetivo (\"que revisavam a documentação\"), sem ideia de hipótese."},{"key":"D","text":"Automatizando os testes de regressão, reduziremos as falhas em produção.","explanation":"Correta! O verbo principal no futuro do presente (\"reduziremos\") evidencia a relação hipotética: \"Se automatizarmos os testes de regressão, reduziremos as falhas em produção.\""},{"key":"E","text":"Faltando energia no campus, o gerador entrou em operação imediata.","explanation":"Incorreta. Trata-se de fato passado concluído (\"entrou\"), com sentido **temporal/causal** (\"Quando/Porque faltou energia...\")."}]'::jsonb, 'D', 'Em questões de gerúndio, teste a substituição por *se* (condição), *embora* (concessão), *porque/como* (causa) e *quando* (tempo), observando sempre o tempo verbal da oração principal.', 'Bechara, Moderna Gramática Portuguesa; Rocha Lima, Gramática Normativa da Língua Portuguesa.', ARRAY['oracoes-reduzidas', 'gerundio', 'valor-condicional'], TRUE),
    ('54000000-0000-4000-8000-000004140003', (SELECT id FROM public.disciplines WHERE code = 'POR' LIMIT 1), '52000000-0000-4000-8000-000004140000', 'both', 'hard', 'Autoral — Estilo FAPEC/UFMS', 2026, 'Considere o período: *"O edital recomenda **manter os registros de acesso atualizados**, **para evitar sanções administrativas**."* Quanto às duas orações reduzidas de infinitivo destacadas, assinale a análise **correta**.', '[{"key":"A","text":"Ambas classificam-se como subordinadas adverbiais finais reduzidas de infinitivo.","explanation":"Incorreta. Apenas a segunda exprime finalidade; a primeira é complemento verbal direto de \"recomenda\"."},{"key":"B","text":"A primeira é substantiva objetiva direta reduzida de infinitivo (\"que se mantenham...\"); a segunda é adverbial final reduzida de infinitivo (\"a fim de que se evitem...\").","explanation":"Correta! \"O edital recomenda ISSO\" (OD oracional reduzida de infinitivo), com o objetivo de evitar sanções (\"para que / a fim de que se evitem\" — adverbial final reduzida de infinitivo)."},{"key":"C","text":"A primeira é substantiva subjetiva reduzida de infinitivo; a segunda é substantiva completiva nominal reduzida de infinitivo.","explanation":"Incorreta. O sujeito de \"recomenda\" já está expresso (\"O edital\"); e \"para evitar sanções\" indica finalidade, não complemento de nome."},{"key":"D","text":"A primeira deveria ser precedida de vírgula por ser reduzida; a segunda é adverbial consecutiva.","explanation":"Incorreta. Nunca se separa por vírgula o verbo transitivo direto de seu objeto direto oracional; e \"para + infinitivo\" indica finalidade, não consequência."},{"key":"E","text":"A primeira é adjetiva restritiva reduzida de infinitivo; a segunda é adverbial causal reduzida de infinitivo.","explanation":"Incorreta. A primeira não qualifica um substantivo antecedente, e a segunda não expressa causa, mas objetivo."}]'::jsonb, 'B', 'Na combinação *verbo transitivo direto + infinitivo* (*recomenda manter, decidiu cancelar, espera aprovar*), tem-se oração substantiva objetiva direta reduzida de infinitivo — nunca separada por vírgula.', 'NGB (Portaria MEC nº 36/1959); Cegalla, Novíssima Gramática da Língua Portuguesa.', ARRAY['oracoes-reduzidas', 'infinitivo', 'desdobramento'], TRUE),
    ('54000000-0000-4000-8000-000004150001', (SELECT id FROM public.disciplines WHERE code = 'POR' LIMIT 1), '52000000-0000-4000-8000-000004150000', 'both', 'easy', 'Autoral — Estilo FAPEC/UFMS', 2026, 'Assinale a alternativa em que a **concordância verbal** está **inteiramente correta** segundo a norma-padrão.', '[{"key":"A","text":"Devem haver novas atualizações de segurança até o fim do mês.","explanation":"Incorreta. O verbo \"haver\" (= existir) é impessoal e transmite a impessoalidade ao auxiliar \"dever\": correto é \"Deve haver novas atualizações\"."},{"key":"B","text":"Fazem três anos que a universidade migrou para o processo eletrônico.","explanation":"Incorreta. O verbo \"fazer\" indicando tempo decorrido é impessoal e fica na 3ª pessoa do singular: \"Faz três anos\"."},{"key":"C","text":"Precisam-se de desenvolvedores qualificados em bancos de dados.","explanation":"Incorreta. \"Precisar\" é VTI com \"se\" (IIS); o verbo deve permanecer na 3ª pessoa do singular: \"Precisa-se de desenvolvedores\"."},{"key":"D","text":"Aprovou-se, na sessão do conselho, todas as diretrizes do plano diretor.","explanation":"Incorreta. \"Aprovar\" é VTD + \"se\" (partícula apassivadora); o verbo deve concordar com o sujeito paciente plural: \"Aprovaram-se... todas as diretrizes\"."},{"key":"E","text":"Deve haver falhas pontuais, mas já existem soluções previstas pela equipe.","explanation":"Correta! \"Deve haver\" fica no singular (verbo impessoal contamina o auxiliar), e \"existem\" vai ao plural concordando com o sujeito \"soluções\" (verbo pessoal)."}]'::jsonb, 'E', 'Resumo rápido: *haver* (= existir) não tem sujeito → singular (*Deve haver*); *existir* tem sujeito → concorda (*Devem existir / existem*).', 'Bechara, Moderna Gramática Portuguesa; Cunha & Cintra, Nova Gramática do Português Contemporâneo.', ARRAY['concordancia-verbal', 'verbos-impessoais', 'haver-e-existir'], TRUE),
    ('54000000-0000-4000-8000-000004150002', (SELECT id FROM public.disciplines WHERE code = 'POR' LIMIT 1), '52000000-0000-4000-8000-000004150000', 'both', 'medium', 'Autoral — Estilo FAPEC/UFMS', 2026, 'Assinale a alternativa em que **todas** as concordâncias nominais respeitam a norma-padrão.', '[{"key":"A","text":"Seguem anexo as atas da reunião, pois as servidoras estavam meia ocupadas.","explanation":"Incorreta. \"Anexo\" é adjetivo variável (\"anexas as atas\"), e \"meio\" (= um pouco) é advérbio invariável (\"meio ocupadas\")."},{"key":"B","text":"É proibida entrada de visitantes sem crachá, e há menas vagas disponíveis.","explanation":"Incorreta. Sem artigo antes de \"entrada\", a forma correta é \"É proibido entrada\"; além disso, \"menos\" é sempre invariável (não existe \"menas\")."},{"key":"C","text":"Enviamos anexas as planilhas revisadas; os analistas apresentaram bastantes argumentos técnicos e estão quites com a auditoria.","explanation":"Correta! \"Anexas\" concorda com \"as planilhas\"; \"bastantes\" (= muitos) concorda com \"argumentos\"; e \"quites\" concorda no plural com \"os analistas\"."},{"key":"D","text":"As coordenadoras mesmo agradeceram e disseram: muito obrigado pelo apoio.","explanation":"Incorreta. \"Mesmo\" (= próprio) e \"obrigado\" concordam com o referente feminino plural: \"As coordenadoras mesmas... muito obrigadas\"."},{"key":"E","text":"É necessário a apresentação do termo assinado, porque as licenças custaram caras.","explanation":"Incorreta. Com o artigo \"a\", exige-se \"É necessária a apresentação\"; junto ao verbo \"custar\" (valor adverbial de preço), \"caro\" fica invariável: \"custaram caro\"."}]'::jsonb, 'C', 'Em concordância nominal, memorize que *anexo, incluso, quite, obrigado, mesmo* e *próprio* são variáveis, enquanto *em anexo* e *menos* são invariáveis.', 'Rocha Lima, Gramática Normativa da Língua Portuguesa; Cegalla, Novíssima Gramática da Língua Portuguesa.', ARRAY['concordancia-nominal', 'anexo-bastante-quite', 'norma-padrao'], TRUE),
    ('54000000-0000-4000-8000-000004150003', (SELECT id FROM public.disciplines WHERE code = 'POR' LIMIT 1), '52000000-0000-4000-8000-000004150000', 'both', 'hard', 'Autoral — Estilo FAPEC/UFMS', 2026, 'Analise as frases a seguir quanto à **concordância verbal** na norma-padrão:

I. Os 15% do orçamento destinados à TI foram executados integralmente.
II. Tratam-se de requisitos não funcionais indispensáveis ao edital.
III. Mais de um analista se criticaram mutuamente após a falha.
IV. Já bateu quatro horas no relógio da sala de reuniões.

Estão **corretas**:', '[{"key":"A","text":"apenas I e III.","explanation":"Correta! Em I, o artigo plural \"Os\" antes da porcentagem impõe o plural (\"foram executados\"). Em III, a reciprocidade (\"se criticaram mutuamente\") leva o verbo ao plural com \"mais de um\". Em II, \"tratar de\" é VTI + IIS (\"Trata-se\"). Em IV, o sujeito é \"quatro horas\" (\"bateram quatro horas\")."},{"key":"B","text":"apenas I e II.","explanation":"Incorreta. A frase II erra ao pluralizar \"tratar-se de\" (o \"se\" é IIS, obrigando 3ª pessoa do singular: \"Trata-se de requisitos\")."},{"key":"C","text":"apenas II e IV.","explanation":"Incorreta. Tanto II (\"Trata-se\") quanto IV (\"bateram quatro horas\") violam a norma-padrão."},{"key":"D","text":"apenas I, III e IV.","explanation":"Incorreta. Em IV, \"no relógio\" é adjunto adverbial de lugar; logo, o sujeito de \"bater\" é \"quatro horas\", exigindo \"Já bateram quatro horas\"."},{"key":"E","text":"I, II, III e IV.","explanation":"Incorreta. As frases II e IV apresentam desvios de concordância verbal."}]'::jsonb, 'A', 'Com *dar, bater e soar* indicando horas, procure se *relógio/sino* tem preposição: *O relógio bateu quatro horas* (sujeito = o relógio) ≠ *Bateram quatro horas no relógio* (sujeito = quatro horas).', 'Bechara, Moderna Gramática Portuguesa; Cunha & Cintra, Nova Gramática do Português Contemporâneo.', ARRAY['concordancia-verbal', 'porcentagem', 'mais-de-um', 'horas'], TRUE),
    ('54000000-0000-4000-8000-000004160001', (SELECT id FROM public.disciplines WHERE code = 'POR' LIMIT 1), '52000000-0000-4000-8000-000004160000', 'both', 'easy', 'Autoral — Estilo FAPEC/UFMS', 2026, 'Assinale a alternativa em que a **regência verbal** está em total conformidade com a norma-padrão.', '[{"key":"A","text":"A equipe prefere muito mais metodologias ágeis do que modelos em cascata.","explanation":"Incorreta. O verbo \"preferir\" rejeita intensificador (\"muito mais\") e a locução \"do que\". Correto: \"prefere metodologias ágeis a modelos em cascata\"."},{"key":"B","text":"A mudança de escopo implicará em atrasos no cronograma final.","explanation":"Incorreta. No sentido de acarretar/resultar em, \"implicar\" é transitivo direto (sem preposição \"em\"): \"implicará atrasos\"."},{"key":"C","text":"Os novos servidores chegaram cedo no auditório para assistir o treinamento.","explanation":"Incorreta. \"Chegar\" exige preposição \"a\" (\"ao auditório\"), e \"assistir\" (= ver/presenciar) é VTI com \"a\" (\"assistir ao treinamento\")."},{"key":"D","text":"O analista obedeceu às normas da LGPD e pagou ao fornecedor o valor acordado.","explanation":"Correta! \"Obedecer\" é VTI com preposição \"a\" (a + as = às); \"pagar\" é VTDI, com OI para pessoa (\"ao fornecedor\") e OD para coisa (\"o valor acordado\")."},{"key":"E","text":"Simpatizei-me imediatamente com o novo gestor, embora tenha esquecido do seu sobrenome.","explanation":"Incorreta. \"Simpatizar\" não é verbo pronominal (\"Simpatizei com...\"); \"esquecer\" sem pronome é VTD (\"tenha esquecido o seu sobrenome\" ou \"me tenha esquecido do seu sobrenome\")."}]'::jsonb, 'D', 'As trocas mais comuns da fala cotidiana cobradas pela FAPEC são *chegar em* (→ *a*), *implicar em* (→ sem prep.), *preferir mais... do que* (→ *a*), *assistir o* (→ *ao*) e *simpatizar-se* (→ sem *se*).', 'Cunha & Cintra, Nova Gramática do Português Contemporâneo; Luft, Dicionário Prático de Regência Verbal.', ARRAY['regencia-verbal', 'obedecer-pagar', 'norma-padrao'], TRUE),
    ('54000000-0000-4000-8000-000004160002', (SELECT id FROM public.disciplines WHERE code = 'POR' LIMIT 1), '52000000-0000-4000-8000-000004160000', 'both', 'medium', 'Autoral — Estilo FAPEC/UFMS', 2026, 'Assinale a alternativa que emprega **corretamente** a preposição exigida pela regência antes do pronome relativo.', '[{"key":"A","text":"O cargo que o candidato aspira exige formação superior em Computação.","explanation":"Incorreta. \"Aspirar\" (= desejar/almejar) é VTI com preposição \"a\": \"O cargo a que o candidato aspira\"."},{"key":"B","text":"A resolução a que os técnicos obedecem foi publicada no boletim oficial.","explanation":"Correta! Quem obedece, obedece *a* algo (\"obedecem à resolução\"). A preposição \"a\" desloca-se corretamente para antes do pronome relativo \"que\"."},{"key":"C","text":"O servidor cujo o parecer discordei solicitou revisão técnica.","explanation":"Incorreta. Há dois erros: não se usa artigo após \"cujo\", e \"discordar\" exige preposição \"de\" antes do relativo (\"de cujo parecer discordei\")."},{"key":"D","text":"A plataforma que nos simpatizamos apresentou excelente usabilidade.","explanation":"Incorreta. \"Simpatizar\" não é pronominal e exige preposição \"com\": \"A plataforma com que simpatizamos\"."},{"key":"E","text":"A reunião onde assistimos durou cerca de duas horas.","explanation":"Incorreta. \"Onde\" refere-se apenas a lugar físico estático, e \"assistir\" (= presenciar) exige \"a\": \"A reunião a que assistimos\"."}]'::jsonb, 'B', 'Para não errar regência com pronome relativo, reorganize a oração adjetiva na ordem direta: *os técnicos obedecem **a** uma resolução* → *a resolução **a que** os técnicos obedecem*.', 'Bechara, Moderna Gramática Portuguesa; Rocha Lima, Gramática Normativa da Língua Portuguesa.', ARRAY['regencia-verbal', 'pronome-relativo', 'cujo'], TRUE),
    ('54000000-0000-4000-8000-000004160003', (SELECT id FROM public.disciplines WHERE code = 'POR' LIMIT 1), '52000000-0000-4000-8000-000004160000', 'both', 'hard', 'Autoral — Estilo FAPEC/UFMS', 2026, 'Analise as sentenças quanto à **regência verbal e nominal** na norma-padrão e assinale a única **inteiramente correta**.', '[{"key":"A","text":"O gestor informou-lhe de que a homologação fora adiada.","explanation":"Incorreta. \"Informar\" é VTDI e não admite dois objetos indiretos simultâneos (\"lhe\" e \"de que...\"). Correto: \"informou-lhe que...\" ou \"informou-o de que...\"."},{"key":"B","text":"A carreira de analista é promissora; muitos graduandos aspiram-lhe.","explanation":"Incorreta. No sentido de desejar, \"aspirar\" não admite substituição do complemento por \"lhe\"; exige a forma tônica preposicionada: \"aspiram a ela\"."},{"key":"C","text":"O fornecedor, residente à Rua Principal, apresentou proposta incompatível dos requisitos.","explanation":"Incorreta. \"Residente\" rege preposição \"em\" (\"residente na Rua Principal\"), e \"incompatível\" rege preposição \"com\" (\"incompatível com os requisitos\")."},{"key":"D","text":"O coordenador assistiu o debate e visou o sucesso da iniciativa.","explanation":"Incorreta. \"Assistir\" (= ver) e \"visar\" (= almejar, na norma culta rigorosa) são VTI e exigem preposição \"a\": \"assistiu ao debate e visou ao sucesso\"."},{"key":"E","text":"A conduta relatada é passível de sanção, embora o servidor estivesse alheio aos fatos e residente em Campo Grande.","explanation":"Correta! Todas as regências nominais seguem a norma-padrão: \"passível de\", \"alheio a\" (a + os = aos) e \"residente em\"."}]'::jsonb, 'E', 'Na regência nominal, destaque *passível de*, *alheio a*, *compatível/incompatível com* e *residente/sito em*. Na verbal, vigie pronomes oblíquos (*lhe* não substitui o OI de *assistir* [ver], *aspirar* [desejar] e *visar* [almejar], que exigem *a ele/a ela*).', 'Rocha Lima, Gramática Normativa da Língua Portuguesa; Luft, Dicionário Prático de Regência Nominal.', ARRAY['regencia-nominal', 'regencia-verbal', 'pronomes-obliquos'], TRUE),
    ('54000000-0000-4000-8000-000004170001', (SELECT id FROM public.disciplines WHERE code = 'POR' LIMIT 1), '52000000-0000-4000-8000-000004170000', 'both', 'easy', 'Autoral — Estilo FAPEC/UFMS', 2026, 'Assinale a alternativa que preenche, **correta e respectivamente**, as lacunas do período:

*"A reunião começará ____ 9 horas, destina-se ____ todos os servidores e discutirá o envio de documentos ____ pró-reitoria ____ partir de segunda-feira."*', '[{"key":"A","text":"as – à – a – à","explanation":"Incorreta. Hora exata exige crase (\"às 9 horas\"); antes de \"todos\" e de verbo (\"partir\") a crase é proibida; e \"pró-reitoria\" exige crase."},{"key":"B","text":"às – à – à – a","explanation":"Incorreta. Na segunda lacuna, é proibida a crase antes do pronome indefinido masculino plural \"todos\" (\"a todos\")."},{"key":"C","text":"às – a – à – a","explanation":"Correta! 1ª: hora exata (\"às 9 horas\"); 2ª: antes de masculino plural/indefinido (\"a todos\"); 3ª: \"envio a\" + \"a pró-reitoria\" (\"à pró-reitoria\"); 4ª: antes de verbo no infinitivo (\"a partir\")."},{"key":"D","text":"às – a – à – à","explanation":"Incorreta. Nunca ocorre crase antes de verbo (\"a partir\")."},{"key":"E","text":"as – a – à – a","explanation":"Incorreta. Antes de indicação de hora exata sem outra preposição, a crase é obrigatória (\"às 9 horas\")."}]'::jsonb, 'C', 'Em questões de lacunas, elimine primeiro as proibições absolutas (antes de verbo e masculino: *a partir*, *a todos*) — isso costuma descartar metade das alternativas.', 'Bechara, Moderna Gramática Portuguesa; Cunha & Cintra, Nova Gramática do Português Contemporâneo.', ARRAY['crase', 'horas-exatas', 'casos-proibidos'], TRUE),
    ('54000000-0000-4000-8000-000004170002', (SELECT id FROM public.disciplines WHERE code = 'POR' LIMIT 1), '52000000-0000-4000-8000-000004170000', 'both', 'medium', 'Autoral — Estilo FAPEC/UFMS', 2026, 'Assinale a alternativa em que o emprego do sinal indicativo de crase é **facultativo**.', '[{"key":"A","text":"O coordenador encaminhou a minuta à sua assessora jurídica.","explanation":"Correta! Antes de pronome possessivo feminino singular acompanhando substantivo (\"sua assessora\"), o artigo definido é opcional, tornando a crase facultativa (\"a sua\" ou \"à sua\")."},{"key":"B","text":"A banca submeteu os candidatos às provas práticas no sábado.","explanation":"Incorreta. A crase é **obrigatória** (\"submeter a\" + artigo definido plural \"as\")."},{"key":"C","text":"O edital refere-se àquela resolução publicada em janeiro.","explanation":"Incorreta. A crase é **obrigatória**: fusão da preposição \"a\" (exigida por \"referir-se\") com o \"a\" inicial do demonstrativo \"aquela\"."},{"key":"D","text":"Os técnicos retornaram à casa dos familiares após o congresso.","explanation":"Incorreta. Como \"casa\" está especificada (\"dos familiares\"), o artigo é exigido e a crase é **obrigatória**."},{"key":"E","text":"A comissão responderá à Vossa Senhoria dentro do prazo legal.","explanation":"Incorreta. A crase é **proibida** antes de \"Vossa Senhoria\", pois esse pronome de tratamento não admite artigo definido."}]'::jsonb, 'A', 'Memorize o mnemônico **Po-No-Até** para casos facultativos: **Po**ssessivo feminino singular adjetivo, **No**me próprio feminino e após a preposição **Até**.', 'Rocha Lima, Gramática Normativa da Língua Portuguesa; Cegalla, Novíssima Gramática da Língua Portuguesa.', ARRAY['crase', 'crase-facultativa', 'pronome-possessivo'], TRUE),
    ('54000000-0000-4000-8000-000004170003', (SELECT id FROM public.disciplines WHERE code = 'POR' LIMIT 1), '52000000-0000-4000-8000-000004170000', 'both', 'hard', 'Autoral — Estilo FAPEC/UFMS', 2026, 'Assinale a alternativa em que **todas** as ocorrências de **a / à / às** estão **corretas** conforme a norma-padrão.', '[{"key":"A","text":"O atendimento ocorrerá de 8h às 12h, e a palestra seguirá após às 14h.","explanation":"Incorreta. Há quebra de paralelismo (correto: \"das 8h às 12h\" ou \"de 8h a 12h\") e crase indevida após a preposição \"após\" (\"após as 14h\")."},{"key":"B","text":"Visitamos a cidade de Bonito e, depois, fomos à Corumbá conhecer o campus.","explanation":"Incorreta. Quem vai a Corumbá volta *de* Corumbá (topônimo sem artigo); não estando especificado, não ocorre crase (\"fomos a Corumbá\")."},{"key":"C","text":"A equipe ficou frente à frente com o problema e ofereceu cursos à distância.","explanation":"Incorreta. Não há crase entre palavras repetidas (\"frente a frente\") nem em \"distância\" não especificada (\"cursos a distância\")."},{"key":"D","text":"A norma à qual obedecemos aplica-se à bela Curitiba e às unidades localizadas à distância de até cinco quilômetros da sede.","explanation":"Correta! \"à qual\" (obedecer a + a qual); \"à bela Curitiba\" (topônimo especificado admite artigo → volto *da* bela Curitiba); \"às unidades\" (aplicar-se a + as); e \"à distância de até cinco quilômetros\" (distância determinada → crase obrigatória)."},{"key":"E","text":"Esta versão é análoga a que homologamos ontem, mas refere-se à servidores recém-empossados.","explanation":"Incorreta. Em \"análoga à que homologamos\", há fusão de preposição \"a\" + pronome demonstrativo \"a\" (= aquela); e antes de masculino plural a crase é proibida (\"a servidores\")."}]'::jsonb, 'D', 'Note como a especificação muda a regra: *a Curitiba* → *à bela Curitiba*; *a distância* → *à distância de 5 km*; *a casa* → *à casa dos pais*.', 'Bechara, Moderna Gramática Portuguesa; Cunha & Cintra, Nova Gramática do Português Contemporâneo.', ARRAY['crase', 'toponimos', 'paralelismo', 'a-qual'], TRUE),
    ('54000000-0000-4000-8000-000004180001', (SELECT id FROM public.disciplines WHERE code = 'POR' LIMIT 1), '52000000-0000-4000-8000-000004180000', 'both', 'easy', 'Autoral — Estilo FAPEC/UFMS', 2026, 'Assinale a alternativa em que a **colocação pronominal** respeita integralmente a norma-padrão.', '[{"key":"A","text":"Me encaminharam o protocolo da solicitação ontem à tarde.","explanation":"Incorreta. Na norma-padrão, não se inicia período com pronome oblíquo átono. Correto: \"Encaminharam-me o protocolo...\"."},{"key":"B","text":"Ninguém se manifestou contra a nova política de senhas.","explanation":"Correta! \"Ninguém\" é pronome indefinido de valor negativo, atuando como fator obrigatório de próclise (\"se manifestou\")."},{"key":"C","text":"Entregaremos-lhe o relatório final após a auditoria interna.","explanation":"Incorreta. É proibida a ênclise em verbo no futuro do presente do indicativo. Sem fator atrativo, emprega-se mesóclise: \"Entregar-lhe-emos\"."},{"key":"D","text":"A equipe tinha informado-nos sobre a janela de manutenção.","explanation":"Incorreta. É vedada a ênclise após verbo no particípio. Correto: \"tinha-nos informado\" ou \"nos tinha informado\"."},{"key":"E","text":"Embora dedicasse-se ao projeto, não concluiu o protótipo a tempo.","explanation":"Incorreta. \"Embora\" é conjunção subordinativa concessiva, palavra atrativa que obriga a próclise: \"Embora se dedicasse\"."}]'::jsonb, 'B', 'As quatro distrações reúnem os 4 erros clássicos de colocação pronominal: início de frase, ênclise em futuro, ênclise em particípio e desrespeito a conjunção subordinativa.', 'Bechara, Moderna Gramática Portuguesa; Cunha & Cintra, Nova Gramática do Português Contemporâneo.', ARRAY['colocacao-pronominal', 'proclise', 'norma-padrao'], TRUE),
    ('54000000-0000-4000-8000-000004180002', (SELECT id FROM public.disciplines WHERE code = 'POR' LIMIT 1), '52000000-0000-4000-8000-000004180000', 'both', 'medium', 'Autoral — Estilo FAPEC/UFMS', 2026, 'Analise as sentenças quanto às regras de **colocação pronominal** na norma-padrão:

I. Em se tratando de dados sensíveis, a LGPD impõe controles rigorosos.
II. Ontem, disponibilizaram-se os novos editais no portal.
III. Nunca entregar-se-ão senhas administrativas por e-mail.
IV. Farão-se os ajustes necessários antes da migração.

Estão **corretas**:', '[{"key":"A","text":"apenas I e III.","explanation":"Incorreta. Em III, o advérbio negativo \"Nunca\" atrai a próclise, que prevalece sobre a mesóclise (\"Nunca se entregarão\")."},{"key":"B","text":"apenas II e IV.","explanation":"Incorreta. Em IV, é proibida a ênclise no futuro do presente; sem fator atrativo, usa-se mesóclise (\"Far-se-ão\")."},{"key":"C","text":"apenas I, II e III.","explanation":"Incorreta. A frase III viola a prevalência da próclise sobre a mesóclise."},{"key":"D","text":"apenas I e II.","explanation":"Correta! Em I, \"em + gerúndio\" exige próclise (\"Em se tratando\"). Em II, a vírgula após o advérbio \"Ontem\" bloqueia a atração e impõe a ênclise (\"disponibilizaram-se\"). Já III (\"Nunca se entregarão\") e IV (\"Far-se-ão\") estão incorretas."},{"key":"E","text":"I, II, III e IV.","explanation":"Incorreta. As sentenças III e IV contrariam a norma-padrão."}]'::jsonb, 'D', 'Regra de desempate infalível: havendo fator de próclise antes de verbo no futuro (*nunca, não, sempre, que*), esqueça a mesóclise — a próclise sempre prevalece.', 'Rocha Lima, Gramática Normativa da Língua Portuguesa; Cegalla, Novíssima Gramática da Língua Portuguesa.', ARRAY['colocacao-pronominal', 'mesoclise', 'enclise', 'gerundio'], TRUE),
    ('54000000-0000-4000-8000-000004180003', (SELECT id FROM public.disciplines WHERE code = 'POR' LIMIT 1), '52000000-0000-4000-8000-000004180000', 'both', 'hard', 'Autoral — Estilo FAPEC/UFMS', 2026, 'Assinale a alternativa em que a **colocação** e a **forma** do pronome oblíquo átono estão **corretas** segundo a norma-padrão.', '[{"key":"A","text":"A comissão não pôde analisá-lo ontem, mas submetê-lo-ia à aprovação ainda hoje.","explanation":"Correta! Em \"não pôde analisá-lo\", com atrativo + auxiliar + infinitivo, a ênclise ao infinitivo é plenamente aceita (cai o \"-r\" e acentua-se a oxítona em \"-a\"). Em \"mas submetê-lo-ia\", a conjunção coordenativa \"mas\" não obriga próclise, legitimando a mesóclise no futuro do pretérito (oxítona em \"-e\" fechado recebe circunflexo)."},{"key":"B","text":"Não tinham avisado-me de que os técnicos fariam-no à noite.","explanation":"Incorreta. Há ênclise proibida em particípio (\"Não me tinham avisado\") e em futuro do pretérito com conjunção atrativa \"que\" (\"que os técnicos o fariam\")."},{"key":"C","text":"Os analistas não devem-se ausentar durante a implantação do sistema.","explanation":"Incorreta. Com palavra atrativa (\"não\"), não se emprega ênclise hifenizada ao auxiliar; o correto é \"não se devem ausentar\" ou \"não devem ausentar-se\"."},{"key":"D","text":"Quando informarem-os da mudança, os gestores darão-lhes retorno.","explanation":"Incorreta. \"Quando\" exige próclise (\"Quando os informarem\"; ademais, em ênclise após \"-m\" seria \"-nos\"), e \"darão-lhes\" traz ênclise proibida no futuro (\"dar-lhes-ão\")."},{"key":"E","text":"Se o contrato fosse renovado, não teríamos-lhe cobrado a taxa extra.","explanation":"Incorreta. Em locução com particípio precedida de fator negativo (\"não\"), o pronome deve vir antes do auxiliar: \"não lhe teríamos cobrado\"."}]'::jsonb, 'A', 'Na acentuação das formas com *-lo/-la*, trate o verbo sem o *-r* como palavra autônoma: *analisá-lo* (oxítona em *a*), *submetê-lo* (oxítona em *e*), *compô-lo* (oxítona em *o*), *abri-lo* (oxítona em *i*, sem acento).', 'Bechara, Moderna Gramática Portuguesa; Decreto nº 6.583/2008 (Acordo Ortográfico da Língua Portuguesa).', ARRAY['locucao-verbal', 'mesoclise', 'formas-pronominais'], TRUE),
    ('54000000-0000-4000-8000-000004190001', (SELECT id FROM public.disciplines WHERE code = 'POR' LIMIT 1), '52000000-0000-4000-8000-000004190000', 'both', 'easy', 'Autoral — Estilo FAPEC/UFMS', 2026, 'Assinale a alternativa **corretamente pontuada** conforme a norma-padrão.', '[{"key":"A","text":"Os analistas responsáveis pela segurança da informação, atualizaram o firewall.","explanation":"Incorreta. Há vírgula isolada separando o sujeito (\"Os analistas responsáveis pela segurança da informação\") do verbo (\"atualizaram\"), o que é proibido mesmo em sujeitos longos."},{"key":"B","text":"A pró-reitoria determinou, que todos os processos tramitem em meio digital.","explanation":"Incorreta. Não se separa por vírgula o verbo transitivo direto (\"determinou\") de seu objeto direto oracional (\"que todos os processos tramitem...\")."},{"key":"C","text":"O diretor explicou, na reunião de terça-feira os novos critérios de avaliação.","explanation":"Incorreta. Faltou a segunda vírgula após \"terça-feira\" para fechar o adjunto adverbial intercalado entre verbo e objeto direto."},{"key":"D","text":"A entrega de equipamentos de laboratório, ao campus de Três Lagoas atrasou.","explanation":"Incorreta. A vírgula isolada rompe indevidamente a ligação interna do sujeito, separando \"entrega\" de seu complemento nominal."},{"key":"E","text":"Os analistas, durante a madrugada de domingo, concluíram a atualização do banco de dados.","explanation":"Correta! O par de vírgulas isola corretamente o adjunto adverbial de tempo de longa extensão intercalado entre o sujeito e o verbo."}]'::jsonb, 'E', 'Na dúvida, leia a frase pulando o trecho entre as duas vírgulas: se *sujeito + verbo + complemento* fluírem intactos (*Os analistas concluíram a atualização*), a intercalação foi bem fechada.', 'Bechara, Moderna Gramática Portuguesa; Cunha & Cintra, Nova Gramática do Português Contemporâneo.', ARRAY['pontuacao', 'virgula', 'termo-intercalado'], TRUE),
    ('54000000-0000-4000-8000-000004190002', (SELECT id FROM public.disciplines WHERE code = 'POR' LIMIT 1), '52000000-0000-4000-8000-000004190000', 'both', 'medium', 'Autoral — Estilo FAPEC/UFMS', 2026, 'Analise o período: *"A equipe de infraestrutura monitorou os servidores físicos; a de desenvolvimento, os microsserviços em nuvem."* Sobre os sinais de pontuação empregados, é **correto** afirmar que:', '[{"key":"A","text":"o ponto e vírgula está incorreto e deveria ser substituído obrigatoriamente por dois-pontos.","explanation":"Incorreta. A segunda oração não explica nem enumera a primeira; trata-se de duas orações coordenadas paralelas, cenário clássico para o ponto e vírgula."},{"key":"B","text":"a vírgula após \"desenvolvimento\" isola um vocativo.","explanation":"Incorreta. Não há chamamento ou interpelação no período; \"a [equipe] de desenvolvimento\" é o sujeito da segunda oração."},{"key":"C","text":"a vírgula após \"desenvolvimento\" assinala a elipse (zeugma) do verbo \"monitorou\", e o ponto e vírgula separa adequadamente orações coordenadas em que já ocorre vírgula interna.","explanation":"Correta! O verbo \"monitorou\" foi omitido na segunda oração (zeugma), sendo marcado pela vírgula; e o ponto e vírgula confere clareza hierárquica à separação das duas orações coordenadas."},{"key":"D","text":"a vírgula após \"desenvolvimento\" separa sujeito e predicativo do sujeito.","explanation":"Incorreta. Não se separa sujeito de predicativo por vírgula, e \"os microsserviços em nuvem\" é objeto direto do verbo elíptico \"monitorou\"."},{"key":"E","text":"o ponto e vírgula separa a oração principal de uma subordinada adverbial consecutiva.","explanation":"Incorreta. O período é composto por coordenação (duas orações sintaticamente independentes), sem relação de consequência."}]'::jsonb, 'C', 'A dupla **ponto e vírgula + vírgula de zeugma** é uma construção elegante e frequente em provas de concurso e redação oficial para evitar repetição do mesmo verbo.', 'Rocha Lima, Gramática Normativa da Língua Portuguesa; Cegalla, Novíssima Gramática da Língua Portuguesa.', ARRAY['pontuacao', 'zeugma', 'ponto-e-virgula'], TRUE),
    ('54000000-0000-4000-8000-000004190003', (SELECT id FROM public.disciplines WHERE code = 'POR' LIMIT 1), '52000000-0000-4000-8000-000004190000', 'both', 'hard', 'Autoral — Estilo FAPEC/UFMS', 2026, 'Considere as frases a seguir:

1. *Os servidores que concluíram a capacitação receberam o certificado.*
2. *Os servidores, que concluíram a capacitação, receberam o certificado.*
3. *A pró-reitoria homologou o edital, e a banca publicou o cronograma.*
4. *O sistema atendeu aos requisitos; a interface, todavia, precisará de ajustes.*

Assinale a alternativa **correta**.', '[{"key":"A","text":"As frases 1 e 2 possuem exatamente o mesmo sentido, diferindo apenas na ênfase de leitura.","explanation":"Incorreta. A frase 1 (adjetiva restritiva) indica que *apenas* os servidores que concluíram a capacitação receberam o certificado; a frase 2 (explicativa) afirma que *todos* concluíram e receberam."},{"key":"B","text":"Na frase 3, a vírgula antes de \"e\" é legítima porque as orações coordenadas possuem sujeitos distintos; na frase 4, as vírgulas que isolam \"todavia\" são obrigatórias por se tratar de conjunção adversativa deslocada.","explanation":"Correta! Na frase 3, os sujeitos são diferentes (\"A pró-reitoria\" e \"a banca\"), o que autoriza a vírgula antes de \"e\". Na frase 4, \"todavia\" deslocada para o interior da oração exige isolamento entre vírgulas."},{"key":"C","text":"Na frase 3, a vírgula antes de \"e\" constitui erro gramatical, pois a conjunção \"e\" jamais pode ser precedida de vírgula.","explanation":"Incorreta. A norma-padrão admite vírgula antes de \"e\" quando há sujeitos distintos, polissíndeto ou valor adversativo (= mas)."},{"key":"D","text":"Na frase 4, \"todavia\" poderia ser substituída por \"mas\" na mesma posição, mantendo-se a correção gramatical.","explanation":"Incorreta. A conjunção adversativa \"mas\" só pode figurar no início da oração adversativa; não admite deslocamento entre vírgulas como \"porém\", \"contudo\", \"todavia\" e \"entretanto\"."},{"key":"E","text":"Na frase 2, as vírgulas podem ser substituídas por apenas um travessão após \"servidores\", preservando a correção e o sentido.","explanation":"Incorreta. Para isolar oração explicativa intercalada no meio do período, o travessão deve ser usado em **par** (antes de \"que\" e após \"capacitação\")."}]'::jsonb, 'B', 'Verifique sempre três pontos em reescrita/pontuação: (1) adjetiva com/sem vírgula muda o sentido; (2) `mas` não pode ser deslocado; (3) travessão e parênteses em intercalação exigem abertura e fechamento.', 'Bechara, Moderna Gramática Portuguesa; Cunha & Cintra, Nova Gramática do Português Contemporâneo.', ARRAY['pontuacao', 'virgula-antes-de-e', 'conjuncoes-adversativas', 'oracoes-adjetivas'], TRUE),
    ('54000000-0000-4000-8000-000005010001', (SELECT id FROM public.disciplines WHERE code = 'ING' LIMIT 1), '52000000-0000-4000-8000-000005010000', 'both', 'easy', 'Autoral — Estilo FAPEC/UFMS', 2026, 'Leia o texto a seguir:

> **Open-Source Governance in Public Universities**
> Across Latin America, federal universities are gradually replacing costly proprietary licenses with open-source administrative platforms. Rather than acting merely as a budget-cutting measure, this shift strengthens institutional autonomy and transparency. When internal IT teams control the source code, they can audit security vulnerabilities, integrate legacy academic databases, and share improvements with partner institutions. However, successful adoption demands continuous staff training and formal project governance; without clear maintenance policies, initially free software can quickly generate hidden operational costs.

Com base na estratégia de *skimming* (sentido global), no título e no tópico frasal, assinale a alternativa que expressa corretamente a ideia central do texto.', '[{"key":"A","text":"A substituição de licenças proprietárias por software livre elimina definitivamente qualquer custo operacional nas universidades federais.","explanation":"Incorreta. Há contradição direta com o período final: sem políticas claras de manutenção, o software inicialmente gratuito pode gerar rapidamente custos operacionais ocultos (\"hidden operational costs\")."},{"key":"B","text":"As equipes internas de TI resistem às plataformas de código aberto porque não conseguem auditar falhas de segurança em seu código-fonte.","explanation":"Incorreta. O texto afirma exatamente o oposto: quando as equipes internas controlam o código-fonte, podem auditar vulnerabilidades de segurança (\"they can audit security vulnerabilities\")."},{"key":"C","text":"A adoção gradual de plataformas open-source por universidades públicas amplia autonomia e transparência além da economia, mas exige capacitação contínua e governança formal para evitar custos ocultos.","explanation":"Correta! Sintetiza de forma equilibrada o sentido global: o movimento gradual (título e tópico frasal), os ganhos institucionais além do corte de gastos e a ressalva final sobre treinamento e governança."},{"key":"D","text":"O artigo apresenta um tutorial técnico detalhado para migrar bancos de dados acadêmicos legados para provedores privados de nuvem.","explanation":"Incorreta. Há extrapolação e erro de propósito comunicativo: o texto é informativo/analítico, não é um tutorial nem menciona provedores privados de nuvem."},{"key":"E","text":"Todas as universidades latino-americanas já encerraram por completo seus contratos com fornecedores de software proprietário.","explanation":"Incorreta. Generalização absoluta indevida: o texto utiliza o presente contínuo com atenuador (\"are gradually replacing\"), indicando um processo gradual em andamento."}]'::jsonb, 'C', 'Em questões de sentido global (skimming), a alternativa correta costuma integrar a tese de abertura (tópico frasal) e a ressalva introduzida por conector adversativo (aqui, "However"), evitando tanto recortes parciais quanto exageros absolutistas.', 'Edital UFMS 2026 — Língua Inglesa (item 1); Grellet, F. Developing Reading Skills (Cambridge University Press).', ARRAY['skimming', 'sentido-global', 'topic-sentence', 'parafrase'], TRUE),
    ('54000000-0000-4000-8000-000005010002', (SELECT id FROM public.disciplines WHERE code = 'ING' LIMIT 1), '52000000-0000-4000-8000-000005010000', 'both', 'medium', 'Autoral — Estilo FAPEC/UFMS', 2026, 'Leia a passagem a seguir:

> Generative AI coding assistants have reshaped daily software development, enabling engineers to draft boilerplate modules and unit tests in seconds. Yet recent empirical studies advise measured optimism. While junior developers report noticeable speed gains on routine tasks, repositories flooded with unreviewed generated snippets often suffer from duplicated logic and subtle architectural drift. Treating these tools as autonomous replacements rather than supervised collaborators overlooks the core essence of software engineering: long-term maintainability and explicit accountability.

Considerando as escolhas lexicais e a progressão argumentativa do texto, o propósito comunicativo predominante e o tom adotado pelo autor são, respectivamente:', '[{"key":"A","text":"Ponderar ganhos e riscos dos assistentes de IA na programação, defendendo seu uso supervisionado — tom analítico e cauteloso.","explanation":"Correta! O autor reconhece benefícios práticos (\"reshaped daily software development\", \"noticeable speed gains\"), mas apresenta ressalvas baseadas em estudos (\"advise measured optimism\", \"duplicated logic\") e conclui defendendo supervisão humana — típico tom analítico e cauteloso."},{"key":"B","text":"Exigir o banimento imediato de ferramentas de IA generativa em repositórios de engenharia de software — tom alarmista e proibitivo.","explanation":"Incorreta. O autor não propõe proibir as ferramentas, mas usá-las como colaboradoras supervisionadas (\"supervised collaborators\"), em vez de substitutas autônomas."},{"key":"C","text":"Promover comercialmente um novo assistente de código voltado a desenvolvedores iniciantes — tom publicitário e entusiasmado.","explanation":"Incorreta. Não há propaganda de produto específico nem entusiasmo irrestrito; a expressão-chave é \"measured optimism\" (otimismo moderado/cauteloso)."},{"key":"D","text":"Reconstituir cronologicamente a história das linguagens de programação e dos testes unitários — tom narrativo e nostálgico.","explanation":"Incorreta. O texto discute um fenômeno contemporâneo com foco argumentativo-analítico, sem relato cronológico ou nostalgia."},{"key":"E","text":"Ridicularizar desenvolvedores juniores que escrevem testes automatizados — tom sarcástico e depreciativo.","explanation":"Incorreta. Desenvolvedores juniores são citados de maneira neutra e factual por relatarem ganhos de velocidade em tarefas rotineiras, sem ironia ou depreciação."}]'::jsonb, 'A', 'Pistas lexicais como "Yet", "empirical studies", "measured optimism" e "rather than" sinalizam equilíbrio argumentativo. Bancas de concurso frequentemente criam distratores extremando o tom do autor (alarmista, sarcástico, publicitário).', 'Edital UFMS 2026 — Língua Inglesa (item 1); Nuttall, C. Teaching Reading Skills in a Foreign Language.', ARRAY['proposito-comunicativo', 'tom-do-autor', 'hedging', 'interpretacao'], TRUE),
    ('54000000-0000-4000-8000-000005010003', (SELECT id FROM public.disciplines WHERE code = 'ING' LIMIT 1), '52000000-0000-4000-8000-000005010000', 'both', 'hard', 'Autoral — Estilo FAPEC/UFMS', 2026, 'Leia o texto a seguir:

> Many public agencies assume that adopting agile terminology automatically makes their software projects responsive. Teams rename monthly status meetings as "sprint reviews" and fill digital boards with color-coded cards, yet procurement rules, rigid annual budgets, and multi-layered approval gates remain untouched. In such environments, delivery cycles stay slow while developers experience higher administrative friction from maintaining both legacy reports and agile artifacts. True agility emerges only when governance structures evolve alongside engineering practices.

Com base **exclusivamente** no texto, assinale a única **inferência autorizada** (sem extrapolação, redução indevida ou contradição).', '[{"key":"A","text":"A legislação brasileira de licitações proíbe formalmente a realização de reuniões denominadas sprint reviews em órgãos públicos.","explanation":"Incorreta. Trata-se de extrapolação: o texto não menciona o Brasil nem afirma que normas de compras proíbem reuniões ágeis; apenas aponta que regras de contratação permanecem inalteradas."},{"key":"B","text":"O uso de quadros digitais com cartões coloridos é a principal causa da lentidão nos ciclos de entrega de software.","explanation":"Incorreta. Trata-se de redução/distorção causal: os cartões são citados como exemplo de adoção superficial; a lentidão decorre da manutenção de regras rígidas e múltiplas camadas de aprovação."},{"key":"C","text":"Métodos ágeis são estruturalmente incompatíveis com qualquer órgão governamental ou universidade pública.","explanation":"Incorreta. Trata-se de contradição/generalização: a frase final indica que a agilidade verdadeira é possível desde que as estruturas de governança evoluam junto com as práticas de engenharia."},{"key":"D","text":"Os desenvolvedores do setor público recusam-se a preencher relatórios tradicionais por preferirem exclusivamente artefatos ágeis.","explanation":"Incorreta. Trata-se de extrapolação: o texto afirma que os desenvolvedores sofrem maior atrito administrativo por manterem ambos os controles, e não que se recusam a preenchê-los."},{"key":"E","text":"Adotar apenas rótulos e ritos ágeis superficiais, mantendo intacta a governança rígida, pode ampliar a carga burocrática da equipe sem acelerar as entregas.","explanation":"Correta! Infere-se diretamente da combinação entre a permanência das regras antigas (\"remain untouched\"), a manutenção de relatórios legados somados a artefatos ágeis (\"higher administrative friction\") e a continuidade de ciclos lentos (\"delivery cycles stay slow\")."}]'::jsonb, 'E', 'Para testar se uma inferência é autorizada, pergunte: "Consigo sublinhar exatamente as frases que comprovam cada parte desta alternativa?" Se precisar presumir uma lei, país ou intenção não escrita, é extrapolação.', 'Edital UFMS 2026 — Língua Inglesa (item 1); Grellet, F. Developing Reading Skills (estratégias de inferência).', ARRAY['inferencia', 'extrapolacao', 'setor-publico', 'agilidade'], TRUE),
    ('54000000-0000-4000-8000-000005020001', (SELECT id FROM public.disciplines WHERE code = 'ING' LIMIT 1), '52000000-0000-4000-8000-000005020000', 'both', 'easy', 'Autoral — Estilo FAPEC/UFMS', 2026, 'Leia o informe técnico a seguir:

> Launched in March 2023 by the Digital Innovation Directorate (DID), Project Horizon modernized 14 academic portals across five regional campuses. During Phase 1, completed in November 2023, network latency dropped by 38%, serving approximately 26,400 active students and 1,850 staff members. Phase 2 began in February 2024 with a budget of BRL 4.2 million earmarked exclusively for Single Sign-On (SSO) integration and automated accessibility audits compliant with WCAG 2.1 standards. Full rollout is scheduled for August 2026.

Empregando a estratégia de *scanning* para localização de dados específicos, é correto afirmar, segundo o texto, que:', '[{"key":"A","text":"A Fase 1 do Projeto Horizon foi concluída em março de 2023 e modernizou portais em 14 campi regionais.","explanation":"Incorreta. Março de 2023 foi o lançamento (\"Launched in March 2023\"); a Fase 1 foi concluída em novembro de 2023, e foram 14 portais em cinco campi regionais (\"14 academic portals across five regional campuses\")."},{"key":"B","text":"O orçamento de BRL 4,2 milhões da Fase 2 foi destinado exclusivamente à integração de Single Sign-On (SSO) e a auditorias automatizadas de acessibilidade conforme a norma WCAG 2.1.","explanation":"Correta! Confirma-se literalmente no período: \"Phase 2 began in February 2024 with a budget of BRL 4.2 million earmarked exclusively for Single Sign-On (SSO) integration and automated accessibility audits compliant with WCAG 2.1 standards.\""},{"key":"C","text":"A redução de 38% na latência da rede está prevista para ocorrer apenas em agosto de 2026.","explanation":"Incorreta. A queda de 38% na latência já ocorreu durante a Fase 1 (\"dropped by 38%\"); agosto de 2026 é o prazo da implantação completa (\"Full rollout\")."},{"key":"D","text":"O projeto atende aproximadamente 26.400 servidores técnico-administrativos e 1.850 estudantes ativos.","explanation":"Incorreta. Clássica inversão numérica: o texto informa 26.400 estudantes ativos (\"active students\") e 1.850 servidores (\"staff members\")."},{"key":"E","text":"A Diretoria de Inovação Digital (DID) iniciou a Fase 2 em novembro de 2023.","explanation":"Incorreta. Novembro de 2023 foi o término da Fase 1; a Fase 2 iniciou-se em fevereiro de 2024 (\"began in February 2024\")."}]'::jsonb, 'B', 'No scanning, localizar o número ou a data é apenas metade do trabalho: sempre leia quem praticou a ação, o verbo (passado × futuro) e a unidade associada, pois as bancas adoram permutar datas e quantidades entre fases vizinhas.', 'Edital UFMS 2026 — Língua Inglesa (item 2); Grellet, F. Developing Reading Skills (scanning).', ARRAY['scanning', 'localizacao-de-dados', 'numeros-e-datas', 'siglas'], TRUE),
    ('54000000-0000-4000-8000-000005020002', (SELECT id FROM public.disciplines WHERE code = 'ING' LIMIT 1), '52000000-0000-4000-8000-000005020000', 'both', 'medium', 'Autoral — Estilo FAPEC/UFMS', 2026, 'Leia o trecho a seguir:

> Several users assumed the legacy authentication module was deprecated; **actually**, it still validates daily logins for remote laboratories. After the security team updates the encryption **library**, the automated backup routine will **resume** at midnight. Although the migration encountered unexpected conflicts, the revised access **policy** will **eventually** unify every campus service under a single credential.

Os vocábulos destacados são falsos cognatos (*false friends*) frequentes em textos de tecnologia. Assinale a alternativa que apresenta a tradução contextualmente adequada para **todos** os cinco termos, na ordem em que ocorrem.', '[{"key":"A","text":"atualmente — livraria — resumir — polícia — casualmente.","explanation":"Incorreta. Traz exatamente as cinco traduções literais enganosas dos falsos cognatos em vez de seus sentidos reais em inglês."},{"key":"B","text":"atualmente — biblioteca — retomar — política — ocasionalmente.","explanation":"Incorreta. Erra nas extremidades: \"actually\" significa \"na verdade\" (não \"atualmente\", que é \"currently\") e \"eventually\" significa \"por fim/finalmente\" (não \"ocasionalmente\")."},{"key":"C","text":"na verdade — livraria — resumir — política — por acaso.","explanation":"Incorreta. \"Library\" é \"biblioteca\" (livraria = \"bookstore\"), \"resume\" é \"retomar\" (resumir = \"summarize\") e \"eventually\" é \"por fim/finalmente\"."},{"key":"D","text":"na verdade — biblioteca — retomar — política (diretriz) — por fim / finalmente.","explanation":"Correta! Todos os cinco falsos cognatos estão fielmente traduzidos conforme o contexto de TI: actually (na verdade), library (biblioteca de criptografia), resume (retomar a rotina), policy (política/diretriz de acesso) e eventually (por fim/finalmente)."},{"key":"E","text":"na verdade — biblioteca — currículo — polícia — raramente.","explanation":"Incorreta. Após \"will\", \"resume\" é verbo (\"retomar\"), não o substantivo \"résumé\" (currículo); além disso, \"policy\" não é \"polícia\" (\"police\") e \"eventually\" não significa \"raramente\"."}]'::jsonb, 'D', 'Observe sempre a classe gramatical: "will resume" exige verbo ("retomar"); "encryption library" é biblioteca de código; "access policy" é política/diretriz de acesso. O trio actually / currently / eventually é recordista em provas federais.', 'Edital UFMS 2026 — Língua Inglesa (item 2); Cambridge Dictionary — False Friends.', ARRAY['falsos-cognatos', 'false-friends', 'vocabulario-ti', 'traducao-contextual'], TRUE),
    ('54000000-0000-4000-8000-000005020003', (SELECT id FROM public.disciplines WHERE code = 'ING' LIMIT 1), '52000000-0000-4000-8000-000005020000', 'both', 'hard', 'Autoral — Estilo FAPEC/UFMS', 2026, 'Leia a passagem a seguir:

> When IT analysts **attend** stakeholder workshops, they should never **pretend** that a **novel** architecture solves every bottleneck overnight. A **comprehensive** risk assessment requires distinguishing between **sensible** budgetary limits and **sensitive** personal data protected by privacy laws. Only after testing prototypes with end users did the steering committee **realize** that legacy workflows needed redesign before any new software deployment.

Considerando o sentido contextual dos termos destacados (falsos cognatos e o par *sensible / sensitive*), assinale a alternativa **correta**.', '[{"key":"A","text":"Attend equivale a \"participar de / comparecer a\"; pretend significa \"fingir\"; novel indica \"novo / inédito\"; comprehensive significa \"abrangente / completo\"; sensible refere-se a \"sensato / razoável\"; sensitive remete a \"sensível\"; e realize expressa \"perceber / dar-se conta\".","explanation":"Correta! Cada um dos sete termos corresponde exatamente ao seu valor semântico e sintático no trecho, incluindo o contraste clássico entre \"sensible\" (limites orçamentários sensatos) e \"sensitive\" (dados pessoais sensíveis)."},{"key":"B","text":"Attend significa \"atender clientes no balcão\"; pretend equivale a \"pretender / planejar\"; e realize traduz-se como \"executar uma tarefa\".","explanation":"Incorreta. \"Attend workshops\" = participar/comparecer a oficinas; \"pretend\" = fingir (pretender é \"intend\"); \"realize that...\" = perceber / dar-se conta de que."},{"key":"C","text":"Novel refere-se a \"romance literário\"; comprehensive significa \"compreensivo / empático\"; e sensible indica dados \"sensíveis\" protegidos por lei.","explanation":"Incorreta. Como adjetivo antes de \"architecture\", \"novel\" significa \"novo/inédito\"; \"comprehensive\" é \"abrangente/completo\"; e \"sensible\" significa \"sensato\" (quem indica dados sensíveis é \"sensitive\")."},{"key":"D","text":"Sensible e sensitive são sinônimos intercambiáveis no trecho, ambos traduzíveis por \"sigiloso\", enquanto pretend significa \"ter a intenção de\".","explanation":"Incorreta. O próprio texto contrapõe os termos (\"distinguishing between sensible budgetary limits and sensitive personal data\"): são parônimos de sentidos distintos. Além disso, \"pretend\" é \"fingir\"."},{"key":"E","text":"Comprehensive equivale a \"fácil de entender\"; attend significa \"aguardar\"; e realize expressa \"reduzir custos operacionais\".","explanation":"Incorreta. \"Fácil de entender\" seria \"comprehensible\" (não \"comprehensive\", que é \"abrangente\"); \"attend\" não é \"aguardar\" (\"wait for\"); e \"realize\" no trecho indica percepção (\"perceber\")."}]'::jsonb, 'A', 'Guarde dois pares mortais de prova: sensible (sensato) × sensitive (sensível) e comprehensive (abrangente/completo) × comprehensible (compreensível). Em "did the committee realize that...", o verbo seguido de "that" quase sempre equivale a "perceber/dar-se conta".', 'Edital UFMS 2026 — Língua Inglesa (item 2); Swan, M. Practical English Usage (Oxford University Press).', ARRAY['falsos-cognatos', 'sensible-sensitive', 'paronimos', 'comprehensive'], TRUE),
    ('54000000-0000-4000-8000-000005030001', (SELECT id FROM public.disciplines WHERE code = 'ING' LIMIT 1), '52000000-0000-4000-8000-000005030000', 'both', 'easy', 'Autoral — Estilo FAPEC/UFMS', 2026, 'Leia o texto a seguir:

> **Although** the university upgraded its primary database cluster last semester, portal slowdowns persisted throughout enrollment week due to peak authentication requests. **Therefore**, the infrastructure team redesigned the caching layer before the next academic term; **moreover**, they distributed read queries across three replica nodes. Analysts warned that response times would degrade again **unless** automated load testing became mandatory before every major release.

As relações lógico-semânticas estabelecidas pelos conectores destacados (*Although*, *Therefore*, *moreover* e *unless*) são, respectivamente:', '[{"key":"A","text":"causa — contraste — condição — consequência.","explanation":"Incorreta. Nenhum dos quatro conectores foi classificado corretamente nessa ordem; \"Although\" não introduz causa, e \"unless\" não é consequência."},{"key":"B","text":"condição — adição — consequência — concessão.","explanation":"Incorreta. Inverte completamente os valores dos conectores: \"Therefore\" é conclusão/consequência e \"moreover\" é adição."},{"key":"C","text":"adição — concessão — causa — oposição.","explanation":"Incorreta. \"Although\" expressa concessão (não adição) e \"moreover\" expressa adição (não causa)."},{"key":"D","text":"concessão/contraste — consequência/conclusão — adição — condição negativa.","explanation":"Correta! \"Although\" = embora (concessão/contraste); \"Therefore\" = portanto (consequência/conclusão); \"moreover\" = além disso (adição); \"unless\" = a menos que (condição negativa)."},{"key":"E","text":"concessão/contraste — finalidade — alternância — comparação.","explanation":"Incorreta. Apenas \"Although\" está correto; \"Therefore\" não indica finalidade (\"in order to\"), \"moreover\" não indica alternância (\"or / alternatively\") e \"unless\" não expressa comparação."}]'::jsonb, 'D', 'Os quatro grandes blocos de conectores cobrados pela FAPEC são contraste, causa/efeito, adição e condição. Mesmo sem conhecer todo o vocabulário técnico, mapear os conectores revela o esqueleto lógico do parágrafo.', 'Edital UFMS 2026 — Língua Inglesa (item 3); Murphy, R. English Grammar in Use (Cambridge University Press).', ARRAY['conectores', 'discourse-markers', 'concessao', 'condicao'], TRUE),
    ('54000000-0000-4000-8000-000005030002', (SELECT id FROM public.disciplines WHERE code = 'ING' LIMIT 1), '52000000-0000-4000-8000-000005030000', 'both', 'medium', 'Autoral — Estilo FAPEC/UFMS', 2026, 'Leia o trecho a seguir:

> Before engineers **roll out** the new academic scheduling module across all regional units, they must **carry out** an independent accessibility audit and **set up** an isolated staging environment. During a preliminary usability session, reviewers helped the project team **find out** why mobile menus failed to load on older devices and **point out** unclear error messages that confused first-year students.

Assinale a alternativa que apresenta equivalentes semânticos adequados em português para os *phrasal verbs* destacados, respeitando a ordem de ocorrência no texto.', '[{"key":"A","text":"recolher — carregar para fora — encerrar — descartar — cancelar.","explanation":"Incorreta. Traduções literais ou invertidas: \"carry out\" não é \"carregar para fora\", e \"set up\" significa configurar/montar (encerrar seria \"shut down\")."},{"key":"B","text":"lançar/implantar gradualmente — realizar/executar — configurar/montar — descobrir — apontar/destacar.","explanation":"Correta! Cada phrasal verb está fielmente traduzido no contexto de projetos de software: roll out (implantar), carry out (executar auditoria), set up (configurar ambiente), find out (descobrir o motivo) e point out (apontar/destacar mensagens)."},{"key":"C","text":"adiar — transportar — desmontar — investigar superficialmente — apagar.","explanation":"Incorreta. \"Adiar\" seria \"put off\"; \"carry out\" é executar/realizar; \"point out\" é destacar/indicar, nunca apagar."},{"key":"D","text":"desativar — prosseguir — reiniciar — inventar — ocultar.","explanation":"Incorreta. \"Desativar/desligar\" equivale a \"shut down\"; \"inventar/propor\" aproxima-se de \"come up with\"; \"find out\" é descobrir algo que já existia."},{"key":"E","text":"suspender — desistir — atualizar — aprovar — rejeitar.","explanation":"Incorreta. \"Desistir\" seria \"give up\", não \"carry out\"; nenhum dos cinco significados corresponde ao emprego idiomático no trecho."}]'::jsonb, 'B', 'Phrasal verbs têm significado próprio, distinto da soma isolada de verbo + partícula. Memorize-os sempre em colocações reais (chunks) de TI: roll out a module, carry out an audit, set up an environment, look into a bug.', 'Edital UFMS 2026 — Língua Inglesa (item 3); McCarthy, M. & O’Dell, F. English Phrasal Verbs in Use.', ARRAY['phrasal-verbs', 'vocabulario-ti', 'expressoes-idiomaticas'], TRUE),
    ('54000000-0000-4000-8000-000005030003', (SELECT id FROM public.disciplines WHERE code = 'ING' LIMIT 1), '52000000-0000-4000-8000-000005030000', 'both', 'hard', 'Autoral — Estilo FAPEC/UFMS', 2026, 'Leia a passagem a seguir:

> **Despite** stringent uptime targets established by the university governance board, an earlier **misconfiguration** rendered the backup gateway **unreliable** for nearly four hours. **Provided that** engineering teams automate configuration checks before deployment, similar outages can be prevented; **otherwise**, even minor security patches may cause **disruptive** downtime. Some departments still inspect server metrics manually, **whereas** others rely on continuous observability dashboards to detect failures **effortlessly**.

Analisando os conectores e os processos de formação de palavras presentes na passagem, assinale a afirmação **correta**.', '[{"key":"A","text":"Despite pode ser substituído diretamente por although sem qualquer alteração sintática no sintagma \"stringent uptime targets\".","explanation":"Incorreta. \"Despite\" é preposição e rege sintagma nominal (ou -ing), enquanto \"although\" é conjunção subordinativa e exige oração com sujeito e verbo (ex.: \"Although the board established stringent targets...\")."},{"key":"B","text":"Em misconfiguration e unreliable, os prefixos mis- e un- indicam, respectivamente, repetição e intensidade elevada.","explanation":"Incorreta. O prefixo \"mis-\" indica erro/modo incorreto (configuração incorreta) e \"un-\" expressa negação/oposição (não confiável). Repetição seria \"re-\"."},{"key":"C","text":"Provided that expressa condição (equivalente a as long as), otherwise introduz a consequência da hipótese contrária (\"caso contrário\"), whereas marca contraste direto (\"enquanto que\"), e effortlessly combina -less (ausência) e -ly (advérbio de modo).","explanation":"Correta! Todas as classificações semânticas e morfológicas estão precisas: provided that = as long as (\"desde que\"); otherwise = \"caso contrário\"; whereas = contraste; effort + -less (\"sem esforço\", adj.) + -ly (\"sem esforço / facilmente\", adv.)."},{"key":"D","text":"Os sufixos -able (em unreliable) e -ive (em disruptive) formam substantivos abstratos equivalentes aos terminados em -ness e -ment.","explanation":"Incorreta. Tanto \"-able\" quanto \"-ive\" são sufixos formadores de adjetivos (unreliable = não confiável; disruptive = disruptivo/perturbador). Substantivos abstratos usam -ness, -ment ou -tion."},{"key":"E","text":"O conector otherwise equivale semanticamente a nevertheless e furthermore, podendo ser traduzido no trecho por \"além disso\".","explanation":"Incorreta. \"Otherwise\" é condicional alternativo (\"caso contrário\"); \"nevertheless\" indica contraste (\"no entanto\"); e \"furthermore\" indica adição (\"além disso\"). São três classes distintas."}]'::jsonb, 'C', 'Note o empilhamento de sufixos em inglês: substantivo (effort) → adjetivo negativo (effortless, com -less) → advérbio de modo (effortlessly, com -ly). Decompor a palavra em raiz + afixos resolve itens difíceis rapidamente.', 'Edital UFMS 2026 — Língua Inglesa (item 3); Quirk, R. et al. A Comprehensive Grammar of the English Language.', ARRAY['conectores', 'prefixos-sufixos', 'morfologia', 'sintaxe-textual'], TRUE),
    ('54000000-0000-4000-8000-000005040001', (SELECT id FROM public.disciplines WHERE code = 'ING' LIMIT 1), '52000000-0000-4000-8000-000005040000', 'both', 'easy', 'Autoral — Estilo FAPEC/UFMS', 2026, 'Leia o texto a seguir:

> Software architects recently evaluated two integration strategies for the university portal: synchronous REST APIs and event-driven messaging queues. While the **former** simplifies immediate query responses, the **latter** absorbs sudden traffic spikes without dropping requests. Both approaches rely on strict documentation, **which** helps newly hired analysts audit workflows faster. The engineering unit also interviewed department managers **whose** legacy systems depend on nightly batch transfers, assuring **them** that existing files will remain compatible throughout the transition.

Quanto à coesão referencial (referência anafórica) no texto, assinale a alternativa que associa **corretamente** cada termo destacado ao seu referente.', '[{"key":"A","text":"the former → event-driven messaging queues; the latter → synchronous REST APIs.","explanation":"Incorreta. Há inversão clássica: na lista \"synchronous REST APIs and event-driven messaging queues\", o primeiro (the former) é APIs REST síncronas e o segundo (the latter) é filas de mensagens."},{"key":"B","text":"which → immediate query responses; them → existing files.","explanation":"Incorreta. \"Which\" retoma o antecedente \"strict documentation\" (não \"immediate query responses\"), e \"them\" retoma os destinatários da garantia: \"department managers\" (não \"existing files\")."},{"key":"C","text":"whose → software architects; the former → legacy systems.","explanation":"Incorreta. \"Whose\" liga \"department managers\" aos seus sistemas legados (\"gerentes cujos sistemas legados...\"), e \"the former\" aparece muito antes de \"legacy systems\"."},{"key":"D","text":"them → newly hired analysts; which → sudden traffic spikes.","explanation":"Incorreta. A unidade de engenharia entrevistou os gerentes de departamento e assegurou a eles (\"them\" = department managers) a compatibilidade dos arquivos. \"Which\" refere-se a \"strict documentation\"."},{"key":"E","text":"the former → synchronous REST APIs; the latter → event-driven messaging queues; which → strict documentation; whose → department managers; them → department managers.","explanation":"Correta! Todos os cinco elos anafóricos concordam em posição, número e sentido: the former (1º), the latter (2º), which (documentação rigorosa), whose (posse dos gerentes) e them (os próprios gerentes entrevistados)."}]'::jsonb, 'E', 'Dica mnemônica para nunca errar: Former começa com F (First = primeiro); Latter começa com L (Last = último). Em pronomes relativos, releia substituindo o pronome pelo candidato a referente para confirmar a lógica verbal.', 'Edital UFMS 2026 — Língua Inglesa (item 4); Swan, M. Practical English Usage (referência anafórica).', ARRAY['referencia-pronominal', 'anafora', 'former-latter', 'coesao'], TRUE),
    ('54000000-0000-4000-8000-000005040002', (SELECT id FROM public.disciplines WHERE code = 'ING' LIMIT 1), '52000000-0000-4000-8000-000005040000', 'both', 'medium', 'Autoral — Estilo FAPEC/UFMS', 2026, 'Leia a passagem a seguir:

> Since 2022, the university **has migrated** over 70% of its internal services to containerized environments. Before the final cutover took place last July, critical databases **had been backed up** across two geographically separated data centers. According to the new resilience standard, recovery drills **must** be executed twice a year, audit logs **should** be retained in immutable storage, and temporary service interruptions **might** occur during quarterly kernel upgrades.

Considerando o valor funcional dos tempos verbais, da voz passiva e dos verbos modais destacados, assinale a alternativa **correta**.', '[{"key":"A","text":"has migrated está no Simple Past e indica uma migração encerrada definitivamente em 2022, sem vínculo com o presente.","explanation":"Incorreta. \"has migrated\" é Present Perfect (has + particípio) e, combinado com \"Since 2022\", expressa um processo iniciado em 2022 cujo resultado/andamento persiste no presente."},{"key":"B","text":"had been backed up está na voz ativa e indica que o backup foi feito depois da virada final ocorrida em julho passado.","explanation":"Incorreta. Duplo erro: a estrutura \"had been + particípio\" é voz passiva (os bancos sofreram a ação de backup) no Past Perfect, indicando anterioridade (\"Before\") em relação a \"took place\"."},{"key":"C","text":"has migrated (Present Perfect) indica processo iniciado em 2022 com reflexo atual; had been backed up (Past Perfect passivo) marca ação anterior a took place; e must, should e might expressam, respectivamente, obrigação, recomendação e possibilidade.","explanation":"Correta! Descreve com precisão o papel funcional de cada forma verbal e a escala de modalidade: must (obrigação normativa), should (recomendação) e might (possibilidade moderada/remota)."},{"key":"D","text":"must e might expressam o mesmo grau de obrigatoriedade, indicando recomendações opcionais aos administradores de TI.","explanation":"Incorreta. \"must\" impõe obrigação estrita (\"devem obrigatoriamente\"), ao passo que \"might\" indica apenas eventual possibilidade (\"podem vir a ocorrer\")."},{"key":"E","text":"should indica proibição categórica de manter registros de auditoria em armazenamento imutável.","explanation":"Incorreta. \"should\" é afirmativo e expressa recomendação positiva (\"devem/deveriam ser retidos\"). Proibição seria \"must not / may not\"."}]'::jsonb, 'C', 'A combinação de Past Perfect passivo (had been + V3) com "before + Simple Past" é marca clássica de relatórios técnicos de incidentes e migrações. Nos modais, sempre cheque a escada: obrigação (must/have to) ≠ conselho (should/ought to) ≠ possibilidade (may/might/could).', 'Edital UFMS 2026 — Língua Inglesa (item 4); Murphy, R. English Grammar in Use (tenses, passive voice & modals).', ARRAY['tempos-verbais', 'voz-passiva', 'verbos-modais', 'present-perfect'], TRUE),
    ('54000000-0000-4000-8000-000005040003', (SELECT id FROM public.disciplines WHERE code = 'ING' LIMIT 1), '52000000-0000-4000-8000-000005040000', 'both', 'hard', 'Autoral — Estilo FAPEC/UFMS', 2026, 'Leia o texto a seguir:

> **Implementing** a **public software project management policy** requires **more transparent** metrics than informal spreadsheets can offer. By **analyzing** **recurring** bottlenecks across campus departments, the governance office published the **most consistent** annual report since the digital transformation program began. Currently, engineers are **testing** automated dashboards designed to shorten approval queues and make resource allocation significantly **faster**.

Sobre o sintagma nominal (*noun phrase*), as formas em *-ing* e os graus de comparação destacados, assinale a alternativa **correta**.', '[{"key":"A","text":"O núcleo do sintagma nominal \"public software project management policy\" é \"public\", devendo ser traduzido como \"público da política de gestão de software\".","explanation":"Incorreta. No sintagma nominal inglês, os modificadores precedem o núcleo. O núcleo é o último substantivo (\"policy\"), lido da direita para a esquerda."},{"key":"B","text":"As quatro formas em -ing (Implementing, analyzing, recurring e testing) funcionam como verbos no Present Continuous e devem ser traduzidas com a terminação \"-ndo\".","explanation":"Incorreta. Apenas \"are testing\" integra o Present Continuous. As demais atuam como sujeito substantivado, forma pós-preposição e adjetivo."},{"key":"C","text":"more transparent e faster são formas no grau superlativo, enquanto most consistent expressa comparativo de igualdade.","explanation":"Incorreta. \"more transparent ... than\" e \"faster\" são comparativos de superioridade, e \"the most consistent\" é superlativo de superioridade (igualdade usa \"as ... as\")."},{"key":"D","text":"O núcleo de \"public software project management policy\" é \"policy\" (\"política pública de gestão de projetos de software\"); Implementing atua como sujeito substantivado, analyzing é regido pela preposição by, recurring funciona como adjetivo, testing integra o Present Continuous, more transparent e faster são comparativos de superioridade, e most consistent é superlativo de superioridade.","explanation":"Correta! Identifica com exatidão o núcleo do sintagma nominal em ordem inversa, diferencia cada uma das quatro funções sintáticas do sufixo -ing e classifica corretamente os graus comparativo (adjetivo longo e curto) e superlativo."},{"key":"E","text":"Em \"By analyzing\", a preposição by introduz o agente da voz passiva, e \"recurring bottlenecks\" significa \"os gargalos estão recorrendo\".","explanation":"Incorreta. A construção \"by + -ing\" indica meio/modo (\"ao analisar / por meio da análise de\"), não agente da passiva. Já \"recurring\" é adjetivo pré-modificador (\"gargalos recorrentes\")."}]'::jsonb, 'D', 'Este é o tripé sintático da leitura instrumental em TI: (1) ler noun phrases de trás para frente a partir do núcleo; (2) reconhecer as 4 funções do -ing sem vício do gerúndio; e (3) diferenciar comparativos (-er / more) de superlativos (-est / most).', 'Edital UFMS 2026 — Língua Inglesa (item 4); Quirk, R. et al. A Comprehensive Grammar of the English Language.', ARRAY['noun-phrases', 'formas-ing', 'comparativos', 'superlativos'], TRUE)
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
