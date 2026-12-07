-- ============================================================================
-- Seed Inicial — Concurso Público TAE UFMS 2026
-- Cargo 503: Analista de TI / Gestão de Projetos de Software (Campo Grande - 40h)
-- Script idempotente (seguro para reexecução em desenvolvimento)
-- ============================================================================

-- ============================================================================
-- 1. DISCIPLINAS OFICIAIS DO EDITAL (Total: 60 questões | 100 pontos)
-- ============================================================================
INSERT INTO public.disciplines (id, slug, code, name, description, question_count, weight, color_hex, icon_name, display_order)
VALUES
    (
        '10000000-0000-4000-8000-000000000001',
        'conhecimentos-especificos',
        'ESP',
        'Conhecimentos Específicos',
        'Gestão de Projetos de Software, Qualidade, Contratos de TIC (IN 94/2022 e Lei 14.133/2021), DevOps, Governança de TIC e Transformação Digital.',
        20, 2.00, '#2563EB', 'Cpu', 1
    ),
    (
        '10000000-0000-4000-8000-000000000002',
        'legislacao',
        'LEG',
        'Legislação',
        'Lei nº 8.112/1990, PCCTAE (Lei nº 11.091/2005), Ética no Serviço Público, Lei nº 9.784/1999 e normativos da UFMS.',
        10, 2.00, '#7C3AED', 'Scale', 2
    ),
    (
        '10000000-0000-4000-8000-000000000003',
        'raciocinio-logico',
        'RLM',
        'Raciocínio Lógico',
        'Lógica proposicional, equivalências, argumentação, diagramas lógicos, combinatória e probabilidade.',
        10, 2.00, '#0891B2', 'BrainCircuit', 3
    ),
    (
        '10000000-0000-4000-8000-000000000004',
        'lingua-portuguesa',
        'POR',
        'Língua Portuguesa',
        'Interpretação textual, coesão, coerência, sintaxe, concordância, regência, crase e pontuação.',
        15, 1.00, '#059669', 'BookOpen', 4
    ),
    (
        '10000000-0000-4000-8000-000000000005',
        'lingua-inglesa',
        'ING',
        'Língua Inglesa',
        'Leitura e compreensão de textos técnicos e gerais em inglês, estratégias de leitura e vocabulário de TI.',
        5, 1.00, '#D97706', 'Languages', 5
    )
ON CONFLICT (id) DO UPDATE SET
    name = EXCLUDED.name,
    description = EXCLUDED.description,
    question_count = EXCLUDED.question_count,
    weight = EXCLUDED.weight,
    color_hex = EXCLUDED.color_hex,
    icon_name = EXCLUDED.icon_name,
    display_order = EXCLUDED.display_order;

-- ============================================================================
-- 2. ÁRVORE DE TÓPICOS (Módulos raiz + Subtópicos)
-- ============================================================================

-- 2.1 Macrotópicos de Conhecimentos Específicos (Os 7 eixos do Cargo 503)
INSERT INTO public.topics (id, discipline_id, parent_topic_id, code, slug, title, description, importance_level, estimated_minutes, display_order)
VALUES
    (
        '20000000-0000-4000-8000-000000000100',
        '10000000-0000-4000-8000-000000000001',
        NULL,
        'ESP-01',
        'gerenciamento-projetos-software',
        'Gerenciamento de Projetos de Desenvolvimento, Manutenção e Implantação de Software',
        'PMBOK, abordagens preditivas, ágeis e híbridas, Scrum, Kanban e métricas de projetos e produto.',
        5, 120, 1
    ),
    (
        '20000000-0000-4000-8000-000000000200',
        '10000000-0000-4000-8000-000000000001',
        NULL,
        'ESP-02',
        'ferramentas-apoio-desenvolvimento-qualidade',
        'Ferramentas de Apoio ao Desenvolvimento e Qualidade de Software',
        'Avaliação, seleção, critérios de adoção e implantação de ferramentas CASE, ALM, versionamento e QA.',
        4, 60, 2
    ),
    (
        '20000000-0000-4000-8000-000000000300',
        '10000000-0000-4000-8000-000000000001',
        NULL,
        'ESP-03',
        'qualidade-software-melhoria-processos',
        'Qualidade de Software e Melhoria de Processos',
        'CMMI, MPS.BR, ISO/IEC 12207, ISO/IEC 25010, avaliações internas e externas, documentação e revisão de artefatos.',
        5, 120, 3
    ),
    (
        '20000000-0000-4000-8000-000000000400',
        '10000000-0000-4000-8000-000000000001',
        NULL,
        'ESP-04',
        'aquisicao-gestao-fiscalizacao-contratos-tic',
        'Aquisição, Gestão e Fiscalização de Contratos de TIC',
        'IN SGD/ME nº 94/2022, Lei nº 14.133/2021 aplicada a TIC, DOD, ETP, Termo de Referência e papéis de fiscalização.',
        5, 150, 4
    ),
    (
        '20000000-0000-4000-8000-000000000500',
        '10000000-0000-4000-8000-000000000001',
        NULL,
        'ESP-05',
        'devops-automacao-integracao-equipes',
        'DevOps, Automação de Processos e Integração entre Equipes',
        'Cultura DevOps, pipelines CI/CD, testes automatizados, observabilidade e implantação ágil e confiável.',
        5, 90, 5
    ),
    (
        '20000000-0000-4000-8000-000000000600',
        '10000000-0000-4000-8000-000000000001',
        NULL,
        'ESP-06',
        'governanca-tic-indicadores-desempenho',
        'Governança de TIC, Indicadores de Desempenho e Qualidade',
        'COBIT, ITIL, KPIs, OKRs, PDTIC e relatórios gerenciais orientados à tomada de decisão.',
        4, 90, 6
    ),
    (
        '20000000-0000-4000-8000-000000000700',
        '10000000-0000-4000-8000-000000000001',
        NULL,
        'ESP-07',
        'capacitacao-disseminacao-consultoria-tecnologica',
        'Capacitação, Disseminação de Práticas e Consultoria Tecnológica',
        'Transformação digital no setor público, inovação, gestão de mudanças e suporte ao ensino, pesquisa e extensão.',
        3, 60, 7
    )
ON CONFLICT (id) DO UPDATE SET
    title = EXCLUDED.title,
    description = EXCLUDED.description,
    importance_level = EXCLUDED.importance_level,
    estimated_minutes = EXCLUDED.estimated_minutes,
    display_order = EXCLUDED.display_order;

-- 2.2 Subtópicos de Conhecimentos Específicos
INSERT INTO public.topics (id, discipline_id, parent_topic_id, code, slug, title, description, importance_level, estimated_minutes, display_order)
VALUES
    (
        '20000000-0000-4000-8000-000000000101',
        '10000000-0000-4000-8000-000000000001',
        '20000000-0000-4000-8000-000000000100',
        'ESP-01.1',
        'pmbok-dominios-desempenho-ciclo-vida',
        'PMBOK (6ª e 7ª Edições), Domínios de Desempenho e EVM',
        'Grupos de processos, áreas de conhecimento, 12 princípios, 8 domínios de desempenho e Análise de Valor Agregado (CPI/SPI).',
        5, 60, 1
    ),
    (
        '20000000-0000-4000-8000-000000000102',
        '10000000-0000-4000-8000-000000000001',
        '20000000-0000-4000-8000-000000000100',
        'ESP-01.2',
        'scrum-kanban-metricas-ageis',
        'Scrum (Guia 2020), Kanban e Métricas de Fluxo',
        'Papéis/responsabilidades, eventos, artefatos e compromissos do Scrum; limites WIP no Kanban; Lead Time, Cycle Time e Throughput.',
        5, 60, 2
    ),
    (
        '20000000-0000-4000-8000-000000000201',
        '10000000-0000-4000-8000-000000000001',
        '20000000-0000-4000-8000-000000000200',
        'ESP-02.1',
        'avaliacao-selecao-ferramentas-alm-qa',
        'Avaliação, Seleção e Implantação de Ferramentas ALM, CASE e QA',
        'Critérios técnicos e de TCO, Prova de Conceito (PoC), Git/GitFlow, SonarQube, Jira/GitLab e gestão de configuração.',
        4, 45, 1
    ),
    (
        '20000000-0000-4000-8000-000000000301',
        '10000000-0000-4000-8000-000000000001',
        '20000000-0000-4000-8000-000000000300',
        'ESP-03.1',
        'cmmi-mps-br-melhoria-processos',
        'CMMI e MPS.BR: Níveis de Maturidade, Capacidade e Avaliações',
        'Estrutura do CMMI (níveis 1 a 5), MR-MPS-SW (níveis G a A), equivalências e avaliações SCAMPI/MA-MPS.',
        5, 60, 1
    ),
    (
        '20000000-0000-4000-8000-000000000302',
        '10000000-0000-4000-8000-000000000001',
        '20000000-0000-4000-8000-000000000300',
        'ESP-03.2',
        'iso-12207-iso-25010-revisoes',
        'ISO/IEC 12207, ISO/IEC 25010 e Revisões de Artefatos (SQA)',
        'Processos de ciclo de vida de software, características de qualidade de produto (SQuaRE), inspeções, walkthroughs e auditorias.',
        5, 60, 2
    ),
    (
        '20000000-0000-4000-8000-000000000401',
        '10000000-0000-4000-8000-000000000001',
        '20000000-0000-4000-8000-000000000400',
        'ESP-04.1',
        'in-sgd-94-2022-planejamento-contratacao',
        'IN SGD/ME nº 94/2022: Planejamento da Contratação (DOD, ETP, TR)',
        'Fases da contratação de soluções de TIC, Equipe de Planejamento, DOD, ETP, Mapa de Gerenciamento de Riscos e TR.',
        5, 75, 1
    ),
    (
        '20000000-0000-4000-8000-000000000402',
        '10000000-0000-4000-8000-000000000001',
        '20000000-0000-4000-8000-000000000400',
        'ESP-04.2',
        'lei-14133-2021-tic-fiscalizacao-contratos',
        'Lei nº 14.133/2021 Aplicada a TIC e Gestão/Fiscalização Contratual',
        'Modalidades, critérios de julgamento, remuneração por resultados (PF/UST/NMS), gestor e fiscais do contrato.',
        5, 75, 2
    ),
    (
        '20000000-0000-4000-8000-000000000501',
        '10000000-0000-4000-8000-000000000001',
        '20000000-0000-4000-8000-000000000500',
        'ESP-05.1',
        'devops-cicd-testes-implantacao',
        'Cultura DevOps, Pipelines CI/CD, Testes Automatizados e Deploy',
        'Integração Contínua, Entrega/Implantação Contínua, pirâmide de testes, Infraestrutura como Código (IaC), Blue-Green e Canary.',
        5, 60, 1
    ),
    (
        '20000000-0000-4000-8000-000000000601',
        '10000000-0000-4000-8000-000000000001',
        '20000000-0000-4000-8000-000000000600',
        'ESP-06.1',
        'governanca-tic-cobit-itil-kpis-okrs',
        'Governança de TIC, COBIT, ITIL, KPIs, OKRs e Relatórios Gerenciais',
        'Diferença entre Governança (EDM) e Gestão (PBRM), indicadores DORA, BSC/KPIs vs OKRs e painéis executivos.',
        4, 60, 1
    ),
    (
        '20000000-0000-4000-8000-000000000701',
        '10000000-0000-4000-8000-000000000001',
        '20000000-0000-4000-8000-000000000700',
        'ESP-07.1',
        'transformacao-digital-inovacao-ensino-pesquisa',
        'Transformação Digital, Governo Digital (Lei 14.129/2021) e Inovação nas IFES',
        'Governo Digital, comunidades de prática, capacitação de equipes e consultoria tecnológica para ensino, pesquisa e extensão.',
        3, 45, 1
    )
