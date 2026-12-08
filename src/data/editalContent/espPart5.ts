import type { EditalContentMap } from '../../types/editalContent';

export const ESP_PART5_CONTENT: EditalContentMap = {
  'esp-07-1': {
    itemId: 'esp-07-1',
    readingTimeMinutes: 12,
    keywords: [
      'MR-MPS-SW:2012',
      'Nível F (Gerenciado)',
      'SOFTEX',
      'Processos AQU, GCO, GPP, GQA, MED',
      'GPR e GRE',
      'Atributos AP 1.1, AP 2.1, AP 2.2',
      'MA-MPS',
    ],
    theoryMarkdown: `# MPS.BR — Guia de Implementação Nível F do MR-MPS-SW:2012

O **MPS.BR** (Melhoria de Processo do Software Brasileiro), coordenado pela **SOFTEX**, define o Modelo de Referência para Melhoria de Processo de Software (**MR-MPS-SW**). Criado para ser acessível especialmente às pequenas e médias organizações brasileiras — sem perder rigor internacional —, é compatível com as normas **ISO/IEC 12207** (ciclo de vida de software), **ISO/IEC 15504** (atual família **ISO/IEC 33000**, avaliação de processos) e com o **CMMI-DEV**.

## Estrutura de Níveis de Maturidade (Acumulativos)

O MR-MPS-SW:2012 possui **7 níveis de maturidade**, em escala crescente de **G** (menor) até **A** (maior): **G** (Parcialmente Gerenciado), **F** (Gerenciado), **E** (Parcialmente Definido), **D** (Largamente Definido), **C** (Definido), **B** (Gerenciado Quantitativamente) e **A** (Em Otimização). Os níveis são **acumulativos**: para alcançar o **Nível F**, a organização precisa atender integralmente aos processos e resultados do **Nível G** somados aos do **Nível F**. Na equivalência aproximada com o mercado, os níveis **G + F** correspondem ao **Nível 2 (Gerenciado) do CMMI-DEV**.

## Processos e Atributos de Processo do Nível F (Guia de Implementação — Parte 2)

Enquanto o **Nível G** contém 2 processos (**GPR** e **GRE**), o **Nível F** acrescenta **5 novos processos**, totalizando **7 processos** exigidos nesse patamar.

| Sigla | Processo | Origem | Propósito Essencial no MR-MPS-SW:2012 |
| --- | --- | --- | --- |
| **GPR** | Gerência de Projetos | Herdado do Nível G | Estabelecer e manter planos que definem atividades, recursos e responsabilidades, além de monitorar o progresso. |
| **GRE** | Gerência de Requisitos | Herdado do Nível G | Gerenciar requisitos do produto e componentes, assegurando alinhamento entre requisitos, planos e produtos de trabalho. |
| **AQU** | Aquisição | Novo no Nível F | Gerenciar a aquisição de produtos/serviços junto a fornecedores que satisfaçam às necessidades expressas pelo adquirente. |
| **GCO** | Gerência de Configuração | Novo no Nível F | Estabelecer e manter a integridade de todos os produtos de trabalho (itens, *baselines*, mudanças e auditorias). |
| **GPP** | Gerência de Portfólio de Projetos | Novo no Nível F | Iniciar e manter projetos necessários, suficientes e sustentáveis, alinhados aos objetivos estratégicos (diferencial de 2012). |
| **GQA** | Garantia da Qualidade | Novo no Nível F | Assegurar objetivamente que produtos de trabalho e processos estejam em conformidade com planos e padrões estabelecidos. |
| **MED** | Medição | Novo no Nível F | Coletar, armazenar, analisar e relatar dados relativos a produtos e processos para apoiar objetivos organizacionais. |

## Capacidade de Processo e Avaliação Oficial

A dimensão de capacidade é verificada por meio dos **Atributos de Processo (AP)**. No **Nível G**, exigem-se apenas **AP 1.1** (*o processo é executado*) e **AP 2.1** (*o processo é gerenciado*). Já no **Nível F**, os 7 processos devem satisfazer **três atributos**:
- **AP 1.1**: O processo é executado (atinge seu propósito).
- **AP 2.1**: O processo é gerenciado (planejado, monitorado e ajustado).
- **AP 2.2**: Os **produtos de trabalho** do processo são gerenciados (identificados, documentados, controlados e revisados).

Na prática de uma unidade de TI pública como a AGETIC/UFMS, atingir o Nível F significa não apenas planejar projetos e controlar mudanças de requisitos (G), mas também versionar artefatos sob linha de base (**GCO**), auditar aderência (**GQA**), acompanhar indicadores (**MED**), gerir contratos de software (**AQU**) e selecionar iniciativas alinhadas ao PDTIC (**GPP**). A avaliação oficial segue o método **MA-MPS**.

> **Atenção de Prova (FAPEC):** Não confunda **GRE** (Gerência de Requisitos — Nível G, herdado pelo F) com **DRE** (Desenvolvimento de Requisitos — Nível D). Além disso, lembre-se de que **GPP (Gerência de Portfólio de Projetos)** está no **Nível F** no MR-MPS-SW:2012 — pegadinha frequente quando a banca compara com o CMMI-DEV, que não traz portfólio no Nível 2!`,
    review: {
      summaryBullets: [
        '**7 níveis acumulativos:** G → F → E → D → C → B → A; o Nível F (Gerenciado) engloba G + F (7 processos ao todo).',
        '**Processos do Nível G (herdados):** GPR (Gerência de Projetos) e GRE (Gerência de Requisitos).',
        '**5 processos adicionados no Nível F (2012):** AQU, GCO, GPP, GQA e MED (destaque para GPP, diferencial do MR-MPS-SW:2012).',
        '**Atributos de Processo no Nível F:** AP 1.1 (executado), AP 2.1 (gerenciado) e AP 2.2 (produtos de trabalho gerenciados).',
        '**Conformidade e avaliação:** coordenado pela SOFTEX; compatível com ISO/IEC 12207, 15504 (33000) e CMMI-DEV (G+F ≈ Nível 2); avaliado pelo método MA-MPS.',
      ],
      mindMapMarkdown: `- MR-MPS-SW:2012 (SOFTEX)
  - Bases Normativas e Avaliação
    - ISO/IEC 12207 (ciclo de vida)
    - ISO/IEC 15504 / 33000 (avaliação)
    - CMMI-DEV (G + F ≈ Nível 2)
    - Método MA-MPS e Guia de Implementação Parte 2 (Nível F)
  - Nível F — Gerenciado (7 processos acumulados)
    - Herdados do Nível G
      - GPR (Gerência de Projetos)
      - GRE (Gerência de Requisitos)
    - Novos no Nível F
      - AQU (Aquisição)
      - GCO (Gerência de Configuração)
      - GPP (Gerência de Portfólio de Projetos)
      - GQA (Garantia da Qualidade)
      - MED (Medição)
  - Capacidade (Atributos de Processo)
    - AP 1.1 — Processo executado
    - AP 2.1 — Processo gerenciado
    - AP 2.2 — Produtos de trabalho gerenciados`,
      examTraps: [
        'Trocar GRE (Gerência de Requisitos, Nível G/F) por DRE (Desenvolvimento de Requisitos, que pertence ao Nível D).',
        'Esquecer ou realocar o processo GPP (Gerência de Portfólio de Projetos), que no MR-MPS-SW:2012 pertence explicitamente ao Nível F.',
        'Afirmar que o Nível F exige apenas AP 1.1 e AP 2.1 (esses são os do Nível G; o Nível F adiciona o AP 2.2).',
        'Inverter a escala do MPS.BR: G é o nível inicial (menor maturidade) e A é o mais alto (Em Otimização), ao contrário de notas escolares onde A pode ser confundido com 1.',
      ],
      checklist: [
        {
          id: 'esp-07-1-c1',
          label: 'Sei listar os 7 processos do Nível F do MR-MPS-SW:2012 (2 do G + 5 do F) e o propósito de cada um.',
        },
        {
          id: 'esp-07-1-c2',
          label: 'Distingo com segurança os atributos de processo do Nível G (AP 1.1, AP 2.1) e do Nível F (+ AP 2.2).',
        },
        {
          id: 'esp-07-1-c3',
          label: 'Não confundo GRE (Nível G) com DRE (Nível D), nem GQA com testes unitários.',
        },
        {
          id: 'esp-07-1-c4',
          label: 'Conheço a equivalência G+F ≈ CMMI-DEV Nível 2 e o método oficial de avaliação MA-MPS.',
        },
      ],
      flashcards: [
        {
          id: 'esp-07-1-f1',
          front: 'Quais são os 5 novos processos introduzidos no Nível F do MR-MPS-SW:2012?',
          back: 'AQU (Aquisição), GCO (Gerência de Configuração), GPP (Gerência de Portfólio de Projetos), GQA (Garantia da Qualidade) e MED (Medição).',
        },
        {
          id: 'esp-07-1-f2',
          front: 'Qual atributo de processo (AP) diferencia a capacidade exigida no Nível F em relação ao Nível G?',
          back: 'O AP 2.2 — "Os produtos de trabalho do processo são gerenciados" (somado ao AP 1.1 e ao AP 2.1 já exigidos no Nível G).',
        },
        {
          id: 'esp-07-1-f3',
          front: 'Qual é a diferença entre GRE e DRE no MR-MPS-SW:2012?',
          back: 'GRE (Gerência de Requisitos) é do Nível G (herdado no F) e controla mudanças e rastreabilidade; DRE (Desenvolvimento de Requisitos) é do Nível D e trata da elicitação, análise e validação de requisitos.',
        },
        {
          id: 'esp-07-1-f4',
          front: 'Qual guia trata do Nível F e qual é o método oficial de avaliação do MPS.BR?',
          back: 'Guia de Implementação — Parte 2 (Nível F do MR-MPS-SW:2012) e método de avaliação MA-MPS, ambos mantidos pela SOFTEX.',
        },
      ],
    },
    questions: [
      {
        id: 'esp-07-1-q1',
        difficulty: 'easy',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'A diretoria de tecnologia de uma universidade federal decidiu adotar o MR-MPS-SW:2012 com meta de certificação no Nível F (Gerenciado). Além dos processos herdados do Nível G (GPR e GRE), qual conjunto apresenta exclusivamente os cinco novos processos introduzidos no Nível F?',
        options: [
          {
            key: 'A',
            text: 'AQU, GCO, DRE, GQA e MED.',
            explanation:
              'Incorreta. DRE (Desenvolvimento de Requisitos) pertence ao Nível D do MR-MPS-SW:2012, e não ao Nível F; faltou GPP.',
          },
          {
            key: 'B',
            text: 'AQU, GCO, GPP, GQA e MED.',
            explanation:
              'Correta! No MR-MPS-SW:2012, o Nível F acrescenta exatamente Aquisição (AQU), Gerência de Configuração (GCO), Gerência de Portfólio de Projetos (GPP), Garantia da Qualidade (GQA) e Medição (MED).',
          },
          {
            key: 'C',
            text: 'AQU, GCO, GRI, GQA e MED.',
            explanation:
              'Incorreta. GRI (Gerência de Riscos) é processo introduzido apenas no Nível C do MR-MPS-SW:2012.',
          },
          {
            key: 'D',
            text: 'GCO, GPP, GQA, VER e VAL.',
            explanation:
              'Incorreta. VER (Verificação) e VAL (Validação) são processos de engenharia introduzidos no Nível D; faltaram AQU e MED.',
          },
          {
            key: 'E',
            text: 'AQU, DFP, GPP, GQA e MED.',
            explanation:
              'Incorreta. DFP (Definição do Processo Organizacional) pertence ao Nível E (Parcialmente Definido); faltou GCO.',
          },
        ],
        correct_option: 'B',
        general_commentary:
          'Memorize o mnemônico dos 5 novos processos do Nível F (2012): AQU + MED + 3Gs (GCO, GPP, GQA). Somados aos 2Gs do Nível G (GPR, GRE), formam 7 processos.',
        legal_or_normative_ref: 'SOFTEX — MPS.BR: Guia de Implementação — Parte 2: Fundamentação para Implementação do Nível F do MR-MPS-SW:2012.',
        tags: ['MPS.BR', 'MR-MPS-SW:2012', 'Nível F', 'Processos'],
      },
      {
        id: 'esp-07-1-q2',
        difficulty: 'medium',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Durante uma preparação para avaliação oficial pelo método MA-MPS no Nível F do MR-MPS-SW:2012, o auditor interno explicou à equipe de software a evolução da capacidade exigida do Nível G para o Nível F. Assinale a alternativa que apresenta corretamente os Atributos de Processo (AP) exigidos no Nível F.',
        options: [
          {
            key: 'A',
            text: 'Apenas AP 1.1 (processo executado), pois os atributos de nível 2 são cobrados a partir do Nível E.',
            explanation:
              'Incorreta. Desde o Nível G já se exige AP 1.1 e AP 2.1; o Nível E introduz os atributos de nível 3 (AP 3.1 e AP 3.2).',
          },
          {
            key: 'B',
            text: 'AP 1.1 (processo executado) e AP 2.1 (processo gerenciado), sendo o AP 2.2 exigido apenas no Nível E.',
            explanation:
              'Incorreta. AP 1.1 e AP 2.1 correspondem ao Nível G. No Nível F já é obrigatório o AP 2.2.',
          },
          {
            key: 'C',
            text: 'AP 2.1 (processo gerenciado) e AP 2.2 (produtos de trabalho gerenciados), dispensando o AP 1.1 por já ter sido validado no Nível G.',
            explanation:
              'Incorreta. Os atributos de processo são cumulativos: em uma avaliação Nível F, o AP 1.1 continua obrigatório para todos os 7 processos.',
          },
          {
            key: 'D',
            text: 'AP 1.1 (processo executado), AP 2.1 (processo gerenciado) e AP 2.2 (os produtos de trabalho do processo são gerenciados).',
            explanation:
              'Correta! No MR-MPS-SW:2012, o Nível F exige AP 1.1, AP 2.1 e AP 2.2 aplicados a todos os 7 processos acumulados (GPR, GRE, AQU, GCO, GPP, GQA e MED).',
          },
          {
            key: 'E',
            text: 'AP 1.1, AP 2.1, AP 2.2 e AP 3.1 (processo definido), equiparando-se integralmente ao CMMI-DEV Nível 3.',
            explanation:
              'Incorreta. AP 3.1 é introduzido a partir do Nível E, e a equivalência aproximada de G+F é com o CMMI-DEV Nível 2 (e não Nível 3).',
          },
        ],
        correct_option: 'D',
        general_commentary:
          'Guarde a progressão de capacidade: Nível G = AP 1.1 + AP 2.1; Nível F = AP 1.1 + AP 2.1 + AP 2.2 (gestão dos produtos de trabalho).',
        legal_or_normative_ref: 'SOFTEX — Guia Geral MPS de Software (MR-MPS-SW:2012) e Guia de Implementação — Parte 2 (Nível F).',
        tags: ['MPS.BR', 'Atributos de Processo', 'AP 2.2', 'MA-MPS'],
      },
      {
        id: 'esp-07-1-q3',
        difficulty: 'hard',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Na UFMS, a equipe de projetos de software realizou três ações distintas para aderir ao Nível F do MR-MPS-SW:2012: (I) criou linhas de base (*baselines*) versionadas para o código-fonte e especificações, controlando formalmente solicitações de alteração; (II) passou a realizar avaliações objetivas independentes para registrar e escalonar não conformidades em artefatos e na execução dos processos; e (III) instituiu critérios estratégicos para iniciar, manter ou cancelar projetos conforme capacidade e orçamento disponíveis. Essas ações correspondem, respectivamente, aos processos:',
        options: [
          {
            key: 'A',
            text: 'GCO, GQA e GPP.',
            explanation:
              'Correta! (I) Linhas de base e controle de integridade/mudanças de artefatos = Gerência de Configuração (GCO); (II) avaliação objetiva de conformidade e escalonamento de não conformidades = Garantia da Qualidade (GQA); (III) iniciar, manter ou cancelar projetos alinhados à estratégia = Gerência de Portfólio de Projetos (GPP).',
          },
          {
            key: 'B',
            text: 'GRE, GQA e GPR.',
            explanation:
              'Incorreta. (I) trata de linhas de base e integridade de todos os produtos de trabalho (GCO), não apenas requisitos (GRE); e (III) descreve seleção/manutenção/cancelamento de projetos em nível estratégico (GPP), não o acompanhamento de um único projeto (GPR).',
          },
          {
            key: 'C',
            text: 'GCO, MED e GPP.',
            explanation:
              'Incorreta. (II) descreve auditoria objetiva de aderência e tratamento de não conformidades (GQA), enquanto MED foca na coleta, armazenamento, análise e relato de dados/indicadores.',
          },
          {
            key: 'D',
            text: 'GCO, GQA e AQU.',
            explanation:
              'Incorreta. AQU (Aquisição) gerencia a contratação e entrega de produtos/serviços junto a fornecedores externos, não a decisão estratégica de portfólio.',
          },
          {
            key: 'E',
            text: 'GPR, MED e GPP.',
            explanation:
              'Incorreta. Tanto (I) quanto (II) estão trocados: controle de baselines é GCO e avaliação objetiva de não conformidades é GQA.',
          },
        ],
        correct_option: 'A',
        general_commentary:
          'Em questões situacionais sobre MR-MPS-SW:2012, associe palavras-chave: baselines/integridade → GCO; avaliação objetiva/não conformidades → GQA; iniciar/manter/cancelar projetos estratégicos → GPP; indicadores/dados → MED; fornecedores → AQU.',
        legal_or_normative_ref: 'SOFTEX — MPS.BR: Guia de Implementação — Parte 2 (Nível F do MR-MPS-SW:2012), propósitos dos processos GCO, GQA e GPP.',
        tags: ['MPS.BR', 'GCO', 'GQA', 'GPP', 'Estudo de Caso'],
      },
    ],
  },

  'esp-08-1': {
    itemId: 'esp-08-1',
    readingTimeMinutes: 13,
    keywords: [
      'TQM',
      'ISO 9001:2015',
      'PDCA e MASP',
      '7 Ferramentas da Qualidade',
      '5S',
      'Gurus da Qualidade',
      'ISO/IEC 25010',
    ],
    theoryMarkdown: `# Gestão da Qualidade

A **Gestão da Qualidade Total (TQM)** propõe que a qualidade não é responsabilidade exclusiva de um setor de inspeção, mas um compromisso **sistêmico e contínuo** de toda a organização, voltado à satisfação dos clientes (ou cidadãos) e à prevenção de defeitos.

## Gurus da Qualidade e Princípios da ISO 9001:2015

Os principais teóricos moldaram a disciplina moderna: **W. Edwards Deming** (14 pontos, controle estatístico e popularização do ciclo **PDCA**, de Shewhart), **Joseph Juran** (qualidade como *"adequação ao uso"* e Trilogia: Planejamento, Controle e Melhoria), **Philip Crosby** (*"conformidade com os requisitos"*, *"zero defeito"* e *"fazer certo da primeira vez"*) e **Kaoru Ishikawa** (diagrama de causa e efeito/6M e Círculos de Controle de Qualidade).

A norma **ABNT NBR ISO 9001:2015** adota **7 princípios de gestão da qualidade** (na versão 2008 eram 8): (1) Foco no cliente; (2) Liderança; (3) Engajamento das pessoas; (4) Abordagem de processo; (5) Melhoria; (6) Tomada de decisão baseada em evidência; e (7) Gestão de relacionamento.

## Ciclo PDCA, MASP e Programa 5S

O ciclo **PDCA** (*Plan–Do–Check–Act*) estrutura a melhoria contínua: **Planejar** metas e métodos, **Executar** (*Do*) o previsto com capacitação, **Verificar** (*Check*) resultados frente às metas e **Agir** (*Act*) corretivamente ou padronizando. O **MASP** (Método de Análise e Solução de Problemas) desdobra o PDCA em **8 etapas** (Identificação do problema, Observação, Análise, Plano de ação, Ação, Verificação, Padronização e Conclusão). Já o **5S** estabelece base cultural: **Seiri** (Utilização), **Seiton** (Organização), **Seiso** (Limpeza), **Seiketsu** (Padronização/Saúde) e **Shitsuke** (Disciplina).

## As 7 Ferramentas Clássicas da Qualidade

| Ferramenta | Finalidade Principal | Exemplo em TI (UFMS) |
| --- | --- | --- |
| **Fluxograma** | Mapear graficamente a sequência de etapas e decisões de um processo. | Fluxo de triagem de chamados na central de serviços. |
| **Folha de Verificação** | Coletar e registrar dados de frequência de forma estruturada. | Registro diário de erros por módulo do sistema acadêmico. |
| **Diagrama de Pareto** | Priorizar causas/problemas pela regra 80/20 (gráfico de barras + % acumulada). | Identificar os 2 tipos de falha que geram 80% dos incidentes. |
| **Diagrama de Ishikawa** | Investigar causas-raiz (espinha de peixe; categorias 6M). | Analisar causas da lentidão no portal de matrículas. |
| **Histograma** | Visualizar a distribuição de frequência de uma variável quantitativa contínua. | Distribuição do tempo de resposta (em ms) de uma API. |
| **Diagrama de Dispersão** | Verificar correlação entre duas variáveis quantitativas. | Relação entre número de usuários simultâneos e uso de CPU. |
| **Carta de Controle** | Monitorar estabilidade estatística ao longo do tempo (LIC e LSC). | Acompanhar variações semanais no tempo médio de atendimento. |

## Qualidade de Produto de Software — ISO/IEC 25010

No domínio de software, a família SQuaRE (**ISO/IEC 25010:2011**, clássica em concursos) define **8 características de qualidade de produto**: **Adequação Funcional**, **Eficiência de Desempenho**, **Compatibilidade**, **Usabilidade**, **Confiabilidade**, **Segurança**, **Manutenibilidade** e **Portabilidade**. (Nota: a revisão de 2023 atualizou o modelo para 9 características, incluindo *Safety*/Proteção.)

> **Atenção de Prova (FAPEC):** Não confunda **Histograma** (frequência de **uma** variável em classes contínuas, barras juntas) com **Pareto** (categorias ordenadas da maior para a menor + curva acumulada) nem com **Dispersão** (correlação entre **duas** variáveis). E lembre-se: a **ISO 9001:2015 tem 7 princípios**, não 8!`,
    review: {
      summaryBullets: [
        '**Gurus clássicos:** Deming (PDCA/14 pontos), Juran (adequação ao uso/Trilogia), Crosby (zero defeito/conformidade) e Ishikawa (espinha de peixe/CCQ).',
        '**ISO 9001:2015:** 7 princípios (Foco no cliente, Liderança, Engajamento, Abordagem de processo, Melhoria, Evidência, Gestão de relacionamento).',
        '**PDCA e MASP:** PDCA possui 4 fases (Plan-Do-Check-Act); o MASP desdobra o PDCA em 8 etapas de solução de problemas.',
        '**7 Ferramentas:** Fluxograma, Folha de verificação, Pareto (80/20), Ishikawa (causa-efeito), Histograma (distribuição), Dispersão (correlação) e Carta de controle (LSC/LIC).',
        '**5S e Software:** 5S = Utilização, Organização, Limpeza, Padronização e Disciplina; ISO/IEC 25010:2011 define 8 características de qualidade de produto.',
      ],
      mindMapMarkdown: `- Gestão da Qualidade
  - Fundamentos e Gurus
    - TQM (prevenção + envolvimento total)
    - Deming (PDCA, 14 pontos) / Juran (Trilogia)
    - Crosby (Zero Defeito) / Ishikawa (6M, CCQ)
  - Normas e Métodos
    - ISO 9001:2015 (7 princípios + mentalidade de risco)
    - PDCA (4 fases) → MASP (8 etapas)
    - 5S (Seiri, Seiton, Seiso, Seiketsu, Shitsuke)
    - ISO/IEC 25010 (qualidade de software)
  - 7 Ferramentas da Qualidade
    - Coleta e fluxo: Folha de Verificação, Fluxograma
    - Priorização e causa: Pareto (80/20), Ishikawa
    - Estatísticas: Histograma, Dispersão, Carta de Controle`,
      examTraps: [
        'Afirmar que a ISO 9001:2015 possui 8 princípios (na versão 2015 passaram a ser 7, após unificação da abordagem sistêmica na abordagem de processo).',
        'Confundir a definição de Juran ("adequação ao uso") com a de Crosby ("conformidade com os requisitos" / "zero defeito").',
        'Trocar Histograma (1 variável contínua) por Diagrama de Dispersão (correlação entre 2 variáveis) ou Carta de Controle (estabilidade no tempo com LIC/LSC).',
        'No 5S, trocar Seiri (Utilização/descarte do desnecessário) por Seiton (Organização/cada coisa em seu lugar) ou Seiketsu (Padronização) por Shitsuke (Disciplina).',
      ],
      checklist: [
        {
          id: 'esp-08-1-c1',
          label: 'Sei diferenciar as contribuições de Deming, Juran, Crosby e Ishikawa.',
        },
        {
          id: 'esp-08-1-c2',
          label: 'Memorizei os 7 princípios da ISO 9001:2015 e os 5 sensos do 5S em português e japonês.',
        },
        {
          id: 'esp-08-1-c3',
          label: 'Consigo escolher a ferramenta correta entre as 7 ferramentas da qualidade para qualquer cenário.',
        },
        {
          id: 'esp-08-1-c4',
          label: 'Sei citar as 8 características clássicas de qualidade de produto da ISO/IEC 25010:2011.',
        },
      ],
      flashcards: [
        {
          id: 'esp-08-1-f1',
          front: 'Qual é a diferença entre "adequação ao uso" e "conformidade com os requisitos" nos gurus da qualidade?',
          back: '"Adequação ao uso" é de Joseph Juran (Trilogia: Planejamento, Controle e Melhoria); "Conformidade com os requisitos" e "Zero Defeito" são de Philip Crosby.',
        },
        {
          id: 'esp-08-1-f2',
          front: 'Para que serve uma Carta (Gráfico) de Controle?',
          back: 'Monitorar um processo ao longo do tempo usando Limite Superior (LSC) e Limite Inferior de Controle (LIC), distinguindo causas comuns (aleatórias) de causas especiais (atribuíveis).',
        },
        {
          id: 'esp-08-1-f3',
          front: 'Quais são os 5 sensos do programa 5S na ordem correta?',
          back: 'Seiri (Utilização), Seiton (Organização), Seiso (Limpeza), Seiketsu (Padronização/Saúde) e Shitsuke (Disciplina).',
        },
        {
          id: 'esp-08-1-f4',
          front: 'Quais são as 8 características clássicas de qualidade de produto da ISO/IEC 25010:2011?',
          back: 'Adequação Funcional, Eficiência de Desempenho, Compatibilidade, Usabilidade, Confiabilidade, Segurança, Manutenibilidade e Portabilidade.',
        },
      ],
    },
    questions: [
      {
        id: 'esp-08-1-q1',
        difficulty: 'easy',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'A central de serviços de TI da UFMS registrou 500 chamados em um mês e deseja priorizar seus esforços de correção identificando os poucos tipos de incidentes responsáveis pela maior parte do volume total (regra 80/20). Qual das sete ferramentas clássicas da qualidade é a mais adequada para esse objetivo?',
        options: [
          {
            key: 'A',
            text: 'Diagrama de Dispersão.',
            explanation:
              'Incorreta. O Diagrama de Dispersão analisa a correlação entre duas variáveis quantitativas, não a priorização de frequências acumuladas por categoria.',
          },
          {
            key: 'B',
            text: 'Carta de Controle.',
            explanation:
              'Incorreta. A Carta de Controle monitora a estabilidade estatística de um processo ao longo do tempo por meio de limites de controle (LIC e LSC).',
          },
          {
            key: 'C',
            text: 'Diagrama de Pareto.',
            explanation:
              'Correta! O Diagrama de Pareto ordena as categorias de ocorrências da maior para a menor frequência, combinando barras com linha de percentual acumulado para evidenciar os "poucos vitais" (princípio 80/20).',
          },
          {
            key: 'D',
            text: 'Fluxograma.',
            explanation:
              'Incorreta. O Fluxograma representa graficamente o passo a passo e os pontos de decisão de um processo, não priorizando categorias por frequência.',
          },
          {
            key: 'E',
            text: 'Histograma.',
            explanation:
              'Incorreta. O Histograma exibe a distribuição de frequência de uma variável quantitativa contínua dividida em classes/intervalos, sem ordenação decrescente de causas nem curva acumulada.',
          },
        ],
        correct_option: 'C',
        general_commentary:
          'Palavra-chave "priorizar", "poucos vitais e muitos triviais" ou "80/20" remete diretamente ao Diagrama de Pareto.',
        legal_or_normative_ref: 'Literatura clássica de Gestão da Qualidade (Ishikawa; Juran) e ABNT NBR ISO 9001:2015.',
        tags: ['Qualidade', 'Pareto', '7 Ferramentas', 'TQM'],
      },
      {
        id: 'esp-08-1-q2',
        difficulty: 'medium',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Em relação aos princípios de gestão da qualidade da ABNT NBR ISO 9001:2015 e aos conceitos dos autores clássicos da qualidade, assinale a alternativa correta.',
        options: [
          {
            key: 'A',
            text: 'A ISO 9001:2015 adota oito princípios da qualidade, incluindo separadamente a "abordagem sistêmica para a gestão".',
            explanation:
              'Incorreta. A ISO 9001:2015 reduziu de 8 (versão 2008) para 7 princípios, integrando a abordagem sistêmica à abordagem de processo.',
          },
          {
            key: 'B',
            text: 'Joseph Juran ficou conhecido pelo conceito de "zero defeito" e pela definição de qualidade como "conformidade com os requisitos".',
            explanation:
              'Incorreta. "Zero defeito" e "conformidade com os requisitos" pertencem a Philip Crosby; Juran definiu qualidade como "adequação ao uso".',
          },
          {
            key: 'C',
            text: 'No programa 5S, o senso Seiri (Padronização) refere-se à consolidação de hábitos e ao cumprimento espontâneo das normas.',
            explanation:
              'Incorreta. Seiri é Utilização (separar útil do inútil); Padronização é Seiketsu; e cumprimento espontâneo/hábito é Shitsuke (Disciplina).',
          },
          {
            key: 'D',
            text: 'A etapa "Check" (Verificar) do ciclo PDCA consiste em padronizar as soluções eficazes e treinar a equipe para evitar recorrência.',
            explanation:
              'Incorreta. Padronizar e consolidar ações corretivas/preventivas pertence à etapa "Act" (Agir); "Check" compara os resultados obtidos com as metas planejadas.',
          },
          {
            key: 'E',
            text: 'A tomada de decisão baseada em evidência e o engajamento das pessoas integram os sete princípios da qualidade da ISO 9001:2015.',
            explanation:
              'Correta! Ambos compõem os 7 princípios da ISO 9001:2015, junto com foco no cliente, liderança, abordagem de processo, melhoria e gestão de relacionamento.',
          },
        ],
        correct_option: 'E',
        general_commentary:
          'A transição ISO 9001:2008 → 2015 é campeã de pegadinhas: 7 princípios (não 8), mentalidade de risco e "engajamento das pessoas" (antes "envolvimento").',
        legal_or_normative_ref: 'ABNT NBR ISO 9001:2015 — Sistemas de gestão da qualidade — Requisitos (Seção 0.2 — Princípios).',
        tags: ['ISO 9001:2015', 'PDCA', '5S', 'Gurus da Qualidade'],
      },
      {
        id: 'esp-08-1-q3',
        difficulty: 'hard',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Uma equipe de engenharia de software da UFMS aplica o MASP para eliminar falhas recorrentes no sistema de bolsas e, paralelamente, avalia o produto conforme a ISO/IEC 25010:2011. Ao notar que os desenvolvedores levam tempo excessivo para localizar e corrigir defeitos em módulos altamente acoplados, e querendo testar se o aumento da complexidade ciclomática está associado ao aumento da taxa de defeitos por módulo, a equipe deve enquadrar o atributo de software e escolher a ferramenta da qualidade, respectivamente, como:',
        options: [
          {
            key: 'A',
            text: 'Confiabilidade e Diagrama de Ishikawa.',
            explanation:
              'Incorreta. Facilidade de localizar e corrigir defeitos é Manutenibilidade (subcaracterísticas analisabilidade/modificabilidade), e testar associação entre duas variáveis quantitativas exige Diagrama de Dispersão.',
          },
          {
            key: 'B',
            text: 'Manutenibilidade e Diagrama de Dispersão.',
            explanation:
              'Correta! Na ISO/IEC 25010, a facilidade e eficácia com que um software pode ser modificado para corrigir defeitos ou evoluir (baixo acoplamento, modularidade, analisabilidade) é Manutenibilidade. Para verificar correlação entre duas variáveis quantitativas (complexidade × taxa de defeitos), usa-se o Diagrama de Dispersão.',
          },
          {
            key: 'C',
            text: 'Portabilidade e Histograma.',
            explanation:
              'Incorreta. Portabilidade refere-se à transferência de um ambiente de hardware/software para outro, e Histograma analisa apenas uma variável quantitativa.',
          },
          {
            key: 'D',
            text: 'Manutenibilidade e Carta de Controle.',
            explanation:
              'Incorreta. Embora Manutenibilidade esteja correta, a Carta de Controle avalia estabilidade de uma métrica ao longo do tempo, não correlação entre duas variáveis distintas.',
          },
          {
            key: 'E',
            text: 'Eficiência de Desempenho e Folha de Verificação.',
            explanation:
              'Incorreta. Eficiência de Desempenho diz respeito a tempo de resposta, utilização de recursos e capacidade em execução; Folha de Verificação serve apenas para coleta estruturada de dados.',
          },
        ],
        correct_option: 'B',
        general_commentary:
          'Associe na ISO/IEC 25010: corrigir/modificar código → Manutenibilidade; operar sem falhas/tolerar falhas → Confiabilidade; trocar de ambiente → Portabilidade; correlação X × Y → Dispersão.',
        legal_or_normative_ref: 'ISO/IEC 25010:2011 (SQuaRE — Modelo de Qualidade de Produto) e MASP/7 Ferramentas da Qualidade.',
        tags: ['ISO/IEC 25010', 'Manutenibilidade', 'Dispersão', 'MASP'],
      },
    ],
  },

  'esp-08-2': {
    itemId: 'esp-08-2',
    readingTimeMinutes: 10,
    keywords: [
      'Hierarquia DIKW',
      'Conhecimento Tácito e Explícito',
      'Nonaka e Takeuchi',
      'Espiral SECI',
      'Conceito de Ba',
      'Comunidades de Prática',
      'Memória Organizacional',
    ],
    theoryMarkdown: `# Gestão do Conhecimento

A **Gestão do Conhecimento (GC)** compreende o conjunto de processos sistemáticos para **criar, identificar, capturar, organizar, compartilhar, aplicar e preservar** o conhecimento estratégico de uma organização, convertendo ativos intelectuais individuais em **memória organizacional** e vantagem institucional.

## Hierarquia DIKW (Dado → Informação → Conhecimento → Sabedoria)

- **Dado:** registro bruto, isolado, sem contexto ou significado próprio (ex.: *"42"*, *"18/05/2026"*).
- **Informação:** dados organizados, processados e contextualizados que respondem a *quem, o quê, onde e quando* (ex.: *"42 chamados de VPN abertos em 18/05/2026"*).
- **Conhecimento:** informação combinada com experiência, valores, contexto e interpretação, capaz de orientar decisões e ações — responde ao *como* (ex.: *"picos de chamados de VPN após atualização do cliente exigem ajuste no certificado raiz"*).
- **Sabedoria:** capacidade de julgamento ético, sistêmico e estratégico de longo prazo, respondendo ao *por quê* e ao *melhor caminho*.

## Conhecimento Tácito vs. Explícito e a Espiral SECI (Nonaka & Takeuchi)

Ikujiro Nonaka e Hirotaka Takeuchi distinguem duas dimensões do conhecimento:
- **Tácito:** pessoal, subjetivo, difícil de formalizar e codificar; enraizado na prática, intuição, modelos mentais e habilidades técnicas (*know-how*).
- **Explícito:** objetivo, formal, sistemático e facilmente transmissível em palavras, números, manuais, códigos, wikis e bases de dados.

A criação do conhecimento organizacional ocorre pela interação contínua e ascendente entre ambos — a **Espiral do Conhecimento (Modelo SECI)**, apoiada pelo conceito japonês de ***Ba*** (espaço compartilhado — físico, virtual ou mental — que serve de base para criar conhecimento):

| Conversão SECI | De → Para | Mecanismo e Exemplos em TI | Tipo de *Ba* |
| --- | --- | --- | --- |
| **Socialização** | Tácito → Tácito | Compartilhamento de experiências diretas: observação, mentoria, *pair programming*, estágio. | *Ba* de Origem (*Originating*) |
| **Externalização** | Tácito → Explícito | Articulação via metáforas, analogias, modelos, atas, documentação de requisitos e **lições aprendidas**. | *Ba* de Diálogo (*Dialoguing*) |
| **Combinação** | Explícito → Explícito | Integração e sistematização de registros: consolidar wikis, relatórios gerenciais, bancos de dados e *dashboards*. | *Ba* de Sistematização (*Systemizing*) |
| **Internalização** | Explícito → Tácito | *Learning by doing* (aprender fazendo): aplicar manuais na prática, simulações e treinamentos práticos. | *Ba* de Exercício (*Exercising*) |

## Práticas e Ferramentas no Setor Público

Para evitar a perda de capital intelectual causada por aposentadorias, remoções ou encerramento de contratos de TI, instituições como a UFMS utilizam **bases de conhecimento** (wikis institucionais), registros de **lições aprendidas** ao fim de projetos/sprints, **Comunidades de Prática (CoPs)** (grupos que compartilham interesse e aprimoram práticas por interação contínua), mapeamento de especialistas (*páginas amarelas*) e planos de transferência de conhecimento.

> **Atenção de Prova (FAPEC):** A banca adora inverter **Externalização** (tácito → explícito, criar documentação a partir da experiência) com **Combinação** (explícito → explícito, cruzar/reorganizar documentos já existentes). E lembre: o modelo SECI é uma **espiral** contínua (amplia do indivíduo → grupo → organização), e **não** um círculo estático!`,
    review: {
      summaryBullets: [
        '**DIKW:** Dado (bruto) → Informação (contextualizada) → Conhecimento (ação/experiência) → Sabedoria (julgamento estratégico).',
        '**Tácito vs. Explícito:** tácito está na mente/prática (difícil de codificar); explícito é formalizado em manuais, códigos e bases.',
        '**Espiral SECI (Nonaka & Takeuchi):** Socialização (T→T), Externalização (T→E), Combinação (E→E) e Internalização (E→T).',
        '**Conceito de Ba:** espaço compartilhado (físico, virtual ou mental) propício à criação e troca de conhecimento.',
        '**Práticas de GC:** memória organizacional, lições aprendidas, bases de conhecimento (wikis) e Comunidades de Prática (CoPs).',
      ],
      mindMapMarkdown: `- Gestão do Conhecimento
  - Pirâmide DIKW
    - Dado (bruto, sem contexto)
    - Informação (processada, com significado)
    - Conhecimento (experiência aplicada à ação)
    - Sabedoria (discernimento estratégico/ético)
  - Nonaka & Takeuchi (Espiral SECI)
    - Socialização (Tácito → Tácito): mentoria, pair programming
    - Externalização (Tácito → Explícito): manuais, lições aprendidas
    - Combinação (Explícito → Explícito): relatórios, wikis, BI
    - Internalização (Explícito → Tácito): aprender fazendo
    - Ba: espaço físico, virtual ou mental de criação
  - Instrumentos Organizacionais
    - Memória organizacional e bases de conhecimento
    - Comunidades de Prática (CoPs)
    - Repositório de lições aprendidas`,
      examTraps: [
        'Inverter Externalização (Tácito → Explícito) com Internalização (Explícito → Tácito).',
        'Confundir Externalização (documentar experiência de um especialista) com Combinação (unir dois relatórios já escritos em um painel).',
        'Definir "Ba" apenas como um software ou sala física — ele pode ser físico, virtual (videoconferência/wiki) ou mental (valores e ideias compartilhadas).',
        'Chamar a troca de experiências por observação/estágio de Combinação, quando na verdade é Socialização (Tácito → Tácito).',
      ],
      checklist: [
        {
          id: 'esp-08-2-c1',
          label: 'Sei distinguir Dado, Informação, Conhecimento e Sabedoria com exemplos práticos de TI.',
        },
        {
          id: 'esp-08-2-c2',
          label: 'Domino as 4 conversões da espiral SECI (T→T, T→E, E→E, E→T) sem hesitar.',
        },
        {
          id: 'esp-08-2-c3',
          label: 'Entendo o conceito de Ba e por que Nonaka & Takeuchi descrevem SECI como espiral, não ciclo fechado.',
        },
        {
          id: 'esp-08-2-c4',
          label: 'Sei explicar o papel de Comunidades de Prática, lições aprendidas e memória organizacional.',
        },
      ],
      flashcards: [
        {
          id: 'esp-08-2-f1',
          front: 'Qual conversão do modelo SECI ocorre quando um analista sênior transforma sua experiência em um tutorial documentado na wiki?',
          back: 'Externalização (conhecimento tácito → conhecimento explícito), considerada o ponto-chave da criação de novos conceitos explícitos.',
        },
        {
          id: 'esp-08-2-f2',
          front: 'Qual conversão SECI corresponde ao "aprender fazendo" (learning by doing) a partir de um manual?',
          back: 'Internalização (conhecimento explícito → conhecimento tácito).',
        },
        {
          id: 'esp-08-2-f3',
          front: 'O que é o conceito de "Ba" em Gestão do Conhecimento?',
          back: 'É o contexto/espaço compartilhado — físico, virtual ou mental — em que o conhecimento é criado, compartilhado e utilizado nas interações humanas.',
        },
        {
          id: 'esp-08-2-f4',
          front: 'O que é uma Comunidade de Prática (CoP)?',
          back: 'Grupo informal ou formal de pessoas que compartilham um domínio de interesse ou problema e aprofundam seu conhecimento por meio de interação contínua.',
        },
      ],
    },
    questions: [
      {
        id: 'esp-08-2-q1',
        difficulty: 'easy',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Na hierarquia DIKW aplicada à gestão de TI de uma instituição federal de ensino, um número isolado como "98,2" coletado por um sensor de servidor, sem unidade ou referência temporal, classifica-se como:',
        options: [
          {
            key: 'A',
            text: 'Dado.',
            explanation:
              'Correta! Um valor bruto, isolado, sem contextualização, unidade ou significado atribuído caracteriza um dado na pirâmide DIKW.',
          },
          {
            key: 'B',
            text: 'Informação.',
            explanation:
              'Incorreta. A informação exige processamento e contexto (ex.: "98,2% de disponibilidade do portal em maio").',
          },
          {
            key: 'C',
            text: 'Conhecimento explícito.',
            explanation:
              'Incorreta. O conhecimento envolve interpretação, experiência e capacidade de orientar decisões ou ações.',
          },
          {
            key: 'D',
            text: 'Conhecimento tácito.',
            explanation:
              'Incorreta. O conhecimento tácito é subjetivo, pessoal e baseado em vivência e habilidades práticas.',
          },
          {
            key: 'E',
            text: 'Sabedoria.',
            explanation:
              'Incorreta. A sabedoria ocupa o topo da pirâmide e refere-se ao discernimento ético e estratégico para decidir com base em múltiplos conhecimentos.',
          },
        ],
        correct_option: 'A',
        general_commentary:
          'Dado é matéria-prima bruta; ao ganhar contexto e relevância vira Informação; ao ser interpretado com experiência para gerar ação vira Conhecimento.',
        legal_or_normative_ref: 'Davenport & Prusak (Conhecimento Empresarial); Nonaka & Takeuchi (Criação de Conhecimento na Empresa).',
        tags: ['Gestão do Conhecimento', 'DIKW', 'Dado', 'Informação'],
      },
      {
        id: 'esp-08-2-q2',
        difficulty: 'medium',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Antes da aposentadoria de um especialista em banco de dados da UFMS, a coordenação promoveu duas ações: (1) sessões de programação em par (*pair programming*) e acompanhamento prático com um servidor recém-empossado; e (2) entrevistas gravadas e consolidadas em um manual técnico de recuperação de desastres. Segundo o modelo SECI de Nonaka e Takeuchi, as ações (1) e (2) exemplificam, respectivamente:',
        options: [
          {
            key: 'A',
            text: 'Combinação e Internalização.',
            explanation:
              'Incorreta. Combinação é explícito → explícito e Internalização é explícito → tácito; nenhuma das ações parte de documentos já prontos.',
          },
          {
            key: 'B',
            text: 'Externalização e Socialização.',
            explanation:
              'Incorreta. A ordem está invertida: o acompanhamento prático é Socialização, e a redação do manual é Externalização.',
          },
          {
            key: 'C',
            text: 'Socialização e Externalização.',
            explanation:
              'Correta! (1) Pair programming e observação transferem conhecimento tácito para tácito (Socialização); (2) converter a experiência do especialista em manual técnico transforma tácito em explícito (Externalização).',
          },
          {
            key: 'D',
            text: 'Socialização e Combinação.',
            explanation:
              'Incorreta. A ação (2) codifica o saber tácito do especialista em um novo documento (Externalização), e não apenas agrupa documentos já existentes (Combinação).',
          },
          {
            key: 'E',
            text: 'Internalização e Externalização.',
            explanation:
              'Incorreta. Na ação (1), o novato aprende por convivência direta com o sênior (tácito → tácito = Socialização), não lendo um manual pronto.',
          },
        ],
        correct_option: 'C',
        general_commentary:
          'Fórmula rápida do SECI: S = T→T (convívio/prática); E = T→E (escrever/modelar experiência); C = E→E (cruzar/compilar documentos); I = E→T (ler e praticar).',
        legal_or_normative_ref: 'Nonaka, I.; Takeuchi, H. — Criação de Conhecimento na Empresa (Modelo SECI).',
        tags: ['Nonaka e Takeuchi', 'SECI', 'Socialização', 'Externalização'],
      },
      {
        id: 'esp-08-2-q3',
        difficulty: 'hard',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Ao encerrar um ciclo de projetos de software, o Escritório de Projetos (PMO) reúne relatórios de lições aprendidas de seis equipes distintas, cruza os dados com as planilhas de incidentes da central de serviços e publica um painel consolidado de boas práticas na intranet. Posteriormente, novos analistas estudam esse painel e aplicam os procedimentos em um ambiente de homologação até dominarem a rotina. No modelo SECI e no conceito de *Ba*, essas duas etapas correspondem, respectivamente, a:',
        options: [
          {
            key: 'A',
            text: 'Externalização (*Ba* de Diálogo) e Socialização (*Ba* de Origem).',
            explanation:
              'Incorreta. Os relatórios e planilhas já estavam formalizados (explícitos), logo a primeira etapa é Combinação; a segunda parte do painel explícito para a prática tácita (Internalização).',
          },
          {
            key: 'B',
            text: 'Combinação (*Ba* de Origem) e Externalização (*Ba* de Exercício).',
            explanation:
              'Incorreta. O *Ba* associado à Combinação é o *Ba* de Sistematização (*Systemizing/Cyber Ba*), e a segunda etapa é Internalização.',
          },
          {
            key: 'C',
            text: 'Socialização (*Ba* de Diálogo) e Internalização (*Ba* de Sistematização).',
            explanation:
              'Incorreta. Tanto a primeira conversão quanto os tipos de *Ba* estão incorretamente pareados.',
          },
          {
            key: 'D',
            text: 'Combinação (*Ba* de Sistematização) e Internalização (*Ba* de Exercício).',
            explanation:
              'Correta! Integrar relatórios, planilhas e dados já documentados em um painel consolidado é Combinação (explícito → explícito, *Ba* de Sistematização); aplicar esse material na prática até absorvê-lo é Internalização (explícito → tácito, *Ba* de Exercício).',
          },
          {
            key: 'E',
            text: 'Externalização (*Ba* de Sistematização) e Internalização (*Ba* de Diálogo).',
            explanation:
              'Incorreta. Não há conversão tácito → explícito na compilação de documentos pré-existentes; além disso, *Ba* de Diálogo corresponde à Externalização.',
          },
        ],
        correct_option: 'D',
        general_commentary:
          'Lembre o pareamento exato de Nonaka & Konno: Socialização ↔ Origem; Externalização ↔ Diálogo; Combinação ↔ Sistematização; Internalização ↔ Exercício.',
        legal_or_normative_ref: 'Nonaka, I.; Konno, N. (1998) — The Concept of "Ba": Building a Foundation for Knowledge Creation.',
        tags: ['SECI', 'Combinação', 'Internalização', 'Conceito de Ba'],
      },
    ],
  },

  'esp-08-3': {
    itemId: 'esp-08-3',
    readingTimeMinutes: 10,
    keywords: [
      'Gestão por Processos',
      'Visão Horizontal vs Vertical',
      'Cadeia de Valor de Porter',
      'Hierarquia de Processos',
      'Dono do Processo',
      'BPM CBOK',
      'Governança de Processos',
    ],
    theoryMarkdown: `# Gestão por Processos

A **Gestão por Processos** (e o *Business Process Management* — **BPM**) consiste em organizar, gerenciar e melhorar a organização de forma **transversal (horizontal)**, com foco na entrega contínua de valor ao cliente interno ou externo (no setor público, o cidadão e a comunidade acadêmica).

## Visão Funcional (Vertical) vs. Visão por Processos (Horizontal)

| Critério | Visão Funcional / Vertical (Silos) | Visão por Processos / Horizontal |
| --- | --- | --- |
| **Foco principal** | Tarefas internas e metas do próprio departamento. | Resultado ponta a ponta e valor percebido pelo cliente. |
| **Fluxo de trabalho** | Fragmentado; múltiplos repasses (*handoffs*) entre setores. | Integrado, atravessando fronteiras funcionais. |
| **Responsabilidade** | Chefe de departamento (foco em autoridade hierárquica). | **Dono do Processo** (*Process Owner*), responsável ponta a ponta. |
| **Risco típico** | Efeito "silo", retrabalho, gargalos nas interfaces. | Conflito de autoridade se não houver governança matricial clara. |

> **Nota terminológica:** Autores e bancas diferenciam *gestão **de** processos* (melhorar processos isolados sem alterar a lógica funcional) de *gestão **por** processos* (orientar toda a arquitetura, cultura, governança e indicadores da organização pelos processos ponta a ponta).

## Cadeia de Valor de Porter e Tipos de Processos

Na **Cadeia de Valor de Michael Porter**, o trabalho divide-se em:
- **Atividades Primárias:** Logística Interna, Operações, Logística Externa, Marketing e Vendas, e Serviço (pós-venda).
- **Atividades de Apoio (Suporte):** Infraestrutura da empresa, Gestão de Recursos Humanos, Desenvolvimento de Tecnologia e Aquisição/Compras.

De forma alinhada, o **Guia BPM CBOK** classifica os processos em três categorias:
1. **Primários (essenciais/finalísticos):** ponta a ponta, entregam valor diretamente ao cliente/cidadão (ex.: ensino, pesquisa, extensão e emissão de diploma na UFMS).
2. **De Suporte (apoio):** viabilizam os processos primários, atendendo clientes internos (ex.: gestão de TI, compras, gestão de pessoas).
3. **De Gerenciamento (governança):** medem, monitoram, controlam e direcionam o desempenho (ex.: planejamento estratégico, auditoria, gestão de riscos).

## Hierarquia dos Processos e Governança

Do nível mais macro ao mais detalhado:
**Macroprocesso → Processo → Subprocesso → Atividade → Tarefa**.

O **Dono do Processo (*Process Owner*)** é o papel-chave de governança: detém responsabilidade pela concepção, desempenho, indicadores, recursos compartilhados e melhoria contínua do processo ponta a ponta — mesmo que as equipes executoras respondam hierarquicamente a diferentes gerentes funcionais. No setor público, a maturidade em processos (com apoio de Escritórios de Processos — **EPro/BPMO** e frameworks como CMMI/BPMM) reduz burocracia, amplia transparência e sustenta a transformação digital.

> **Atenção de Prova (FAPEC):** A gestão por processos **não** elimina necessariamente os departamentos funcionais! Ela sobrepõe uma visão horizontal ponta a ponta para eliminar o isolamento dos silos. Além disso, o **Dono do Processo** responde pelo desempenho global do processo, e não apenas pelo seu próprio setor.`,
    review: {
      summaryBullets: [
        '**Horizontal vs. Vertical:** a gestão por processos atravessa silos departamentais com foco no valor entregue ao cliente ponta a ponta.',
        '**De vs. Por processos:** gestão *de* processos atua pontualmente; gestão *por* processos transforma o modelo de gestão institucional.',
        '**Cadeia de Valor (Porter):** 5 atividades primárias + 4 atividades de apoio (infraestrutura, RH, tecnologia, aquisição).',
        '**BPM CBOK (3 tipos):** processos primários (finalísticos), de suporte (apoio) e de gerenciamento (governança).',
        '**Hierarquia e Dono do Processo:** Macroprocesso → Processo → Subprocesso → Atividade → Tarefa; *Process Owner* garante desempenho ponta a ponta.',
      ],
      mindMapMarkdown: `- Gestão por Processos
  - Quebra de Silos
    - Vertical (departamentos, chefia funcional)
    - Horizontal (ponta a ponta, foco no cliente)
  - Classificação
    - Cadeia de Valor de Porter
      - Primárias (Logística Int., Operações, Logística Ext., Mkt/Vendas, Serviço)
      - Apoio (Infraestrutura, RH, Tecnologia, Aquisição)
    - BPM CBOK
      - Primários (valor direto ao cliente)
      - De Suporte (atendem clientes internos)
      - De Gerenciamento (monitoram e governam)
  - Decomposição e Governança
    - Macroprocesso → Processo → Subprocesso → Atividade → Tarefa
    - Dono do Processo (Process Owner)
    - Escritório de Processos (BPMO) e maturidade no setor público`,
      examTraps: [
        'Afirmar que adotar gestão por processos extingue automaticamente a estrutura funcional/departamental.',
        'Classificar Desenvolvimento de Tecnologia ou Aquisição como atividade primária na Cadeia de Valor de Porter (ambas são atividades de APOIO).',
        'Inverter a hierarquia colocando "Tarefa" acima de "Atividade" (o correto é: Macroprocesso → Processo → Subprocesso → Atividade → Tarefa).',
        'Confundir processos de suporte (sustentam a operação interna) com processos de gerenciamento (planejam, medem e controlam).',
      ],
      checklist: [
        {
          id: 'esp-08-3-c1',
          label: 'Sei contrastar visão funcional (vertical) e visão por processos (horizontal) em foco, fluxos e responsabilidade.',
        },
        {
          id: 'esp-08-3-c2',
          label: 'Memorizei as 5 atividades primárias e as 4 de apoio da Cadeia de Valor de Porter.',
        },
        {
          id: 'esp-08-3-c3',
          label: 'Sei ordenar corretamente Macroprocesso → Processo → Subprocesso → Atividade → Tarefa.',
        },
        {
          id: 'esp-08-3-c4',
          label: 'Distingo processos primários, de suporte e de gerenciamento segundo o BPM CBOK.',
        },
      ],
      flashcards: [
        {
          id: 'esp-08-3-f1',
          front: 'Qual é o papel principal do Dono do Processo (Process Owner)?',
          back: 'Assumir responsabilidade ponta a ponta pelo desenho, indicadores de desempenho, conformidade e melhoria contínua do processo, articulando as diversas áreas envolvidas.',
        },
        {
          id: 'esp-08-3-f2',
          front: 'Quais são as 4 atividades de apoio na Cadeia de Valor de Porter?',
          back: 'Infraestrutura da empresa, Gestão de Recursos Humanos, Desenvolvimento de Tecnologia e Aquisição (Compras).',
        },
        {
          id: 'esp-08-3-f3',
          front: 'Qual é a diferença entre gestão DE processos e gestão POR processos?',
          back: 'Gestão DE processos modela e melhora processos de modo pontual/isolado; gestão POR processos adota os processos ponta a ponta como eixo estruturante da gestão, cultura e governança da organização.',
        },
        {
          id: 'esp-08-3-f4',
          front: 'Na hierarquia de processos, qual nível está imediatamente acima de "Tarefa"?',
          back: 'Atividade (Macroprocesso → Processo → Subprocesso → Atividade → Tarefa).',
        },
      ],
    },
    questions: [
      {
        id: 'esp-08-3-q1',
        difficulty: 'easy',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Assinale a alternativa que apresenta a ordem hierárquica correta de decomposição de processos, do nível mais abrangente (macro) para o mais detalhado (operacional):',
        options: [
          {
            key: 'A',
            text: 'Macroprocesso → Subprocesso → Processo → Tarefa → Atividade.',
            explanation:
              'Incorreta. Inverteu Processo com Subprocesso e Atividade com Tarefa.',
          },
          {
            key: 'B',
            text: 'Processo → Macroprocesso → Subprocesso → Atividade → Tarefa.',
            explanation:
              'Incorreta. O Macroprocesso é mais abrangente que o Processo.',
          },
          {
            key: 'C',
            text: 'Macroprocesso → Processo → Atividade → Subprocesso → Tarefa.',
            explanation:
              'Incorreta. O Subprocesso está acima de Atividade, não abaixo.',
          },
          {
            key: 'D',
            text: 'Macroprocesso → Processo → Subprocesso → Tarefa → Atividade.',
            explanation:
              'Incorreta. A Atividade é composta por um conjunto de Tarefas; portanto, Tarefa é o nível mais granular.',
          },
          {
            key: 'E',
            text: 'Macroprocesso → Processo → Subprocesso → Atividade → Tarefa.',
            explanation:
              'Correta! Essa é a decomposição clássica adotada na literatura de BPM e em órgãos públicos brasileiros: Macroprocesso → Processo → Subprocesso → Atividade → Tarefa.',
          },
        ],
        correct_option: 'E',
        general_commentary:
          'Dica de memorização: Ma–Pro–Sub–At–Ta (Macroprocesso → Processo → Subprocesso → Atividade → Tarefa).',
        legal_or_normative_ref: 'ABPMP — Guia BPM CBOK (v3/v4); Harrington (Aperfeiçoando Processos Empresariais).',
        tags: ['Gestão por Processos', 'BPM', 'Hierarquia de Processos'],
      },
      {
        id: 'esp-08-3-q2',
        difficulty: 'medium',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'No modelo da Cadeia de Valor de Michael Porter, ao mapear uma organização desenvolvedora de soluções digitais, as atividades de "Aquisição (Compras)" e "Desenvolvimento de Tecnologia" são classificadas como:',
        options: [
          {
            key: 'A',
            text: 'Atividades de apoio (suporte).',
            explanation:
              'Correta! Na Cadeia de Valor de Porter, as 4 atividades de apoio são: Infraestrutura, Gestão de Recursos Humanos, Desenvolvimento de Tecnologia e Aquisição/Compras.',
          },
          {
            key: 'B',
            text: 'Atividades primárias de logística.',
            explanation:
              'Incorreta. As atividades primárias de logística são Logística Interna (recebimento/armazenagem) e Logística Externa (distribuição ao cliente).',
          },
          {
            key: 'C',
            text: 'Atividades primárias e de apoio, respectivamente.',
            explanation:
              'Incorreta. Nenhuma das duas é classificada como primária no modelo original de Porter; ambas são de apoio.',
          },
          {
            key: 'D',
            text: 'Atividades de apoio e primária, respectivamente.',
            explanation:
              'Incorreta. Mesmo em organizações intensivas em TI, no modelo clássico de Porter "Desenvolvimento de Tecnologia" figura como atividade de apoio transversal.',
          },
          {
            key: 'E',
            text: 'Atividades de gerenciamento estratégico externo.',
            explanation:
              'Incorreta. O modelo de Porter divide a cadeia de valor apenas em atividades primárias e atividades de apoio (margem é o resultado).',
          },
        ],
        correct_option: 'A',
        general_commentary:
          'Pegadinha recorrente: não confunda Aquisição (atividade de apoio) com Logística Interna (atividade primária), nem Desenvolvimento de Tecnologia (apoio) com Operações (primária).',
        legal_or_normative_ref: 'Porter, M. E. — Vantagem Competitiva (Cadeia de Valor).',
        tags: ['Cadeia de Valor', 'Porter', 'Atividades de Apoio'],
      },
      {
        id: 'esp-08-3-q3',
        difficulty: 'hard',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'O processo de "Concessão de Diploma Digital" na UFMS envolve a secretaria acadêmica, a pró-reitoria de graduação, a unidade de TI e o setor de registro, acumulando atrasos nas passagens entre setores porque cada chefia otimiza apenas suas metas internas. Ao migrar para a lógica de gestão **por** processos (BPM CBOK), qual diagnóstico e medida de governança são corretos?',
        options: [
          {
            key: 'A',
            text: 'Trata-se de um processo de gerenciamento; deve-se extinguir as pró-reitorias e manter cada etapa subordinada exclusivamente ao setor de TI.',
            explanation:
              'Incorreta. Emitir diploma entrega valor direto ao egresso (processo primário/finalístico), e a gestão por processos não exige extinguir departamentos nem concentrar tudo na TI.',
          },
          {
            key: 'B',
            text: 'Trata-se de um processo de suporte; a solução é intensificar as metas departamentais verticais para acelerar cada silo isoladamente.',
            explanation:
              'Incorreta. Otimizar silos isolados piora os gargalos de interface (*handoffs*) e o processo é primário, não de suporte.',
          },
          {
            key: 'C',
            text: 'Trata-se de um processo primário (finalístico) afetado por efeito silo; deve-se instituir uma visão horizontal ponta a ponta com um Dono do Processo (*Process Owner*) e indicadores integrados voltados ao egresso.',
            explanation:
              'Correta! A diplomação entrega valor direto ao cidadão/discente (processo primário). O problema descrito é clássico da visão funcional em silos, cuja resposta é gerir o fluxo ponta a ponta, designar um Dono do Processo e alinhar indicadores ao cliente final.',
          },
          {
            key: 'D',
            text: 'Trata-se de gestão *de* processos pontual; o Dono do Processo deve responder apenas pela etapa executada em sua própria unidade hierárquica.',
            explanation:
              'Incorreta. O Dono do Processo responde pelo desempenho global ponta a ponta, justamente atravessando as fronteiras das unidades hierárquicas.',
          },
          {
            key: 'E',
            text: 'O mapeamento do processo deve priorizar exclusivamente os clientes internos da TI, desconsiderando os requisitos de prazo percebidos pelo estudante.',
            explanation:
              'Incorreta. Na gestão por processos, o foco central é o valor entregue ao cliente final (no caso, o estudante/sociedade), e não a conveniência de uma área de apoio.',
          },
        ],
        correct_option: 'C',
        general_commentary:
          'Para classificar no BPM CBOK, pergunte: entrega valor direto ao cidadão/usuário final? Primário. Apoia áreas internas? Suporte. Mede/direciona/governa? Gerenciamento.',
        legal_or_normative_ref: 'ABPMP — Guia BPM CBOK (Conceitos de BPM, Tipos de Processos e Governança).',
        tags: ['BPM CBOK', 'Dono do Processo', 'Silos', 'Setor Público'],
      },
    ],
  },

  'esp-08-4': {
    itemId: 'esp-08-4',
    readingTimeMinutes: 11,
    keywords: [
      'OPM',
      'OPM3 (PMI)',
      'PMMM (Kerzner)',
      'Prado-MMGP',
      'Governança de Projetos',
      'Abordagens Híbridas',
      'Alinhamento Estratégico',
    ],
    theoryMarkdown: `# Gestão de Projetos como Modelo de Gestão Organizacional

Diferentemente do gerenciamento tático de um projeto isolado, a **Gestão de Projetos enquanto modelo de gestão organizacional** — chamada pelo PMI de **OPM (*Organizational Project Management*)** — integra **Projetos, Programas e Portfólios** às capacidades organizacionais (cultura, pessoas, processos e tecnologia) para executar a estratégia institucional com consistência, previsibilidade e geração de valor.

## Governança de Projetos e Alinhamento Estratégico

A **governança organizacional de projetos** estabelece a estrutura de decisão, autoridade, prestação de contas (*accountability*), políticas, auditorias e tolerância a riscos dentro da qual os projetos operam. Ela responde **quem decide o quê** (comitês diretivos, patrocinadores, PMO, gerentes de projeto) e assegura que cada iniciativa contribua para o **PDI** (Plano de Desenvolvimento Institucional) e o **PDTIC** nas IFES — distinguindo-se do *gerenciamento*, que cuida da execução cotidiana dentro dessas regras.

## Modelos de Maturidade em Gerenciamento de Projetos

A maturidade mede o quão consolidada e repetível é a capacidade da organização de entregar projetos com sucesso. Três modelos lideram as cobranças em concursos brasileiros:

| Modelo | Autor / Entidade | Escopo e Estrutura | Estágios / Níveis |
| --- | --- | --- | --- |
| **OPM3** | **PMI** | **3 domínios** (Projetos, Programas e Portfólio); avalia melhores práticas, capacidades e KPIs. | **SMCI:** 1. Padronizar (*Standardize*), 2. Medir (*Measure*), 3. Controlar (*Control*), 4. Melhorar Continuamente (*Improve*). |
| **PMMM** | **Harold Kerzner** | 5 níveis evolutivos (com *benchmarking* explícito no nível 4). | 1. Linguagem Comum; 2. Processos Comuns; 3. Metodologia Singular; 4. *Benchmarking*; 5. Melhoria Contínua. |
| **Prado-MMGP** | **Darci Prado** | Muito usado no Brasil (setorial e corporativo); 7 dimensões (ex.: competências, metodologia, informatização, alinhamento). | 1. Inicial; 2. Conhecido; 3. Padronizado; 4. Gerenciado; 5. Otimizado. |

## Integração de Abordagens: Preditiva, Ágil e Híbrida

O modelo organizacional moderno (em sintonia com o **PMBOK 7ª edição**) abandona o "tamanho único" (*one-size-fits-all*) e promove o ***tailoring*** (adaptação ao contexto):
- **Preditiva (em cascata):** indicada quando escopo, requisitos e tecnologia são estáveis e bem definidos (ex.: obra de datacenter ou aquisição de *switches* padronizados).
- **Ágil (adaptativa):** ideal quando há alta incerteza de requisitos, necessidade de entregas frequentes e aprendizado rápido (ex.: desenvolvimento evolutivo de aplicativo acadêmico).
- **Híbrida:** combina governança/marcos preditivos (como orçamento anual e fases contratuais da Lei nº 14.133/2021) com execução iterativa e incremental em *sprints* na fábrica de software.

> **Atenção de Prova (FAPEC):** Não confunda os níveis do **PMMM de Kerzner** (*Linguagem Comum → Processos Comuns → Metodologia Singular → Benchmarking → Melhoria Contínua*) com os do **Prado-MMGP** (*Inicial → Conhecido → Padronizado → Gerenciado → Otimizado*). Já no **OPM3**, memorize o ciclo **SMCI** (Padronizar, Medir, Controlar, Melhorar) aplicado a Projetos, Programas e Portfólio!`,
    review: {
      summaryBullets: [
        '**OPM (PMI):** integra projetos, programas e portfólios como mecanismo de execução da estratégia organizacional.',
        '**Governança vs. Gerenciamento:** governança define regras, autoridade, papéis e prestação de contas; gerenciamento conduz a entrega no dia a dia.',
        '**OPM3 (PMI):** 3 domínios (Projeto, Programa, Portfólio) e 4 estágios SMCI (Padronizar, Medir, Controlar, Melhorar).',
        '**PMMM (Kerzner):** 1. Linguagem Comum, 2. Processos Comuns, 3. Metodologia Singular, 4. *Benchmarking*, 5. Melhoria Contínua.',
        '**Prado-MMGP e Tailoring:** 5 níveis (Inicial, Conhecido, Padronizado, Gerenciado, Otimizado); uso combinado de abordagens preditivas, ágeis e híbridas.',
      ],
      mindMapMarkdown: `- Gestão de Projetos Organizacional (OPM)
  - Estratégia e Governança
    - Alinhamento com PDI / PDTIC
    - Estrutura de decisão e accountability
    - Comitê diretivo, patrocinador, PMO, GP
  - Modelos de Maturidade
    - OPM3 (PMI): 3 domínios + SMCI (Padronizar, Medir, Controlar, Melhorar)
    - PMMM (Kerzner): Linguagem → Processos → Metodologia Singular → Benchmarking → Melhoria Contínua
    - Prado-MMGP: Inicial → Conhecido → Padronizado → Gerenciado → Otimizado
  - Integração de Abordagens (Tailoring)
    - Preditiva (requisitos estáveis)
    - Ágil (alta incerteza, feedback rápido)
    - Híbrida (marcos contratuais + entregas incrementais)`,
      examTraps: [
        'Trocar os nomes dos níveis de Kerzner (PMMM — Metodologia Singular, Benchmarking) pelos de Prado-MMGP ou CMMI.',
        'Restringir o OPM3 apenas a projetos individuais — ele abrange Projetos, Programas e Portfólio.',
        'Afirmar que no PMMM de Kerzner os níveis nunca podem se sobrepor (Kerzner admite sobreposição parcial de esforços, embora a consolidação siga a ordem).',
        'Achar que organizações públicas só podem usar abordagem preditiva; abordagens híbridas são amplamente recomendadas para software sob contratos públicos.',
      ],
      checklist: [
        {
          id: 'esp-08-4-c1',
          label: 'Sei explicar o conceito de OPM e a diferença entre governança e gerenciamento de projetos.',
        },
        {
          id: 'esp-08-4-c2',
          label: 'Memorizei os 3 domínios e os 4 estágios SMCI do OPM3.',
        },
        {
          id: 'esp-08-4-c3',
          label: 'Sei distinguir os 5 níveis do PMMM (Kerzner) dos 5 níveis do Prado-MMGP.',
        },
        {
          id: 'esp-08-4-c4',
          label: 'Consigo justificar quando escolher abordagem preditiva, ágil ou híbrida em projetos de TI pública.',
        },
      ],
      flashcards: [
        {
          id: 'esp-08-4-f1',
          front: 'Quais são os 5 níveis de maturidade do PMMM de Harold Kerzner?',
          back: '1. Linguagem Comum; 2. Processos Comuns; 3. Metodologia Singular; 4. Benchmarking; 5. Melhoria Contínua.',
        },
        {
          id: 'esp-08-4-f2',
          front: 'Quais são os 4 estágios de melhoria (SMCI) do OPM3 do PMI?',
          back: 'Padronizar (Standardize), Medir (Measure), Controlar (Control) e Melhorar Continuamente (Continuously Improve).',
        },
        {
          id: 'esp-08-4-f3',
          front: 'Quais são os 5 níveis do modelo brasileiro Prado-MMGP?',
          back: '1. Inicial; 2. Conhecido; 3. Padronizado; 4. Gerenciado; 5. Otimizado.',
        },
        {
          id: 'esp-08-4-f4',
          front: 'Como uma abordagem híbrida se aplica a um contrato público de software em uma IFES?',
          back: 'Mantém planejamento macro, orçamento e marcos formais preditivos (alinhados à Lei nº 14.133/2021 e IN 94/2022) enquanto executa o desenvolvimento em ciclos iterativos/sprints com entregas incrementais.',
        },
      ],
    },
    questions: [
      {
        id: 'esp-08-4-q1',
        difficulty: 'easy',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'No Modelo de Maturidade em Gerenciamento de Projetos de Harold Kerzner (PMMM), qual nível sucede imediatamente "Processos Comuns" e caracteriza-se pela consolidação sinérgica das práticas organizacionais em um único conjunto integrado?',
        options: [
          {
            key: 'A',
            text: 'Linguagem Comum.',
            explanation:
              'Incorreta. Linguagem Comum é o Nível 1 do PMMM, anterior a Processos Comuns (Nível 2).',
          },
          {
            key: 'B',
            text: 'Benchmarking.',
            explanation:
              'Incorreta. Benchmarking é o Nível 4 do PMMM, posterior a Metodologia Singular.',
          },
          {
            key: 'C',
            text: 'Gerenciado.',
            explanation:
              'Incorreta. "Gerenciado" é nomenclatura do Nível 4 do Prado-MMGP (e Nível 2 do CMMI), não do PMMM de Kerzner.',
          },
          {
            key: 'D',
            text: 'Metodologia Singular.',
            explanation:
              'Correta! A sequência do PMMM (Kerzner) é: 1. Linguagem Comum → 2. Processos Comuns → 3. Metodologia Singular → 4. Benchmarking → 5. Melhoria Contínua.',
          },
          {
            key: 'E',
            text: 'Otimizado.',
            explanation:
              'Incorreta. "Otimizado" é o Nível 5 do Prado-MMGP; no PMMM de Kerzner, o Nível 5 denomina-se "Melhoria Contínua".',
          },
        ],
        correct_option: 'D',
        general_commentary:
          'Lembre Kerzner (PMMM): Linguagem → Processos → Metodologia Singular → Benchmarking → Melhoria Contínua.',
        legal_or_normative_ref: 'Kerzner, H. — Gestão de Projetos: As Melhores Práticas / Strategic Planning for Project Management (PMMM).',
        tags: ['Maturidade em GP', 'PMMM', 'Kerzner'],
      },
      {
        id: 'esp-08-4-q2',
        difficulty: 'medium',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Acerca do OPM3 (*Organizational Project Management Maturity Model*), desenvolvido pelo PMI, e do modelo brasileiro Prado-MMGP, assinale a alternativa correta.',
        options: [
          {
            key: 'A',
            text: 'O OPM3 avalia exclusivamente a maturidade de projetos individuais, não contemplando programas nem portfólio.',
            explanation:
              'Incorreta. O OPM3 abrange explicitamente os três domínios da gestão organizacional de projetos: Projetos, Programas e Portfólio.',
          },
          {
            key: 'B',
            text: 'O OPM3 estrutura a evolução de processos segundo os estágios Padronizar, Medir, Controlar e Melhorar Continuamente (SMCI).',
            explanation:
              'Correta! O ciclo SMCI (*Standardize, Measure, Control, Continuously Improve*) é a espinha dorsal dos estágios de melhoria do OPM3 nos três domínios (PPP).',
          },
          {
            key: 'C',
            text: 'O Prado-MMGP possui sete níveis de maturidade, variando de G (inicial) até A (em otimização).',
            explanation:
              'Incorreta. A escala de 7 níveis de G a A é do MPS.BR. O Prado-MMGP tem 5 níveis (Inicial, Conhecido, Padronizado, Gerenciado e Otimizado) e 7 dimensões.',
          },
          {
            key: 'D',
            text: 'No Prado-MMGP, o Nível 2 denomina-se "Padronizado" e exige o uso institucional consolidado de indicadores históricos.',
            explanation:
              'Incorreta. No Prado-MMGP, o Nível 2 é "Conhecido" (iniciativas isoladas e capacitação inicial); "Padronizado" é o Nível 3.',
          },
          {
            key: 'E',
            text: 'Governança de projetos e gerenciamento de projetos são sinônimos no OPM, cabendo ao gerente de projeto aprovar o orçamento estratégico do órgão.',
            explanation:
              'Incorreta. Governança define estrutura decisória, autoridade, políticas e aprovação estratégica; gerenciamento foca na execução tática/operacional dentro dessas diretrizes.',
          },
        ],
        correct_option: 'B',
        general_commentary:
          'No Prado-MMGP não confunda: 5 níveis (Inicial, Conhecido, Padronizado, Gerenciado, Otimizado) × 7 dimensões. No OPM3: 3 domínios × 4 estágios SMCI.',
        legal_or_normative_ref: 'PMI — The Standard for Organizational Project Management (OPM) / OPM3; Prado, D. — Maturidade em Gerenciamento de Projetos (MMGP).',
        tags: ['OPM3', 'Prado-MMGP', 'OPM', 'Governança'],
      },
      {
        id: 'esp-08-4-q3',
        difficulty: 'hard',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Uma universidade federal precisa modernizar seu ecossistema acadêmico em dois projetos distintos: o Projeto X trata da ampliação física do datacenter (requisitos técnicos estáveis, alto custo de retrabalho após execução); o Projeto Y trata do novo portal estudantil sob contrato anual com marcos financeiros e orçamentários fixos, porém com funcionalidades de interface que evoluirão conforme o retorno dos estudantes. À luz da gestão organizacional de projetos moderna, qual estratégia de seleção de abordagens (*tailoring*) é a mais adequada?',
        options: [
          {
            key: 'A',
            text: 'Adotar abordagem puramente ágil em ambos os projetos para padronizar a metodologia organizacional em nível máximo.',
            explanation:
              'Incorreta. A maturidade moderna evita "tamanho único": aplicar desenvolvimento puramente ágil a obras físicas de datacenter gera retrabalho custoso e inviável.',
          },
          {
            key: 'B',
            text: 'Adotar abordagem puramente preditiva em ambos os projetos, pois a legislação pública proíbe entregas incrementais em software.',
            explanation:
              'Incorreta. Normas federais como a IN SGD/ME nº 94/2022 e a Lei nº 14.133/2021 permitem e incentivam entregas iterativas vinculadas a resultados/ordens de serviço.',
          },
          {
            key: 'C',
            text: 'Adotar abordagem ágil no Projeto X (pelo alto risco físico) e preditiva no Projeto Y (pela existência de estudantes como usuários).',
            explanation:
              'Incorreta. Inverte completamente a adequação: requisitos estáveis/alto custo de mudança pedem abordagem preditiva; incerteza de interface com *feedback* contínuo pede ciclos adaptativos.',
          },
          {
            key: 'D',
            text: 'Cancelar o alinhamento ao PDTIC no Projeto Y, uma vez que projetos com ciclos iterativos dispensam governança e orçamento.',
            explanation:
              'Incorreta. Abordagens ágeis e híbridas continuam integralmente submetidas à governança, ao orçamento e ao alinhamento estratégico do PDTIC.',
          },
          {
            key: 'E',
            text: 'Adotar abordagem preditiva no Projeto X e abordagem híbrida no Projeto Y, combinando marcos contratuais/orçamentários preditivos com execução iterativa e incremental.',
            explanation:
              'Correta! O Projeto X tem escopo estável e alto custo de mudança (preditivo). O Projeto Y une restrições contratuais/orçamentárias fixas com evolução incremental de interface a partir de *feedback* (híbrido).',
          },
        ],
        correct_option: 'E',
        general_commentary:
          'Em provas atuais (pós-PMBOK 7), *tailoring* (adaptação) significa escolher a abordagem — preditiva, ágil ou híbrida — conforme estabilidade dos requisitos, custo de mudança e restrições de governança.',
        legal_or_normative_ref: 'PMI — Guia PMBOK (7ª ed., Domínio de Abordagem de Desenvolvimento e Ciclo de Vida / Adaptação).',
        tags: ['Tailoring', 'Abordagem Híbrida', 'OPM', 'PMBOK 7'],
      },
    ],
  },

  'esp-08-5': {
    itemId: 'esp-08-5',
    readingTimeMinutes: 14,
    keywords: [
      'Missão, Visão e Valores',
      'SWOT / FOFA',
      '5 Forças de Porter',
      'Matriz GUT',
      'Balanced Scorecard (BSC)',
      'OKRs e 5W2H',
      'PDI e PDTIC',
    ],
    theoryMarkdown: `# Planejamento Estratégico

O **Planejamento Estratégico** é o processo contínuo e sistêmico pelo qual a organização define seu direcionamento de longo prazo, analisa os ambientes interno e externo, formula objetivos e traduz a estratégia em metas e planos de ação.

## Níveis de Planejamento e Identidade Organizacional

- **Estratégico:** longo prazo, alta administração, visão global da instituição (forte interação com o ambiente externo).
- **Tático:** médio prazo, gerência intermediária/unidades (pró-reitorias, diretorias), desdobra a estratégia em planos departamentais.
- **Operacional:** curto prazo, supervisão/equipes, foca em tarefas, rotinas, cronogramas e eficiência.

O referencial estratégico baseia-se em **Missão** (razão de ser atual — *para que existimos?*), **Visão** (estado futuro desejado — *onde queremos chegar?*) e **Valores** (princípios éticos e crenças inegociáveis que guiam condutas).

## Principais Ferramentas de Diagnóstico, Priorização e Execução

| Ferramenta | Dimensões / Estrutura | Foco de Uso |
| --- | --- | --- |
| **SWOT (FOFA)** | **Interno (controlável):** Forças e Fraquezas. **Externo (não controlável):** Oportunidades e Ameaças. | Diagnóstico situacional e cruzamento estratégico. |
| **5 Forças de Porter** | Rivalidade entre concorrentes; novos entrantes; substitutos; poder dos clientes; poder dos fornecedores. | Análise de atratividade e competitividade do setor (externo). |
| **Matriz GUT** | **G**ravidade × **U**rgência × **T**endência (notas de 1 a 5; multiplicação gera ranking de 1 a 125). | Priorização de problemas/demandas críticas. |
| **BSC (Kaplan & Norton)** | 4 perspectivas: **Financeira**, **Clientes**, **Processos Internos** e **Aprendizado e Crescimento**. | Traduzir estratégia em mapas estratégicos e indicadores balanceados. |
| **OKRs** | *Objectives* (qualitativos, inspiradores) + *Key Results* (quantitativos, mensuráveis, com prazo). | Alinhamento ágil de metas em ciclos curtos (ex.: trimestrais). |
| **5W2H** | *What, Why, Where, When, Who* + *How, How much*. | Plano de ação operacional objetivo. |

## Particularidade do BSC no Setor Público e Instrumentos das IFES

Nas empresas privadas, a perspectiva **Financeira** ocupa o topo do mapa estratégico do **Balanced Scorecard (BSC)**. **No setor público, isso se inverte:** a missão institucional — voltada ao **Cidadão / Sociedade** — ocupa o **topo**, enquanto a perspectiva **Orçamentária/Financeira** atua como **meio (viabilizadora/restrição)** para financiar os processos e o aprendizado organizacional.

Nas Instituições Federais de Ensino Superior (IFES), como a **UFMS**, o planejamento articula-se em cascata:
- **PDI (Plano de Desenvolvimento Institucional):** instrumento estratégico maior (geralmente quinquenal), que reúne missão, visão, metas acadêmicas, gestão e projeto pedagógico institucional (PPI).
- **PDTIC (Plano Diretor de Tecnologia da Informação e Comunicação):** instrumento **tático-estratégico de TI**, obrigatório para órgãos do SISP, que diagnostica, planeja e prioriza recursos e contratações de TIC **alinhados ao PDI** e à Estratégia de Governo Digital (EGD).

> **Atenção de Prova (FAPEC):** Três pegadinhas clássicas: (1) na **SWOT**, fatores **internos** são Forças/Fraquezas e **externos** são Oportunidades/Ameaças — nunca chame "corte orçamentário do governo federal" de fraqueza interna, é **ameaça**!; (2) na **Matriz GUT**, as notas são **multiplicadas** (**G × U × T**), não somadas; (3) no **BSC público**, **Sociedade/Cidadão** fica no topo, não lucro!`,
    review: {
      summaryBullets: [
        '**3 níveis:** Estratégico (longo prazo/global), Tático (médio prazo/unidades) e Operacional (curto prazo/rotinas).',
        '**SWOT (FOFA):** Interno = Forças e Fraquezas (controláveis); Externo = Oportunidades e Ameaças (incontroláveis).',
        '**BSC no setor público:** 4 perspectivas, com **Cidadão/Sociedade (Missão)** no topo e perspectiva **Financeira/Orçamentária** como base ou restrição.',
        '**GUT, OKR e 5W2H:** GUT multiplica G × U × T (1 a 5); OKR une Objetivo qualitativo + KR mensurável; 5W2H estrutura planos de ação.',
        '**IFES:** o **PDTIC** (TI) desdobra e se alinha ao **PDI** (estratégia global da universidade), fundamentando contratações de TIC.',
      ],
      mindMapMarkdown: `- Planejamento Estratégico
  - Níveis e Identidade
    - Estratégico (longo) → Tático (médio) → Operacional (curto)
    - Missão (razão de ser), Visão (futuro), Valores (princípios)
  - Diagnóstico e Priorização
    - SWOT / FOFA (Interno: F/F | Externo: O/A)
    - 5 Forças de Porter (concorrentes, entrantes, substitutos, clientes, fornecedores)
    - Matriz GUT (G × U × T → 1 a 125)
  - Desdobramento e Execução
    - BSC (4 perspectivas; no público, Cidadão/Sociedade no topo!)
    - OKRs (Objetivos qualitativos + KRs quantitativos)
    - 5W2H (plano de ação)
  - Setor Público / IFES
    - PDI (estratégico institucional)
    - PDTIC (diretor de TIC, alinhado ao PDI)`,
      examTraps: [
        'Classificar mudança na legislação, crise econômica ou corte federal como "Fraqueza" na SWOT (é variável externa = Ameaça).',
        'Somar G + U + T na Matriz GUT em vez de multiplicar G × U × T.',
        'Colocar a perspectiva Financeira no topo do mapa estratégico do BSC no setor público (no público, o topo é Cidadão/Sociedade/Missão).',
        'Incluir "Governo" ou "Tecnologia" como uma das 5 Forças de Porter clássicas (elas atuam como fatores macroambientais que influenciam as 5 forças).',
      ],
      checklist: [
        {
          id: 'esp-08-5-c1',
          label: 'Distingo com clareza Missão, Visão e Valores e os 3 níveis de planejamento.',
        },
        {
          id: 'esp-08-5-c2',
          label: 'Classifico corretamente fatores internos (F/F) e externos (O/A) na matriz SWOT.',
        },
        {
          id: 'esp-08-5-c3',
          label: 'Sei calcular e ordenar demandas na Matriz GUT (G × U × T) e descrever as 4 perspectivas do BSC público.',
        },
        {
          id: 'esp-08-5-c4',
          label: 'Sei explicar a relação entre OKR, 5W2H, PDI e PDTIC na UFMS.',
        },
      ],
      flashcards: [
        {
          id: 'esp-08-5-f1',
          front: 'Qual é o ajuste fundamental do Balanced Scorecard (BSC) quando aplicado ao setor público?',
          back: 'A perspectiva do Cidadão/Sociedade (cumprimento da missão institucional) vai para o topo do mapa estratégico, e a perspectiva Financeira/Orçamentária atua como meio/restrição.',
        },
        {
          id: 'esp-08-5-f2',
          front: 'Na análise SWOT, qual é a diferença entre Fraqueza e Ameaça?',
          back: 'Fraqueza é fator interno e controlável pela organização (ex.: equipe subdimensionada); Ameaça é fator externo e não controlável (ex.: nova lei restritiva ou ataque cibernético global).',
        },
        {
          id: 'esp-08-5-f3',
          front: 'O que significa o "T" na Matriz GUT e como se obtém a pontuação final?',
          back: 'Tendência (potencial de o problema piorar se nada for feito). A pontuação final é obtida pela multiplicação G × U × T (cada critério de 1 a 5).',
        },
        {
          id: 'esp-08-5-f4',
          front: 'Quais são os 2 "H" da ferramenta 5W2H?',
          back: 'How (como será feito — método/procedimento) e How much (quanto custará — orçamento/recursos).',
        },
      ],
    },
    questions: [
      {
        id: 'esp-08-5-q1',
        difficulty: 'easy',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Durante a elaboração do PDTIC da UFMS, a comissão utilizou a matriz SWOT (FOFA) e listou os seguintes itens: (I) alta qualificação técnica dos analistas de TI concursados; (II) indisponibilidade de documentação atualizada dos sistemas legados; (III) lançamento de linha federal de fomento para transformação digital nas universidades; e (IV) contingenciamento orçamentário determinado pelo governo federal. Esses itens correspondem, respectivamente, a:',
        options: [
          {
            key: 'A',
            text: 'Oportunidade, Ameaça, Força e Fraqueza.',
            explanation:
              'Incorreta. Inverteu totalmente os ambientes interno e externo.',
          },
          {
            key: 'B',
            text: 'Força, Fraqueza, Oportunidade e Ameaça.',
            explanation:
              'Correta! (I) equipe qualificada = ponto interno positivo (Força); (II) falta de documentação = ponto interno negativo (Fraqueza); (III) edital federal de fomento = fator externo favorável (Oportunidade); (IV) contingenciamento federal = fator externo desfavorável (Ameaça).',
          },
          {
            key: 'C',
            text: 'Força, Ameaça, Oportunidade e Fraqueza.',
            explanation:
              'Incorreta. Inverteu (II) Fraqueza (interno) com (IV) Ameaça (externo).',
          },
          {
            key: 'D',
            text: 'Força, Fraqueza, Ameaça e Oportunidade.',
            explanation:
              'Incorreta. Inverteu os fatores externos (III) e (IV).',
          },
          {
            key: 'E',
            text: 'Oportunidade, Fraqueza, Força e Ameaça.',
            explanation:
              'Incorreta. Equipe própria qualificada é fator interno (Força), e linha de fomento externa é Oportunidade.',
          },
        ],
        correct_option: 'B',
        general_commentary:
          'Teste rápido na SWOT: a organização controla? Sim → Interno (Força/Fraqueza). Não controla diretamente? Externo (Oportunidade/Ameaça).',
        legal_or_normative_ref: 'Chiavenato & Sapiro — Planejamento Estratégico; Guia de Elaboração de PDTIC (SISP/SGD).',
        tags: ['SWOT', 'FOFA', 'Planejamento Estratégico', 'PDTIC'],
      },
      {
        id: 'esp-08-5-q2',
        difficulty: 'medium',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'A coordenação de sistemas da UFMS avaliou três problemas críticos usando a Matriz GUT (escala de 1 a 5): Problema P1 (G=5, U=3, T=5); Problema P2 (G=4, U=5, T=4); e Problema P3 (G=5, U=5, T=3). Considerando o cálculo padrão da Matriz GUT, qual é a ordem de prioridade do mais prioritário para o menos prioritário?',
        options: [
          {
            key: 'A',
            text: 'P2 (80), seguido por empate entre P1 (75) e P3 (75).',
            explanation:
              'Correta! Multiplicando G × U × T: P1 = 5 × 3 × 5 = 75; P2 = 4 × 5 × 4 = 80; P3 = 5 × 5 × 3 = 75. Logo, P2 (80) é o mais prioritário, seguido por empate técnico entre P1 e P3 (75).',
          },
          {
            key: 'B',
            text: 'Empate triplo entre P1, P2 e P3, todos com 13 pontos.',
            explanation:
              'Incorreta. O valor 13 decorre da SOMA (5+3+5 = 13; 4+5+4 = 13; 5+5+3 = 13), erro clássico de prova! A Matriz GUT usa multiplicação.',
          },
          {
            key: 'C',
            text: 'P3 (125), seguido por P1 (75) e P2 (80).',
            explanation:
              'Incorreta. P3 = 5 × 5 × 3 = 75 (não 125; 125 seria 5 × 5 × 5), além de 75 ser menor que 80.',
          },
          {
            key: 'D',
            text: 'P1 (85), seguido por P2 (80) e P3 (75).',
            explanation:
              'Incorreta. Erro aritmético em P1: 5 × 3 × 5 = 75, não 85.',
          },
          {
            key: 'E',
            text: 'P3 (80), seguido por P2 (75) e P1 (60).',
            explanation:
              'Incorreta. Todos os produtos estão trocados ou errados: P2 = 80, P1 = 75 e P3 = 75.',
          },
        ],
        correct_option: 'A',
        general_commentary:
          'Note como a soma empata todos em 13, justamente para pegar quem esquece que a Matriz GUT MULTIPLICA (G × U × T). Em caso de empate no produto (P1 e P3 = 75), costuma-se desempatar por Gravidade, depois Urgência.',
        legal_or_normative_ref: 'Kepner & Tregoe — Matriz GUT (Gravidade, Urgência e Tendência).',
        tags: ['Matriz GUT', 'Priorização', 'Planejamento Estratégico'],
      },
      {
        id: 'esp-08-5-q3',
        difficulty: 'hard',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Sobre a adaptação do *Balanced Scorecard* (BSC) às universidades públicas federais e sua articulação com OKRs, 5W2H, PDI e PDTIC, assinale a alternativa correta.',
        options: [
          {
            key: 'A',
            text: 'No setor público, o BSC mantém obrigatoriamente a perspectiva Financeira no topo da hierarquia causal, subordinando a entrega de valor à sociedade à maximização de superávit.',
            explanation:
              'Incorreta. Segundo Kaplan e Norton, em órgãos públicos e entidades sem fins lucrativos o objetivo último é a missão (Cidadão/Sociedade) no topo; a perspectiva orçamentária/financeira atua como meio ou restrição.',
          },
          {
            key: 'B',
            text: 'Nos OKRs, os *Key Results* (Resultados-Chave) devem ser enunciados qualitativos, subjetivos e inspiradores, enquanto os *Objectives* devem ser fórmulas numéricas.',
            explanation:
              'Incorreta. Inverteu: *Objectives* são qualitativos e inspiradores ("onde queremos chegar"); *Key Results* são quantitativos, mensuráveis e verificáveis ("como sabemos que chegamos").',
          },
          {
            key: 'C',
            text: 'No BSC adaptado ao setor público, a perspectiva do Cidadão/Sociedade (missão institucional) ocupa o topo, sendo sustentada por processos internos, aprendizado e crescimento e viabilizada pela gestão orçamentária/financeira; nas IFES, o PDTIC desdobra e se alinha ao PDI.',
            explanation:
              'Correta! Descreve com precisão a inversão do topo do BSC no setor público e o alinhamento hierárquico entre PDI (estratégico institucional) e PDTIC (diretor de TIC).',
          },
          {
            key: 'D',
            text: 'O PDTIC possui hierarquia superior ao PDI nas IFES, determinando a missão acadêmica da universidade para que a reitoria adapte seus cursos à infraestrutura de TI.',
            explanation:
              'Incorreta. A TI é meio para a estratégia institucional: o PDTIC é subordinado e alinhado ao PDI, nunca o contrário.',
          },
          {
            key: 'E',
            text: 'A ferramenta 5W2H substitui a análise das 5 Forças de Porter ao medir a rivalidade entre concorrentes e o poder de barganha dos fornecedores.',
            explanation:
              'Incorreta. 5W2H é uma ferramenta operacional de plano de ação (o quê, por quê, onde, quando, quem, como, quanto custa), sem relação com diagnóstico setorial de Porter.',
          },
        ],
        correct_option: 'C',
        general_commentary:
          'Cadeia estratégica nas IFES: EGD/Políticas Públicas → PDI → PDTIC → PCA (contratações). No BSC público, Cidadão/Sociedade no topo; nos OKRs, Objetivo = qualitativo e KR = quantitativo.',
        legal_or_normative_ref: 'Kaplan & Norton — Mapas Estratégicos / BSC no Setor Público; Decreto nº 9.235/2017 (PDI); Guia de PDTIC do SISP.',
        tags: ['BSC', 'OKR', 'PDI', 'PDTIC', 'Setor Público'],
      },
    ],
  },

  'esp-08-6': {
    itemId: 'esp-08-6',
    readingTimeMinutes: 10,
    keywords: [
      'Conflito Funcional e Disfuncional',
      'Visão Interacionista',
      'Níveis de Gravidade',
      'Thomas-Kilmann',
      'Estilos PMBOK',
      'Negociação Integrativa',
      'Mediação',
    ],
    theoryMarkdown: `# Administração de Conflitos

Em projetos de software — onde equipes multidisciplinares disputam prazos, prioridades, arquitetura e recursos escassos — o **conflito** é inevitável. A forma como é gerenciado determina se ele destrói o desempenho ou impulsiona a inovação.

## Evolução das Visões sobre Conflito (Robbins) e Natureza

1. **Visão Tradicional:** todo conflito é prejudicial, sinal de falha gerencial ou má comunicação, e deve ser **evitado/eliminado**.
2. **Visão das Relações Humanas:** o conflito é **natural e inevitável** em qualquer grupo; deve ser aceito e, ocasionalmente, pode beneficiar o desempenho.
3. **Visão Interacionista (contemporânea):** um nível mínimo e contínuo de conflito deve ser **encorajado** para manter o grupo autocrítico, criativo e viável, evitando apatia e conformismo.

Quanto aos resultados, o conflito divide-se em **funcional (construtivo)** — apoia os objetivos do grupo e melhora decisões (típico de conflitos moderados de tarefa/ideias) — e **disfuncional (destrutivo)** — atrapalha o desempenho e desgasta relações (típico de conflitos interpessoais/emocionais).

## Níveis de Gravidade do Conflito (Chiavenato)

- **Conflito Percebido (latente):** as partes percebem objetivamente a existência de interesses ou metas potencialmente divergentes.
- **Conflito Sentido / Experienciado (velado):** envolve **emoções** (hostilidade, raiva, medo, desconfiança), ainda sem manifestação aberta.
- **Conflito Manifesto (aberto):** expressa-se por **comportamento visível** (discussões, bloqueios, sabotagem, recusa de cooperação).

## Os 5 Estilos de Gestão de Conflitos (Thomas-Kilmann / PMBOK)

Baseiam-se em dois eixos: **Assertividade** (foco nos próprios interesses) e **Cooperatividade** (foco nos interesses da outra parte).

| Estilo (PMBOK / Thomas-Kilmann) | Assertividade | Cooperatividade | Resultado Típico | Quando Usar |
| --- | --- | --- | --- | --- |
| **Colaborar / Resolver Problemas** | Alta | Alta | **Ganha-ganha** (consenso duradouro) | Questões estratégicas onde há tempo e confiança para integrar perspectivas. |
| **Comprometer-se / Conciliar** | Média | Média | **Concessão mútua** (ganho/perda parcial) | Partes com poder equivalente e prazo apertado; solução temporária ou justa. |
| **Suavizar / Acomodar** | Baixa | Alta | **Perde-ganha** (enfatiza acordos) | Quando preservar o relacionamento importa mais que o tema ou você errou. |
| **Forçar / Direcionar** | Alta | Baixa | **Ganha-perde** (imposição/autoridade) | Emergências críticas, incidentes de segurança ou cumprimento legal inegociável. |
| **Retirar-se / Evitar** | Baixa | Baixa | **Perde-perde** (adiamento/recuo) | Assunto trivial, ânimos exaltados (para esfriar) ou falta de informações. |

## Negociação e Mediação

- **Negociação Distributiva:** lógica de **soma zero** ("dividir o bolo fixo"), foco em posições, curto prazo, **ganha-perde**.
- **Negociação Integrativa:** lógica de **soma positiva** ("ampliar o bolo"), foco em **interesses** subjacentes, relacionamento de longo prazo, **ganha-ganha**.
- **Mediação:** intervenção de um **terceiro neutro e imparcial** que facilita o diálogo e ajuda as partes a construírem voluntariamente um acordo — **sem impor decisão** (diferente da arbitragem!).

> **Atenção de Prova (FAPEC):** Para o **PMBOK**, **Colaborar / Resolver Problemas** é a única abordagem que gera consenso verdadeiro e solução **definitiva (ganha-ganha)**, enquanto **Suavizar/Acomodar** e **Retirar-se/Evitar** não resolvem a causa-raiz. E atenção à pegadinha: **Comprometer-se/Conciliar** envolve concessões mútuas (ninguém sai 100% satisfeito — classificado por vários autores e pelo PMBOK como *perde-perde* ou satisfação apenas parcial!).`,
    review: {
      summaryBullets: [
        '**3 visões:** Tradicional (evitar tudo), Relações Humanas (natural/inevitável) e Interacionista (estimular conflito funcional mínimo).',
        '**Funcional vs. Disfuncional:** funcional melhora decisões e inovação; disfuncional prejudica desempenho e clima.',
        '**Níveis de gravidade:** Percebido (latente/cognitivo) → Sentido (velado/emocional) → Manifesto (aberto/comportamental).',
        '**5 estilos (Thomas-Kilmann/PMBOK):** Colaborar (alta/alta), Comprometer-se (média/média), Suavizar (baixa/alta), Forçar (alta/baixa), Retirar-se (baixa/baixa).',
        '**Negociação e Mediação:** distributiva = soma zero (ganha-perde); integrativa = soma positiva (ganha-ganha); mediador facilita sem impor sentença.',
      ],
      mindMapMarkdown: `- Administração de Conflitos
  - Teorias e Natureza
    - Tradicional (negativo) / Relações Humanas (inevitável) / Interacionista (encoraja funcional)
    - Funcional (construtivo) vs. Disfuncional (destrutivo)
    - Níveis: Percebido → Sentido → Manifesto
  - Estilos (Thomas-Kilmann / PMBOK)
    - Colaborar / Resolver problemas (A↑ C↑ — ganha-ganha)
    - Comprometer-se / Conciliar (A↔ C↔ — concessões mútuas)
    - Suavizar / Acomodar (A↓ C↑ — perde-ganha)
    - Forçar / Direcionar (A↑ C↓ — ganha-perde)
    - Retirar-se / Evitar (A↓ C↓ — recuo/adiamento)
  - Resolução Alternativa
    - Negociação Distributiva (soma zero) vs. Integrativa (ganha-ganha)
    - Mediação (terceiro imparcial, acordo voluntário)`,
      examTraps: [
        'Confundir Colaborar (ganha-ganha, todos os interesses atendidos) com Comprometer-se/Conciliar (ambos cedem algo, ganho parcial).',
        'Achar que a visão das Relações Humanas estimula ativamente conflitos — quem encoraja um nível mínimo de conflito funcional é a visão INTERACIONISTA.',
        'Afirmar que o estilo Forçar/Direcionar nunca deve ser usado: ele é adequado em emergências críticas ou exigências legais/de segurança.',
        'Dizer que o mediador decide e impõe a solução às partes (isso é arbitragem; na mediação as próprias partes constroem o acordo).',
      ],
      checklist: [
        {
          id: 'esp-08-6-c1',
          label: 'Distingo as visões tradicional, das relações humanas e interacionista sobre conflitos.',
        },
        {
          id: 'esp-08-6-c2',
          label: 'Sei diferenciar os níveis percebido, sentido e manifesto de um conflito.',
        },
        {
          id: 'esp-08-6-c3',
          label: 'Posso mapear os 5 estilos de Thomas-Kilmann nos eixos Assertividade × Cooperatividade.',
        },
        {
          id: 'esp-08-6-c4',
          label: 'Diferencio negociação distributiva, negociação integrativa, mediação e arbitragem.',
        },
      ],
      flashcards: [
        {
          id: 'esp-08-6-f1',
          front: 'Qual estilo de Thomas-Kilmann / PMBOK combina baixa assertividade e alta cooperatividade?',
          back: 'Suavizar / Acomodar — enfatiza áreas de acordo, minimiza divergências e cede aos interesses da outra parte (perde-ganha).',
        },
        {
          id: 'esp-08-6-f2',
          front: 'Qual é a diferença entre visão das Relações Humanas e visão Interacionista do conflito?',
          back: 'Relações Humanas aceita o conflito como natural e inevitável; Interacionista vai além e encoraja um nível mínimo de conflito funcional para combater a apatia e estimular a inovação.',
        },
        {
          id: 'esp-08-6-f3',
          front: 'Em que nível de gravidade o conflito envolve hostilidade e ansiedade, porém ainda não foi expressado abertamente?',
          back: 'Conflito Sentido (ou experienciado / velado).',
        },
        {
          id: 'esp-08-6-f4',
          front: 'Qual é a diferença essencial entre negociação distributiva e integrativa?',
          back: 'Distributiva é de soma zero (ganha-perde, divide recurso fixo); integrativa é de soma positiva (ganha-ganha, foca interesses mútuos e amplia soluções).',
        },
      ],
    },
    questions: [
      {
        id: 'esp-08-6-q1',
        difficulty: 'easy',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Durante uma discussão técnica sobre a arquitetura de microsserviços de um novo sistema da UFMS, dois arquitetos discordam da solução proposta. O gerente de projetos reúne ambos, incentiva o diálogo aberto baseado em evidências e incorpora múltiplas perspectivas até alcançar um consenso duradouro em que ambas as partes se comprometem com a decisão. Segundo o PMBOK e o modelo de Thomas-Kilmann, essa técnica denomina-se:',
        options: [
          {
            key: 'A',
            text: 'Retirar-se / Evitar.',
            explanation:
              'Incorreta. Retirar-se/Evitar consiste em recuar ou adiar o problema, sem buscar solução imediata.',
          },
          {
            key: 'B',
            text: 'Suavizar / Acomodar.',
            explanation:
              'Incorreta. Suavizar/Acomodar minimiza divergências e faz uma parte ceder à outra para preservar harmonia superficial.',
          },
          {
            key: 'C',
            text: 'Colaborar / Resolver problemas.',
            explanation:
              'Correta! Colaborar/Resolver problemas combina alta assertividade e alta cooperatividade, integrando pontos de vista distintos para chegar a um consenso genuíno e duradouro (ganha-ganha).',
          },
          {
            key: 'D',
            text: 'Forçar / Direcionar.',
            explanation:
              'Incorreta. Forçar/Direcionar impõe um ponto de vista em detrimento do outro, gerando situação ganha-perde.',
          },
          {
            key: 'E',
            text: 'Arbitragem unilateral.',
            explanation:
              'Incorreta. Não integra os 5 estilos de Thomas-Kilmann; além disso, houve construção consensual, não imposição unilateral.',
          },
        ],
        correct_option: 'C',
        general_commentary:
          'No PMBOK, "incorporar múltiplos pontos de vista + diálogo aberto + consenso + comprometimento" é a definição literal de Colaborar / Resolver problemas.',
        legal_or_normative_ref: 'PMI — Guia PMBOK (Gerenciamento de Recursos / Conflitos); Modelo Thomas-Kilmann (TKI).',
        tags: ['Conflitos', 'Thomas-Kilmann', 'PMBOK', 'Colaborar'],
      },
      {
        id: 'esp-08-6-q2',
        difficulty: 'medium',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Em relação às abordagens teóricas do conflito e aos seus níveis de gravidade na administração, assinale a alternativa correta.',
        options: [
          {
            key: 'A',
            text: 'Na visão tradicional, o conflito deve ser estimulado em nível moderado para evitar a estagnação organizacional.',
            explanation:
              'Incorreta. Essa é a visão interacionista; a visão tradicional considera todo conflito prejudicial e a ser evitado.',
          },
          {
            key: 'B',
            text: 'O conflito disfuncional ocorre exclusivamente na fase de conflito percebido, sendo sempre benéfico para a inovação de software.',
            explanation:
              'Incorreta. O conflito disfuncional é destrutivo e prejudica o desempenho do grupo, podendo manifestar-se em comportamento aberto de bloqueio ou hostilidade.',
          },
          {
            key: 'C',
            text: 'O conflito manifesto caracteriza-se pela percepção silenciosa de divergência, sem qualquer emoção negativa ou atitude visível.',
            explanation:
              'Incorreta. Percepção inicial sem comportamento aberto é conflito percebido (latente); o manifesto expressa-se por comportamento observável.',
          },
          {
            key: 'D',
            text: 'Na visão das relações humanas, todo conflito de relacionamento pessoal deve ser incentivado pela chefia como motor de produtividade.',
            explanation:
              'Incorreta. A visão das relações humanas aceita o conflito como natural/inevitável (não o incentiva ativamente); além disso, conflitos interpessoais emocionais tendem a ser disfuncionais.',
          },
          {
            key: 'E',
            text: 'Na visão interacionista, um grau mínimo de conflito funcional é considerado positivo por estimular a autocrítica, a criatividade e a adaptação à mudança.',
            explanation:
              'Correta! A visão interacionista propõe que grupos totalmente harmoniosos e estáticos tendem à apatia, devendo manter nível moderado de conflito funcional/construtivo.',
          },
        ],
        correct_option: 'E',
        general_commentary:
          'Distinga com rigor: Tradicional (todo conflito é ruim) × Relações Humanas (natural/aceitar) × Interacionista (encorajar conflito funcional mínimo).',
        legal_or_normative_ref: 'Robbins, S. P. — Comportamento Organizacional; Chiavenato, I. — Gestão de Pessoas.',
        tags: ['Conflitos', 'Visão Interacionista', 'Conflito Funcional', 'Níveis'],
      },
      {
        id: 'esp-08-6-q3',
        difficulty: 'hard',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Considere três situações vividas por um Analista de TI na gestão de projetos da UFMS: (I) durante um ataque de *ransomware* em produção, o coordenador determina imediatamente o isolamento da rede sem aguardar consenso com as unidades usuárias; (II) duas pró-reitorias disputam a ordem de entrega de dois módulos com prazo legal iminente e, após diálogo, cada uma aceita receber metade de suas funcionalidades na primeira versão e a outra metade na seguinte; e (III) um facilitador neutro da ouvidoria auxilia duas equipes em impasse a identificar interesses comuns e redigir voluntariamente um termo de acordo, sem poder de impor decisão. As situações (I), (II) e (III) correspondem, respectivamente, a:',
        options: [
          {
            key: 'A',
            text: 'Colaborar, Suavizar e Arbitragem.',
            explanation:
              'Incorreta. (I) é imposição emergencial (Forçar); (II) envolve concessão mútua (Comprometer-se); (III) não impõe decisão, logo é Mediação, não Arbitragem.',
          },
          {
            key: 'B',
            text: 'Forçar/Direcionar, Colaborar e Mediação.',
            explanation:
              'Incorreta. Em (II), nenhuma das pró-reitorias teve 100% do escopo imediato atendido — ambas cederam parcialmente, o que caracteriza Comprometer-se/Conciliar, e não Colaborar.',
          },
          {
            key: 'C',
            text: 'Retirar-se/Evitar, Comprometer-se/Conciliar e Negociação Distributiva.',
            explanation:
              'Incorreta. Em (I) houve ação firme e direta em emergência (Forçar/Direcionar), e (III) descreve claramente Mediação (com terceiro imparcial).',
          },
          {
            key: 'D',
            text: 'Forçar/Direcionar, Comprometer-se/Conciliar e Mediação.',
            explanation:
              'Correta! (I) Emergência crítica de segurança exige decisão rápida por autoridade (Forçar/Direcionar — alta assertividade, baixa cooperatividade); (II) ambas as partes cedem algo para obter solução intermediária sob prazo apertado (Comprometer-se/Conciliar — média assertividade, média cooperatividade); (III) terceiro imparcial facilita acordo voluntário sem impor sentença (Mediação).',
          },
          {
            key: 'E',
            text: 'Forçar/Direcionar, Suavizar/Acomodar e Conciliação Distributiva.',
            explanation:
              'Incorreta. Em (II) ambas cederam igualmente (Comprometer-se), enquanto em Suavizar/Acomodar apenas uma parte cede aos desejos da outra.',
          },
        ],
        correct_option: 'D',
        general_commentary:
          'Guarde o gatilho de cada estilo situacional: emergência/segurança → Forçar; ambos cedem um pouco ("meio-termo") → Comprometer-se/Conciliar; terceiro imparcial sem poder decisório → Mediação.',
        legal_or_normative_ref: 'PMI — Guia PMBOK; Thomas-Kilmann Conflict Mode Instrument; Lei nº 13.140/2015 (Mediação — conceito geral).',
        tags: ['Forçar', 'Comprometer-se', 'Mediação', 'Estudo de Caso'],
      },
    ],
  },

  'esp-09-1': {
    itemId: 'esp-09-1',
    readingTimeMinutes: 12,
    keywords: [
      'BABOK v3 (IIBA)',
      'PMI-PBA',
      'BACCM',
      '6 Áreas de Conhecimento',
      'Requisitos de Transição',
      'Business Case e Gap',
      'MoSCoW',
    ],
    theoryMarkdown: `# Análise de Negócios (Fundamentos, Técnicas e Práticas)

Segundo o **Guia BABOK v3** (publicado pelo **IIBA** — *International Institute of Business Analysis*), **Análise de Negócios** é a prática que permite **mudanças** em uma organização ao definir **necessidades** e recomendar **soluções** que entreguem **valor** às **partes interessadas**. De modo complementar, o **PMI** trata o tema em *The PMI Guide to Business Analysis* (referência da certificação **PMI-PBA**), integrando a análise de negócios à gestão de projetos, programas e portfólio.

## BACCM — Modelo de Conceito Central de Análise de Negócios

O **BACCM** (*Business Analysis Core Concept Model*) reúne **6 conceitos centrais**, todos de **igual importância e interdependentes** (sem hierarquia entre si):
1. **Mudança (*Change*):** ato de transformação em resposta a uma necessidade.
2. **Necessidade (*Need*):** problema ou oportunidade a ser endereçado.
3. **Solução (*Solution*):** forma específica de satisfazer uma ou mais necessidades em um contexto.
4. **Parte Interessada (*Stakeholder*):** grupo ou indivíduo relacionado à mudança, necessidade ou solução.
5. **Valor (*Value*):** mérito, importância ou utilidade de algo para uma parte interessada em um contexto (pode ser tangível ou intangível).
6. **Contexto (*Context*):** circunstâncias que influenciam, são influenciadas por e dão entendimento à mudança.

## As 6 Áreas de Conhecimento do BABOK v3

| Área de Conhecimento (BABOK v3) | Foco Principal |
| --- | --- |
| **1. Planejamento e Monitoramento da AN** | Organizar e coordenar esforços, governança, engajamento de *stakeholders* e métricas da análise. |
| **2. Elicitação e Colaboração** | Preparar, conduzir e confirmar a elicitação, comunicando e colaborando continuamente com *stakeholders*. |
| **3. Gerenciamento do Ciclo de Vida de Requisitos** | Rastrear, manter, priorizar, avaliar mudanças e aprovar requisitos do início à descontinuação. |
| **4. Análise Estratégica** | Entender o estado atual, definir o estado futuro, avaliar riscos e propor estratégia de mudança. |
| **5. Análise de Requisitos e Definição de Design** | Especificar, modelar, verificar, validar requisitos e definir opções de *design* e arquitetura de requisitos. |
| **6. Avaliação de Solução** | Medir o desempenho da solução em uso, identificar limitações internas/externas e recomendar ações para maximizar valor. |

## Classificação de Requisitos e Principais Técnicas

O BABOK v3 classifica requisitos em 4 tipos: **Negócio** (objetivos/resultados maiores), **Partes Interessadas** (necessidades de grupos específicos), **Solução** (funcionais e não funcionais/qualidade de serviço) e **Transição** (capacidades **temporárias** para migrar do estado atual ao futuro — ex.: migração de dados legados e capacitação).

Entre as 50 técnicas do BABOK v3, destacam-se em provas:
- **Business Case:** justifica a viabilidade econômica, estratégica e de riscos de uma iniciativa.
- **Business Model Canvas:** quadro visual com 9 blocos para descrever como a organização cria, entrega e captura valor.
- **Benchmarking:** comparação com referenciais de excelência internos ou externos.
- **Análise de Lacunas (*Gap Analysis*):** compara o **estado atual (*as-is*)** com o **estado futuro (*to-be*)** para identificar capacidades faltantes.
- **MoSCoW:** priorização em **M**ust have (obrigatório), **S**hould have (importante), **C**ould have (desejável) e **W**on't have (não será feito agora).
- **Mapa / Matriz de Stakeholders:** identifica influência, poder, interesse e estratégia de engajamento (ex.: matriz Poder × Interesse).

> **Atenção de Prova (FAPEC):** Dois detalhes de ouro do **BABOK v3**: (1) as 6 áreas de conhecimento **NÃO são fases sequenciais** (podem ocorrer em paralelo ou de modo iterativo em projetos ágeis e preditivos); e (2) **Requisitos de Transição** têm caráter **temporário** — após concluir a migração ao estado futuro (ex.: carga inicial de dados ou treinamento), eles deixam de ser necessários!`,
    review: {
      summaryBullets: [
        '**Referenciais:** BABOK v3 (IIBA) e Guia de Análise de Negócios do PMI (certificação PMI-PBA).',
        '**BACCM (6 conceitos centrais):** Mudança, Necessidade, Solução, Parte Interessada, Valor e Contexto (sem hierarquia entre si).',
        '**6 Áreas de Conhecimento (BABOK v3):** Planejamento/Monitoramento, Elicitação/Colaboração, Ciclo de Vida de Requisitos, Análise Estratégica, Análise de Requisitos/Design e Avaliação de Solução.',
        '**4 tipos de requisitos:** Negócio, Partes Interessadas, Solução (funcionais/não funcionais) e **Transição** (temporários!).',
        '**Técnicas-chave:** Business Case, Canvas, Benchmarking, *Gap Analysis* (atual × futuro), MoSCoW e Mapa de Stakeholders.',
      ],
      mindMapMarkdown: `- Análise de Negócios (BABOK v3 / PMI-PBA)
  - BACCM (6 conceitos iguais)
    - Mudança, Necessidade, Solução
    - Parte Interessada, Valor, Contexto
  - 6 Áreas de Conhecimento (não sequenciais)
    - Planejamento e Monitoramento da AN
    - Elicitação e Colaboração
    - Gerenciamento do Ciclo de Vida de Requisitos
    - Análise Estratégica
    - Análise de Requisitos e Definição de Design
    - Avaliação de Solução
  - Requisitos e Técnicas
    - Tipos: Negócio, Stakeholder, Solução (F/NF), Transição
    - Estratégia: Business Case, Canvas, Benchmarking, Gap Analysis
    - Priorização e Atores: MoSCoW, Mapa de Stakeholders`,
      examTraps: [
        'Incluir "Requisito" ou "Projeto" ou "Risco" como um dos 6 conceitos centrais do BACCM (os 6 são: Mudança, Necessidade, Solução, Parte Interessada, Valor e Contexto).',
        'Tratar as 6 áreas de conhecimento do BABOK v3 como fases sequenciais em cascata (elas são agrupamentos lógicos de tarefas).',
        'Confundir "Verificar" requisitos (qualidade/conformidade com padrões de escrita — está bem feito?) com "Validar" requisitos (alinhamento com objetivos de negócio — entrega o valor certo?).',
        'Dizer que Requisitos de Transição permanecem ativos durante toda a operação permanente do sistema (eles são temporários para passar do estado atual ao futuro).',
      ],
      checklist: [
        {
          id: 'esp-09-1-c1',
          label: 'Sei recitar os 6 conceitos centrais do BACCM sem confundir com outros termos.',
        },
        {
          id: 'esp-09-1-c2',
          label: 'Reconheço as 6 áreas de conhecimento do BABOK v3 e o objetivo de cada uma.',
        },
        {
          id: 'esp-09-1-c3',
          label: 'Distingo requisitos de Negócio, Stakeholder, Solução e Transição (além de verificação vs. validação).',
        },
        {
          id: 'esp-09-1-c4',
          label: 'Sei aplicar Business Case, Gap Analysis, Benchmarking, Canvas, MoSCoW e Mapa de Stakeholders.',
        },
      ],
      flashcards: [
        {
          id: 'esp-09-1-f1',
          front: 'Quais são os 6 conceitos centrais do BACCM no BABOK v3?',
          back: 'Mudança (Change), Necessidade (Need), Solução (Solution), Parte Interessada (Stakeholder), Valor (Value) e Contexto (Context).',
        },
        {
          id: 'esp-09-1-f2',
          front: 'O que caracteriza um Requisito de Transição no BABOK v3?',
          back: 'Descreve capacidades temporárias necessárias para migrar a organização do estado atual para o estado futuro (ex.: conversão de dados, operação paralela, treinamento), deixando de ser necessário após a transição.',
        },
        {
          id: 'esp-09-1-f3',
          front: 'O que significa cada letra da técnica de priorização MoSCoW?',
          back: 'Must have (deve ter — essencial), Should have (deveria ter — importante), Could have (poderia ter — desejável) e Won\'t have (não terá neste ciclo).',
        },
        {
          id: 'esp-09-1-f4',
          front: 'Qual área de conhecimento do BABOK v3 avalia o desempenho real de uma solução após sua entrega/uso?',
          back: 'Avaliação de Solução (Solution Evaluation) — mede valor entregue, identifica limitações da solução ou da organização e recomenda ações corretivas.',
        },
      ],
    },
    questions: [
      {
        id: 'esp-09-1-q1',
        difficulty: 'easy',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'O Modelo de Conceito Central de Análise de Negócios (BACCM), apresentado no Guia BABOK v3 (IIBA), estabelece seis conceitos fundamentais, interdependentes e de igual importância. Assinale a alternativa que apresenta **exclusivamente** os seis conceitos do BACCM:',
        options: [
          {
            key: 'A',
            text: 'Mudança, Necessidade, Solução, Parte Interessada, Valor e Contexto.',
            explanation:
              'Correta! Esses são exatamente os 6 conceitos centrais do BACCM (*Change, Need, Solution, Stakeholder, Value, Context*).',
          },
          {
            key: 'B',
            text: 'Projeto, Requisito, Solução, Cliente, Custo e Risco.',
            explanation:
              'Incorreta. Projeto, Requisito, Custo e Risco são termos relevantes, mas não compõem o núcleo de 6 conceitos do BACCM.',
          },
          {
            key: 'C',
            text: 'Mudança, Requisito, Escopo, Parte Interessada, Valor e Qualidade.',
            explanation:
              'Incorreta. Substituiu indevidamente Necessidade, Solução e Contexto por Requisito, Escopo e Qualidade.',
          },
          {
            key: 'D',
            text: 'Estratégia, Necessidade, Solução, Processo, Tecnologia e Contexto.',
            explanation:
              'Incorreta. Estratégia, Processo e Tecnologia não integram os 6 conceitos do BACCM; faltaram Mudança, Parte Interessada e Valor.',
          },
          {
            key: 'E',
            text: 'Mudança, Necessidade, Solução, Parte Interessada, Valor e Cronograma.',
            explanation:
              'Incorreta. O sexto conceito é Contexto (*Context*), e não Cronograma.',
          },
        ],
        correct_option: 'A',
        general_commentary:
          'Guarde o mnemônico BACCM: M–N–S–P–V–C (Mudança, Necessidade, Solução, Parte Interessada, Valor, Contexto). "Requisito" e "Risco" são os distratores mais usados pelas bancas!',
        legal_or_normative_ref: 'IIBA — Guia BABOK v3 (Capítulo 2 — Conceitos Fundamentais de Análise de Negócios / BACCM).',
        tags: ['BABOK v3', 'IIBA', 'BACCM', 'Análise de Negócios'],
      },
      {
        id: 'esp-09-1-q2',
        difficulty: 'medium',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Ao substituir o sistema legado de controle patrimonial da UFMS por uma nova plataforma web, o analista de negócios especificou: "Antes da entrada em produção, os 180 mil registros ativos do banco legado deverão ser saneados e migrados, com capacitação presencial dos servidores responsáveis pelo inventário." De acordo com o esquema de classificação de requisitos do BABOK v3, essa especificação enquadra-se como:',
        options: [
          {
            key: 'A',
            text: 'Requisito de Negócio.',
            explanation:
              'Incorreta. Requisitos de negócio expressam metas e objetivos estratégicos de alto nível que motivam a mudança (ex.: "reduzir em 30% divergências de inventário").',
          },
          {
            key: 'B',
            text: 'Requisito de Transição.',
            explanation:
              'Correta! Requisitos de transição descrevem capacidades temporárias — como migração/conversão de dados e treinamento — necessárias para passar do estado atual para o estado futuro, sendo descartados após a conclusão da transição.',
          },
          {
            key: 'C',
            text: 'Requisito Não Funcional permanente de Portabilidade.',
            explanation:
              'Incorreta. Migração única de dados e capacitação inicial são condições transitórias da implantação, e não qualidades permanentes de execução do software.',
          },
          {
            key: 'D',
            text: 'Requisito Funcional de Operação Contínua.',
            explanation:
              'Incorreta. Requisitos funcionais definem capacidades que o produto deve oferecer continuamente em operação; o enunciado descreve uma atividade temporária pré-produção.',
          },
          {
            key: 'E',
            text: 'Restrição de *Benchmarking* Externo.',
            explanation:
              'Incorreta. *Benchmarking* é uma técnica de comparação com referenciais de mercado, não uma categoria de requisito do BABOK v3.',
          },
        ],
        correct_option: 'B',
        general_commentary:
          'Viu "migração de dados", "operação assistida/paralela", "conversão de cadastros" ou "treinamento inicial" no contexto do BABOK v3? Marque Requisito de Transição!',
        legal_or_normative_ref: 'IIBA — Guia BABOK v3 (Seção 2.3 — Esquema de Classificação de Requisitos).',
        tags: ['BABOK v3', 'Requisitos de Transição', 'Classificação de Requisitos'],
      },
      {
        id: 'esp-09-1-q3',
        difficulty: 'hard',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Um analista de negócios atua em um programa de transformação digital de uma IFES. Primeiro, realiza uma **Análise de Lacunas (*Gap Analysis*)** comparando o estado atual com o estado futuro desejado para definir a estratégia de mudança. Meses depois, já com a solução implantada em produção, mede os indicadores reais de desempenho e investiga por que os servidores de um *campus* do interior ainda não atingiram o benefício esperado. No Guia BABOK v3, essas duas atuações pertencem, respectivamente, às áreas de conhecimento:',
        options: [
          {
            key: 'A',
            text: 'Elicitação e Colaboração; e Planejamento e Monitoramento da Análise de Negócios.',
            explanation:
              'Incorreta. Definir estado atual/futuro e estratégia de mudança pertence à Análise Estratégica; medir o valor entregue pela solução em uso pertence à Avaliação de Solução.',
          },
          {
            key: 'B',
            text: 'Gerenciamento do Ciclo de Vida de Requisitos; e Análise de Requisitos e Definição de Design.',
            explanation:
              'Incorreta. Ciclo de vida cuida de rastreabilidade, manutenção, priorização e aprovação de requisitos; Análise de Requisitos e Design especifica/modela requisitos e opções de design antes da operação.',
          },
          {
            key: 'C',
            text: 'Planejamento e Monitoramento da Análise de Negócios; e Elicitação e Colaboração.',
            explanation:
              'Incorreta. Planejamento e Monitoramento organiza o trabalho da análise de negócios em si (governança, abordagens e métricas do esforço de AN), não as lacunas estratégicas do negócio.',
          },
          {
            key: 'D',
            text: 'Análise Estratégica; e Avaliação de Solução.',
            explanation:
              'Correta! A Análise Estratégica diagnostica o estado atual, define o estado futuro, avalia riscos e define a estratégia de mudança (*Gap Analysis*); a Avaliação de Solução mede o desempenho da solução em operação, identifica limitações organizacionais/técnicas e recomenda ações para ampliar o valor entregue.',
          },
          {
            key: 'E',
            text: 'Análise de Requisitos e Definição de Design; e Gerenciamento do Ciclo de Vida de Requisitos.',
            explanation:
              'Incorreta. Nenhuma das duas foca no pós-implantação (desempenho real em produção) nem na definição macro da estratégia de mudança.',
          },
        ],
        correct_option: 'D',
        general_commentary:
          'Lembre a diferença: Análise Estratégica olha ANTES (estado atual → futuro + riscos + estratégia de mudança); Avaliação de Solução olha o DESEMPENHO real da solução (em piloto ou produção) para remover barreiras ao valor.',
        legal_or_normative_ref: 'IIBA — Guia BABOK v3 (Capítulos 6 — Análise Estratégica e 8 — Avaliação de Solução).',
        tags: ['BABOK v3', 'Análise Estratégica', 'Avaliação de Solução', 'Gap Analysis'],
      },
    ],
  },

  'esp-10-1': {
    itemId: 'esp-10-1',
    readingTimeMinutes: 10,
    keywords: [
      'PMO',
      'PMO de Suporte',
      'PMO de Controle',
      'PMO Diretivo',
      'PMO Estratégico',
      'Governança',
      'PMO vs Gerente de Projetos',
    ],
    theoryMarkdown: `# Escritório de Projetos (PMO): Papéis, Tipos, Estrutura e Governança

O **Escritório de Gerenciamento de Projetos (PMO — *Project Management Office*)** é uma estrutura organizacional que **padroniza os processos de governança** relacionados a projetos e facilita o compartilhamento de recursos, metodologias, ferramentas e técnicas. Suas responsabilidades variam desde o simples fornecimento de modelos (*templates*) até o gerenciamento direto de um ou mais projetos.

## Os 3 Tipos Clássicos de PMO segundo o PMBOK (Grau de Controle)

| Tipo de PMO | Grau de Controle | Papel Principal e Exemplos de Atuação |
| --- | --- | --- |
| **De Suporte (Apoio)** | **Baixo** | Papel consultivo: fornece *templates*, melhores práticas, treinamento, acesso a informações e **repositório de lições aprendidas**. |
| **De Controle** | **Moderado** | Fornece suporte **e exige conformidade** por meio de auditorias, adoção obrigatória de frameworks/metodologias, formulários e governança. |
| **Diretivo** | **Alto** | Assume o **controle direto** gerenciando efetivamente os projetos; os **gerentes de projeto são designados pelo PMO e reportam-se a ele**. |

## Níveis Hierárquicos (Atuação) do PMO

Além do grau de controle, a literatura classifica o PMO conforme seu alcance organizacional:
- **PMO Operacional (ou de Projeto/Departamental):** foca no apoio direto a um projeto específico ou área — cronogramas, ferramentas, riscos e relatórios de andamento.
- **PMO Tático (ou Setorial/de Unidade de Negócio):** consolida metodologia, padronização, alocação compartilhada de recursos, capacitação e indicadores entre projetos de uma diretoria (ex.: PMO da AGETIC/UFMS).
- **PMO Estratégico (ou Corporativo / EPMO — *Enterprise PMO*):** reporta-se à alta direção (ex.: Reitoria/Conselho), apoia a seleção e priorização do **portfólio institucional**, monitora benefícios e assegura alinhamento estratégico com o PDI/PDTIC.

## Principais Funções e Diferença entre PMO e Gerente de Projetos

Entre as funções centrais do PMO estão: definir metodologias e *templates*, manter base de **lições aprendidas**, realizar **auditorias** de conformidade, promover **treinamento e mentoria**, coordenar **alocação de recursos compartilhados**, gerenciar interdependências entre projetos e consolidar **reportes executivos** (painéis de desempenho).

| Dimensão | Gerente de Projetos (GP) | Escritório de Projetos (PMO) |
| --- | --- | --- |
| **Foco** | Objetivos específicos de **um projeto** (escopo, prazo, custo, qualidade). | **Múltiplos projetos**, programas, padrões e objetivos estratégicos da organização. |
| **Recursos** | Controla os recursos **alocados ao seu projeto**. | Otimiza o uso de **recursos compartilhados** entre todos os projetos. |
| **Escopo de risco/mudança** | Gerencia restrições, riscos e entregas do produto de seu projeto. | Gerencia metodologias, padrões, riscos globais, oportunidades e interdependências. |

> **Atenção de Prova (FAPEC):** A banca frequentemente tenta confundir os graus de controle dos 3 tipos de PMO: **Suporte = baixo** (consultivo, NÃO obriga adesão); **Controle = moderado** (exige conformidade/auditoria); **Diretivo = alto** (gerencia diretamente os projetos, com GPs subordinados ao PMO). Lembre-se também de que um PMO **não substitui** necessariamente o patrocinador (*sponsor*) na provisão de recursos financeiros estratégicos!`,
    review: {
      summaryBullets: [
        '**Definição (PMBOK):** estrutura que padroniza governança relacionada a projetos e facilita compartilhamento de recursos, metodologias e ferramentas.',
        '**3 tipos clássicos (controle):** Suporte (**baixo**), Controle (**moderado**) e Diretivo (**alto**).',
        '**3 níveis de atuação:** Operacional (apoio a projetos), Tático (padronização/alocação setorial) e Estratégico/EPMO (portfólio e alta direção).',
        '**Funções típicas:** metodologia, *templates*, lições aprendidas, auditoria, treinamento, recursos compartilhados e reporte executivo.',
        '**PMO vs. GP:** GP foca os objetivos e recursos de **um projeto**; PMO otimiza **recursos compartilhados**, interdependências e alinhamento estratégico global.',
      ],
      mindMapMarkdown: `- Escritório de Projetos (PMO)
  - 3 Tipos Clássicos (PMBOK)
    - Suporte / Apoio (controle BAIXO — consultivo, templates, lições)
    - Controle (controle MODERADO — exige conformidade e auditoria)
    - Diretivo (controle ALTO — gerencia projetos diretamente, GPs reportam ao PMO)
  - Níveis Organizacionais
    - Estratégico (EPMO — portfólio e alta direção)
    - Tático (diretoria — metodologia, indicadores, recursos)
    - Operacional (apoio direto ao projeto e cronograma)
  - PMO vs. Gerente de Projetos
    - GP: escopo/prazo/custo de UM projeto
    - PMO: governança, padrões, interdependências e recursos compartilhados`,
      examTraps: [
        'Classificar o PMO de Controle como de "alto controle" (o de alto controle é o DIRETIVO; Controle é MODERADO!).',
        'Dizer que o PMO de Suporte aplica auditorias obrigatórias e pune projetos fora do padrão (isso é característica do PMO de Controle).',
        'Atribuir ao PMO Diretivo apenas papel consultivo de repositório de templates (ele assume o gerenciamento direto e os GPs subordinam-se a ele).',
        'Confundir o foco do Gerente de Projetos (otimizar seu projeto) com o do PMO (otimizar o conjunto de projetos e recursos organizacionais).',
      ],
      checklist: [
        {
          id: 'esp-10-1-c1',
          label: 'Sei associar Suporte (baixo), Controle (moderado) e Diretivo (alto) às suas características práticas.',
        },
        {
          id: 'esp-10-1-c2',
          label: 'Diferencio PMO estratégico (EPMO), tático e operacional no contexto de uma IFES.',
        },
        {
          id: 'esp-10-1-c3',
          label: 'Sei listar ao menos 6 funções centrais de um PMO (templates, auditoria, treinamento, lições, recursos, reporte).',
        },
        {
          id: 'esp-10-1-c4',
          label: 'Distingo claramente o papel do PMO e o papel do Gerente de Projetos.',
        },
      ],
      flashcards: [
        {
          id: 'esp-10-1-f1',
          front: 'Qual tipo de PMO do PMBOK possui grau de controle MODERADO?',
          back: 'PMO de Controle — oferece suporte e exige conformidade por meio da adoção de metodologias, frameworks, templates específicos e auditorias de governança.',
        },
        {
          id: 'esp-10-1-f2',
          front: 'Em qual tipo de PMO os gerentes de projeto são designados diretamente pelo escritório e a ele se reportam?',
          back: 'PMO Diretivo (grau de controle alto).',
        },
        {
          id: 'esp-10-1-f3',
          front: 'Como atua um PMO de Suporte (Apoio)?',
          back: 'De forma consultiva (grau de controle baixo), atuando como repositório de templates, boas práticas, treinamentos e lições aprendidas, sem impor conformidade rígida.',
        },
        {
          id: 'esp-10-1-f4',
          front: 'Qual é a principal diferença entre o gerenciamento de recursos feito pelo GP e pelo PMO?',
          back: 'O Gerente de Projetos controla os recursos alocados ao seu projeto específico; o PMO otimiza o uso de recursos organizacionais compartilhados entre todos os projetos.',
        },
      ],
    },
    questions: [
      {
        id: 'esp-10-1-q1',
        difficulty: 'easy',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Segundo a classificação clássica do Guia PMBOK, o tipo de Escritório de Projetos (PMO) que desempenha papel consultivo, disponibilizando modelos (*templates*), treinamentos, melhores práticas e repositório de lições aprendidas — exercendo **baixo grau de controle** sobre os projetos — é o PMO:',
        options: [
          {
            key: 'A',
            text: 'Diretivo.',
            explanation:
              'Incorreta. O PMO Diretivo exerce alto grau de controle, assumindo diretamente a condução dos projetos.',
          },
          {
            key: 'B',
            text: 'De Controle.',
            explanation:
              'Incorreta. O PMO de Controle exerce grau moderado de controle, exigindo conformidade com padrões e frameworks.',
          },
          {
            key: 'C',
            text: 'Soberano.',
            explanation:
              'Incorreta. "Soberano" não faz parte da tipologia clássica de PMOs do PMBOK.',
          },
          {
            key: 'D',
            text: 'Normativo compulsório.',
            explanation:
              'Incorreta. Além de não ser denominação do PMBOK, a ideia de compulsoriedade contraria o baixo controle consultivo descrito.',
          },
          {
            key: 'E',
            text: 'De Suporte (Apoio).',
            explanation:
              'Correta! O PMO de Suporte atua de modo consultivo como repositório de boas práticas, templates, treinamentos e lições aprendidas, com baixo grau de controle.',
          },
        ],
        correct_option: 'E',
        general_commentary:
          'Trinca de ouro do PMBOK: Suporte = baixo controle; Controle = moderado; Diretivo = alto controle.',
        legal_or_normative_ref: 'PMI — Guia PMBOK (Seção sobre Escritórios de Gerenciamento de Projetos — PMO).',
        tags: ['PMO', 'PMO de Suporte', 'PMBOK', 'Governança'],
      },
      {
        id: 'esp-10-1-q2',
        difficulty: 'medium',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'A unidade de TI da UFMS reestruturou seu PMO: a equipe passou a disponibilizar guias metodológicos híbridos e, além disso, tornou obrigatória a utilização de formulários padronizados de Termo de Abertura e Matriz de Riscos, realizando auditorias trimestrais de conformidade — porém, os gerentes de projeto continuam lotados e subordinados às respectivas divisões de sistemas, sem gestão direta do PMO sobre os projetos. Essa nova configuração corresponde a um PMO:',
        options: [
          {
            key: 'A',
            text: 'De Suporte, com baixo grau de controle.',
            explanation:
              'Incorreta. A obrigatoriedade de formulários e as auditorias trimestrais de conformidade superam o papel puramente consultivo do PMO de Suporte.',
          },
          {
            key: 'B',
            text: 'Diretivo, com grau moderado de controle.',
            explanation:
              'Incorreta. O PMO Diretivo tem grau ALTO de controle e assume diretamente o gerenciamento dos projetos com GPs a ele subordinados.',
          },
          {
            key: 'C',
            text: 'De Controle, com grau moderado de controle.',
            explanation:
              'Correta! O PMO de Controle oferece suporte metodológico e exige conformidade por meio de padrões obrigatórios e auditorias, sem assumir a gestão direta dos projetos (grau moderado de controle).',
          },
          {
            key: 'D',
            text: 'Diretivo, com alto grau de controle.',
            explanation:
              'Incorreta. Como os gerentes de projeto permanecem subordinados às divisões e o PMO não gerencia diretamente os projetos, não se trata de PMO Diretivo.',
          },
          {
            key: 'E',
            text: 'Estratégico puro, incompatível com auditoria de processos.',
            explanation:
              'Incorreta. A descrição trata de exigência de conformidade metodológica e auditoria setorial (típica de PMO de Controle, em nível tático).',
          },
        ],
        correct_option: 'C',
        general_commentary:
          'Atenção à pegadinha do nome: PMO "de Controle" NÃO tem controle alto — tem controle MODERADO (cobra conformidade). Quem tem controle ALTO é o "Diretivo" (assume a direção dos projetos).',
        legal_or_normative_ref: 'PMI — Guia PMBOK (Tipos de PMO — Suporte, Controle e Diretivo).',
        tags: ['PMO', 'PMO de Controle', 'Conformidade', 'Auditoria'],
      },
      {
        id: 'esp-10-1-q3',
        difficulty: 'hard',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Comparando as atribuições de um Gerente de Projetos (GP) e de um Escritório de Projetos (PMO) em nível tático-estratégico, assinale a alternativa **correta**.',
        options: [
          {
            key: 'A',
            text: 'Enquanto o GP concentra-se nos objetivos específicos e nos recursos alocados ao seu projeto, o PMO gerencia mudanças importantes de escopo de programas/portfólio, padroniza metodologias e otimiza o uso de recursos organizacionais compartilhados entre múltiplos projetos.',
            explanation:
              'Correta! Sintetiza fielmente a distinção clássica do PMBOK: o GP foca objetivos, restrições (escopo, prazo, custo, qualidade) e recursos de um projeto específico; o PMO atua sobre o conjunto de projetos, interdependências, padrões e recursos compartilhados.',
          },
          {
            key: 'B',
            text: 'O PMO deve substituir o GP na liderança diária das entregas técnicas de todos os projetos, independentemente de ser classificado como de suporte, controle ou diretivo.',
            explanation:
              'Incorreta. Apenas o PMO Diretivo assume o gerenciamento direto dos projetos; nos modelos de suporte e controle, a condução cotidiana permanece com os GPs.',
          },
          {
            key: 'C',
            text: 'Cabe exclusivamente ao GP definir as políticas corporativas de governança de portfólio, ficando o PMO restrito à codificação de requisitos e testes unitários.',
            explanation:
              'Incorreta. Inverte os papéis e atribui tarefas técnicas de desenvolvimento ao PMO; políticas corporativas de governança pertencem à esfera do PMO estratégico e da alta direção.',
          },
          {
            key: 'D',
            text: 'O GP gerencia os riscos globais e as interdependências entre todas as diretorias da instituição, enquanto o PMO concentra-se apenas no cronograma individual de uma equipe.',
            explanation:
              'Incorreta. Os papéis foram invertidos: riscos globais e interdependências interprojetos são escopo do PMO; o cronograma e os riscos específicos de um projeto competem ao GP.',
          },
          {
            key: 'E',
            text: 'A existência de um PMO Estratégico (EPMO) elimina a necessidade de patrocinadores (*sponsors*) e de reportes executivos à alta administração.',
            explanation:
              'Incorreta. Pelo contrário, uma das funções primordiais do EPMO é consolidar reportes executivos para apoiar decisões dos patrocinadores e da alta administração.',
          },
        ],
        correct_option: 'A',
        general_commentary:
          'Regra de ouro PMBOK: GP = foco micro (objetivos de 1 projeto); PMO = foco macro/transversal (alinhamento estratégico, governança, metodologia, interdependências e recursos compartilhados).',
        legal_or_normative_ref: 'PMI — Guia PMBOK (Comparação entre Gerente de Projetos e PMO).',
        tags: ['PMO', 'Gerente de Projetos', 'EPMO', 'Recursos Compartilhados'],
      },
    ],
  },

  'esp-11-1': {
    itemId: 'esp-11-1',
    readingTimeMinutes: 12,
    keywords: [
      'Portfólio, Programa e Projeto',
      'Fazer os Projetos Certos',
      'VPL e TIR',
      'Payback e ROI',
      'Scoring Models',
      'Matriz Risco × Retorno',
      'Balanceamento de Portfólio',
    ],
    theoryMarkdown: `# Gestão de Portfólio de Projetos: Seleção, Priorização e Alinhamento Estratégico

Enquanto gerenciar um projeto busca **"fazer o projeto certo"** (eficiência na entrega dentro de escopo, prazo, custo e qualidade), o **Gerenciamento de Portfólio** busca **"fazer os projetos certos"** (eficácia e alinhamento estratégico para maximizar valor com recursos limitados).

## Distinção Essencial: Projeto × Programa × Portfólio (PMI)

| Dimensão | Projeto | Programa | Portfólio |
| --- | --- | --- | --- |
| **Definição** | Esforço **temporário** para criar produto, serviço ou resultado único. | Grupo de projetos, programas subsidiários e atividades **relacionados**, gerenciados de modo coordenado. | Projetos, programas, portfólios subsidiários e **operações** gerenciados em grupo para atingir objetivos estratégicos. |
| **Relação entre itens** | Único. | **Obrigatória** (interdependentes/sinérgicos). | **NÃO precisam** ser interdependentes ou diretamente relacionados! |
| **Temporalidade** | Temporário (início e fim). | Temporário (embora mais longo). | **Contínuo** (enquanto existir estratégia). |
| **Foco de sucesso** | Qualidade, prazo, custo, conformidade e entrega. | Realização de **benefícios** não obtidos individualmente. | **Desempenho agregado**, valor e alinhamento estratégico. |

## Critérios de Seleção e Priorização

1. **Critérios Financeiros (Quantitativos):**
   - **VPL (Valor Presente Líquido):** traz fluxos de caixa futuros a valor presente usando a **TMA** (Taxa Mínima de Atratividade). **Considera o valor do dinheiro no tempo.** Regra: **VPL > 0** cria valor (viável); entre projetos mutuamente exclusivos, prefere-se o maior VPL.
   - **TIR (Taxa Interna de Retorno):** taxa de desconto que **zera o VPL**. Regra: **TIR > TMA** indica viabilidade.
   - **Payback:** tempo necessário para recuperar o investimento inicial. O **Payback simples NÃO considera** o valor do dinheiro no tempo; o **Payback descontado CONSIDERA**.
   - **ROI (Retorno sobre Investimento):** **ROI = ((Ganho − Custo) ÷ Custo) × 100%**. (Ex.: custo de 200 mil e retorno de 260 mil → ROI = 30%.)

2. **Critérios Não Financeiros e Multicritério (fundamentais no setor público!):**
   - **Modelos de Pontuação Ponderada (*Scoring Models*):** atribuem pesos a critérios como alinhamento ao **PDI/PDTIC**, valor público ao cidadão, obrigatoriedade legal, risco técnico e custo; soma-se o produto *(nota × peso)*.
   - **Matriz de Risco × Retorno (Diagrama de Bolhas):** visualiza o equilíbrio entre iniciativas seguras (baixo risco/retorno incremental) e inovadoras/transformadoras (maior risco/alto impacto), usando o tamanho da bolha para representar custo ou esforço.

## Ciclo de Governança do Portfólio

O gerenciamento de portfólio é **contínuo** e compreende: identificação de propostas, categorização, avaliação, **seleção e priorização**, **balanceamento** (equilibrar curto/longo prazo, risco/retorno, manutenção/inovação e capacidade das equipes), **autorização** formal, **revisão periódica** de desempenho e **cancelamento/descontinuação** (ou repriorização) de iniciativas que perderam alinhamento estratégico ou viabilidade — mesmo que estejam em andamento!

> **Atenção de Prova (FAPEC):** Duas pegadinhas clássicas de portfólio: (1) componentes de um **portfólio** **incluem operações** e **NÃO precisam** ser relacionados entre si (quem exige relação obrigatória é o **programa**!); (2) **Payback simples** ignora o valor do dinheiro no tempo e os fluxos posteriores à recuperação do capital; já **VPL** e **TIR** consideram o valor do dinheiro no tempo!`,
    review: {
      summaryBullets: [
        '**Lema clássico:** Projeto/Programa = "fazer o projeto certo"; Portfólio = **"fazer os projetos certos"**.',
        '**Portfólio vs. Programa:** Programa exige itens **relacionados**; Portfólio inclui também **operações**, é **contínuo** e seus itens **não precisam** ter relação direta.',
        '**Critérios financeiros:** VPL (> 0), TIR (> TMA) e Payback descontado consideram o valor do dinheiro no tempo; Payback simples não.',
        '**Multicritério e visual:** *Scoring models* (notas × pesos) e Matriz Risco × Retorno (diagrama de bolhas) são ideais para o setor público (PDI/PDTIC).',
        '**Ciclo contínuo:** inclui balanceamento, autorização, revisão periódica e **cancelamento/descontinuação** de projetos desalinhados.',
      ],
      mindMapMarkdown: `- Gestão de Portfólio de Projetos
  - Projeto × Programa × Portfólio
    - Projeto: temporário, entrega única
    - Programa: temporário, itens relacionados, benefícios sinérgicos
    - Portfólio: contínuo, inclui operações, sem relação obrigatória
  - Seleção e Priorização
    - Financeiros: VPL (> 0), TIR (> TMA), Payback (simples vs. descontado), ROI
    - Multicritério: Scoring Models (nota × peso)
    - Visual: Matriz Risco × Retorno (bolhas)
    - IFES: alinhamento ao PDI/PDTIC, urgência legal, valor público
  - Governança Contínua
    - Balanceamento (risco, prazo, capacidade)
    - Autorização e alocação de recursos
    - Revisão periódica e cancelamento/descontinuação`,
      examTraps: [
        'Afirmar que todos os projetos de um portfólio devem ser obrigatoriamente interdependentes ou relacionados (essa é a definição de PROGRAMA).',
        'Dizer que o portfólio tem data fixa de término e não inclui operações contínuas (ele é contínuo e inclui projetos, programas, portfólios subsidiários e operações).',
        'Confundir Payback simples (não desconta fluxos no tempo) com VPL/TIR/Payback descontado (consideram o valor do dinheiro no tempo).',
        'Sustentar que um projeto em andamento nunca deve ser cancelado por já ter consumido verba (viés do custo afundado; o portfólio deve descontinuar iniciativas que perderam valor/alinhamento).',
      ],
      checklist: [
        {
          id: 'esp-11-1-c1',
          label: 'Sei diferenciar Projeto, Programa e Portfólio quanto à relação entre itens, temporalidade e foco.',
        },
        {
          id: 'esp-11-1-c2',
          label: 'Domino as regras de decisão de VPL (> 0), TIR (> TMA), ROI e Payback (simples vs. descontado).',
        },
        {
          id: 'esp-11-1-c3',
          label: 'Consigo calcular rapidamente o ranking de um modelo de pontuação ponderada (scoring model).',
        },
        {
          id: 'esp-11-1-c4',
          label: 'Entendo os conceitos de balanceamento, revisão periódica e cancelamento/descontinuação de projetos.',
        },
      ],
      flashcards: [
        {
          id: 'esp-11-1-f1',
          front: 'Os componentes de um Portfólio precisam ser diretamente relacionados ou interdependentes?',
          back: 'Não! Podem ser independentes entre si — o que os une é o compartilhamento de recursos e o vínculo aos objetivos estratégicos. Além disso, o portfólio inclui operações.',
        },
        {
          id: 'esp-11-1-f2',
          front: 'O que é a Taxa Interna de Retorno (TIR) e qual sua regra de aceitação?',
          back: 'É a taxa de desconto que iguala o VPL a zero (VPL = 0). Um projeto é considerado financeiramente atrativo quando TIR > TMA (Taxa Mínima de Atratividade).',
        },
        {
          id: 'esp-11-1-f3',
          front: 'Qual é a principal limitação do Payback simples frente ao VPL?',
          back: 'O Payback simples não considera o valor do dinheiro no tempo e ignora os fluxos de caixa que ocorrem após a recuperação do investimento inicial.',
        },
        {
          id: 'esp-11-1-f4',
          front: 'O que significa "balanceamento" na gestão de portfólio?',
          back: 'Equilibrar a composição de iniciativas quanto a risco × retorno, curto × longo prazo, manutenção × inovação, orçamento e capacidade real das equipes.',
        },
      ],
    },
    questions: [
      {
        id: 'esp-11-1-q1',
        difficulty: 'easy',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'De acordo com os padrões do PMI (*The Standard for Portfolio Management* e Guia PMBOK), assinale a alternativa que caracteriza corretamente um **Portfólio**:',
        options: [
          {
            key: 'A',
            text: 'Esforço temporário empreendido exclusivamente para entregar um único software com data fixa de encerramento.',
            explanation:
              'Incorreta. Essa é a definição de Projeto (temporário e voltado a produto/serviço/resultado único).',
          },
          {
            key: 'B',
            text: 'Grupo de projetos que devem ser obrigatoriamente interdependentes entre si, sendo vedada a inclusão de operações contínuas.',
            explanation:
              'Incorreta. A obrigatoriedade de relação/interdependência caracteriza o Programa; o Portfólio pode reunir itens independentes e inclui operações.',
          },
          {
            key: 'C',
            text: 'Atividade tática cujo objetivo principal é "fazer o projeto certo", focando exclusivamente no cumprimento do cronograma individual.',
            explanation:
              'Incorreta. "Fazer o projeto certo" remete ao gerenciamento de projetos; o portfólio foca em "fazer os projetos certos" (eficácia e estratégia).',
          },
          {
            key: 'D',
            text: 'Conjunto de projetos, programas, portfólios subsidiários e operações gerenciados em grupo para alcançar objetivos estratégicos, sem necessidade de que seus componentes sejam diretamente relacionados ou interdependentes.',
            explanation:
              'Correta! É a definição exata do PMI: inclui operações, é contínuo, alinha-se aos objetivos estratégicos e seus componentes não precisam ter interdependência direta.',
          },
          {
            key: 'E',
            text: 'Relatório anual imutável que proíbe o cancelamento ou a repriorização de projetos já iniciados durante o exercício.',
            explanation:
              'Incorreta. O portfólio é dinâmico e revisado periodicamente, prevendo repriorização, suspensão ou cancelamento de projetos desalinhados.',
          },
        ],
        correct_option: 'D',
        general_commentary:
          'Decore as 3 palavras-chave que separam Portfólio de Programa: Portfólio é **contínuo**, inclui **operações** e **não exige relação direta** entre os componentes.',
        legal_or_normative_ref: 'PMI — The Standard for Portfolio Management (4ª ed.) e Guia PMBOK.',
        tags: ['Portfólio', 'Programa', 'Projeto', 'PMI'],
      },
      {
        id: 'esp-11-1-q2',
        difficulty: 'medium',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'O Comitê de Governança Digital da UFMS utilizou um modelo de pontuação ponderada (*scoring model*, notas de 1 a 5) para priorizar três propostas de sistemas de software com os seguintes critérios e pesos: **Alinhamento ao PDTIC (peso 4)**, **Impacto ao Cidadão (peso 3)** e **Urgência Legal (peso 3)**. As notas atribuídas foram:\n- **Projeto Alfa:** PDTIC = 5, Impacto = 4, Urgência = 3;\n- **Projeto Beta:** PDTIC = 4, Impacto = 5, Urgência = 5;\n- **Projeto Gama:** PDTIC = 5, Impacto = 5, Urgência = 4.\n\nConsiderando a soma ponderada (nota × peso), qual é a ordem de priorização do mais bem avaliado para o menos bem avaliado?',
        options: [
          {
            key: 'A',
            text: 'Gama (47), Beta (46) e Alfa (41).',
            explanation:
              'Correta! Calculando (nota × peso): Gama = (5×4) + (5×3) + (4×3) = 20 + 15 + 12 = 47; Beta = (4×4) + (5×3) + (5×3) = 16 + 15 + 15 = 46; Alfa = (5×4) + (4×3) + (3×3) = 20 + 12 + 9 = 41.',
          },
          {
            key: 'B',
            text: 'Empate em primeiro lugar entre Beta (14) e Gama (14), seguidos por Alfa (12).',
            explanation:
              'Incorreta. Os valores 14, 14 e 12 correspondem à soma simples sem aplicação dos pesos definidos pelo comitê.',
          },
          {
            key: 'C',
            text: 'Beta (48), Gama (47) e Alfa (41).',
            explanation:
              'Incorreta. Erro aritmético em Beta: (4×4) + (5×3) + (5×3) = 16 + 15 + 15 = 46, e não 48.',
          },
          {
            key: 'D',
            text: 'Gama (47), Alfa (45) e Beta (44).',
            explanation:
              'Incorreta. Tanto Alfa (41) quanto Beta (46) estão calculados incorretamente.',
          },
          {
            key: 'E',
            text: 'Alfa (47), Gama (46) e Beta (41).',
            explanation:
              'Incorreta. Inverteu as pontuações entre os projetos: Alfa obteve a menor soma ponderada (41).',
          },
        ],
        correct_option: 'A',
        general_commentary:
          'Em *scoring models*, note como os pesos desempatam propostas com a mesma soma simples (Beta = 14 e Gama = 14): como o PDTIC tem peso maior (4), Gama vence (47 > 46).',
        legal_or_normative_ref: 'PMI — The Standard for Portfolio Management (Critérios Multicritério / Scoring Models).',
        tags: ['Scoring Model', 'Priorização', 'Portfólio', 'PDTIC'],
      },
      {
        id: 'esp-11-1-q3',
        difficulty: 'hard',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Durante uma revisão periódica de portfólio, o comitê avaliou indicadores financeiros (com Taxa Mínima de Atratividade — TMA = 10% ao ano) e o alinhamento estratégico de projetos em carteira. Assinale a alternativa **correta** quanto aos critérios de seleção e descontinuação:',
        options: [
          {
            key: 'A',
            text: 'Se um projeto exige investimento de 200 mil reais e gera retorno total de 260 mil reais, seu ROI simples é de 130%.',
            explanation:
              'Incorreta. A fórmula do ROI desconta o custo inicial: ((260.000 − 200.000) ÷ 200.000) × 100% = (60.000 ÷ 200.000) × 100% = 30%, e não 130%.',
          },
          {
            key: 'B',
            text: 'Um projeto com VPL > 0 terá TIR > 10% (TMA), indicando geração de valor econômico; caso um projeto em andamento perca o alinhamento estratégico ou a viabilidade, o comitê deve considerar sua suspensão ou cancelamento, independentemente dos custos já incorridos.',
            explanation:
              'Correta! Em fluxos de caixa convencionais, VPL > 0 equivale a TIR > TMA (10%). Além disso, na governança de portfólio, custos já gastos (*sunk costs*) não justificam manter projetos sem valor estratégico futuro.',
          },
          {
            key: 'C',
            text: 'O *Payback* simples é tecnicamente superior ao VPL porque incorpora o valor do dinheiro no tempo e pondera todos os fluxos de caixa posteriores ao retorno do capital.',
            explanation:
              'Incorreta. É exatamente o oposto: o *Payback* simples ignora tanto o valor do dinheiro no tempo quanto os fluxos de caixa posteriores à recuperação do investimento.',
          },
          {
            key: 'D',
            text: 'Na seleção entre dois projetos mutuamente exclusivos de igual risco, deve-se optar por aquele com menor VPL e TIR inferior à TMA, visando reduzir a exposição financeira.',
            explanation:
              'Incorreta. TIR inferior à TMA implica VPL negativo (destruição de valor). Entre projetos mutuamente exclusivos, prioriza-se o maior VPL positivo.',
          },
          {
            key: 'E',
            text: 'No balanceamento pela Matriz Risco × Retorno, o portfólio ideal deve concentrar 100% do orçamento em projetos de altíssimo risco para maximizar o retorno agregado.',
            explanation:
              'Incorreta. Balancear o portfólio significa justamente diversificar e equilibrar projetos de diferentes perfis de risco, retorno, prazo e inovação conforme o apetite a risco institucional.',
          },
        ],
        correct_option: 'B',
        general_commentary:
          'Guarde três regras financeiras imbatíveis: (1) ROI subtrai o custo no numerador; (2) em fluxos convencionais, VPL > 0 ↔ TIR > TMA; (3) custos afundados (*sunk costs*) nunca devem impedir o cancelamento de um projeto desalinhado.',
        legal_or_normative_ref: 'PMI — The Standard for Portfolio Management; Gitman — Princípios de Administração Financeira.',
        tags: ['VPL', 'TIR', 'ROI', 'Payback', 'Descontinuação'],
      },
    ],
  },

  'esp-12-1': {
    itemId: 'esp-12-1',
    readingTimeMinutes: 15,
    keywords: [
      'IN SGD/ME nº 94/2022',
      'SISP',
      'Lei nº 14.133/2021',
      'PCTIC, SFT e GCT',
      'DOD, ETP e TR',
      'Mapa de Riscos',
      'TRP e TRD',
    ],
    theoryMarkdown: `# Instrução Normativa SGD/ME nº 94, de 23 de dezembro de 2022

A **IN SGD/ME nº 94/2022** regulamenta o processo de **contratação de soluções de Tecnologia da Informação e Comunicação (TIC)** pelos órgãos e entidades integrantes do **SISP** (Sistema de Administração dos Recursos de TIC) do Poder Executivo Federal — incluindo universidades federais como a **UFMS**. Substituindo a antiga IN nº 1/2019, ela operacionaliza as regras da **Lei nº 14.133/2021** (Nova Lei de Licitações e Contratos Administrativos).

## Pré-requisitos de Alinhamento e Principais Vedações

Toda contratação de TIC deve estar alinhada ao **PDTIC** do órgão, à Estratégia de Governo Digital (EGD) e **prevista no PCA** (Plano de Contratações Anual). A norma estabelece **vedações expressas**, destacando-se:
- **Subordinação direta e pessoalidade:** proíbe contratar **mera alocação de postos de trabalho** com subordinação direta dos empregados da contratada aos servidores do órgão (evita terceirização ilícita).
- **Remuneração por esforço sem resultado:** proíbe adotar métrica de **hora trabalhada** ou posto de trabalho **sem vínculo a resultados/entregas** e níveis mínimos de serviço (salvo hipóteses excepcionais e justificadas pela natureza do objeto).
- **Direcionamento de marca:** proíbe indicar marca/modelo específico **sem justificativa técnica** amparada na Lei nº 14.133/2021 (ex.: padronização ou compatibilidade).
- Prever em edital exigência de vínculo empregatício prévio de profissionais antes da contratação ou misturar itens sem interdependência em lote único quando prejudicar a competitividade.

## As 3 Fases, Papéis e Artefatos Obrigatórios

| Fase | Atores Principais | Artefatos e Marcos Essenciais |
| --- | --- | --- |
| **1. Planejamento da Contratação (PCTIC)** | **Equipe de Planejamento (EPC):** Integrante **Requisitante** (Área Requisitante), Integrante **Técnico** (Área de TIC) e Integrante **Administrativo** (Área Administrativa). | **DOD** (Documento de Oficialização da Demanda), **ETP** (Estudo Técnico Preliminar), **Mapa de Gerenciamento de Riscos (MGR)** e **TR/PB** (Termo de Referência / Projeto Básico). |
| **2. Seleção do Fornecedor (SFT)** | Agente de Contratação / Pregoeiro / Comissão, com apoio técnico da EPC. | Edital, análise de propostas/amostras, pareceres, adjudicação, homologação, assinatura do contrato e atualização do **MGR**. |
| **3. Gestão do Contrato (GCT)** | **Gestor do Contrato** (preferencialmente da Área Requisitante), **Fiscal Técnico** (TIC), **Fiscal Requisitante** e **Fiscal Administrativo**. | **Plano de Inserção**, **Reunião Inicial** (ata, apresentação do preposto, termos de sigilo/ciência), **OS/OFB** (Ordem de Serviço / Fornecimento de Bens), **TRP**, **TRD** e autorização de faturamento. |

## Fluxo de Artefatos e Recebimento na Gestão do Contrato

No planejamento, a Área Requisitante elabora o **DOD** e inicia o processo; instituída a EPC, elabora-se o **ETP** (requisitos, análise de alternativas de mercado, TCO, parcelamento, viabilidade) e, em seguida, o **TR/PB**. Ponto vital: o **Mapa de Gerenciamento de Riscos (MGR)** **não morre no planejamento** — ele é **atualizado continuamente em todas as fases** (ao fim do ETP, do TR, na seleção e durante a gestão contratual, inclusive após eventos relevantes).

Na **Gestão do Contrato (GCT)**, as demandas são formalizadas via **OS** (serviços) ou **OFB** (bens) emitidas pelo Gestor. Concluída a entrega:
1. **TRP (Termo de Recebimento Provisório):** emitido pelo **Fiscal Técnico** logo após a entrega, para posterior verificação detalhada de conformidade.
2. **Avaliação da qualidade/conformidade:** verificação técnica (Fiscal Técnico), de atendimento ao negócio/requisitos (Fiscal Requisitante) e obrigações fiscais/trabalhistas/administrativas (Fiscal Administrativo).
3. **TRD (Termo de Recebimento Definitivo):** emitido pelo **Gestor do Contrato** após comprovado o pleno atendimento das exigências contratuais, embasando a **autorização de faturamento** (com eventuais glosas por descumprimento de SLA) e o pagamento.

> **Atenção de Prova (FAPEC):** Não confunda a **Equipe de Planejamento** (**3** integrantes: Requisitante, Técnico e Administrativo) com a **Equipe de Fiscalização/Gestão do Contrato** (**4** papéis: Gestor + Fiscal Técnico + Fiscal Requisitante + Fiscal Administrativo). E lembre: o **Mapa de Gerenciamento de Riscos** acompanha **todas as 3 fases** (PCTIC, SFT e GCT)!`,
    review: {
      summaryBullets: [
        '**Escopo e base legal:** contratações de soluções de TIC no **SISP** (incluindo UFMS), vinculadas à **Lei nº 14.133/2021**, ao **PDTIC** e ao **PCA**.',
        '**3 fases:** Planejamento da Contratação (**PCTIC**), Seleção do Fornecedor (**SFT**) e Gestão do Contrato (**GCT**).',
        '**EPC (3 integrantes) e artefatos:** Requisitante, Técnico e Administrativo; **DOD → ETP → TR/PB** + **Mapa de Gerenciamento de Riscos** (atualizado em **todas** as fases).',
        '**Vedações clássicas:** alocação de postos com subordinação direta, vinculação a marca sem justificativa técnica e remuneração por hora trabalhada sem vínculo a resultados.',
        '**GCT (4 papéis e ritos):** Gestor + Fiscais Técnico, Requisitante e Administrativo; Plano de Inserção, Reunião Inicial, **OS/OFB**, **TRP** (Fiscal Técnico) e **TRD** (Gestor).',
      ],
      mindMapMarkdown: `- IN SGD/ME nº 94/2022 (SISP / Lei 14.133/2021)
  - Alinhamento e Vedações
    - PDTIC + PCA + EGD
    - Veda subordinação direta (postos)
    - Veda hora trabalhada sem vínculo a resultado
    - Veda marca sem justificativa técnica
  - Fases e Atores
    - 1. PCTIC (Planejamento)
      - EPC: Requisitante + Técnico + Administrativo
      - Artefatos: DOD, ETP, TR/PB, MGR
    - 2. SFT (Seleção do Fornecedor)
      - Edital, julgamento, contrato + MGR atualizado
    - 3. GCT (Gestão do Contrato)
      - Papéis: Gestor + Fiscais (Técnico, Requisitante, Administrativo)
      - Início: Plano de Inserção + Reunião Inicial + sigilo/preposto
      - Execução: OS/OFB → TRP (Fiscal Técnico) → avaliações → TRD (Gestor) → faturamento`,
      examTraps: [
        'Afirmar que a IN SGD/ME nº 94/2022 ainda se vincula à antiga Lei nº 8.666/1993 (ela foi editada para a Nova Lei de Licitações — Lei nº 14.133/2021!).',
        'Dizer que o Mapa de Gerenciamento de Riscos é elaborado uma única vez no Planejamento e arquivado (ele deve ser atualizado continuamente em TODAS as fases!).',
        'Inverter TRP (provisório — Fiscal Técnico) com TRD (definitivo — Gestor do Contrato, base para autorização de faturamento).',
        'Misturar os 3 papéis da EPC (Integrantes Requisitante, Técnico e Administrativo) com os 4 papéis da GCT (Gestor + 3 Fiscais).',
      ],
      checklist: [
        {
          id: 'esp-12-1-c1',
          label: 'Sei relacionar a IN SGD/ME nº 94/2022 ao SISP, à Lei nº 14.133/2021, ao PDTIC e ao PCA.',
        },
        {
          id: 'esp-12-1-c2',
          label: 'Distingo as 3 fases (PCTIC, SFT, GCT) e os artefatos DOD, ETP, MGR e TR/PB.',
        },
        {
          id: 'esp-12-1-c3',
          label: 'Memorizei as principais vedações (subordinação direta, hora trabalhada sem resultado, marca sem justificativa).',
        },
        {
          id: 'esp-12-1-c4',
          label: 'Diferencio os 4 papéis da gestão contratual e o fluxo Reunião Inicial → OS/OFB → TRP → TRD.',
        },
      ],
      flashcards: [
        {
          id: 'esp-12-1-f1',
          front: 'Quem compõe a Equipe de Planejamento da Contratação (EPC) na IN SGD/ME nº 94/2022?',
          back: 'Integrante Requisitante (Área Requisitante), Integrante Técnico (Área de TIC) e Integrante Administrativo (Área Administrativa).',
        },
        {
          id: 'esp-12-1-f2',
          front: 'Em quais fases o Mapa de Gerenciamento de Riscos deve ser atualizado segundo a IN SGD/ME nº 94/2022?',
          back: 'Em TODAS as fases da contratação (Planejamento da Contratação, Seleção do Fornecedor e Gestão do Contrato), sempre que ocorrerem marcos ou eventos relevantes.',
        },
        {
          id: 'esp-12-1-f3',
          front: 'Qual é a diferença entre TRP e TRD na fase de Gestão do Contrato da IN SGD/ME nº 94/2022?',
          back: 'TRP (Termo de Recebimento Provisório) é emitido pelo Fiscal Técnico na entrega para posterior verificação; TRD (Termo de Recebimento Definitivo) é emitido pelo Gestor do Contrato após comprovar conformidade total, embasando a autorização de faturamento.',
        },
        {
          id: 'esp-12-1-f4',
          front: 'Por que a IN SGD/ME nº 94/2022 veda, como regra, a remuneração vinculada exclusivamente a horas trabalhadas?',
          back: 'Para evitar o pagamento por mero esforço (paradoxo do lucro-custo) e garantir que a remuneração da contratada esteja vinculada a resultados, entregas e níveis mínimos de serviço (salvo exceções justificadas).',
        },
      ],
    },
    questions: [
      {
        id: 'esp-12-1-q1',
        difficulty: 'easy',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'De acordo com a Instrução Normativa SGD/ME nº 94/2022, que dispõe sobre o processo de contratação de soluções de TIC no âmbito do SISP sob a Lei nº 14.133/2021, as três fases que estruturam a contratação são:',
        options: [
          {
            key: 'A',
            text: 'Orçamentação Prévia, Pregão Eletrônico e Liquidação Contábil.',
            explanation:
              'Incorreta. Não são as três fases previstas na IN SGD/ME nº 94/2022; pregão eletrônico é apenas uma modalidade de licitação.',
          },
          {
            key: 'B',
            text: 'Elicitação de Requisitos, Desenvolvimento Ágil e Encerramento.',
            explanation:
              'Incorreta. Esses termos referem-se a ciclo de vida de software/projetos, não às fases normativas da IN SGD/ME nº 94/2022.',
          },
          {
            key: 'C',
            text: 'Planejamento da Contratação, Seleção do Fornecedor e Gestão do Contrato.',
            explanation:
              'Correta! A IN SGD/ME nº 94/2022 divide o processo de contratação de soluções de TIC exatamente nessas três fases: Planejamento da Contratação (PCTIC), Seleção do Fornecedor (SFT) e Gestão do Contrato (GCT).',
          },
          {
            key: 'D',
            text: 'Oficialização da Demanda, Estudo Técnico Preliminar e Termo de Referência.',
            explanation:
              'Incorreta. DOD, ETP e TR são artefatos/etapas internas da primeira fase (Planejamento da Contratação), não as três fases completas.',
          },
          {
            key: 'E',
            text: 'Elaboração do PDTIC, Seleção do Fornecedor e Auditoria do TCU.',
            explanation:
              'Incorreta. O PDTIC é instrumento de planejamento prévio de alinhamento e a auditoria do TCU é controle externo, não fase da IN 94/2022.',
          },
        ],
        correct_option: 'C',
        general_commentary:
          'Guarde as siglas das 3 fases da IN SGD/ME nº 94/2022: **PCTIC** (Planejamento) → **SFT** (Seleção do Fornecedor) → **GCT** (Gestão do Contrato).',
        legal_or_normative_ref: 'IN SGD/ME nº 94/2022 (Capítulo III — Das Fases do Processo de Contratação de Soluções de TIC).',
        tags: ['IN 94/2022', 'SISP', 'Lei 14.133/2021', 'Fases'],
      },
      {
        id: 'esp-12-1-q2',
        difficulty: 'medium',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Na UFMS, uma área acadêmica solicitou a contratação de fábrica de software para evolução de sistemas institucionais. Considerando as diretrizes e vedações da IN SGD/ME nº 94/2022, assinale a alternativa **correta**:',
        options: [
          {
            key: 'A',
            text: 'É permitido contratar mera alocação de postos de trabalho de programadores com subordinação direta às chefias da universidade, desde que os salários estejam previstos em edital.',
            explanation:
              'Incorreta. A IN SGD/ME nº 94/2022 veda expressamente a subordinação direta e a caracterização exclusiva de fornecimento de mão de obra/alocação de postos com pessoalidade.',
          },
          {
            key: 'B',
            text: 'A contratação dispensa alinhamento ao PDTIC e previsão no Plano de Contratações Anual (PCA) quando o objeto for desenvolvimento de software.',
            explanation:
              'Incorreta. A contratação de soluções de TIC deve estar alinhada ao PDTIC e prevista no PCA do órgão.',
          },
          {
            key: 'C',
            text: 'A indicação de marca comercial específica no Termo de Referência é livre e dispensa qualquer justificativa técnica ou estudo comparativo.',
            explanation:
              'Incorreta. A vinculação a marca ou modelo específico sem justificativa técnica formal (amparada na Lei nº 14.133/2021) é expressamente vedada.',
          },
          {
            key: 'D',
            text: 'A regra geral obrigatória para fábrica de software é remunerar exclusivamente por horas trabalhadas, desvinculando o pagamento de entregas ou níveis mínimos de serviço.',
            explanation:
              'Incorreta. A IN 94/2022 veda, como regra, a remuneração vinculada exclusivamente a horas trabalhadas ou postos sem vínculo a resultados/entregas e metas de qualidade.',
          },
          {
            key: 'E',
            text: 'O Planejamento da Contratação inicia-se com o DOD e é conduzido pela Equipe de Planejamento (Integrantes Requisitante, Técnico e Administrativo), que elabora o ETP, o TR/PB e o Mapa de Gerenciamento de Riscos — devendo este último ser atualizado em todas as fases da contratação.',
            explanation:
              'Correta! Reproduz fielmente a composição da EPC (3 integrantes), a sequência de artefatos (DOD → ETP → TR/PB) e a atualização contínua do Mapa de Gerenciamento de Riscos ao longo de PCTIC, SFT e GCT.',
          },
        ],
        correct_option: 'E',
        general_commentary:
          'As três vedações mais cobradas da IN SGD/ME nº 94/2022 são: (1) subordinação direta/mera alocação de postos; (2) hora trabalhada sem vínculo a resultados; (3) marca sem justificativa técnica.',
        legal_or_normative_ref: 'IN SGD/ME nº 94/2022 (Seção de Vedações, Equipe de Planejamento da Contratação e Gerenciamento de Riscos).',
        tags: ['IN 94/2022', 'Vedações', 'DOD', 'ETP', 'Mapa de Riscos'],
      },
      {
        id: 'esp-12-1-q3',
        difficulty: 'hard',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Assinado um contrato de desenvolvimento e sustentação de sistemas de TIC na UFMS sob a IN SGD/ME nº 94/2022, inicia-se a fase de **Gestão do Contrato (GCT)**. Acerca dos ritos iniciais, do encaminhamento de demandas e do recebimento do objeto, assinale a alternativa **correta**:',
        options: [
          {
            key: 'A',
            text: 'A equipe de gestão contratual é composta apenas pelo Pregoeiro e pelo Integrante Administrativo, ficando dispensada a participação de representante da área requisitante.',
            explanation:
              'Incorreta. A GCT conta com quatro papéis distintos: Gestor do Contrato (preferencialmente da Área Requisitante), Fiscal Técnico (TIC), Fiscal Requisitante e Fiscal Administrativo. Pregoeiro atua na fase de Seleção do Fornecedor.',
          },
          {
            key: 'B',
            text: 'O início do contrato contempla o Plano de Inserção (quando aplicável) e a Reunião Inicial (com apresentação do preposto e termos de sigilo/ciência); demandas são formalizadas por OS/OFB; o TRP é emitido pelo Fiscal Técnico na entrega, e o TRD é emitido pelo Gestor do Contrato após verificação plena das exigências contratuais, embasando a autorização de faturamento.',
            explanation:
              'Correta! Descreve na sequência exata os ritos da GCT previstos na IN SGD/ME nº 94/2022: Plano de Inserção, Reunião Inicial (preposto + sigilo), emissão formal de OS/OFB, recebimento provisório (TRP — Fiscal Técnico), avaliações de conformidade, recebimento definitivo (TRD — Gestor do Contrato) e autorização para faturamento.',
          },
          {
            key: 'C',
            text: 'O Fiscal Administrativo emite diretamente o Termo de Recebimento Provisório (TRP) de código-fonte e aprova a fatura antes mesmo da verificação técnica e negocial.',
            explanation:
              'Incorreta. O Fiscal Administrativo verifica conformidade administrativa/fiscal/trabalhista; o TRP é emitido pelo Fiscal Técnico e a fatura só é autorizada pelo Gestor após o TRD.',
          },
          {
            key: 'D',
            text: 'As ordens de serviço podem ser solicitadas verbalmente por qualquer usuário final diretamente aos desenvolvedores da contratada, dispensando OS/OFB e atuação do preposto.',
            explanation:
              'Incorreta. Demandas devem ser encaminhadas formalmente por OS/OFB pelo Gestor do Contrato ao preposto da contratada, evitando informalidade e subordinação direta.',
          },
          {
            key: 'E',
            text: 'O Termo de Recebimento Definitivo (TRD) precede o Termo de Recebimento Provisório (TRP), sendo assinado na Reunião Inicial antes da entrega de qualquer serviço.',
            explanation:
              'Incorreta. O TRP sempre precede o TRD, e ambos ocorrem após a execução/entrega da OS/OFB — jamais antes na Reunião Inicial.',
          },
        ],
        correct_option: 'B',
        general_commentary:
          'Linha do tempo da GCT (IN 94/2022): Plano de Inserção → Reunião Inicial (preposto + termos de compromisso/ciência) → OS/OFB (Gestor) → Entrega → TRP (Fiscal Técnico) → Avaliações (Técnica, Requisitante, Administrativa) → TRD (Gestor) → Autorização de Faturamento → Pagamento.',
        legal_or_normative_ref: 'IN SGD/ME nº 94/2022 (Capítulo III, Seção III — Da Gestão do Contrato; art. 33 e Lei nº 14.133/2021, art. 140).',
        tags: ['IN 94/2022', 'Gestão do Contrato', 'OS/OFB', 'TRP', 'TRD'],
      },
    ],
  },
};