ON CONFLICT (id) DO UPDATE SET
    title = EXCLUDED.title,
    description = EXCLUDED.description,
    importance_level = EXCLUDED.importance_level,
    estimated_minutes = EXCLUDED.estimated_minutes,
    display_order = EXCLUDED.display_order;

-- 2.3 Tópicos das demais disciplinas (Legislação, Raciocínio Lógico, Português e Inglês)
INSERT INTO public.topics (id, discipline_id, parent_topic_id, code, slug, title, description, importance_level, estimated_minutes, display_order)
VALUES
    -- Legislação (Peso 2)
    (
        '20000000-0000-4000-8000-000000001001',
        '10000000-0000-4000-8000-000000000002',
        NULL, 'LEG-01', 'lei-8112-1990-regime-juridico',
        'Lei nº 8.112/1990 — Regime Jurídico dos Servidores Públicos Federais',
        'Provimento, vacância, estágio probatório, direitos, deveres, proibições e processo administrativo disciplinar (PAD).',
        5, 90, 1
    ),
    (
        '20000000-0000-4000-8000-000000001002',
        '10000000-0000-4000-8000-000000000002',
        NULL, 'LEG-02', 'lei-11091-2005-pcctae',
        'Lei nº 11.091/2005 — Plano de Carreira dos Cargos Técnico-Administrativos (PCCTAE)',
        'Níveis de classificação (A a E), níveis de capacitação, incentivo à qualificação, progressão e gestão de pessoas nas IFES.',
        5, 60, 2
    ),
    (
        '20000000-0000-4000-8000-000000001003',
        '10000000-0000-4000-8000-000000000002',
        NULL, 'LEG-03', 'etica-servico-publico-processo-adm',
        'Ética no Serviço Público (Dec. 1.171/1994) e Lei nº 9.784/1999',
        'Regras deontológicas, vedações ao servidor público, Comissões de Ética e princípios do processo administrativo federal.',
        4, 60, 3
    ),
    -- Raciocínio Lógico (Peso 2)
    (
        '20000000-0000-4000-8000-000000002001',
        '10000000-0000-4000-8000-000000000003',
        NULL, 'RLM-01', 'logica-proposicional-equivalencias-negacoes',
        'Lógica Proposicional, Tabelas-Verdade, Equivalências e Negações',
        'Conectivos lógicos, tautologia/contradição, Leis de De Morgan e equivalências da condicional (contrapositiva e disjuntiva).',
        5, 60, 1
    ),
    (
        '20000000-0000-4000-8000-000000002002',
        '10000000-0000-4000-8000-000000000003',
        NULL, 'RLM-02', 'diagramas-logicos-quantificadores-argumentacao',
        'Diagramas Lógicos, Quantificadores e Validade de Argumentos',
        'Todo, Algum, Nenhum, negação de proposições categóricas e dedução lógica.',
        4, 60, 2
    ),
    (
        '20000000-0000-4000-8000-000000002003',
        '10000000-0000-4000-8000-000000000003',
        NULL, 'RLM-03', 'analise-combinatoria-probabilidade',
        'Análise Combinatória e Probabilidade',
        'Princípio Fundamental da Contagem, permutações, arranjos, combinações e probabilidade condicional.',
        4, 60, 3
    ),
    -- Língua Portuguesa (Peso 1)
    (
        '20000000-0000-4000-8000-000000003001',
        '10000000-0000-4000-8000-000000000004',
        NULL, 'POR-01', 'interpretacao-coesao-coerencia',
        'Interpretação de Textos, Tipologia Textual, Coesão e Coerência',
        'Inferência, pressupostos, subentendidos, elementos anafóricos/catafóricos e conectores argumentativos.',
        4, 45, 1
    ),
    (
        '20000000-0000-4000-8000-000000003002',
        '10000000-0000-4000-8000-000000000004',
        NULL, 'POR-02', 'sintaxe-concordancia-regencia-crase',
        'Sintaxe, Concordância, Regência Verbal/Nominal e Crase',
        'Casos obrigatórios, facultativos e proibidos de crase; concordância com verbos impessoais e partícula "se".',
        4, 60, 2
    ),
    -- Língua Inglesa (Peso 1)
    (
        '20000000-0000-4000-8000-000000004001',
        '10000000-0000-4000-8000-000000000005',
        NULL, 'ING-01', 'leitura-ingles-tecnico-ti',
        'Compreensão de Textos Técnicos em Inglês e Vocabulário de TI',
        'Skimming, scanning, marcadores discursivos (however, although, whereas, despite) e falsos cognatos recorrentes.',
        3, 45, 1
    )
ON CONFLICT (id) DO UPDATE SET
    title = EXCLUDED.title,
    description = EXCLUDED.description,
    importance_level = EXCLUDED.importance_level,
    estimated_minutes = EXCLUDED.estimated_minutes,
    display_order = EXCLUDED.display_order;

-- ============================================================================
-- 3. RESUMOS INTERATIVOS (Markdown + Palavras-Chave + Mapa Mental + Checklist)
-- ============================================================================
INSERT INTO public.summaries (id, topic_id, title, content_markdown, keywords, mind_map_markdown, review_checklist, reading_time_minutes)
VALUES
    -- Resumo 1: IN SGD/ME nº 94/2022 (Tema de altíssima incidência no Cargo 503!)
    (
        '30000000-0000-4000-8000-000000000001',
        '20000000-0000-4000-8000-000000000401',
        'IN SGD/ME nº 94/2022 — Planejamento da Contratação de Soluções de TIC',
        $md$# IN SGD/ME nº 94/2022 — Guia Direto para Prova

A **Instrução Normativa SGD/ME nº 94/2022** regulamenta o processo de contratação de soluções de Tecnologia da Informação e Comunicação (TIC) pelos órgãos e entidades integrantes do **SISP** (Sistema de Administração dos Recursos de Tecnologia da Informação), alinhada à **Lei nº 14.133/2021** (Nova Lei de Licitações e Contratos).

---

## 1. As 3 Fases da Contratação de TIC

1. **Planejamento da Contratação (PCTIC)**: define a necessidade, estuda o mercado, mapeia riscos e consolida especificações técnicas e critérios de seleção.
2. **Seleção do Fornecedor (SFT)**: etapa externa de licitação/contratação direta conduzida pela área de licitações com apoio técnico da equipe de planejamento.
3. **Gestão do Contrato (GCT)**: execução, monitoramento de níveis mínimos de serviço (NMS/SLA), recebimento provisório/definitivo e pagamento baseado em resultados.

---

## 2. Equipe de Planejamento da Contratação (EPC)

É instituída pela autoridade competente da Área Administrativa após o recebimento do **DOD** e composta por **3 integrantes**:

| Integrante | Origem | Principal Responsabilidade |
| :--- | :--- | :--- |
| **Integrante Requisitante (IR)** | Área Requisitante da solução | Define a necessidade de negócio, requisitos negociais e resultados esperados |
| **Integrante Técnico (IT)** | Área de TIC | Especifica requisitos tecnológicos, arquitetura, segurança e avalia soluções de mercado |
| **Integrante Administrativo (IA)** | Área Administrativa | Verifica conformidade legal, estimativa orçamentária e cláusulas administrativas |

> **Atenção de Prova**: Os papéis de Integrante Requisitante e Técnico **não podem** ser acumulados pela mesma pessoa, salvo justificativa excepcional. Já o papel de **Gestor do Contrato** deve preferencialmente recair sobre servidor da área requisitante (ou conforme regimento do órgão), nunca confundindo fiscalização técnica com administrativa.

---

## 3. Artefatos Obrigatórios do Planejamento

- **DOD (Documento de Oficialização da Demanda)**: elaborado pela **Área Requisitante**. Contém a necessidade, alinhamento ao **PDTIC** (Plano Diretor de TIC), indicação do Integrante Requisitante e previsão de recursos.
- **ETP (Estudo Técnico Preliminar da Contratação)**: elaborado pelos **Integrantes Técnico e Requisitante** (com apoio administrativo). Avalia alternativas de mercado (incluindo Software Público Brasileiro e soluções já existentes na Administração), analisa TCO (Custo Total de Propriedade), parcelamento do objeto e declara a **viabilidade da contratação**.
- **Mapa de Gerenciamento de Riscos (MGR)**: documento **vivo**, atualizado ao final de cada etapa do planejamento e durante toda a gestão contratual. Traz riscos, probabilidade, impacto, ações preventivas e de contingência.
- **TR (Termo de Referência) ou Projeto Básico**: elaborado pela **EPC** a partir do ETP. Detalha o objeto, requisitos técnicos, modelo de execução (Ordens de Serviço), modelo de gestão (NMS/SLA, glosas), critérios de medição e pagamento.

---

## 4. Regras de Ouro Cobradas em Concursos (Pegadinhas Clássicas)

- **Alinhamento ao PDTIC**: Toda contratação de TIC deve estar prevista no **PDTIC** e no **PCA** (Plano de Contratações Anual).
- **Vedação à subordinação direta**: É proibido contratar mão de obra de TIC por mera alocação de postos de trabalho com subordinação direta (pessoalidade/habitualidade), devendo-se priorizar **remuneração vinculada a resultados** ou níveis de serviço (ex.: Pontos de Função, UST com catálogo auditável, assinatura SaaS).
- **Pesquisa de Preços**: Segue a IN SEGES/ME nº 65/2021 (Painel de Preços, contratações similares de outros entes públicos, tabelas oficiais e pesquisa direta com fornecedores).$md$,
        ARRAY['IN SGD/ME 94/2022', 'SISP', 'DOD', 'ETP', 'Termo de Referência', 'Mapa de Riscos', 'PDTIC', 'Lei 14.133/2021', 'Remuneração por Resultados'],
        $mm$- Contratação de TIC (IN SGD/ME 94/2022)
  - Fase 1: Planejamento da Contratação (PCTIC)
    - DOD (Área Requisitante + Alinhamento ao PDTIC)
    - Instituição da EPC (IR + IT + IA)
    - ETP (Alternativas de mercado, TCO, Viabilidade)
    - Mapa de Gerenciamento de Riscos (Atualização contínua)
    - Termo de Referência (Modelo de Execução + Modelo de Gestão + SLA/NMS)
  - Fase 2: Seleção do Fornecedor (SFT)
    - Edital + Análise Jurídica + Sessão Pública (Lei 14.133/2021)
  - Fase 3: Gestão do Contrato (GCT)
    - Reunião Inicial + Plano de Inserção
    - Ordens de Serviço / Fornecimento de Bens (OS/OFB)
    - Fiscalização (Gestor + Fiscal Técnico + Fiscal Requisitante + Fiscal Administrativo)
    - Recebimento Provisório -> Recebimento Definitivo -> Pagamento$mm$,
        '[
            {"id": "in94-1", "label": "Sei listar na ordem exata as 3 fases da IN SGD/ME nº 94/2022 (PCTIC, SFT, GCT)"},
            {"id": "in94-2", "label": "Diferencio claramente quem elabora DOD, ETP, TR e Mapa de Riscos"},
            {"id": "in94-3", "label": "Sei os 3 integrantes da Equipe de Planejamento (IR, IT, IA) e suas competências"},
            {"id": "in94-4", "label": "Lembro da exigência de alinhamento ao PDTIC e pagamento vinculado a resultados"}
        ]'::jsonb,
        12
    ),

    -- Resumo 2: Scrum, Kanban e Métricas Ágeis
    (
        '30000000-0000-4000-8000-000000000002',
        '20000000-0000-4000-8000-000000000102',
        'Scrum (Guia 2020), Kanban e Métricas de Fluxo',
        $md$# Scrum (Guia 2020), Kanban e Métricas Ágeis

## 1. Scrum — Pilares, Valores e Estrutura (Guia 2020)

O Scrum baseia-se no **Empirismo** e no **Lean Thinking**.

- **3 Pilares do Empirismo**: **Transparência**, **Inspeção** e **Adaptação**.
- **5 Valores**: Compromisso, Foco, Abertura, Respeito e Coragem.

### Responsabilidades (Scrum Team — sem subequipes ou hierarquia)
- **Product Owner (PO)**: maximiza o **valor do produto** e gerencia o Product Backlog. É **uma única pessoa** (não um comitê).
- **Scrum Master (SM)**: garante que o Scrum seja entendido e aplicado; atua como líder servidor removendo impedimentos e apoiando o time e a organização.
- **Developers**: qualquer pessoa no Scrum Team comprometida em criar qualquer aspecto de um Incremento utilizável a cada Sprint (não existe mais o termo "Development Team" desde o Guia 2020).

### Artefatos e seus Compromissos (Novidade forte em provas!)

| Artefato | Compromisso Associado |
| :--- | :--- |
| **Product Backlog** | **Meta do Produto** (*Product Goal*) |
| **Sprint Backlog** | **Meta da Sprint** (*Sprint Goal*) |
| **Incremento** | **Definição de Pronto** (*Definition of Done — DoD*) |

### Os 5 Eventos (Time-boxed para Sprints de 1 mês)
1. **Sprint** (contêiner): até 1 mês. Apenas o **PO** tem autoridade para cancelar uma Sprint se a Meta da Sprint ficar obsoleta.
2. **Sprint Planning**: máx. 8h (Responde: *Por quê? O quê? Como?*).
3. **Daily Scrum**: máx. 15 min diários, evento **dos Developers** para inspecionar progresso rumo à Meta da Sprint.
4. **Sprint Review**: máx. 4h, inspeciona o **Incremento** com stakeholders e adapta o Product Backlog.
5. **Sprint Retrospective**: máx. 3h, inspeciona o **processo/interações/ferramentas** e planeja melhorias de qualidade e eficácia.

---

## 2. Kanban e Métricas de Fluxo

O Kanban foca na **gestão visual do fluxo contínuo** (não impõe Sprints obrigatórias):
- **Práticas centrais**: Visualizar o trabalho, **Limitar o WIP** (*Work in Progress*), Gerenciar o fluxo, Tornar políticas explícitas, Implementar ciclos de feedback e Melhorar colaborativamente.
- **Lei de Little**: $\text{Lead Time Médio} = \frac{\text{WIP Médio}}{\text{Throughput Médio}}$.

### Métricas Essenciais
- **Lead Time**: tempo total desde a **solicitação do cliente** até a **entrega em produção**.
- **Cycle Time**: tempo desde o **início efetivo do trabalho** pelo time até a **conclusão** (subconjunto do Lead Time).
- **Throughput (Vazão)**: quantidade de itens concluídos por unidade de tempo.
- **CFD (Cumulative Flow Diagram)**: gráfico de áreas empilhadas que evidencia gargalos (alargamento de faixas), WIP (altura vertical) e Lead Time aproximado (largura horizontal).
- **Burndown vs. Burnup**: *Burndown* mostra trabalho restante rumo a zero; *Burnup* mostra trabalho concluído + linha de escopo total (evidencia aumento de escopo).$md$,
        ARRAY['Scrum 2020', 'Empirismo', 'Product Goal', 'Definition of Done', 'Kanban', 'WIP', 'Lead Time', 'Cycle Time', 'Throughput', 'CFD', 'Lei de Little'],
        $mm$- Métodos Ágeis e Fluxo
  - Scrum (Guia 2020)
    - 3 Pilares: Transparência, Inspeção, Adaptação
    - 3 Responsabilidades: PO (Valor), Scrum Master (Processo/Eficácia), Developers (Incremento)
    - 3 Artefatos -> Compromissos:
      - Product Backlog -> Product Goal
      - Sprint Backlog -> Sprint Goal
      - Incremento -> Definition of Done (DoD)
    - 5 Eventos: Sprint, Planning (8h), Daily (15m), Review (4h), Retro (3h)
  - Kanban
    - Fluxo contínuo + Limite de WIP
    - Lei de Little: Lead Time = WIP / Throughput
    - Lead Time (Pedido -> Entrega) vs Cycle Time (Início -> Fim)
    - CFD identifica gargalos e variação de WIP$mm$,
        '[
            {"id": "scr-1", "label": "Memorizei os 3 artefatos do Scrum 2020 e seus respectivos compromissos (Product Goal, Sprint Goal, DoD)"},
            {"id": "scr-2", "label": "Sei diferenciar Sprint Review (produto/incremento) de Sprint Retrospective (processo/pessoas)"},
            {"id": "scr-3", "label": "Sei a diferença exata entre Lead Time e Cycle Time e a fórmula da Lei de Little"},
            {"id": "scr-4", "label": "Lembro que apenas o Product Owner pode cancelar uma Sprint"}
        ]'::jsonb,
        10
    ),

    -- Resumo 3: Qualidade de Software (ISO 25010, ISO 12207, CMMI, MPS.BR)
    (
        '30000000-0000-4000-8000-000000000003',
        '20000000-0000-4000-8000-000000000302',
        'Qualidade de Software: ISO/IEC 25010, ISO/IEC 12207, CMMI e MPS.BR',
        $md$# Qualidade de Software e Normas Técnicas

## 1. ISO/IEC 25010 (SQuaRE — Qualidade de Produto de Software)

Substituiu a antiga ISO/IEC 9126 (que tinha 6 características) e estabeleceu **8 características** de qualidade de produto (no modelo clássico de 2011 amplamente cobrado em concursos):

1. **Adequação Funcional** (*Functional Suitability*): completude, correção e pertinência funcional.
2. **Eficiência de Desempenho** (*Performance Efficiency*): comportamento em relação ao tempo, utilização de recursos e capacidade.
3. **Compatibilidade** (*Compatibility*): coexistência e **interoperabilidade**.
4. **Usabilidade** (*Usability*): apreensibilidade, operabilidade, proteção contra erro, acessibilidade.
5. **Confiabilidade** (*Reliability*): maturidade, **disponibilidade**, tolerância a falhas e recuperabilidade.
6. **Segurança** (*Security*): confidencialidade, integridade, não-repúdio, responsabilização e autenticidade.
7. **Manutenibilidade** (*Maintainability*): modularidade, reusabilidade, analisabilidade, modificabilidade e testabilidade.
8. **Portabilidade** (*Portability*): adaptabilidade, instalabilidade e substituibilidade.

> **Nota de atualização**: A revisão ISO/IEC 25010:2023 incluiu **Segurança de Proteção (*Safety*)** como 9ª característica e renomeou *Usabilidade* para *Capacidade de Interação* (*Interaction Capability*) e *Portabilidade* para *Flexibilidade*. Em questões de banca tradicional, confira sempre se o enunciado menciona 8 características (2011) ou 9 (2023).

---

## 2. ISO/IEC/IEEE 12207 (Processos de Ciclo de Vida de Software)

Organiza os processos de software em **4 grupos** (versão 2017):
- **Processos de Acordo**: Aquisição e Fornecimento.
- **Processos Organizacionais Habilitadores de Projeto**: Gestão de Modelo de Ciclo de Vida, Infraestrutura, Portfólio, RH, Qualidade e Conhecimento.
- **Processos de Gestão Técnica**: Planejamento, Avaliação e Controle, Decisão, Riscos, **Configuração**, Informação, Medição e Garantia da Qualidade.
- **Processos Técnicos**: Definição de Requisitos, Arquitetura, Design, Implementação, Integração, **Verificação**, **Validação**, Transição, Operação, Manutenção e Descarte.

> **Verificação vs. Validação (Boehm)**:
> - **Verificação**: *"Estamos construindo o produto corretamente?"* (conformidade com especificações — revisões, inspeções, testes unitários).
> - **Validação**: *"Estamos construindo o produto certo?"* (atendimento às necessidades reais do usuário — homologação, UAT).

---

## 3. CMMI vs. MPS.BR (Resumo Comparativo)

- **CMMI** (5 níveis de maturidade): 1-Inicial, 2-Gerenciado, 3-Definido, 4-Gerenciado Quantitativamente, 5-Em Otimização.
- **MPS.BR** (7 níveis de maturidade — de **G** até **A**, criados pela SOFTEX para adoção gradual no Brasil):
  - **G** (Parcialmente Gerenciado) e **F** (Gerenciado) $\approx$ CMMI Nível 2
  - **E**, **D**, **C** (Definido) $\approx$ CMMI Nível 3
  - **B** (Gerenciado Quantitativamente) $\approx$ CMMI Nível 4
  - **A** (Em Otimização) $\approx$ CMMI Nível 5$md$,
        ARRAY['ISO/IEC 25010', 'SQuaRE', 'ISO/IEC 12207', 'Verificação vs Validação', 'CMMI', 'MPS.BR', 'SQA', 'Inspeção de Fagan'],
        $mm$- Qualidade de Software
  - Produto (ISO/IEC 25010 - SQuaRE)
    - 8 Características (2011): Adequação Funcional, Desempenho, Compatibilidade, Usabilidade, Confiabilidade, Segurança, Manutenibilidade, Portabilidade
  - Ciclo de Vida (ISO/IEC 12207)
    - Acordo | Organizacionais | Gestão Técnica | Técnicos
    - Verificação (Produto construído corretamente?) vs Validação (Produto certo?)
  - Melhoria de Processos
    - CMMI: Níveis 1 -> 2 -> 3 -> 4 -> 5
    - MPS.BR: Níveis G -> F -> E -> D -> C -> B -> A (7 níveis, compatível com CMMI e ISO 12207)$mm$,
        '[
            {"id": "qa-1", "label": "Consigo listar as 8 características da ISO/IEC 25010 e associar subcaracterísticas como Interoperabilidade (Compatibilidade) e Disponibilidade (Confiabilidade)"},
            {"id": "qa-2", "label": "Não confundo Verificação (conformidade com especificação) com Validação (atendimento ao usuário)"},
            {"id": "qa-3", "label": "Sei a ordem dos níveis do CMMI (1 a 5) e do MPS.BR (G a A) e sua correspondência"}
        ]'::jsonb,
        11
    ),

    -- Resumo 4: DevOps, CI/CD e Estratégias de Deploy
    (
        '30000000-0000-4000-8000-000000000004',
        '20000000-0000-4000-8000-000000000501',
        'DevOps, Pipelines CI/CD, Testes Automatizados e Estratégias de Deploy',
        $md$# DevOps, CI/CD e Implantação Confiável

## 1. Cultura DevOps (CALMS) e Métricas DORA

O framework **CALMS** resume os pilares do DevOps: **C**ultura, **A**utomação, **L**ean, **M**edição (*Measurement*) e **S**haring (Compartilhamento).

As **4 Métricas DORA** avaliam desempenho de entrega de software:
1. **Deployment Frequency** (Frequência de implantação) — *Velocidade*
2. **Lead Time for Changes** (Tempo do commit até produção) — *Velocidade*
3. **Change Failure Rate** (Taxa de falhas em mudanças) — *Estabilidade*
4. **MTTR / Failed Deployment Recovery Time** (Tempo médio de recuperação) — *Estabilidade*

---

## 2. CI vs. Continuous Delivery vs. Continuous Deployment

- **CI (Integração Contínua)**: desenvolvedores integram código com alta frequência no repositório principal, disparando **build + testes automatizados + análise estática (SAST/SonarQube)** para feedback rápido.
- **CD — Continuous Delivery (Entrega Contínua)**: o artefato passa por todos os estágios do pipeline e fica **sempre pronto para produção**, mas o disparo final do deploy em produção exige **aprovação humana/manual** (decisão de negócio).
- **CD — Continuous Deployment (Implantação Contínua)**: toda mudança que passa pelos testes automatizados vai **automaticamente para produção**, sem intervenção manual.

---

## 3. Estratégias de Implantação com Baixo Risco

| Estratégia | Como Funciona | Vantagem Principal |
| :--- | :--- | :--- |
| **Blue-Green** | Dois ambientes idênticos (Blue = atual, Green = nova versão); troca-se o roteador/load balancer | **Rollback instantâneo** voltando o tráfego para o Blue; downtime próximo de zero |
| **Canary Release** | Libera a nova versão gradualmente para uma pequena fatia de usuários (ex.: 5% -> 25% -> 100%) | Validação em produção real com **raio de impacto controlado** |
| **Rolling Update** | Substitui instâncias antigas por novas em lotes graduais | Menor custo de infraestrutura (não precisa duplicar 100% do ambiente) |
| **Feature Flags (Toggles)** | Separa *deploy* (código em produção) de *release* (funcionalidade ativa) via configuração | Permite *trunk-based development* e desligamento imediato sem redeploy |

---

## 4. Pirâmide de Testes (Mike Cohn)

- **Base (maior volume, mais rápidos e baratos)**: Testes **Unitários**.
- **Meio**: Testes de **Integração / Serviços / API**.
- **Topo (menor volume, mais lentos e frágeis)**: Testes **E2E / Interface Gráfica (UI)**.$md$,
        ARRAY['DevOps', 'CALMS', 'DORA Metrics', 'CI/CD', 'Continuous Delivery', 'Continuous Deployment', 'Blue-Green', 'Canary Release', 'Feature Flags', 'Pirâmide de Testes'],
        $mm$- DevOps & CI/CD
  - Pilares CALMS (Cultura, Automação, Lean, Medição, Sharing)
  - Métricas DORA
    - Velocidade: Deployment Frequency + Lead Time for Changes
    - Estabilidade: Change Failure Rate + MTTR
  - Pipeline
    - CI: Commit frequente + Build + Testes Unitários + Análise Estática
    - Continuous Delivery: Pronto para produção (gatilho manual)
    - Continuous Deployment: Automático até produção
  - Estratégias de Deploy
    - Blue-Green (2 ambientes, rollback instantâneo)
    - Canary (tráfego gradual 5% -> 100%)
    - Rolling Update (substituição em lotes)
    - Feature Flags (desacopla deploy de release)$mm$,
        '[
            {"id": "dev-1", "label": "Sei diferenciar Continuous Delivery (aprovação manual para prod) de Continuous Deployment (100% automático)"},
            {"id": "dev-2", "label": "Conheço as 4 métricas DORA (2 de velocidade e 2 de estabilidade)"},
            {"id": "dev-3", "label": "Sei distinguir Blue-Green, Canary Release, Rolling Update e Feature Flags"}
        ]'::jsonb,
        9
    ),

    -- Resumo 5: Lei nº 11.091/2005 (PCCTAE) - Legislação Peso 2
    (
        '30000000-0000-4000-8000-000000000005',
        '20000000-0000-4000-8000-000000001002',
        'Lei nº 11.091/2005 (PCCTAE) — Pontos Mais Cobrados em Provas de IFES',
        $md$# Lei nº 11.091/2005 — Plano de Carreira dos Cargos TAE (PCCTAE)

A **Lei nº 11.091/2005** estrutura o Plano de Carreira dos Cargos Técnico-Administrativos em Educação no âmbito das **Instituições Federais de Ensino (IFEs)** vinculadas ao MEC — exatamente a carreira do **Cargo 503 da UFMS**!

---

## 1. Estrutura da Carreira

- **5 Níveis de Classificação**: **A, B, C, D e E** (o cargo de *Analista de Tecnologia da Informação* pertence ao **Nível E** — exigência de nível superior).
- **Ambiente Organizacional**: área específica de atuação do servidor, integrada por atividades afins ou complementares, organizada a partir das necessidades institucionais.
- **Desenvolvimento na Carreira** ocorre mediante:
  1. **Progressão por Capacitação Profissional**: mudança de nível de capacitação (I a IV) no mesmo cargo e nível de classificação, após cumprimento de carga horária mínima em cursos de capacitação compatíveis com o cargo e ambiente organizacional (interstício mínimo de **18 meses**).
  2. **Progressão por Mérito Profissional**: mudança para o padrão de vencimento imediatamente subsequente, a cada **18 meses** (regra histórica da Lei 11.091/2005; atenção às atualizações normativas recentes sobre interstícios, sempre observando o texto expresso cobrado no edital), mediante resultado fixado em programa de avaliação de desempenho.

---

## 2. Incentivo à Qualificação (IQ)

- Concedido ao servidor que possuir **educação formal superior** à exigida para o cargo de que é titular (ex.: Especialização, Mestrado ou Doutorado para Nível E).
- Os percentuais diferem conforme a **relação direta** ou **relação indireta** com o ambiente organizacional de atuação do servidor.
- **Não é acumulável** com outro incentivo de mesma natureza (prevalece o de maior percentual) e **incorpora-se** aos proventos de aposentadoria e pensões.

---

## 3. Comissão Interna de Supervisão do Plano de Carreira (CIS)

- Composta por servidores integrantes do PCCTAE, com finalidade de **acompanhar, orientar, fiscalizar e avaliar** a implementação do Plano de Carreira no âmbito da respectiva IFE e propor à Comissão Nacional de Supervisão (CNS) alterações necessárias.$md$,
        ARRAY['Lei 11.091/2005', 'PCCTAE', 'Nível E', 'Progressão por Capacitação', 'Progressão por Mérito', 'Incentivo à Qualificação', 'CIS', 'Ambiente Organizacional'],
        $mm$- Lei nº 11.091/2005 (PCCTAE)
  - 5 Níveis de Classificação: A, B, C, D, E (Analista de TI = Nível E)
  - Desenvolvimento na Carreira
    - Progressão por Capacitação Profissional (Cursos + Interstício)
    - Progressão por Mérito Profissional (Avaliação de Desempenho)
  - Incentivo à Qualificação (IQ)
    - Educação formal superior à do cargo
    - Percentual varia: Relação Direta vs Indireta com Ambiente Organizacional
  - Supervisão
    - CIS (Comissão Interna na IFE) + CNS (Comissão Nacional no MEC)$mm$,
        '[
            {"id": "pcctae-1", "label": "Sei que Analista de TI pertence ao Nível de Classificação E"},
            {"id": "pcctae-2", "label": "Diferencio Progressão por Capacitação (cursos) de Progressão por Mérito (avaliação de desempenho)"},
            {"id": "pcctae-3", "label": "Sei que o Incentivo à Qualificação exige escolaridade formal superior e diferencia relação direta vs indireta"}
        ]'::jsonb,
        8
    )
ON CONFLICT (id) DO UPDATE SET
    title = EXCLUDED.title,
    content_markdown = EXCLUDED.content_markdown,
    keywords = EXCLUDED.keywords,
    mind_map_markdown = EXCLUDED.mind_map_markdown,
    review_checklist = EXCLUDED.review_checklist,
    reading_time_minutes = EXCLUDED.reading_time_minutes;

-- ============================================================================
-- 4. BANCO DE QUESTÕES INICIAL (15 questões comentadas alternativa a alternativa)
-- ============================================================================
INSERT INTO public.questions (
    id, discipline_id, topic_id, question_usage, difficulty, source, year,
    statement, options, correct_option, general_commentary, legal_or_normative_ref, tags
)
VALUES
    -- Q1 [ESP-04.1] IN SGD/ME nº 94/2022 - Equipe de Planejamento e DOD
    (
        '40000000-0000-4000-8000-000000000001',
        '10000000-0000-4000-8000-000000000001',
        '20000000-0000-4000-8000-000000000401',
        'both', 'medium', 'Autoral — Estilo FAPEC/UFMS', 2026,
        'De acordo com a Instrução Normativa SGD/ME nº 94/2022, que dispõe sobre o processo de contratação de soluções de Tecnologia da Informação e Comunicação (TIC) pelos órgãos integrantes do SISP, assinale a alternativa CORRETA sobre a fase de Planejamento da Contratação e seus artefatos.',
        '[
            {"key": "A", "text": "O Documento de Oficialização da Demanda (DOD) deve ser elaborado exclusivamente pela Área Administrativa após a conclusão do Estudo Técnico Preliminar.", "explanation": "Incorreta. O DOD é o documento inicial elaborado pela Área Requisitante da solução, ANTES da instituição da Equipe de Planejamento e da elaboração do ETP."},
            {"key": "B", "text": "A Equipe de Planejamento da Contratação é composta pelos Integrantes Requisitante, Técnico e Administrativo, sendo o ETP elaborado a partir do DOD para avaliar soluções de mercado e declarar a viabilidade da contratação.", "explanation": "Correta! Conforme a IN SGD/ME nº 94/2022, após o DOD a autoridade competente institui a Equipe de Planejamento (IR, IT e IA), e o ETP analisa alternativas disponíveis no mercado, TCO, parcelamento e viabilidade."},
            {"key": "C", "text": "O Mapa de Gerenciamento de Riscos é um artefato estático, produzido apenas na etapa de Seleção do Fornecedor, não sendo permitida sua atualização durante a Gestão do Contrato.", "explanation": "Incorreta. O Mapa de Gerenciamento de Riscos é um documento dinâmico/vivo que deve ser atualizado ao final de cada etapa do planejamento e durante toda a fase de Gestão do Contrato."},
            {"key": "D", "text": "A IN SGD/ME nº 94/2022 dispensa o alinhamento das contratações de TIC ao Plano Diretor de Tecnologia da Informação e Comunicação (PDTIC) quando o objeto for desenvolvimento de software.", "explanation": "Incorreta. Toda contratação de solução de TIC deve estar alinhada ao PDTIC vigente do órgão e prevista no Plano de Contratações Anual (PCA)."},
            {"key": "E", "text": "Para agilizar o processo, a norma recomenda que a remuneração de contratos de desenvolvimento de software seja feita prioritariamente por mera alocação de postos de trabalho com subordinação direta aos gestores do órgão.", "explanation": "Incorreta. A norma veda a contratação por mera alocação de postos com subordinação direta e determina a vinculação da remuneração a resultados ou níveis mínimos de serviço."}
        ]'::jsonb,
        'B',
        'Na IN SGD/ME nº 94/2022, memorize a sequência lógica do Planejamento: DOD (Área Requisitante) -> Instituição da EPC (IR + IT + IA) -> ETP + Mapa de Riscos -> Termo de Referência. Além disso, o pagamento deve ser vinculado a resultados e a demanda alinhada ao PDTIC.',
        'IN SGD/ME nº 94/2022, arts. 9º a 12 e 38',
        ARRAY['IN 94/2022', 'DOD', 'ETP', 'Contratos de TIC']
    ),

    -- Q2 [ESP-04.2] Lei 14.133/2021 + Fiscalização de Contratos de TIC
    (
        '40000000-0000-4000-8000-000000000002',
        '10000000-0000-4000-8000-000000000001',
        '20000000-0000-4000-8000-000000000402',
        'both', 'hard', 'Autoral — Estilo FAPEC/UFMS', 2026,
        'No âmbito da Gestão e Fiscalização de Contratos de TIC sob a égide da Lei nº 14.133/2021 e da IN SGD/ME nº 94/2022, um Analista de TI da UFMS foi designado como Fiscal Técnico de um contrato de fábrica de software. Assinale a atribuição que corresponde CORRETAMENTE ao papel do Fiscal Técnico.',
        '[
            {"key": "A", "text": "Verificar a regularidade fiscal, trabalhista e previdenciária da contratada junto ao SICAF e emitir parecer exclusivo sobre cláusulas econômico-financeiras de reajuste.", "explanation": "Incorreta. A fiscalização dos aspectos administrativos, trabalhistas, previdenciários e fiscais compete ao Fiscal Administrativo do Contrato."},
            {"key": "B", "text": "Assinar aditivos contratuais de acréscimo quantitativo e aplicar diretamente sanções de declaração de inidoneidade à empresa contratada.", "explanation": "Incorreta. Alterações contratuais e sanções (especialmente inidoneidade) são competências da autoridade superior/competente, nunca do Fiscal Técnico."},
            {"key": "C", "text": "Acompanhar e avaliar a conformidade técnica das entregas, a qualidade do código/artefatos e o cumprimento dos Níveis Mínimos de Serviço (NMS/SLA) técnicos, subsidiando o recebimento provisório.", "explanation": "Correta! O Fiscal Técnico representa a Área de TIC na fiscalização funcional/técnica, avaliando qualidade técnica, aderência aos requisitos tecnológicos e métricas de SLA/NMS, além de emitir o Termo de Recebimento Provisório (quando previsto)."},
            {"key": "D", "text": "Substituir o Gestor do Contrato na ordenação de despesas e realizar o pagamento direto das notas fiscais sem necessidade de recebimento definitivo.", "explanation": "Incorreta. A liquidação e o pagamento exigem recebimento definitivo e envolvem o Gestor do Contrato e o Ordenador de Despesas (segregação de funções)."},
            {"key": "E", "text": "Definir unilateralmente novos requisitos de negócio fora do escopo do Termo de Referência sem formalização de Ordem de Serviço.", "explanation": "Incorreta. Requisitos de negócio cabem à Área/Fiscal Requisitante e toda execução deve respeitar o escopo contratual mediante emissão formal de Ordem de Serviço (OS)."}
        ]'::jsonb,
        'C',
        'A segregação de funções na fiscalização de contratos de TIC é pilar de auditoria do TCU e da IN 94/2022: Gestor (coordenação geral), Fiscal Técnico (conformidade técnica/arquitetura/SLA), Fiscal Requisitante (aderência ao negócio/funcionalidade) e Fiscal Administrativo (obrigações fiscais, trabalhistas e administrativas).',
        'IN SGD/ME nº 94/2022, art. 29 e Lei nº 14.133/2021, art. 117',
        ARRAY['Lei 14.133/2021', 'Fiscal Técnico', 'Segregação de Funções', 'SLA']
    ),

    -- Q3 [ESP-01.2] Scrum Guia 2020 - Artefatos e Compromissos
    (
        '40000000-0000-4000-8000-000000000003',
        '10000000-0000-4000-8000-000000000001',
        '20000000-0000-4000-8000-000000000102',
        'both', 'easy', 'Autoral — Estilo FAPEC/UFMS', 2026,
        'Segundo o Guia do Scrum (versão 2020), cada um dos três artefatos oficiais possui um "compromisso" associado para garantir a transparência e o foco na entrega de valor. Assinale a associação CORRETA entre artefato e compromisso.',
        '[
            {"key": "A", "text": "Product Backlog -> Meta da Sprint; Sprint Backlog -> Definição de Pronto; Incremento -> Meta do Produto.", "explanation": "Incorreta. Todos os três compromissos estão trocados entre os artefatos."},
            {"key": "B", "text": "Product Backlog -> Meta do Produto; Sprint Backlog -> Meta da Sprint; Incremento -> Definição de Pronto (Definition of Done).", "explanation": "Correta! Essa é exatamente a correspondência introduzida no Scrum Guide 2020: Product Backlog (Product Goal), Sprint Backlog (Sprint Goal) e Increment (Definition of Done)."},
            {"key": "C", "text": "Product Backlog -> Definição de Preparado (DoR); Sprint Backlog -> Gráfico Burndown; Incremento -> Aceite do Scrum Master.", "explanation": "Incorreta. DoR e Burndown são práticas complementares, mas não são os compromissos oficiais do Guia do Scrum 2020; além disso, o Scrum Master não aprova Incrementos."},
            {"key": "D", "text": "Product Backlog -> Visão da Arquitetura; Sprint Backlog -> Velocity; Incremento -> Release Plan.", "explanation": "Incorreta. Nenhum desses termos corresponde aos três compromissos formais definidos no Scrum Guide 2020."},
            {"key": "E", "text": "Product Backlog -> Meta do Produto; Sprint Backlog -> Definição de Pronto; Incremento -> Meta da Sprint.", "explanation": "Incorreta. Inverteu os compromissos do Sprint Backlog (Meta da Sprint) e do Incremento (Definição de Pronto)."}
        ]'::jsonb,
        'B',
        'A relação Artefato -> Compromisso é um dos temas mais cobrados desde a atualização do Scrum Guide 2020: Product Backlog -> Meta do Produto; Sprint Backlog -> Meta da Sprint; Incremento -> Definição de Pronto (DoD).',
        'Scrum Guide 2020 — Seção "Artefatos do Scrum"',
        ARRAY['Scrum', 'Artefatos', 'DoD', 'Product Goal']
    ),

    -- Q4 [ESP-01.1] PMBOK & Análise de Valor Agregado (EVM)
    (
        '40000000-0000-4000-8000-000000000004',
        '10000000-0000-4000-8000-000000000001',
        '20000000-0000-4000-8000-000000000101',
        'both', 'medium', 'Autoral — Estilo FAPEC/UFMS', 2026,
        'Na gestão de um projeto de implantação de um novo sistema acadêmico na UFMS, a análise de Valor Agregado (EVM) em determinado marco apresentou os seguintes valores: Valor Planejado (PV) = R$ 200.000,00; Valor Agregado (EV) = R$ 160.000,00; Custo Real (AC) = R$ 200.000,00. Com base nos índices SPI e CPI, qual é o diagnóstico CORRETO do projeto?',
        '[
            {"key": "A", "text": "SPI = 1,25 e CPI = 0,80: o projeto está adiantado no cronograma, porém acima do orçamento.", "explanation": "Incorreta. SPI = EV / PV = 160.000 / 200.000 = 0,80 (e não 1,25). Portanto, está atrasado."},
            {"key": "B", "text": "SPI = 0,80 e CPI = 1,25: o projeto está atrasado no cronograma, porém abaixo do orçamento.", "explanation": "Incorreta. CPI = EV / AC = 160.000 / 200.000 = 0,80 (e não 1,25). Como gastou 200k para entregar 160k, está estourando o custo."},
            {"key": "C", "text": "SPI = 0,80 e CPI = 0,80: o projeto está atrasado em relação ao cronograma e com custo acima do orçado.", "explanation": "Correta! SPI = EV/PV = 160/200 = 0,80 (< 1 indica atraso) e CPI = EV/AC = 160/200 = 0,80 (< 1 indica estouro de orçamento)."},
            {"key": "D", "text": "SPI = 1,00 e CPI = 1,00: como o Custo Real é igual ao Valor Planejado, o projeto encontra-se perfeitamente dentro do prazo e do custo.", "explanation": "Incorreta. Pegadinha clássica! AC = PV apenas mostra que o dinheiro foi gasto no ritmo previsto, mas o Valor Agregado (trabalho efetivamente entregue) foi menor (160k)."},
            {"key": "E", "text": "SPI = 0,80 e CPI = 1,00: o projeto está atrasado, mas rigorosamente dentro do orçamento previsto para o trabalho realizado.", "explanation": "Incorreta. Para estar dentro do orçamento para o trabalho realizado, AC deveria ser igual a EV (R$ 160k), e não R$ 200k."}
        ]'::jsonb,
        'C',
        'No EVM (PMBOK), EV (Valor Agregado) sempre vai no numerador: SPI = EV/PV (prazo) e CPI = EV/AC (custo). Valores < 1 são desfavoráveis (atrasado / acima do custo) e valores > 1 são favoráveis (adiantado / abaixo do custo).',
        'PMI PMBOK Guide — Earned Value Management (EVM)',
        ARRAY['PMBOK', 'EVM', 'CPI', 'SPI', 'Métricas']
    ),

    -- Q5 [ESP-02.1] Ferramentas de Apoio ao Desenvolvimento e Qualidade
    (
        '40000000-0000-4000-8000-000000000005',
        '10000000-0000-4000-8000-000000000001',
        '20000000-0000-4000-8000-000000000201',
        'both', 'medium', 'Autoral — Estilo FAPEC/UFMS', 2026,
        'Ao avaliar e selecionar uma ferramenta de apoio à qualidade de software (como análise estática de código e gestão de dívida técnica) para implantação institucional em uma universidade pública, qual combinação de critérios e práticas representa a melhor abordagem de engenharia de software?',
        '[
            {"key": "A", "text": "Escolher a ferramenta exclusivamente pelo menor preço inicial de licença, dispensando Prova de Conceito (PoC) para economizar tempo da equipe.", "explanation": "Incorreta. Menor custo inicial ignora o TCO (treinamento, manutenção, integração) e a falta de PoC eleva o risco de incompatibilidade com as linguagens e pipelines da equipe."},
            {"key": "B", "text": "Implantar a ferramenta simultaneamente em 100% dos sistemas legados bloqueando imediatamente qualquer deploy que possua avisos antigos de estilo de código.", "explanation": "Incorreta. Ativar quality gates rígidos sobre todo código legado de uma vez paralisa entregas; a boa prática é adotar abordagem incremental (ex.: metodologia Clean as You Code em projeto piloto)."},
            {"key": "C", "text": "Avaliar aderência às linguagens/pilha tecnológica, integração nativa ao pipeline CI/CD, Custo Total de Propriedade (TCO), realizar Prova de Conceito (PoC) e iniciar por projeto piloto com Quality Gates progressivos.", "explanation": "Correta! Seleção estruturada considera compatibilidade técnica, integração CI/CD, TCO (incluindo opções open-source sustentáveis), validação prática via PoC e adoção gradual via piloto."},
            {"key": "D", "text": "Substituir completamente testes automatizados unitários e revisões de código por pares (Code Review), já que a análise estática detecta 100% dos defeitos lógicos e de negócio.", "explanation": "Incorreta. Análise estática (SAST/linting) encontra vulnerabilidades conhecidas, code smells e bugs sintáticos/estruturais, mas não substitui testes funcionais/unitários nem revisão humana de regra de negócio."},
            {"key": "E", "text": "Evitar ferramentas com suporte a padrões abertos ou APIs de integração, priorizando soluções proprietárias fechadas para reduzir customizações.", "explanation": "Incorreta. Soluções fechadas geram vendor lock-in e dificultam automação e integração com plataformas ALM/Git da instituição."}
        ]'::jsonb,
        'C',
        'A avaliação, seleção e implantação de ferramentas CASE/ALM/QA exige critérios objetivos (aderência técnica, TCO, interoperabilidade, suporte/comunidade), validação prática via PoC e implantação gradual (piloto + capacitação + métricas).',
        'Pressman & Maxim — Engenharia de Software / ISO/IEC 14102 (Avaliação e Seleção de Ferramentas CASE)',
        ARRAY['Ferramentas QA', 'SAST', 'PoC', 'TCO', 'Quality Gate']
    ),

    -- Q6 [ESP-03.2] Qualidade de Software - ISO/IEC 25010
    (
        '40000000-0000-4000-8000-000000000006',
        '10000000-0000-4000-8000-000000000001',
        '20000000-0000-4000-8000-000000000302',
        'both', 'medium', 'Autoral — Estilo FAPEC/UFMS', 2026,
        'Na norma ISO/IEC 25010 (modelo de qualidade de produto de software SQuaRE), a capacidade de dois ou mais sistemas trocarem informações e utilizarem mutuamente as informações trocadas corresponde à subcaracterística de Interoperabilidade, que pertence à característica:',
        '[
            {"key": "A", "text": "Portabilidade", "explanation": "Incorreta. Na antiga ISO 9126 havia confusão comum, mas na ISO 25010 Portabilidade engloba adaptabilidade, instalabilidade e substituibilidade."},
            {"key": "B", "text": "Compatibilidade", "explanation": "Correta! Na ISO/IEC 25010, a característica Compatibilidade possui exatamente duas subcaracterísticas: Coexistência e Interoperabilidade."},
            {"key": "C", "text": "Adequação Funcional", "explanation": "Incorreta. Adequação Funcional engloba completude funcional, correção funcional e pertinência funcional (na antiga ISO 9126 interoperabilidade ficava em Funcionalidade, mas migrou na 25010!)."},
            {"key": "D", "text": "Manutenibilidade", "explanation": "Incorreta. Manutenibilidade trata de modularidade, reusabilidade, analisabilidade, modificabilidade e testabilidade."},
            {"key": "E", "text": "Confiabilidade", "explanation": "Incorreta. Confiabilidade engloba maturidade, disponibilidade, tolerância a falhas e recuperabilidade."}
        ]'::jsonb,
        'B',
        'Pegadinha clássica de transição ISO 9126 -> ISO 25010: Interoperabilidade saiu de Funcionalidade e passou a compor COMPATIBILIDADE (junto com Coexistência). Já Segurança ganhou status de característica própria!',
        'ISO/IEC 25010 (SQuaRE) — Product Quality Model',
        ARRAY['ISO/IEC 25010', 'Compatibilidade', 'Interoperabilidade', 'Qualidade']
    ),

    -- Q7 [ESP-03.1] CMMI e MPS.BR
    (
        '40000000-0000-4000-8000-000000000007',
        '10000000-0000-4000-8000-000000000001',
        '20000000-0000-4000-8000-000000000301',
        'both', 'medium', 'Autoral — Estilo FAPEC/UFMS', 2026,
        'A respeito dos modelos de melhoria de processos de software CMMI e MPS.BR (MR-MPS-SW), assinale a alternativa CORRETA.',
        '[
            {"key": "A", "text": "O MPS.BR possui 5 níveis de maturidade (de A até E), sendo o nível A o menos maduro e o nível E o mais maduro.", "explanation": "Incorreta. O MPS.BR possui 7 níveis de maturidade em ordem alfabética inversa: G (menor maturidade) até A (maior maturidade)."},
            {"key": "B", "text": "No CMMI, o Nível de Maturidade 3 (Definido) caracteriza-se pela gestão quantitativa e controle estatístico de subProcessos críticos.", "explanation": "Incorreta. Controle estatístico e gestão quantitativa caracterizam o Nível 4 (Gerenciado Quantitativamente). O Nível 3 foca na padronização organizacional dos processos."},
            {"key": "C", "text": "O MPS.BR estabelece 7 níveis de maturidade (de G até A), concebidos para permitir uma implementação mais gradual e acessível, mantendo compatibilidade com o CMMI e com as normas ISO/IEC 12207 e 33000.", "explanation": "Correta! O modelo brasileiro MPS.BR (coordenado pela SOFTEX) adota 7 degraus (G, F, E, D, C, B, A) para reduzir o esforço entre níveis iniciais e preservar plena compatibilidade internacional."},
            {"key": "D", "text": "No CMMI, é permitido que uma organização conquiste o Nível de Maturidade 5 diretamente sem satisfazer as práticas dos níveis 2, 3 e 4.", "explanation": "Incorreta. Os níveis de maturidade são cumulativos e evolutivos: atingir um nível superior exige satisfazer todos os níveis anteriores."},
            {"key": "E", "text": "As revisões técnicas formais e auditorias de Garantia da Qualidade (PPQA/GQA) são exigidas apenas no nível máximo de otimização em ambos os modelos.", "explanation": "Incorreta. Garantia da Qualidade de Processo e Produto (PPQA no CMMI; GQA no MPS.BR) já aparece nos níveis iniciais (Nível 2 do CMMI e Nível F do MPS.BR)."}
        ]'::jsonb,
        'C',
        'Memorize: CMMI tem 5 níveis (1-Inicial, 2-Gerenciado, 3-Definido, 4-Gerenciado Quantitativamente, 5-Em Otimização). MPS.BR tem 7 níveis (G -> F -> E -> D -> C -> B -> A), sendo G o inicial gerenciado e A o de otimização.',
        'CMMI Institute / SOFTEX Guia Geral MPS de Software',
        ARRAY['CMMI', 'MPS.BR', 'Maturidade', 'Melhoria de Processos']
    ),

    -- Q8 [ESP-05.1] DevOps, CI/CD e Estratégias de Deploy
    (
        '40000000-0000-4000-8000-000000000008',
        '10000000-0000-4000-8000-000000000001',
        '20000000-0000-4000-8000-000000000501',
        'both', 'easy', 'Autoral — Estilo FAPEC/UFMS', 2026,
        'Uma equipe de TI da UFMS precisa implantar uma nova versão do Portal do Aluno em horário comercial, exigindo tempo de indisponibilidade praticamente nulo e capacidade de reversão (rollback) imediata caso surja erro crítico após a virada. Qual estratégia de implantação atende mais diretamente a esse requisito mantendo dois ambientes idênticos em paralelo?',
        '[
            {"key": "A", "text": "Recreate Deployment (Parada Total e Recriação)", "explanation": "Incorreta. O Recreate derruba completamente a versão antiga antes de subir a nova, gerando downtime explícito."},
            {"key": "B", "text": "Blue-Green Deployment", "explanation": "Correta! O Blue-Green mantém dois ambientes idênticos de produção (Blue com a versão atual e Green com a nova); validado o Green, o roteador/load balancer alterna o tráfego instantaneamente, permitindo rollback imediato para o Blue."},
            {"key": "C", "text": "Waterfall Big Bang Release", "explanation": "Incorreta. Big Bang é um modelo de entrega monolítica de alto risco, sem o mecanismo de ambientes espelhados para rollback instantâneo."},
            {"key": "D", "text": "Shadow Testing sem migração de tráfego", "explanation": "Incorreta. Shadow Testing (Dark Launch) apenas espelha requisições para teste silencioso, não promove a virada efetiva para os usuários."},
            {"key": "E", "text": "Deploy Manual via FTP direto no servidor único de produção", "explanation": "Incorreta. É uma antiprática que viola princípios DevOps de automação, rastreabilidade e imutabilidade, além de gerar alto risco de indisponibilidade."}
        ]'::jsonb,
        'B',
        'Blue-Green = dois ambientes idênticos, virada instantânea no roteador e rollback imediato (custo maior de infra). Canary = liberação gradual por fatia de tráfego (ex.: 5% -> 25% -> 100%).',
        'DevOps Handbook — Humble, Kim, Debois & Willis',
        ARRAY['DevOps', 'Blue-Green', 'Deploy', 'CI/CD']
    ),

    -- Q9 [ESP-06.1] Governança de TIC, KPIs e OKRs
    (
        '40000000-0000-4000-8000-000000000009',
        '10000000-0000-4000-8000-000000000001',
        '20000000-0000-4000-8000-000000000601',
        'both', 'medium', 'Autoral — Estilo FAPEC/UFMS', 2026,
        'No contexto de Governança de TIC e indicadores gerenciais (COBIT 2019, KPIs e OKRs), assinale a alternativa CORRETA.',
        '[
            {"key": "A", "text": "No COBIT 2019, não há distinção entre Governança e Gestão, pois ambas executam diretamente as atividades operacionais de desenvolvimento e suporte.", "explanation": "Incorreta. O COBIT 2019 separa claramente Governança (domínio EDM: Avaliar, Dirigir e Monitorar) de Gestão (domínios APO, BAI, DSS e MEA: Planejar, Construir, Executar e Monitorar)."},
            {"key": "B", "text": "OKRs (Objectives and Key Results) substituem completamente os KPIs operacionais, tornando desnecessário monitorar disponibilidade de sistemas ou SLA de chamados.", "explanation": "Incorreta. KPIs e OKRs são complementares: KPIs monitoram a saúde contínua de processos/serviços (BAU), enquanto OKRs impulsionam mudanças estratégicas e metas ambiciosas."},
            {"key": "C", "text": "Enquanto os KPIs monitoram continuamente o desempenho e a saúde de processos e serviços em operação, os OKRs alinham equipes em torno de Objetivos qualitativos inspiradores acompanhados por Resultados-Chave mensuráveis e com prazo definido.", "explanation": "Correta! Essa é a distinção clássica adotada em governança e gestão estratégica moderna: KPIs = saúde contínua/estabilidade; OKRs = direcionamento estratégico com Objetivo qualitativo + Key Results quantitativos."},
            {"key": "D", "text": "Um Key Result (KR) bem formulado deve ser uma lista extensa de tarefas operacionais sem métrica quantitativa associada.", "explanation": "Incorreta. Key Results devem medir RESULTADOS/IMPACTO mensuráveis (ex.: reduzir tempo médio de atendimento de 48h para 12h), e não meras listas de tarefas (outputs)."},
            {"key": "E", "text": "O domínio EDM (Avaliar, Dirigir e Monitorar) do COBIT 2019 é de responsabilidade exclusiva das equipes técnicas de infraestrutura e banco de dados.", "explanation": "Incorreta. O domínio EDM representa a Governança de TIC, sob responsabilidade da alta administração / conselho diretor."}
        ]'::jsonb,
        'C',
        'Guarde o par: Governança (EDM — alta direção: Avaliar, Dirigir, Monitorar) vs Gestão (PBRM — diretoria executiva/TI: Planejar, Construir, Executar, Monitorar). E KPIs (saúde contínua) complementam OKRs (objetivos estratégicos + resultados-chave mensuráveis).',
        'ISACA COBIT 2019 Framework / John Doerr (Measure What Matters)',
        ARRAY['Governança de TIC', 'COBIT 2019', 'KPIs', 'OKRs']
    ),

    -- Q10 [ESP-07.1] Transformação Digital e Governo Digital (Lei 14.129/2021)
    (
        '40000000-0000-4000-8000-000000000010',
        '10000000-0000-4000-8000-000000000001',
        '20000000-0000-4000-8000-000000000701',
        'both', 'easy', 'Autoral — Estilo FAPEC/UFMS', 2026,
        'Na atuação de consultoria tecnológica e transformação digital em uma Instituição Federal de Ensino Superior (IFES), conforme os princípios do Governo Digital (Lei nº 14.129/2021), assinale a prática ALINHADA à transformação digital centrada no cidadão/usuário.',
        '[
            {"key": "A", "text": "Exigir que o estudante entregue cópias físicas autenticadas de documentos que já constam nas bases de dados oficiais da própria Administração Pública Federal.", "explanation": "Incorreta. Contraria o princípio da interoperabilidade e da eliminação de exigência de dados já disponíveis em bases governamentais (princípio Once-Only)."},
            {"key": "B", "text": "Digitalizar formulários em PDF para impressão e protocolo presencial sem redesenhar o processo nem oferecer acompanhamento eletrônico.", "explanation": "Incorreta. Apenas transformar papel em PDF para imprimir não é transformação digital; é digitalização superficial que mantém a burocracia."},
            {"key": "C", "text": "Redesenhar serviços acadêmicos e administrativos com foco na experiência do usuário, interoperabilidade de dados, autosserviço digital, linguagem simples e proteção de dados pessoais (LGPD).", "explanation": "Correta! A Lei nº 14.129/2021 prevê desburocratização, autosserviço digital, linguagem clara, interoperabilidade de sistemas, dados abertos e conformidade com a LGPD."},
            {"key": "D", "text": "Concentrar todo o conhecimento técnico em uma única equipe sem promover capacitação ou comunidades de prática com servidores de ensino, pesquisa e extensão.", "explanation": "Incorreta. A disseminação de boas práticas, capacitação contínua e cultura colaborativa são atribuições diretas do Analista de TI (Cargo 503)."},
            {"key": "E", "text": "Restringir o acesso a serviços digitais apenas a navegadores proprietários específicos, ignorando requisitos de acessibilidade digital (eMAG/WCAG).", "explanation": "Incorreta. A acessibilidade digital e o uso de padrões abertos são diretrizes obrigatórias do Governo Digital."}
        ]'::jsonb,
        'C',
        'Transformação digital no setor público não é apenas "trocar papel por PDF": envolve redesenho de processos centrado no usuário, interoperabilidade, autosserviço, linguagem simples, acessibilidade (eMAG/WCAG) e conformidade com a LGPD.',
        'Lei nº 14.129/2021 (Lei do Governo Digital), art. 3º',
        ARRAY['Transformação Digital', 'Lei 14.129/2021', 'Governo Digital', 'IFES']
    ),

    -- Q11 [LEG-02] Lei nº 11.091/2005 (PCCTAE)
    (
        '40000000-0000-4000-8000-000000000011',
        '10000000-0000-4000-8000-000000000002',
        '20000000-0000-4000-8000-000000001002',
        'both', 'medium', 'Autoral — Estilo FAPEC/UFMS', 2026,
        'Com base na Lei nº 11.091/2005, que dispõe sobre a estruturação do Plano de Carreira dos Cargos Técnico-Administrativos em Educação (PCCTAE) no âmbito das Instituições Federais de Ensino vinculadas ao MEC, assinale a alternativa CORRETA.',
        '[
            {"key": "A", "text": "O cargo de Analista de Tecnologia da Informação, por exigir nível superior, integra o Nível de Classificação A do PCCTAE.", "explanation": "Incorreta. Os níveis de classificação vão de A (menor escolaridade) até E (nível superior). Analista de TI pertence ao Nível E."},
            {"key": "B", "text": "O Incentivo à Qualificação é concedido ao servidor que possui educação formal superior à exigida para o cargo de que é titular, com percentuais diferenciados conforme a relação direta ou indireta com o ambiente organizacional.", "explanation": "Correta! Nos termos dos arts. 11 e 12 da Lei nº 11.091/2005, o Incentivo à Qualificação premia educação formal superior à exigida no ingresso, variando segundo a relação direta ou indireta com o ambiente organizacional."},
            {"key": "C", "text": "A Progressão por Mérito Profissional ocorre automaticamente pela simples entrega de certificados de cursos de capacitação, independentemente de avaliação de desempenho.", "explanation": "Incorreta. A entrega de cursos de capacitação refere-se à Progressão por Capacitação Profissional; a Progressão por Mérito Profissional depende do resultado em programa de avaliação de desempenho."},
            {"key": "D", "text": "Os percentuais do Incentivo à Qualificação são cumuláveis entre si, permitindo somar simultaneamente os percentuais de especialização, mestrado e doutorado.", "explanation": "Incorreta. Os percentuais de Incentivo à Qualificação NÃO são acumuláveis, prevalecendo o de maior valor."},
            {"key": "E", "text": "A Comissão Interna de Supervisão do Plano de Carreira (CIS) é composta exclusivamente por representantes externos do Ministério da Gestão.", "explanation": "Incorreta. A CIS é composta por servidores integrantes do próprio PCCTAE da respectiva Instituição Federal de Ensino."}
        ]'::jsonb,
        'B',
        'A Lei nº 11.091/2005 é presença garantida em concursos TAE de universidades federais! Fique atento à tríade: Níveis A-E (Superior = E), Capacitação vs Mérito, e regras do Incentivo à Qualificação (não cumulável, relação direta vs indireta).',
        'Lei nº 11.091/2005, arts. 10, 11, 12 e 22',
        ARRAY['Lei 11.091/2005', 'PCCTAE', 'Incentivo à Qualificação']
    ),

    -- Q12 [LEG-01] Lei nº 8.112/1990
    (
        '40000000-0000-4000-8000-000000000012',
        '10000000-0000-4000-8000-000000000002',
        '20000000-0000-4000-8000-000000001001',
        'both', 'easy', 'Autoral — Estilo FAPEC/UFMS', 2026,
        'Nos termos da Lei nº 8.112/1990 (Regime Jurídico dos Servidores Públicos Civis da União), quanto aos prazos de posse e entrada em exercício após a nomeação em cargo efetivo na UFMS, assinale a alternativa CORRETA.',
        '[
            {"key": "A", "text": "A posse ocorrerá no prazo de 15 dias contados da publicação do ato de provimento, e o exercício em 30 dias contados da posse.", "explanation": "Incorreta. Os prazos foram invertidos! São 30 dias para posse e 15 dias para entrar em exercício."},
            {"key": "B", "text": "A posse ocorrerá no prazo de 30 dias contados da publicação do ato de provimento, e o servidor empossado terá o prazo de 15 dias para entrar em exercício, contados da data da posse.", "explanation": "Correta! Conforme art. 13, § 1º (30 dias para posse) e art. 15, § 1º (15 dias para entrar em exercício) da Lei nº 8.112/1990."},
            {"key": "C", "text": "Tanto a posse quanto a entrada em exercício possuem prazo único e improrrogável de 10 dias úteis.", "explanation": "Incorreta. Os prazos legais são contados em dias corridos: 30 dias para posse e 15 dias para exercício."},
            {"key": "D", "text": "Caso o servidor empossado não entre em exercício no prazo legal, o ato de nomeação será tornado sem efeito.", "explanation": "Incorreta. Pegadinha famosa! Se não tomar POSSE -> nomeação tornada sem efeito. Se tomar posse e não entrar em EXERCÍCIO -> servidor será EXONERADO de ofício."},
            {"key": "E", "text": "A posse em cargo público efetivo não admite procuração específica em nenhuma hipótese.", "explanation": "Incorreta. A posse poderá dar-se mediante procuração específica (art. 13, § 3º da Lei nº 8.112/1990)."}
        ]'::jsonb,
        'B',
        'Regra de ouro da Lei 8.112/90: Nomeação -> 30 dias para Posse (não tomou = torna sem efeito) -> 15 dias para Exercício (não entrou = exoneração de ofício).',
        'Lei nº 8.112/1990, arts. 13 e 15',
        ARRAY['Lei 8.112/1990', 'Posse', 'Exercício', 'Provimento']
    ),

    -- Q13 [RLM-01] Lógica Proposicional - Equivalência da Condicional
    (
        '40000000-0000-4000-8000-000000000013',
        '10000000-0000-4000-8000-000000000003',
        '20000000-0000-4000-8000-000000002001',
        'both', 'easy', 'Autoral — Estilo FAPEC/UFMS', 2026,
        'Considere a proposição lógica: "Se o pipeline de CI/CD passa em todos os testes, então a versão é liberada para homologação." Uma proposição logicamente EQUIVALENTE à afirmação dada é:',
        '[
            {"key": "A", "text": "Se a versão é liberada para homologação, então o pipeline de CI/CD passa em todos os testes.", "explanation": "Incorreta. Essa é a recíproca (Q -> P), que NÃO é logicamente equivalente a P -> Q."},
            {"key": "B", "text": "Se o pipeline de CI/CD não passa em todos os testes, então a versão não é liberada para homologação.", "explanation": "Incorreta. Essa é a inversa (~P -> ~Q), que também NÃO é equivalente a P -> Q."},
            {"key": "C", "text": "O pipeline de CI/CD passa em todos os testes e a versão não é liberada para homologação.", "explanation": "Incorreta. P ∧ ~Q é a NEGAÇÃO da condicional, e não sua equivalência!"},
            {"key": "D", "text": "Se a versão não é liberada para homologação, então o pipeline de CI/CD não passa em todos os testes.", "explanation": "Correta! Trata-se da CONTRAPOSITIVA (~Q -> ~P), sempre logicamente equivalente à condicional original (P -> Q)."},
            {"key": "E", "text": "O pipeline de CI/CD passa em todos os testes ou a versão é liberada para homologação.", "explanation": "Incorreta. A equivalência disjuntiva correta exige negar a primeira parte: ~P ∨ Q (\"não passa OU é liberada\")."}
        ]'::jsonb,
        'D',
        'As duas equivalências clássicas da condicional (P -> Q) são: (1) Contrapositiva: ~Q -> ~P (inverte e nega ambos) e (2) Regra do NEYMAR: ~P ∨ Q (nega a primeira, troca "se...então" por "ou" e mantém a segunda).',
        'Lógica Proposicional — Equivalências Fundamentais',
        ARRAY['Lógica Proposicional', 'Equivalência', 'Contrapositiva']
    ),

    -- Q14 [POR-02] Língua Portuguesa - Crase e Regência
    (
        '40000000-0000-4000-8000-000000000014',
        '10000000-0000-4000-8000-000000000004',
        '20000000-0000-4000-8000-000000003002',
        'both', 'medium', 'Autoral — Estilo FAPEC/UFMS', 2026,
        'Assinale a alternativa em que o emprego do sinal indicativo de crase está INTEGRALMENTE de acordo com a norma-padrão da Língua Portuguesa.',
        '[
            {"key": "A", "text": "A comissão técnica enviou o parecer à todos os diretores de unidade.", "explanation": "Incorreta. Não ocorre crase antes de pronomes indefinidos masculinos (\"todos\") nem de \"a\" singular antes de palavra no plural."},
            {"key": "B", "text": "O sistema passará à operar em nuvem a partir do próximo semestre.", "explanation": "Incorreta. Nunca se emprega crase antes de verbo no infinitivo (\"operar\")."},
            {"key": "C", "text": "A entrega do Termo de Referência obedeceu rigorosamente à norma publicada pela Secretaria.", "explanation": "Correta! O verbo \"obedecer\" é transitivo indireto (exige preposição \"a\") e o substantivo feminino \"norma\" admite artigo definido \"a\": a + a = à."},
            {"key": "D", "text": "Ficamos frente à frente com o comitê avaliador durante a auditoria.", "explanation": "Incorreta. Não se usa crase em expressões formadas por palavras repetidas (\"frente a frente\", \"dia a dia\")."},
            {"key": "E", "text": "O edital refere-se àquela cláusula que diz respeito à cada integrante da equipe.", "explanation": "Incorreta. Embora \"àquela\" esteja correto (refere-se a + aquela), \"à cada\" está errado, pois não ocorre crase antes do pronome indefinido \"cada\"."}
        ]'::jsonb,
        'C',
        'Regra prática para crase: verifique se o termo regente exige preposição "a" E se o termo regido aceita artigo feminino "a". Lembre das proibições absolutas: antes de verbo, palavra masculina, palavras repetidas e pronomes indefinidos (cada, todo, qualquer).',
        'Gramática Normativa — Regência e Crase',
        ARRAY['Crase', 'Regência', 'Português']
    ),

    -- Q15 [ING-01] Língua Inglesa - Leitura Técnica em TI
    (
        '40000000-0000-4000-8000-000000000015',
        '10000000-0000-4000-8000-000000000005',
        '20000000-0000-4000-8000-000000004001',
        'both', 'easy', 'Autoral — Estilo FAPEC/UFMS', 2026,
        $stmt$Read the excerpt below:

*"Although automated testing requires an upfront investment in tooling and training, it significantly reduces regression defects and accelerates release cycles over time."*

In the context of the sentence, the conjunction **"Although"** introduces an idea of:$stmt$,
        '[
            {"key": "A", "text": "Cause and consequence, indicating that upfront investment happens because defects were reduced.", "explanation": "Incorreta. Relação de causa seria expressa por conectivos como \"because\", \"since\" ou \"as\"."},
            {"key": "B", "text": "Concession/contrast, contrasting the initial investment required with the long-term benefits of automated testing.", "explanation": "Correta! \"Although\" equivale a \"embora/apesar de que\" e introduz uma concessão/contraste entre o custo inicial (upfront investment) e os ganhos ao longo do tempo."},
            {"key": "C", "text": "Addition, merely listing two unrelated characteristics of software maintenance.", "explanation": "Incorreta. Adição seria marcada por conectivos como \"moreover\", \"furthermore\" ou \"besides\"."},
            {"key": "D", "text": "Condition, establishing that automated testing only works if training is avoided.", "explanation": "Incorreta. Condição seria indicada por \"if\", \"unless\" ou \"provided that\"."},
            {"key": "E", "text": "Purpose, explaining the final objective of removing automated testing from the pipeline.", "explanation": "Incorreta. Finalidade seria indicada por \"in order to\" ou \"so that\"."}
        ]'::jsonb,
        'B',
        'Conectivos de concessão/contraste são o tópico nº 1 de provas de Inglês técnico em concursos: Although, Even though, Though, Despite, In spite of, Whereas, However e Nevertheless.',
        'English Reading Comprehension — Discourse Markers',
        ARRAY['Inglês Técnico', 'Conectivos', 'Although', 'Reading']
    )
ON CONFLICT (id) DO UPDATE SET
    statement = EXCLUDED.statement,
    options = EXCLUDED.options,
    correct_option = EXCLUDED.correct_option,
    general_commentary = EXCLUDED.general_commentary,
    legal_or_normative_ref = EXCLUDED.legal_or_normative_ref,
    tags = EXCLUDED.tags;
