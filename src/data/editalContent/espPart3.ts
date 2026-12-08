import type { EditalContentMap } from '../../types/editalContent';

export const ESP_PART3_CONTENT: EditalContentMap = {
  'esp-04-1': {
    itemId: 'esp-04-1',
    readingTimeMinutes: 12,
    keywords: [
      'PMBOK 6ª Edição',
      'Grupos de Processos',
      'Áreas de Conhecimento',
      'Ciclo de Vida',
      'FAE / EEF',
      'APO / OPA',
      'Estruturas Organizacionais',
    ],
    theoryMarkdown: `# Fundamentos de Gerência de Projetos e PMBOK 6ª Edição

O **Guia PMBOK 6ª Edição** (PMI, 2017) não é uma metodologia rígida, mas um **conjunto de boas práticas** reconhecidas e aplicáveis à maioria dos projetos. Na 6ª edição, o PMI incorporou considerações para ambientes **ágeis/adaptativos** em todas as áreas e estruturou o padrão em **49 processos**, distribuídos em **5 Grupos de Processos** e **10 Áreas de Conhecimento**.

## Estrutura dos 49 Processos (5 × 10)

- **5 Grupos de Processos (não são fases!):** Iniciação (2), Planejamento (24), Execução (10), Monitoramento e Controle (12) e Encerramento (1). Total: 2 + 24 + 10 + 12 + 1 = **49 processos**.
- **10 Áreas de Conhecimento:** Integração (7), Escopo (6), Cronograma (6), Custos (4), Qualidade (3), Recursos (6), Comunicações (3), Riscos (7), Aquisições (3) e Partes Interessadas (4).
- **Novidades clássicas da 6ª edição:** inclusão de *Gerenciar o Conhecimento do Projeto*, *Implementar Respostas aos Riscos* e *Controlar os Recursos*; exclusão de *Encerrar as Aquisições*; renomeação de *Tempo* para **Cronograma** e de *Recursos Humanos* para **Recursos**.

## Ciclos de Vida do Projeto

- **Preditivo (cascata):** escopo, prazo e custo definidos cedo; mudanças controladas formalmente. Ex.: migração estruturada de datacenter na UFMS.
- **Iterativo:** escopo geral definido cedo; o produto é refinado por ciclos repetidos de prototipação.
- **Incremental:** funcionalidades utilizáveis são adicionadas sucessivamente em prazos fixos.
- **Adaptativo (ágil):** iterativo e incremental; escopo detalhado a cada iteração com alto feedback do usuário.
- **Híbrido:** combina práticas preditivas (ex.: contratação pela Lei 14.133/2021) e adaptativas (ex.: desenvolvimento em Sprints).

## Fatores Ambientais (FAE/EEF) vs. Ativos de Processos (APO/OPA)

- **FAE / EEF:** condições **fora do controle imediato** da equipe que restringem ou influenciam o projeto. Podem ser **internos** (cultura organizacional, infraestrutura de TI, softwares corporativos) ou **externos** (LGPD, restrições orçamentárias do MEC, mercado).
- **APO / OPA:** planos, processos, políticas, procedimentos e bases de conhecimento **específicos da organização**. Dividem-se em: (1) *Processos, políticas e procedimentos* (templates, diretrizes) e (2) *Repositórios de conhecimento* (lições aprendidas, históricos de projetos).

## Estruturas Organizacionais (Tabela Comparativa)

| Estrutura | Autoridade do GP | Controle do Orçamento | Papel do GP |
| --- | --- | --- | --- |
| **Funcional** | Pouca ou nenhuma | Gerente funcional | Tempo parcial (expedidor/coordenador) |
| **Matricial Fraca** | Baixa | Gerente funcional | Tempo parcial (expedidor/coordenador) |
| **Matricial Balanceada** | Baixa a moderada | Compartilhado (misto) | Tempo integral (baixa/média autoridade) |
| **Matricial Forte** | Moderada a alta | Gerente de projeto | Tempo integral |
| **Projetizada** | Alta a quase total | Gerente de projeto | Tempo integral (equipe dedicada) |

> **Atenção de Prova (FAPEC):** Os **5 Grupos de Processos NÃO são fases** do ciclo de vida do projeto. Em projetos multifásicos, os cinco grupos podem se repetir dentro de **cada fase**! Além disso, o PMBOK diferencia o **expedidor de projetos** (sem poder decisório, apenas acompanha e comunica) do **coordenador de projetos** (tem alguma autoridade para tomar decisões).`,
    review: {
      summaryBullets: [
        '**PMBOK 6ª ed. em números:** 5 grupos de processos, 10 áreas de conhecimento e 49 processos (não é metodologia, é guia de boas práticas).',
        '**Distribuição dos grupos:** Iniciação (2), Planejamento (24), Execução (10), Monitoramento e Controle (12) e Encerramento (1).',
        '**FAE (EEF) vs. APO (OPA):** FAE estão fora do controle da equipe (internos ou externos); APO são templates, políticas e lições aprendidas da organização.',
        '**Estruturas organizacionais:** a autoridade do GP cresce na ordem Funcional → Matricial Fraca → Balanceada → Forte → Projetizada.',
        '**Ciclos de vida:** Preditivo (planejado cedo), Iterativo (refinamento), Incremental (entregas parciais), Adaptativo (ágil) e Híbrido (misto).',
      ],
      mindMapMarkdown: `- PMBOK 6ª Edição (PMI)
  - Arquitetura de Processos (49)
    - 5 Grupos: Iniciação (2), Planejamento (24), Execução (10), M&C (12), Encerramento (1)
    - 10 Áreas: Integração, Escopo, Cronograma, Custos, Qualidade, Recursos, Comunicações, Riscos, Aquisições, Partes Interessadas
    - 3 novos processos: Gerenciar Conhecimento, Implementar Respostas a Riscos, Controlar Recursos
  - Ciclos de Vida
    - Preditivo (escopo fixo cedo)
    - Iterativo e Incremental
    - Adaptativo / Ágil (iterativo + incremental)
    - Híbrido (preditivo + adaptativo)
  - Influências Organizacionais
    - FAE / EEF (fora do controle: internos e externos)
    - APO / OPA (políticas/templates + lições aprendidas)
  - Estruturas Organizacionais
    - Funcional (chefe funcional manda)
    - Matricial: Fraca, Balanceada, Forte
    - Projetizada (GP manda; equipe dedicada)`,
      examTraps: [
        'Chamar os 5 Grupos de Processos de "fases sequenciais" do projeto — eles se sobrepõem e podem se repetir em cada fase.',
        'Classificar **cultura organizacional** ou **infraestrutura de TI interna** como APO: mesmo sendo internos à UFMS, estão fora do controle imediato da equipe, logo são **FAE (EEF) internos**!',
        'Citar 47 processos (5ª edição) ou dizer que "Estimar Recursos das Atividades" pertence a Cronograma (na 6ª ed., foi movido para Recursos).',
        'Confundir **expedidor** (sem autoridade decisória) com **coordenador** (possui alguma autoridade decisória) nas estruturas funcional e matricial fraca.',
      ],
      checklist: [
        { id: 'esp-04-1-c1', label: 'Citar de memória os 5 grupos de processos, as 10 áreas de conhecimento e o total de 49 processos do PMBOK 6ª ed.' },
        { id: 'esp-04-1-c2', label: 'Diferenciar FAE/EEF internos e externos dos dois subgrupos de APO/OPA com exemplos de uma IFES.' },
        { id: 'esp-04-1-c3', label: 'Comparar autoridade do GP e controle do orçamento nas estruturas funcional, matriciais e projetizada.' },
        { id: 'esp-04-1-c4', label: 'Distinguir os ciclos de vida preditivo, iterativo, incremental, adaptativo e híbrido.' },
      ],
      flashcards: [
        {
          id: 'esp-04-1-f1',
          front: 'Quantos processos possui o PMBOK 6ª edição e quais foram os 3 processos adicionados em relação à 5ª edição?',
          back: '49 processos. Adicionados: Gerenciar o Conhecimento do Projeto (Integração), Implementar Respostas aos Riscos (Riscos) e Controlar os Recursos (Recursos). Excluído: Encerrar as Aquisições.',
        },
        {
          id: 'esp-04-1-f2',
          front: 'Qual a diferença entre FAE (EEF) e APO (OPA)?',
          back: 'FAE são condições fora do controle da equipe que influenciam/restringem o projeto (internas: cultura, infraestrutura; externas: leis, mercado). APO são planos, políticas, templates e bases históricas/lições aprendidas da organização.',
        },
        {
          id: 'esp-04-1-f3',
          front: 'Em qual estrutura matricial o orçamento do projeto é controlado de forma compartilhada (mista)?',
          back: 'Na estrutura Matricial Balanceada (GP e gerente funcional compartilham o controle do orçamento; autoridade do GP é baixa a moderada).',
        },
        {
          id: 'esp-04-1-f4',
          front: 'Qual a diferença entre o papel de expedidor e o de coordenador de projetos?',
          back: 'O expedidor atua como assistente/comunicador sem autoridade para tomar decisões. O coordenador possui alguma autoridade para tomar decisões e normalmente se reporta a um gerente de nível superior.',
        },
      ],
    },
    questions: [
      {
        id: 'esp-04-1-q1',
        difficulty: 'easy',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Durante a implantação de um escritório de projetos de software na UFMS, um analista de TI propôs adotar o Guia PMBOK 6ª Edição como referência. Sobre a arquitetura geral dessa edição do guia, assinale a alternativa correta.',
        options: [
          {
            key: 'A',
            text: 'Define uma metodologia prescritiva obrigatória composta por 47 processos, que devem ser executados integralmente em todo projeto de software.',
            explanation:
              'Incorreta. O PMBOK não é metodologia prescritiva obrigatória (exige adaptação/tailoring), e a 6ª edição possui 49 processos (47 era o total da 5ª edição).',
          },
          {
            key: 'B',
            text: 'Organiza 50 processos em 5 fases sequenciais estritas, nas quais o Encerramento só ocorre após a eliminação definitiva do grupo de Monitoramento e Controle.',
            explanation:
              'Incorreta. São 49 processos (não 50), e os grupos de processos não são fases sequenciais estritas; Monitoramento e Controle interage com todos os demais grupos.',
          },
          {
            key: 'C',
            text: 'Estrutura 49 processos em 5 grupos de processos (Iniciação, Planejamento, Execução, Monitoramento e Controle, Encerramento) e 10 áreas de conhecimento.',
            explanation:
              'Correta! A 6ª edição do PMBOK reúne exatamente 49 processos, distribuídos em 5 grupos de processos (2 + 24 + 10 + 12 + 1) e 10 áreas de conhecimento.',
          },
          {
            key: 'D',
            text: 'Mantém as áreas de conhecimento denominadas Gerenciamento do Tempo e Gerenciamento de Recursos Humanos, rejeitando considerações sobre métodos ágeis.',
            explanation:
              'Incorreta. Na 6ª edição essas áreas passaram a se chamar Gerenciamento do Cronograma e Gerenciamento dos Recursos, e o guia incluiu seções dedicadas a ambientes ágeis/adaptativos.',
          },
          {
            key: 'E',
            text: 'Concentra a maior quantidade de processos no grupo de Execução, que reúne 24 dos 49 processos previstos no padrão.',
            explanation:
              'Incorreta. O grupo com 24 processos é o de Planejamento; o grupo de Execução possui 10 processos.',
          },
        ],
        correct_option: 'C',
        general_commentary:
          'Memorize a matriz 5 × 10 = 49 da 6ª edição e a contagem por grupo (2–24–10–12–1). Sempre desconfie de assertivas que tratem o PMBOK como metodologia rígida ou confundam grupos de processos com fases.',
        legal_or_normative_ref: 'PMI, Guia PMBOK 6ª Edição (2017), Capítulo 1, Seção 1.2 e Tabela 1-4.',
        tags: ['PMBOK 6ª ed.', 'grupos de processos', 'áreas de conhecimento', '49 processos'],
      },
      {
        id: 'esp-04-1-q2',
        difficulty: 'medium',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Em um projeto de modernização do sistema acadêmico de uma universidade federal, o gerente de projetos levantou quatro elementos de entrada para o planejamento: (I) modelos padronizados de Termo de Abertura e EAP usados pelo escritório de projetos; (II) cultura organizacional e infraestrutura de rede já instalada nos câmpus; (III) exigências legais da Lei Geral de Proteção de Dados (LGPD); e (IV) base histórica de lições aprendidas de projetos anteriores. Segundo o PMBOK 6ª Edição, esses elementos classificam-se, respectivamente, como:',
        options: [
          {
            key: 'A',
            text: 'APO, FAE interno, FAE externo e APO.',
            explanation:
              'Correta! Modelos/templates (I) e lições aprendidas (IV) são Ativos de Processos Organizacionais (APO/OPA). Cultura organizacional e infraestrutura de TI existente (II) são FAE internos; legislação vigente como a LGPD (III) é FAE externo.',
          },
          {
            key: 'B',
            text: 'APO, APO, FAE externo e APO.',
            explanation:
              'Incorreta. Cultura organizacional e infraestrutura instalada (II) não são APO, pois estão fora do controle imediato da equipe de projeto — são Fatores Ambientais da Empresa (FAE) internos.',
          },
          {
            key: 'C',
            text: 'FAE interno, FAE interno, FAE externo e APO.',
            explanation:
              'Incorreta. Modelos padronizados (templates) pertencem aos processos, políticas e procedimentos da organização, isto é, são APO (I).',
          },
          {
            key: 'D',
            text: 'APO, FAE interno, APO e FAE interno.',
            explanation:
              'Incorreta. Leis como a LGPD (III) são FAE externos, e lições aprendidas (IV) são repositórios de conhecimento classificados como APO.',
          },
          {
            key: 'E',
            text: 'FAE externo, APO, FAE externo e FAE interno.',
            explanation:
              'Incorreta. Inverte a natureza de templates (I → APO), cultura/infraestrutura (II → FAE interno) e lições aprendidas (IV → APO).',
          },
        ],
        correct_option: 'A',
        general_commentary:
          'A pegadinha favorita das bancas é colocar cultura organizacional, estrutura de TI ou distribuição geográfica de servidores como APO só por serem "internos". Lembre-se: existem FAE internos e FAE externos!',
        legal_or_normative_ref: 'PMI, Guia PMBOK 6ª Edição (2017), Capítulo 2, Seções 2.2 (FAE) e 2.3 (APO).',
        tags: ['FAE', 'EEF', 'APO', 'OPA', 'PMBOK 6ª ed.'],
      },
      {
        id: 'esp-04-1-q3',
        difficulty: 'hard',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Considere os cenários organizacionais abaixo, à luz da Tabela de Influências das Estruturas Organizacionais nos Projetos do Guia PMBOK 6ª Edição: na Unidade X, os desenvolvedores respondem apenas ao chefe do departamento de sistemas, o orçamento pertence ao gerente funcional e o profissional que acompanha o projeto atua em tempo parcial sem autoridade para tomar decisões; na Unidade Y, o gerente de projeto atua em tempo integral, controla o orçamento do projeto e detém autoridade moderada a alta, embora os especialistas ainda mantenham vínculo com suas gerências funcionais. As unidades X e Y correspondem, respectivamente, a:',
        options: [
          {
            key: 'A',
            text: 'Matricial balanceada (com coordenador) e projetizada.',
            explanation:
              'Incorreta. Na matricial balanceada o orçamento é compartilhado e há autoridade baixa a moderada; na projetizada não há vínculo funcional contínuo predominante e a autoridade do GP é alta a quase total.',
          },
          {
            key: 'B',
            text: 'Matricial forte (com expedidor) e matricial balanceada.',
            explanation:
              'Incorreta. Na matricial forte o GP tem alta autonomia e controla o orçamento, o oposto da Unidade X.',
          },
          {
            key: 'C',
            text: 'Funcional (com coordenador) e matricial fraca.',
            explanation:
              'Incorreta. Na Unidade X o profissional não tem poder decisório (logo é expedidor, não coordenador), e na Unidade Y o GP tem autoridade moderada a alta e controla o orçamento (matricial forte, não fraca).',
          },
          {
            key: 'D',
            text: 'Projetizada (com expedidor) e funcional.',
            explanation:
              'Incorreta. A alternativa inverte completamente as características das estruturas.',
          },
          {
            key: 'E',
            text: 'Funcional (com expedidor de projeto) e matricial forte.',
            explanation:
              'Correta! Na estrutura funcional, a equipe responde exclusivamente ao gerente funcional, que controla o orçamento, e quem acompanha o projeto em tempo parcial sem poder decisório atua como expedidor. Na matricial forte, persiste a dupla subordinação (vínculo funcional), mas o GP atua em tempo integral, controla o orçamento e exerce autoridade moderada a alta.',
          },
        ],
        correct_option: 'E',
        general_commentary:
          'Compare sempre três chaves na questão: (1) quem controla o orçamento, (2) nível de autoridade do GP e (3) se existe dupla subordinação (matricial) ou dedicação exclusiva ao GP (projetizada).',
        legal_or_normative_ref: 'PMI, Guia PMBOK 6ª Edição (2017), Capítulo 2, Seção 2.4 e Tabela 2-1.',
        tags: ['estruturas organizacionais', 'matricial forte', 'funcional', 'expedidor'],
      },
    ],
  },

  'esp-04-2': {
    itemId: 'esp-04-2',
    readingTimeMinutes: 9,
    keywords: [
      'Projeto',
      'Elaboração Progressiva',
      'Operação Continuada',
      'Portfólio',
      'Programa',
      'Restrição Tripla',
      'Triângulo de Talentos PMI',
    ],
    theoryMarkdown: `# Conceito de Projeto e Gerenciamento de Projetos

Segundo o **Guia PMBOK 6ª Edição**, um **projeto** é um *esforço temporário empreendido para criar um produto, serviço ou resultado único*. O **gerenciamento de projetos** consiste na aplicação de conhecimentos, habilidades, ferramentas e técnicas às atividades do projeto a fim de atender aos seus requisitos.

## Atributos Essenciais de um Projeto

- **Temporário:** possui início e término definidos. *Atenção:* "temporário" **não significa** curta duração, e o **resultado** do projeto (ex.: um novo portal da UFMS) geralmente é duradouro! Um projeto termina quando os objetivos são atingidos, quando fica claro que não serão atingidos, quando a necessidade deixa de existir, por falta de recursos ou por decisão legal/de conveniência.
- **Único:** gera produto, serviço ou resultado singular, ainda que existam elementos repetitivos em suas entregas (ex.: dois sistemas web com a mesma stack têm requisitos, prazos e usuários distintos).
- **Elaboração progressiva:** característica que envolve desenvolver o plano em etapas contínuas e crescentes, aumentando o nível de detalhamento conforme mais informações ficam disponíveis.
- **Impulsiona mudança e gera valor de negócio:** move a organização de um estado atual para um estado futuro desejado (valor tangível ou intangível).

## Projeto vs. Operação Continuada

| Critério | Projeto | Operação Continuada |
| --- | --- | --- |
| **Natureza** | Temporária e única | Contínua e repetitiva |
| **Objetivo** | Atingir metas e encerrar | Manter o negócio funcionando |
| **Exemplo na UFMS** | Desenvolver e implantar o novo módulo de matrícula | Atender chamados diários de suporte e rodar folha de pagamento |

## Portfólio, Programa e Projeto

- **Portfólio:** coleção de **projetos, programas, portfólios subsidiários e operações** gerenciados em grupo para alcançar **objetivos estratégicos**. *Importante:* os itens de um portfólio **não precisam ser interdependentes** nem diretamente relacionados.
- **Programa:** grupo de **projetos relacionados**, programas subsidiários e atividades gerenciados de modo coordenado para obter **benefícios não disponíveis** se gerenciados individualmente.
- **Subprojeto / Projeto:** menor unidade estruturada de esforço temporário (um projeto pode existir **dentro ou fora** de um programa, mas dentro da estratégia da organização).

## Restrições Concorrentes e Papel do Gerente de Projetos

A antiga **restrição tripla** (escopo, tempo e custo) é tratada pelo PMBOK como **múltiplas restrições concorrentes**: escopo, qualidade, cronograma, orçamento, recursos e riscos — alterar uma tende a impactar as demais.

O **Gerente de Projetos (GP)** é o líder designado pela organização para conduzir a equipe no alcance dos objetivos. Não precisa ser o maior especialista técnico, mas atua como **integrador**. No PMBOK 6ª edição, suas competências formam o **Triângulo de Talentos do PMI**:

1. **Gerenciamento Técnico de Projetos:** conhecimento específico do domínio (cronograma, riscos, EVM, ágil).
2. **Liderança:** orientar, motivar, negociar, resolver conflitos e comunicar.
3. **Gerenciamento Estratégico e de Negócios:** alinhar o projeto à missão, ao orçamento e aos benefícios da instituição.

> **Atenção de Prova (FAPEC):** Um **programa** exige projetos **relacionados** buscando sinergia/benefícios conjuntos; já um **portfólio** pode agrupar projetos **sem relação direta entre si** (e até operações!), unidos apenas pelo alinhamento estratégico e disputa pelos mesmos recursos.`,
    review: {
      summaryBullets: [
        '**Projeto:** esforço temporário para criar produto, serviço ou resultado único, detalhado por elaboração progressiva.',
        '**Temporário ≠ curto:** refere-se ao esforço (tem início e fim), não à vida útil do produto entregue.',
        '**Projeto vs. Operação:** projeto é temporário/único (gera mudança); operação é contínua/repetitiva (sustenta o negócio).',
        '**Programa vs. Portfólio:** programa reúne projetos *relacionados* (benefícios conjuntos); portfólio agrupa projetos, programas e operações (*nem sempre relacionados*) visando objetivos estratégicos.',
        '**Triângulo de Talentos PMI (6ª ed.):** Gerenciamento Técnico de Projetos, Liderança e Gerenciamento Estratégico e de Negócios.',
      ],
      mindMapMarkdown: `- Conceitos Fundamentais (PMBOK 6ª ed.)
  - Projeto
    - Temporário (início e fim definidos)
    - Único (produto, serviço ou resultado)
    - Elaboração progressiva (detalhamento iterativo)
    - Gera mudança e valor de negócio
  - Operação Continuada
    - Repetitiva e permanente
    - Interage com projetos na transição de entregas
  - Governança (OPM)
    - Portfólio → objetivos estratégicos (fazer os projetos certos)
    - Programa → projetos relacionados / benefícios (sinergia)
    - Projeto → entregas específicas (fazer o projeto certo)
  - Gerente de Projetos
    - Múltiplas restrições (escopo, prazo, custo, qualidade, recursos, riscos)
    - Triângulo de Talentos: Técnico + Liderança + Estratégico/Negócios`,
      examTraps: [
        'Afirmar que "um projeto que dura 5 anos deixa de ser projeto por não ser temporário" — falso: basta ter início e término definidos.',
        'Dizer que "um projeto só se encerra quando todos os objetivos são alcançados" — falso: pode ser encerrado por obsolescência, inviabilidade, término de recursos ou rescisão.',
        'Afirmar que "todos os projetos de um portfólio devem ser interdependentes" — falso: interdependência/relação é obrigatória no **programa**, não no portfólio.',
        'Trocar os vértices do Triângulo de Talentos PMI por "Escopo, Tempo e Custo" (que é a restrição tripla!).',
      ],
      checklist: [
        { id: 'esp-04-2-c1', label: 'Explicar a definição de projeto e listar os motivos pelos quais um projeto pode ser encerrado.' },
        { id: 'esp-04-2-c2', label: 'Classificar exemplos de TI da UFMS corretamente como projeto ou operação continuada.' },
        { id: 'esp-04-2-c3', label: 'Diferenciar projeto, programa e portfólio quanto a escopo, interdependência e foco de sucesso.' },
        { id: 'esp-04-2-c4', label: 'Citar os 3 vértices do Triângulo de Talentos do PMI (PMBOK 6ª ed.) e as 6 restrições concorrentes.' },
      ],
      flashcards: [
        {
          id: 'esp-04-2-f1',
          front: 'O que significa "elaboração progressiva" em gerenciamento de projetos?',
          back: 'Significa melhorar e detalhar o plano continuamente à medida que informações mais específicas e estimativas mais precisas ficam disponíveis ao longo do projeto.',
        },
        {
          id: 'esp-04-2-f2',
          front: 'Um projeto pode existir fora de um programa? E um portfólio pode conter operações?',
          back: 'Sim para ambos! Um projeto pode ser gerenciado individualmente (fora de programa), e um portfólio pode conter projetos, programas, subportfólios e operações.',
        },
        {
          id: 'esp-04-2-f3',
          front: 'Quais são os 3 pilares do Triângulo de Talentos do PMI no PMBOK 6ª edição?',
          back: '1) Gerenciamento Técnico de Projetos; 2) Liderança; e 3) Gerenciamento Estratégico e de Negócios.',
        },
        {
          id: 'esp-04-2-f4',
          front: 'Qual a frase-chave que distingue gerenciamento de portfólio de gerenciamento de projetos?',
          back: 'Portfólio foca em "fazer os projetos/programas certos" (alinhamento estratégico e priorização de investimentos); Projeto foca em "fazer o projeto da maneira certa" (entregar escopo com eficiência).',
        },
      ],
    },
    questions: [
      {
        id: 'esp-04-2-q1',
        difficulty: 'easy',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'No contexto da Agência de Tecnologia da Informação e Comunicação (AGETIC) de uma universidade federal, assinale a alternativa que apresenta corretamente um conceito e um exemplo de **projeto**, conforme o Guia PMBOK 6ª Edição.',
        options: [
          {
            key: 'A',
            text: 'Esforço permanente voltado à estabilidade institucional, como a execução mensal da rotina de backup dos servidores acadêmicos.',
            explanation:
              'Incorreta. A rotina mensal de backup é repetitiva e contínua, configurando operação continuada, não projeto.',
          },
          {
            key: 'B',
            text: 'Esforço temporário empreendido para criar produto, serviço ou resultado único, como o desenvolvimento e a implantação de um novo portal de diplomas digitais.',
            explanation:
              'Correta! Criar e implantar um novo portal de diplomas digitais tem início e fim definidos e produz um resultado único, atendendo exatamente à definição do PMBOK.',
          },
          {
            key: 'C',
            text: 'Atividade necessariamente de curta duração (inferior a 12 meses), cujo resultado também deve ser descartado ao final do prazo.',
            explanation:
              'Incorreta. "Temporário" não significa curta duração nem resultado temporário; o produto entregue costuma permanecer em operação por anos.',
          },
          {
            key: 'D',
            text: 'Conjunto de tarefas que jamais pode conter elementos repetitivos, como o atendimento diário de chamados de redefinição de senha no service desk.',
            explanation:
              'Incorreta. Projetos podem conter elementos repetitivos em suas entregas, e o atendimento contínuo no service desk é uma operação continuada.',
          },
          {
            key: 'E',
            text: 'Iniciativa cujo escopo já nasce completamente imutável no primeiro dia, vedando a elaboração progressiva ao longo do ciclo de vida.',
            explanation:
              'Incorreta. A elaboração progressiva é característica natural dos projetos, permitindo refinar estimativas e planos à medida que surgem novas informações.',
          },
        ],
        correct_option: 'B',
        general_commentary:
          'Associe sempre: **projeto** = temporário + único + elaboração progressiva + mudança; **operação** = contínua + repetitiva + sustentação do negócio.',
        legal_or_normative_ref: 'PMI, Guia PMBOK 6ª Edição (2017), Capítulo 1, Seções 1.2.1 e 1.2.3.5.',
        tags: ['conceito de projeto', 'operação continuada', 'elaboração progressiva'],
      },
      {
        id: 'esp-04-2-q2',
        difficulty: 'medium',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'A Reitoria de uma IFES aprovou, em seu Plano Diretor de TIC, o conjunto integral de investimentos em tecnologia do triênio, englobando: (1) a iniciativa "Campus Digital", que coordena três projetos interdependentes (Wi-Fi 6, autenticação única e aplicativo estudantil) para obter ganhos integrados de conectividade; (2) a aquisição isolada de um sistema de biblioteca; e (3) a manutenção contínua do datacenter. Segundo o PMBOK 6ª Edição, o conjunto integral do triênio e a iniciativa "Campus Digital" são classificados, respectivamente, como:',
        options: [
          {
            key: 'A',
            text: 'Programa e subprojeto.',
            explanation:
              'Incorreta. O conjunto integral inclui operações (manutenção contínua) e projetos sem relação direta entre si, característica de portfólio, não de programa.',
          },
          {
            key: 'B',
            text: 'Operação continuada e portfólio.',
            explanation:
              'Incorreta. Operação é apenas a manutenção contínua do datacenter; "Campus Digital" coordena projetos relacionados buscando sinergia (programa).',
          },
          {
            key: 'C',
            text: 'Projeto mestre e operação continuada.',
            explanation:
              'Incorreta. "Projeto mestre" não substitui o conceito de portfólio no PMBOK, e os três esforços temporários de "Campus Digital" formam um programa.',
          },
          {
            key: 'D',
            text: 'Portfólio e programa.',
            explanation:
              'Correta! O conjunto integral reúne projetos, programas e operações — não necessariamente interdependentes — visando objetivos estratégicos (portfólio). Já "Campus Digital" coordena projetos relacionados para obter benefícios que não existiriam se gerenciados isoladamente (programa).',
          },
          {
            key: 'E',
            text: 'Portfólio e projeto único, pois programas não admitem interdependência entre seus componentes.',
            explanation:
              'Incorreta. Pelo contrário: programas são definidos justamente pela coordenação de projetos relacionados e interdependentes para gerar benefícios conjuntos.',
          },
        ],
        correct_option: 'D',
        general_commentary:
          'Dica rápida: viu **benefícios conjuntos + projetos relacionados** → **Programa**. Viu **objetivos estratégicos + projetos/programas/operações (sem relação obrigatória)** → **Portfólio**.',
        legal_or_normative_ref: 'PMI, Guia PMBOK 6ª Edição (2017), Capítulo 1, Seção 1.2.3 e Tabela 1-2.',
        tags: ['portfólio', 'programa', 'projeto', 'OPM'],
      },
      {
        id: 'esp-04-2-q3',
        difficulty: 'hard',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Sobre o papel do gerente de projetos, suas competências segundo o Triângulo de Talentos do PMI (PMBOK 6ª Edição) e a gestão de restrições concorrentes, assinale a alternativa correta.',
        options: [
          {
            key: 'A',
            text: 'O Triângulo de Talentos do PMI compreende gerenciamento técnico de projetos, liderança e gerenciamento estratégico e de negócios, devendo o gerente atuar como integrador das restrições concorrentes.',
            explanation:
              'Correta! Esses são exatamente os três conjuntos de habilidades do Triângulo de Talentos na 6ª edição, e o GP atua integrando escopo, prazo, custo, qualidade, recursos e riscos.',
          },
          {
            key: 'B',
            text: 'O Triângulo de Talentos do PMI é formado por escopo, tempo e custo, cabendo ao gerente priorizar sempre a redução de custos em detrimento da qualidade.',
            explanation:
              'Incorreta. Escopo, tempo e custo formam a clássica restrição tripla, não o Triângulo de Talentos do PMI; além disso, a priorização entre restrições varia conforme o projeto.',
          },
          {
            key: 'C',
            text: 'Para liderar projetos de software, o PMBOK determina que o gerente de projetos deve ser o programador com maior senioridade técnica da equipe, executando diretamente os pacotes críticos.',
            explanation:
              'Incorreta. O PMBOK compara o GP ao maestro de uma orquestra: ele não precisa saber tocar todos os instrumentos, mas precisa ter conhecimento suficiente para conduzir e integrar a equipe.',
          },
          {
            key: 'D',
            text: 'Alterações aprovadas no escopo de um projeto nunca impactam cronograma, orçamento ou riscos, desde que a equipe siga o gerenciamento estratégico e de negócios.',
            explanation:
              'Incorreta. As restrições são concorrentes e interdependentes: expandir o escopo normalmente exige mais prazo, custo e recursos ou eleva os riscos/impacta a qualidade.',
          },
          {
            key: 'E',
            text: 'Um projeto só pode ser encerrado formalmente pelo gerente quando 100% dos objetivos originais forem entregues, sendo vedado o encerramento antecipado por perda de necessidade institucional.',
            explanation:
              'Incorreta. O PMBOK prevê expressamente o encerramento do projeto quando a necessidade deixa de existir, quando o cliente solicita ou quando os objetivos não podem mais ser atingidos.',
          },
        ],
        correct_option: 'A',
        general_commentary:
          'Não confunda a **Restrição Tripla** (escopo, tempo, custo) com o **Triângulo de Talentos do PMI** (Técnico, Liderança, Estratégico e de Negócios — na 6ª edição). O GP é o "maestro" (integrador).',
        legal_or_normative_ref: 'PMI, Guia PMBOK 6ª Edição (2017), Capítulo 1 (1.2.1) e Capítulo 3 (Seção 3.4).',
        tags: ['gerente de projetos', 'Triângulo de Talentos', 'restrição tripla'],
      },
    ],
  },

  'esp-04-3': {
    itemId: 'esp-04-3',
    readingTimeMinutes: 13,
    keywords: [
      'Gerenciamento do Escopo',
      'EAP / WBS',
      'Linha de Base do Escopo',
      'Regra dos 100%',
      'Scope Creep',
      'Gold Plating',
      'Validar o Escopo',
    ],
    theoryMarkdown: `# Gerenciamento do Escopo do Projeto (PMBOK 6ª Edição)

O **Gerenciamento do Escopo** inclui os processos necessários para assegurar que o projeto contemple **todo o trabalho necessário — e apenas o trabalho necessário** — para ser concluído com sucesso.

- **Escopo do produto:** características e funções que descrevem o produto, serviço ou resultado (medido contra os *requisitos do produto*).
- **Escopo do projeto:** trabalho realizado para entregar o produto/serviço com as características especificadas (medido contra o *plano de gerenciamento do projeto*).

## Os 6 Processos de Escopo

| Nº | Processo | Grupo de Processos | Principal Saída |
| --- | --- | --- | --- |
| 1 | **Planejar o Gerenciamento do Escopo** | Planejamento | Planos de gerenciamento do escopo e dos requisitos |
| 2 | **Coletar os Requisitos** | Planejamento | Documentação e matriz de rastreabilidade dos requisitos |
| 3 | **Definir o Escopo** | Planejamento | Declaração do Escopo do Projeto (inclui *exclusões!*) |
| 4 | **Criar a EAP (WBS)** | Planejamento | **Linha de Base do Escopo** |
| 5 | **Validar o Escopo** | Monitoramento e Controle | **Entregas aceitas** (formalização) |
| 6 | **Controlar o Escopo** | Monitoramento e Controle | Solicitações de mudança / informações de desempenho |

## EAP (WBS) e Linha de Base do Escopo

A **EAP (Estrutura Analítica do Projeto / WBS)** é a decomposição hierárquica **orientada às entregas** do trabalho total a ser executado.

- **Linha de Base do Escopo (3 componentes):** (1) **Declaração do Escopo do Projeto** + (2) **EAP (WBS)** + (3) **Dicionário da EAP** (descreve detalhes técnicos, responsáveis, critérios de aceitação e custos de cada componente). Só muda via *controle integrado de mudanças*.
- **Regra dos 100%:** a EAP deve conter 100% do trabalho definido pelo escopo (incluindo gerenciamento do projeto); a soma dos filhos deve igualar 100% do pai — nada a mais, nada a menos.
- **Pacote de trabalho:** nível mais baixo da EAP em que custo e duração podem ser estimados e gerenciados.
- **Pacote de planejamento:** componente abaixo da conta de controle com conteúdo conhecido, mas sem atividades detalhadas ainda (planejamento por *ondas sucessivas*).
- **Conta de controle:** ponto de gerenciamento onde escopo, orçamento, custo real e cronograma são integrados (cada pacote pertence a **apenas uma** conta de controle).

## Scope Creep vs. Gold Plating

- **Scope Creep (aumento/corrupção do escopo):** expansão **não controlada** do escopo sem ajustes de prazo, custo e recursos (geralmente por pedidos informais do cliente/usuário).
- **Gold Plating ("banho de ouro"):** a própria equipe adiciona funcionalidades extras **não solicitadas** pelo cliente, na tentativa de agradar — gera custo, risco e manutenção sem aprovação.

## Validar o Escopo vs. Controlar a Qualidade

- **Controlar a Qualidade:** foca na **correção técnica** e conformidade com os requisitos → gera **entregas verificadas** (normalmente ocorre *antes*).
- **Validar o Escopo:** foca na **aceitação formal** das entregas pelo cliente ou patrocinador → recebe as *entregas verificadas* e gera **entregas aceitas**.

> **Atenção de Prova (FAPEC):** A EAP é orientada a **entregas (substantivos)**, e **não** a atividades (verbos). O detalhamento das atividades ocorre no processo *Definir as Atividades*, na área de **Cronograma**!`,
    review: {
      summaryBullets: [
        '**Fórmula do escopo:** incluir TODO o trabalho necessário, e APENAS o necessário (evitando *scope creep* e *gold plating*).',
        '**6 processos:** 4 de Planejamento (Planejar, Coletar Requisitos, Definir, Criar EAP) + 2 de Monitoramento e Controle (Validar e Controlar). Não há processo de Escopo na Execução!',
        '**Linha de base do escopo:** Declaração do Escopo do Projeto + EAP (WBS) + Dicionário da EAP.',
        '**Hierarquia da EAP:** conta de controle → pacote de planejamento (quando há) → pacote de trabalho (nível mais baixo). Regra dos 100% obrigatória.',
        '**Ordem clássica:** *Controlar a Qualidade* (correção → entregas verificadas) precede *Validar o Escopo* (aceitação formal → entregas aceitas).',
      ],
      mindMapMarkdown: `- Gerenciamento do Escopo (6 processos)
  - Planejamento (4)
    - Planejar Gerenciamento do Escopo
    - Coletar Requisitos (matriz de rastreabilidade)
    - Definir Escopo (exclusões explícitas)
    - Criar EAP / WBS → Linha de Base do Escopo
  - Monitoramento e Controle (2)
    - Validar Escopo → aceitação formal (entregas aceitas)
    - Controlar Escopo → evita scope creep
  - EAP / WBS
    - Orientada a entregas (não a tarefas)
    - Regra dos 100%
    - Conta de controle / Pacote de trabalho / Dicionário da EAP
  - Desvios de Escopo
    - Scope Creep (expansão informal não controlada)
    - Gold Plating (extras não solicitados pela própria equipe)`,
      examTraps: [
        'Incluir o "Plano de Gerenciamento do Escopo" ou a "Matriz de Rastreabilidade" dentro da **Linha de Base do Escopo** — falso! A linha de base contém apenas: Declaração do Escopo + EAP + Dicionário da EAP.',
        'Dizer que *Validar o Escopo* verifica se o software está sem bugs — isso é *Controlar a Qualidade* (entregas verificadas); *Validar o Escopo* formaliza a **aceitação** pelo cliente/patrocinador.',
        'Alocar *Validar o Escopo* no grupo de Encerramento ou Execução — na verdade, pertence a **Monitoramento e Controle** (a área de Escopo tem ZERO processos em Execução!).',
        'Confundir *Scope Creep* (expansão não controlada por pedidos informais) com *Gold Plating* (adicional não pedido inserido pela própria equipe).',
      ],
      checklist: [
        { id: 'esp-04-3-c1', label: 'Listar os 6 processos de Escopo e identificar a qual grupo de processos cada um pertence.' },
        { id: 'esp-04-3-c2', label: 'Citar os 3 componentes da Linha de Base do Escopo e a regra para alterá-la.' },
        { id: 'esp-04-3-c3', label: 'Explicar regra dos 100%, conta de controle, pacote de trabalho e pacote de planejamento.' },
        { id: 'esp-04-3-c4', label: 'Distinguir Validar o Escopo de Controlar a Qualidade e Scope Creep de Gold Plating.' },
      ],
      flashcards: [
        {
          id: 'esp-04-3-f1',
          front: 'Quais documentos compõem a Linha de Base do Escopo no PMBOK 6ª edição?',
          back: '1) Declaração do Escopo do Projeto (aprovada); 2) EAP (WBS) (com pacotes de trabalho e de planejamento); e 3) Dicionário da EAP.',
        },
        {
          id: 'esp-04-3-f2',
          front: 'Qual a diferença entre Validar o Escopo e Controlar a Qualidade?',
          back: 'Controlar a Qualidade verifica a correção técnica das entregas (saída: entregas verificadas). Validar o Escopo obtém a aceitação formal pelo cliente/patrocinador (saída: entregas aceitas).',
        },
        {
          id: 'esp-04-3-f3',
          front: 'O que é Gold Plating e como difere de Scope Creep?',
          back: 'Gold Plating é a inclusão, por iniciativa da própria equipe, de extras não solicitados pelo cliente. Scope Creep é a expansão não controlada do escopo sem ajustes de tempo/custo/recursos (normalmente via pedidos informais).',
        },
        {
          id: 'esp-04-3-f4',
          front: 'O que é uma Conta de Controle na EAP?',
          back: 'É um ponto de controle gerencial onde escopo, orçamento, custo real e cronograma são integrados e comparados ao valor agregado (EVM). Cada pacote de trabalho pertence a uma única conta de controle.',
        },
      ],
    },
    questions: [
      {
        id: 'esp-04-3-q1',
        difficulty: 'easy',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Ao concluir o processo *Criar a EAP (WBS)* em um projeto de desenvolvimento de software da UFMS, o gerente de projetos consolida a **Linha de Base do Escopo**, que só poderá ser alterada mediante procedimentos formais de controle de mudanças. Segundo o Guia PMBOK 6ª Edição, essa linha de base é composta pela versão aprovada de:',
        options: [
          {
            key: 'A',
            text: 'Termo de Abertura do Projeto, EAP e Cronograma Mestre.',
            explanation:
              'Incorreta. O Termo de Abertura inicia o projeto (Integração) e o Cronograma pertence à linha de base do cronograma.',
          },
          {
            key: 'B',
            text: 'Plano de Gerenciamento do Escopo, Plano de Requisitos e Registro de Riscos.',
            explanation:
              'Incorreta. Esses planos definem *como* gerenciar escopo e requisitos, mas não formam a linha de base do escopo.',
          },
          {
            key: 'C',
            text: 'Matriz de Rastreabilidade dos Requisitos, EAP e Lista de Atividades.',
            explanation:
              'Incorreta. A matriz de rastreabilidade é saída de *Coletar os Requisitos*, e a lista de atividades pertence ao gerenciamento do cronograma.',
          },
          {
            key: 'D',
            text: 'Declaração do Escopo do Projeto, Registro das Partes Interessadas e Curva S de Custos.',
            explanation:
              'Incorreta. Registro das partes interessadas é da área de Partes Interessadas, e Curva S pertence à linha de base de custos.',
          },
          {
            key: 'E',
            text: 'Declaração do Escopo do Projeto, EAP (WBS) e Dicionário da EAP.',
            explanation:
              'Correta! A Linha de Base do Escopo reúne a versão aprovada da Declaração do Escopo do Projeto, da EAP (incluindo seus pacotes de trabalho e de planejamento) e do Dicionário da EAP associado.',
          },
        ],
        correct_option: 'E',
        general_commentary:
          'Trinca de ouro do escopo: **Declaração do Escopo + EAP + Dicionário da EAP**. O PMBOK 6ª ed. reforça que a alteração só ocorre via *Realizar o Controle Integrado de Mudanças*.',
        legal_or_normative_ref: 'PMI, Guia PMBOK 6ª Edição (2017), Capítulo 5, Seção 5.4.3.1.',
        tags: ['linha de base do escopo', 'EAP', 'WBS', 'dicionário da EAP'],
      },
      {
        id: 'esp-04-3-q2',
        difficulty: 'medium',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Na entrega de um novo módulo de reserva de laboratórios, a equipe de testes da AGETIC executou verificações automatizadas para confirmar a conformidade técnica com os requisitos especificados. Em seguida, o pró-reitor patrocinador revisou a entrega e assinou o termo de aceite formal. No Guia PMBOK 6ª Edição, a primeira e a segunda ações correspondem, respectivamente, aos processos:',
        options: [
          {
            key: 'A',
            text: 'Validar o Escopo (Execução) e Encerrar o Projeto ou Fase (Encerramento).',
            explanation:
              'Incorreta. A verificação técnica é Controlar a Qualidade, e Validar o Escopo pertence a Monitoramento e Controle (não a Execução).',
          },
          {
            key: 'B',
            text: 'Controlar a Qualidade (gera entregas verificadas) e Validar o Escopo (gera entregas aceitas).',
            explanation:
              'Correta! Controlar a Qualidade foca na correção técnica e produz entregas verificadas, que entram em Validar o Escopo para formalizar a aceitação pelo cliente/patrocinador (entregas aceitas).',
          },
          {
            key: 'C',
            text: 'Gerenciar a Qualidade (gera entregas aceitas) e Controlar o Escopo (gera entregas verificadas).',
            explanation:
              'Incorreta. Gerenciar a Qualidade foca em processos/auditorias (Execução), e Controlar o Escopo monitora desvios na linha de base do escopo.',
          },
          {
            key: 'D',
            text: 'Validar o Escopo (gera entregas verificadas) e Controlar a Qualidade (gera entregas aceitas).',
            explanation:
              'Incorreta. Inverte os papéis e as saídas dos dois processos.',
          },
          {
            key: 'E',
            text: 'Definir o Escopo (Planejamento) e Coletar os Requisitos (Planejamento).',
            explanation:
              'Incorreta. Ambos são processos de Planejamento, anteriores à construção e aceitação das entregas.',
          },
        ],
        correct_option: 'B',
        general_commentary:
          'Fluxo das entregas no PMBOK 6ª ed.: *Orientar e Gerenciar o Trabalho* → Entregas → *Controlar a Qualidade* → Entregas Verificadas → *Validar o Escopo* → Entregas Aceitas → *Encerrar Projeto ou Fase*.',
        legal_or_normative_ref: 'PMI, Guia PMBOK 6ª Edição (2017), Capítulo 5, Seção 5.5 (Validar o Escopo).',
        tags: ['Validar o Escopo', 'Controlar a Qualidade', 'entregas aceitas'],
      },
      {
        id: 'esp-04-3-q3',
        difficulty: 'hard',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Durante o desenvolvimento de um sistema de gestão de bolsas na UFMS, ocorreram duas situações: (I) um desenvolvedor, por iniciativa própria e sem solicitação de nenhum usuário, programou um painel extra com gráficos 3D para "impressionar" a comissão; (II) um coordenador pediu por mensagem instantânea a inclusão de um relatório mensal inédito e a equipe o implementou sem aprovação formal nem ajuste de prazo ou custo. Ademais, na EAP do projeto, (III) verificou-se que um pacote de trabalho estava vinculado simultaneamente a duas contas de controle distintas. Assinale a alternativa que analisa corretamente I, II e III segundo o PMBOK 6ª Edição.',
        options: [
          {
            key: 'A',
            text: 'I é *scope creep*; II é *gold plating*; e III está correto, pois a regra dos 100% exige dupla vinculação.',
            explanation:
              'Incorreta. Inverte *gold plating* e *scope creep*, além de errar sobre conta de controle (cada pacote pertence a apenas uma conta de controle).',
          },
          {
            key: 'B',
            text: 'I é boa prática de encantamento do cliente; II é *fast tracking*; e III viola o dicionário da EAP.',
            explanation:
              'Incorreta. O PMI condena *gold plating* por gerar custos e riscos não aprovados, e II não é *fast tracking* (técnica de compressão de cronograma).',
          },
          {
            key: 'C',
            text: 'I e II são exemplos de elaboração progressiva autorizada; III só é inválido se não houver pacote de planejamento.',
            explanation:
              'Incorreta. Elaboração progressiva detalha o escopo aprovado — nunca autoriza incluir extras não solicitados nem demandas informais fora do controle de mudanças.',
          },
          {
            key: 'D',
            text: 'I configura *gold plating*; II configura *scope creep*; e III está incorreto, pois cada pacote de trabalho deve pertencer a uma única conta de controle.',
            explanation:
              'Correta! Funcionalidade extra inserida pela própria equipe sem pedido é *gold plating*; expansão informal sem controle de mudanças nem ajuste de prazo/custo é *scope creep*; e, na EAP, cada conta de controle pode ter vários pacotes de trabalho, mas cada pacote de trabalho pertence a exatamente uma conta de controle.',
          },
          {
            key: 'E',
            text: 'I configura *gold plating*; II é permitido desde que ocorra durante *Validar o Escopo*; e III está correto em estruturas matriciais.',
            explanation:
              'Incorreta. Nenhuma mudança na linha de base do escopo deve ser implementada sem controle integrado de mudanças, e a unicidade da conta de controle independe da estrutura organizacional.',
          },
        ],
        correct_option: 'D',
        general_commentary:
          'Guarde a cardinalidade da EAP: **1 Conta de Controle → 1 ou mais Pacotes de Trabalho**; **1 Pacote de Trabalho → exatamente 1 Conta de Controle**. Assim evita-se dupla contagem na Regra dos 100%.',
        legal_or_normative_ref: 'PMI, Guia PMBOK 6ª Edição (2017), Capítulo 5, Seções 5.4 e 5.6.',
        tags: ['gold plating', 'scope creep', 'conta de controle', 'regra dos 100%'],
      },
    ],
  },

  'esp-04-4': {
    itemId: 'esp-04-4',
    readingTimeMinutes: 15,
    keywords: [
      'Cronograma',
      'PDM',
      'PERT / Três Pontos',
      'Caminho Crítico (CPM)',
      'Folga Total e Livre',
      'Crashing vs Fast Tracking',
      'SPI (EVM)',
    ],
    theoryMarkdown: `# Gerenciamento do Tempo / Cronograma (PMBOK 6ª Edição)

Na 6ª edição do PMBOK, a área passou a se chamar **Gerenciamento do Cronograma do Projeto**, com **6 processos** (5 de Planejamento e 1 de Monitoramento e Controle):

1. **Planejar o Gerenciamento do Cronograma** (Planejamento)
2. **Definir as Atividades** (Planejamento) — decompõe pacotes de trabalho em atividades
3. **Sequenciar as Atividades** (Planejamento) — gera diagrama de rede
4. **Estimar as Durações das Atividades** (Planejamento)
5. **Desenvolver o Cronograma** (Planejamento) — gera a *Linha de Base do Cronograma*
6. **Controlar o Cronograma** (Monitoramento e Controle)

*(Atenção: "Estimar os Recursos das Atividades" migrou para **Gerenciamento dos Recursos**!)*

## Sequenciamento: PDM, Antecipações e Esperas

O **Método do Diagrama de Precedência (PDM)** usa quatro relações lógicas: **Término-Início (TI / FS)** (mais comum), **Término-Término (TT / FF)**, **Início-Início (II / SS)** e **Início-Término (IT / SF)** (mais rara).

- **Antecipação (*Lead*):** acelera a sucessora (ex.: TI − 2 dias — inicia testes 2 dias antes do fim da codificação).
- **Espera (*Lag*):** impõe atraso obrigatório à sucessora (ex.: TI + 3 dias — aguardar 3 dias de cura/homologação).

## Estimativa de Durações (Análoga, Paramétrica e Três Pontos)

- **Análoga (*top-down*):** usa projetos históricos similares; rápida, menor precisão.
- **Paramétrica:** usa relação estatística (ex.: 4 horas × 50 pontos de função = 200 h).
- **Três Pontos — Otimista (O), Mais Provável (M) e Pessimista (P):**
  - **Distribuição Beta (PERT):** tE = (O + 4M + P) ÷ 6 | Desvio-padrão: σ = (P − O) ÷ 6 | Variância: σ²
  - **Distribuição Triangular:** tE = (O + M + P) ÷ 3

## Caminho Crítico (CPM), Compressão e Otimização

- **Caminho Crítico:** sequência mais longa de atividades que determina a **menor duração possível** do projeto (normalmente folga total = 0).
- **Folga Total (FT):** quanto uma atividade pode atrasar **sem atrasar a data final do projeto** (FT = LS − ES = LF − EF).
- **Folga Livre (FL):** quanto uma atividade pode atrasar **sem atrasar o início mais cedo (ES) de nenhuma sucessora imediata**.

| Técnica | Categoria | Como funciona | Principal impacto |
| --- | --- | --- | --- |
| **Compressão (*Crashing*)** | Compressão | Adiciona recursos ao caminho crítico | **Aumenta custo** |
| **Paralelismo (*Fast Tracking*)** | Compressão | Executa em paralelo atividades sequenciais críticas | **Aumenta risco e retrabalho** |
| **Nivelamento (*Leveling*)** | Otimização de recursos | Resolve superalocação movendo datas | **Pode alterar o caminho crítico** |
| **Estabilização (*Smoothing*)** | Otimização de recursos | Move atividades **só dentro das folgas** | **Não altera o caminho crítico** |

## EVM Básico de Prazo (Controle do Cronograma)

- **Variação de Prazo (SV):** SV = EV − PV (< 0 atrasado; > 0 adiantado).
- **Índice de Desempenho de Prazo (SPI):** SPI = EV ÷ PV (< 1 atrasado; = 1 no prazo; > 1 adiantado). Ex.: EV = R$ 60.000 e PV = R$ 80.000 → SPI = 0,75 (75% do ritmo planejado).

> **Atenção de Prova (FAPEC):** Um projeto pode ter **mais de um caminho crítico** (o que aumenta o risco de atraso!) e até **folga negativa** (quando uma data imposta é anterior ao término calculado).`,
    review: {
      summaryBullets: [
        '**6 processos do Cronograma:** Planejar, Definir Atividades, Sequenciar, Estimar Durações, Desenvolver e Controlar (Estimar Recursos está em Recursos!).',
        '**PDM:** TI (padrão), II, TT e IT (mais rara). *Lead* (antecipação) encurta; *Lag* (espera) adiciona intervalo.',
        '**Três pontos:** PERT/Beta = (O + 4M + P) ÷ 6 (σ = (P − O) ÷ 6); Triangular = (O + M + P) ÷ 3.',
        '**Compressão vs. Otimização:** *Crashing* (+custo) e *Fast Tracking* (+risco) reduzem prazo; *Leveling* pode alterar o caminho crítico, *Smoothing* nunca altera.',
        '**EVM de prazo:** SPI = EV ÷ PV (`< 1` atrasado, `> 1` adiantado); SV = EV − PV (`< 0` atrasado).',
      ],
      mindMapMarkdown: `- Gerenciamento do Cronograma (6 processos)
  - Planejamento (5)
    - Planejar / Definir Atividades / Sequenciar (PDM: TI, II, TT, IT; Lead e Lag)
    - Estimar Durações (Análoga, Paramétrica, 3 Pontos: Beta e Triangular, Bottom-up)
    - Desenvolver Cronograma
      - CPM (caminho mais longo; FT e FL)
      - Compressão: Crashing (+custo) | Fast Tracking (+risco)
      - Recursos: Nivelamento (muda CC) | Estabilização (usa folgas)
  - Monitoramento e Controle (1)
    - Controlar Cronograma
    - EVM: SV = EV − PV | SPI = EV ÷ PV`,
      examTraps: [
        'Incluir *Estimar os Recursos das Atividades* na área de Cronograma — na 6ª edição ele pertence à área de **Recursos**!',
        'Trocar **Beta/PERT** `(O + 4M + P) ÷ 6` por **Triangular** `(O + M + P) ÷ 3`, ou dividir σ por 3 em vez de 6.',
        'Confundir **Nivelamento** (*Leveling* — pode atrasar o projeto/mudar caminho crítico) com **Estabilização** (*Smoothing* — respeita as folgas e mantém a data final).',
        'Inverter a fórmula do **SPI**: é sempre **EV** (valor agregado) no numerador → `EV ÷ PV` (nunca `PV ÷ EV`!).',
      ],
      checklist: [
        { id: 'esp-04-4-c1', label: 'Diferenciar as 4 dependências PDM (TI, II, TT, IT), antecipação (lead) e espera (lag).' },
        { id: 'esp-04-4-c2', label: 'Calcular estimativa PERT (Beta), Triangular e desvio-padrão σ sem erro.' },
        { id: 'esp-04-4-c3', label: 'Encontrar caminho crítico, duração total, folga total e folga livre em uma rede de atividades.' },
        { id: 'esp-04-4-c4', label: 'Comparar Crashing vs. Fast Tracking, Nivelamento vs. Estabilização e calcular SPI.' },
      ],
      flashcards: [
        {
          id: 'esp-04-4-f1',
          front: 'Qual a diferença entre Crashing (Compressão) e Fast Tracking (Paralelismo)?',
          back: 'Crashing adiciona recursos a atividades do caminho crítico (tende a aumentar custos). Fast Tracking executa em paralelo atividades normalmente sequenciais do caminho crítico (tende a aumentar riscos e retrabalho).',
        },
        {
          id: 'esp-04-4-f2',
          front: 'Qual a diferença entre Folga Total e Folga Livre?',
          back: 'Folga Total é o atraso permitido sem atrasar o término do projeto. Folga Livre é o atraso permitido sem atrasar o início mais cedo (ES) de nenhuma atividade sucessora imediata.',
        },
        {
          id: 'esp-04-4-f3',
          front: 'Escreva as fórmulas de PERT (Beta), Triangular e Desvio-Padrão.',
          back: 'Beta (PERT): tE = (O + 4M + P) ÷ 6. Triangular: tE = (O + M + P) ÷ 3. Desvio-padrão (Beta): σ = (P − O) ÷ 6.',
        },
        {
          id: 'esp-04-4-f4',
          front: 'Se EV = R$ 90.000 e PV = R$ 75.000, qual é o SPI e a situação do cronograma?',
          back: 'SPI = 90.000 ÷ 75.000 = 1,20 (> 1) → projeto ADIANTADO (20% acima do ritmo planejado). SV = +R$ 15.000.',
        },
      ],
    },
    questions: [
      {
        id: 'esp-04-4-q1',
        difficulty: 'easy',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'No planejamento do cronograma de um sistema web institucional usando o Método do Diagrama de Precedência (PDM), a equipe estabeleceu que a atividade "Publicar em Produção" só pode começar após a conclusão de "Aprovar Homologação", mas exigindo ainda um intervalo obrigatório de 2 dias para janela de manutenção. Ademais, para recuperar um atraso sem contratar pessoal extra, o gerente decidiu executar em paralelo partes do front-end e da documentação técnica que antes eram sequenciais. Essas duas configurações exemplificam, respectivamente:',
        options: [
          {
            key: 'A',
            text: 'Relação Início-Término com antecipação (*lead*) e compressão (*crashing*).',
            explanation:
              'Incorreta. A relação é Término-Início, o intervalo de 2 dias é uma espera (*lag*) e executar tarefas em paralelo é *fast tracking*.',
          },
          {
            key: 'B',
            text: 'Relação Término-Início com antecipação (*lead*) e nivelamento de recursos.',
            explanation:
              'Incorreta. Um atraso obrigatório de 2 dias após o término da predecessora é espera (*lag*), não antecipação (*lead*), e a paralelização é *fast tracking*.',
          },
          {
            key: 'C',
            text: 'Relação Término-Início (TI) com espera (*lag*) de 2 dias e paralelismo (*fast tracking*).',
            explanation:
              'Correta! A sucessora começa após o término da predecessora (TI / FS) mais um intervalo obrigatório (+2 dias = espera/*lag*). Executar em paralelo atividades normalmente sequenciais sem adicionar recursos é paralelismo (*fast tracking*), que eleva o risco de retrabalho.',
          },
          {
            key: 'D',
            text: 'Relação Término-Término (TT) com espera (*lag*) de 2 dias e estabilização de recursos.',
            explanation:
              'Incorreta. O início da publicação depende do término da homologação (TI, não TT), e a técnica de compressão descrita é *fast tracking*.',
          },
          {
            key: 'E',
            text: 'Relação Início-Início (II) com espera (*lag*) de 2 dias e compressão (*crashing*).',
            explanation:
              'Incorreta. Não se trata de II nem de *crashing* (que consiste em adicionar recursos para reduzir a duração, aumentando o custo).',
          },
        ],
        correct_option: 'C',
        general_commentary:
          'Diferencie sempre: **TI + lag** = atrasa a sucessora; **TI − lead** = antecipa a sucessora. E **Fast Tracking** = paralelismo (+risco), enquanto **Crashing** = mais recursos (+custo).',
        legal_or_normative_ref: 'PMI, Guia PMBOK 6ª Edição (2017), Capítulo 6, Seções 6.3.2 e 6.5.2.6.',
        tags: ['PDM', 'lag', 'fast tracking', 'cronograma'],
      },
      {
        id: 'esp-04-4-q2',
        difficulty: 'medium',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Para estimar a duração da atividade "Migração da Base de Dados Legada", os especialistas de TI da UFMS informaram os seguintes cenários: estimativa otimista (O) = 6 dias; mais provável (M) = 9 dias; e pessimista (P) = 24 dias. Considerando a técnica de estimativa de três pontos do PMBOK 6ª Edição, assinale a alternativa que apresenta, respectivamente, a duração esperada pela distribuição **Beta (PERT)**, o **desvio-padrão (σ)** da distribuição Beta e a duração esperada pela distribuição **Triangular**.',
        options: [
          {
            key: 'A',
            text: '11 dias, 3 dias e 13 dias.',
            explanation:
              'Correta! Beta (PERT): tE = (6 + 4×9 + 24) ÷ 6 = (6 + 36 + 24) ÷ 6 = 66 ÷ 6 = 11 dias. Desvio-padrão: σ = (24 − 6) ÷ 6 = 18 ÷ 6 = 3 dias. Triangular: tE = (6 + 9 + 24) ÷ 3 = 39 ÷ 3 = 13 dias.',
          },
          {
            key: 'B',
            text: '13 dias, 3 dias e 11 dias.',
            explanation:
              'Incorreta. Inverte os resultados: 13 dias é a média Triangular e 11 dias é a média Beta (PERT).',
          },
          {
            key: 'C',
            text: '11 dias, 6 dias e 13 dias.',
            explanation:
              'Incorreta. O desvio-padrão é (P − O) ÷ 6 = 18 ÷ 6 = 3 dias (não dividido por 3).',
          },
          {
            key: 'D',
            text: '10 dias, 3 dias e 12 dias.',
            explanation:
              'Incorreta. Erro aritmético na soma: 6 + 36 + 24 = 66 (÷ 6 = 11) e 6 + 9 + 24 = 39 (÷ 3 = 13).',
          },
          {
            key: 'E',
            text: '11 dias, 9 dias e 13 dias.',
            explanation:
              'Incorreta. 9 dias² corresponde à variância (σ² = 3² = 9), e não ao desvio-padrão (σ = 3 dias).',
          },
        ],
        correct_option: 'A',
        general_commentary:
          'A distribuição Beta (PERT) dá peso 4 ao valor mais provável (M), amortecendo extremos: aqui, como P = 24 puxa a média para cima, a Triangular (13) ficou maior que a Beta (11).',
        legal_or_normative_ref: 'PMI, Guia PMBOK 6ª Edição (2017), Capítulo 6, Seção 6.4.2.4 (Estimativa de Três Pontos).',
        tags: ['PERT', 'distribuição beta', 'triangular', 'desvio-padrão'],
      },
      {
        id: 'esp-04-4-q3',
        difficulty: 'hard',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Considere um projeto de integração de APIs na UFMS com as seguintes atividades (todas com dependência Término-Início, sem esperas nem antecipações): **A** (3 dias, sem predecessora); **B** (4 dias, predecessora A); **C** (2 dias, predecessora B); **D** (5 dias, predecessora A); **E** (4 dias, predecessora D); e **F** (3 dias, predecessoras C e E). Aplicando o Método do Caminho Crítico (CPM), o caminho crítico, a duração mínima do projeto, a **folga total de B** e a **folga livre de B** são, respectivamente:',
        options: [
          {
            key: 'A',
            text: 'A–B–C–F; 12 dias; 0 dia; e 0 dia.',
            explanation:
              'Incorreta. O caminho crítico é o mais longo (não o mais curto): A–D–E–F soma 15 dias, maior que A–B–C–F (12 dias).',
          },
          {
            key: 'B',
            text: 'A–D–E–F; 15 dias; 3 dias; e 0 dia.',
            explanation:
              'Correta! Os dois caminhos são A–B–C–F = 3 + 4 + 2 + 3 = 12 dias e A–D–E–F = 3 + 5 + 4 + 3 = 15 dias (caminho crítico). Na passagem ida (base 0): A(0–3), B(3–7), C(7–9), D(3–8), E(8–12), F(12–15). Na volta: F(12–15), C(10–12), B(6–10). Logo, para B: Folga Total = LS − ES = 6 − 3 = 3 dias; Folga Livre = ES(C) − EF(B) = 7 − 7 = 0 dia (qualquer atraso em B atrasa o início mais cedo de C!).',
          },
          {
            key: 'C',
            text: 'A–D–E–F; 15 dias; 3 dias; e 3 dias.',
            explanation:
              'Incorreta. Quem possui folga total = 3 dias e folga livre = 3 dias é a atividade **C** (pois ES(F) − EF(C) = 12 − 9 = 3). Já **B** tem folga livre = 0, pois C depende imediatamente dela no dia 7.',
          },
          {
            key: 'D',
            text: 'A–D–E–F; 15 dias; 0 dia; e 3 dias.',
            explanation:
              'Incorreta. A folga livre jamais pode ser maior que a folga total (FL ≤ FT sempre!).',
          },
          {
            key: 'E',
            text: 'A–D–E–F; 21 dias; 3 dias; e 0 dia.',
            explanation:
              'Incorreta. 21 dias é a soma simples de todas as atividades (3+4+2+5+4+3), ignorando o paralelismo entre os ramos B–C e D–E.',
          },
        ],
        correct_option: 'B',
        general_commentary:
          'Propriedade de ouro do CPM: **FL ≤ FT sempre**, e em um ramo paralelo sequencial (como B → C), a folga total de 3 dias é **compartilhada** entre B e C, mas a **folga livre fica concentrada apenas na última atividade do ramo (C)**!',
        legal_or_normative_ref: 'PMI, Guia PMBOK 6ª Edição (2017), Capítulo 6, Seção 6.5.2.2 (Método do Caminho Crítico).',
        tags: ['CPM', 'caminho crítico', 'folga total', 'folga livre'],
      },
    ],
  },

  'esp-04-5': {
    itemId: 'esp-04-5',
    readingTimeMinutes: 14,
    keywords: [
      'Gerenciamento de Riscos',
      'Implementar Respostas',
      'Matriz P×I',
      'EMV',
      'Monte Carlo',
      'Ameaças e Oportunidades',
      'Reservas de Contingência e Gerencial',
    ],
    theoryMarkdown: `# Gerenciamento de Riscos do Projeto (PMBOK 6ª Edição)

Um **risco** é um evento ou condição **incerta** que, se ocorrer, provocará um efeito **positivo (oportunidade)** ou **negativo (ameaça)** em um ou mais objetivos do projeto. A 6ª edição distingue o **risco individual do projeto** (evento específico) do **risco geral do projeto** (efeito da incerteza no projeto como um todo).

## Os 7 Processos de Riscos

1. **Planejar o Gerenciamento dos Riscos** *(Planejamento)*
2. **Identificar os Riscos** *(Planejamento)* — gera o *Registro dos Riscos* e o *Relatório dos Riscos*
3. **Realizar a Análise Qualitativa dos Riscos** *(Planejamento)* — priorização relativa/subjetiva (Matriz P×I, urgência)
4. **Realizar a Análise Quantitativa dos Riscos** *(Planejamento)* — análise numérica (nem sempre necessária!); usa **EMV** (P × Impacto), árvore de decisão, simulação de **Monte Carlo** e diagrama de tornado (análise de sensibilidade)
5. **Planejar as Respostas aos Riscos** *(Planejamento)*
6. **Implementar Respostas aos Riscos** *(**Execução** — novidade da 6ª edição!)*
7. **Monitorar os Riscos** *(Monitoramento e Controle)* — na 5ª ed. chamava-se *Controlar os Riscos*

## Estratégias de Resposta: Ameaças vs. Oportunidades

| Ameaças (Riscos Negativos) | Oportunidades (Riscos Positivos) | Ideia Central |
| --- | --- | --- |
| **Escalar** *(novo na 6ª ed.)* | **Escalar** *(novo na 6ª ed.)* | Fora do escopo/autoridade do GP → envia a nível superior |
| **Prevenir / Eliminar** (*Avoid*) | **Explorar** (*Exploit*) | Atinge extremo: ameaça = 0% / oportunidade = 100% |
| **Transferir** (*Transfer*) | **Compartilhar** (*Share*) | Envolve terceiros (seguro, contrato preço fixo / parceria) |
| **Mitigar** (*Mitigate*) | **Melhorar** (*Enhance*) | Altera P e/ou I (reduz na ameaça / aumenta na oportunidade) |
| **Aceitar** (*Accept*) | **Aceitar** (*Accept*) | Passiva (apenas documenta) ou Ativa (reserva de contingência) |

*(Atenção: uma resposta a risco pode gerar um **risco secundário**; o risco que permanece após a resposta é o **risco residual**.)*

## Reservas: Contingência vs. Gerencial

- **Reserva de Contingência:** cobre riscos **identificados (conhecidos-desconhecidos)**. **Faz parte** da linha de base de custos (e do cronograma) e fica sob gestão do GP. Frequentemente estimada via **EMV**.
- **Reserva Gerencial:** cobre riscos **não identificados (desconhecidos-desconhecidos)**. Fica **FORA da linha de base de custos**, porém **DENTRO do orçamento total** do projeto; seu uso exige aprovação formal de mudança (alta gestão/patrocinador).

> **Atenção de Prova (FAPEC):** A fórmula do orçamento total é: **Orçamento do Projeto = Linha de Base de Custos (estimativas + reserva de contingência) + Reserva Gerencial**. E lembre-se: **risco já ocorrido deixa de ser risco e vira um problema (*issue*)**!`,
    review: {
      summaryBullets: [
        '**Risco = incerteza:** pode ser negativo (**ameaça**) ou positivo (**oportunidade**). Se já ocorreu (P = 100%), é *problema (issue)*!',
        '**7 processos na 6ª ed.:** 5 em Planejamento + 1 em Execução (**Implementar Respostas aos Riscos**, novidade!) + 1 em Monitoramento e Controle (**Monitorar os Riscos**).',
        '**Qualitativa vs. Quantitativa:** qualitativa prioriza (Matriz P×I); quantitativa calcula numericamente o efeito combinado (EMV, Monte Carlo, Tornado) e é opcional.',
        '**Estratégias simétricas (5×5):** Escalar ↔ Escalar; Prevenir ↔ Explorar; Transferir ↔ Compartilhar; Mitigar ↔ Melhorar; Aceitar ↔ Aceitar.',
        '**Reservas:** Contingência = conhecidos-desconhecidos (**dentro** da linha de base); Gerencial = desconhecidos-desconhecidos (**fora** da linha de base, dentro do orçamento).',
      ],
      mindMapMarkdown: `- Gerenciamento de Riscos (7 processos)
  - Planejamento (5)
    - Planejar / Identificar (Registro + Relatório)
    - Análise Qualitativa (Matriz P×I, rápida)
    - Análise Quantitativa (EMV, Monte Carlo, Árvore de Decisão, Tornado)
    - Planejar Respostas
      - Ameaças: Escalar, Prevenir, Transferir, Mitigar, Aceitar
      - Oportunidades: Escalar, Explorar, Compartilhar, Melhorar, Aceitar
  - Execução (1)
    - Implementar Respostas aos Riscos (NOVO na 6ª ed.!)
  - Monitoramento e Controle (1)
    - Monitorar os Riscos (workarounds, auditorias)
  - Reservas
    - Contingência → conhecidos-desconhecidos (na linha de base)
    - Gerencial → desconhecidos-desconhecidos (fora da linha de base)`,
      examTraps: [
        'Afirmar que **todo** risco é negativo — no PMBOK, risco abrange tanto **ameaças** quanto **oportunidades**.',
        'Dizer que a área de Riscos não tem processo no grupo de **Execução** — na 6ª edição ganhou *Implementar Respostas aos Riscos*!',
        'Trocar *Transferir* por *Eliminar*: contratar um seguro **não elimina** o risco (ele continua podendo ocorrer), apenas **transfere** o impacto financeiro a terceiros.',
        'Incluir a **reserva gerencial** dentro da **linha de base de custos** — ela está *fora* da linha de base, somando-se a ela para compor o **orçamento total**.',
      ],
      checklist: [
        { id: 'esp-04-5-c1', label: 'Listar os 7 processos de Riscos e destacar as novidades da 6ª edição (Implementar Respostas e Escalar).' },
        { id: 'esp-04-5-c2', label: 'Emparelhar corretamente as 5 estratégias de ameaças com as 5 estratégias de oportunidades.' },
        { id: 'esp-04-5-c3', label: 'Calcular o EMV líquido de um conjunto de ameaças e oportunidades (P × Impacto com sinais).' },
        { id: 'esp-04-5-c4', label: 'Diferenciar reserva de contingência de reserva gerencial e risco residual de risco secundário.' },
      ],
      flashcards: [
        {
          id: 'esp-04-5-f1',
          front: 'Qual foi o novo processo de Gerenciamento de Riscos introduzido no PMBOK 6ª edição e a qual grupo pertence?',
          back: 'Implementar Respostas aos Riscos, pertencente ao grupo de processos de Execução (criado para garantir que as respostas planejadas sejam efetivamente executadas).',
        },
        {
          id: 'esp-04-5-f2',
          front: 'Qual a diferença entre risco residual e risco secundário?',
          back: 'Risco residual é o que permanece mesmo após a implementação da resposta planejada. Risco secundário é um novo risco que surge como consequência direta da execução de uma resposta a outro risco.',
        },
        {
          id: 'esp-04-5-f3',
          front: 'Qual estratégia de resposta a oportunidade corresponde a "Prevenir/Eliminar" e qual corresponde a "Transferir"?',
          back: 'Prevenir (ameaça) ↔ Explorar (oportunidade, busca 100%). Transferir (ameaça) ↔ Compartilhar (oportunidade, parceria/joint venture).',
        },
        {
          id: 'esp-04-5-f4',
          front: 'Onde se localizam a reserva de contingência e a reserva gerencial em relação à linha de base de custos?',
          back: 'A reserva de contingência (conhecidos-desconhecidos) está DENTRO da linha de base de custos. A reserva gerencial (desconhecidos-desconhecidos) está FORA da linha de base de custos, mas DENTRO do orçamento total.',
        },
      ],
    },
    questions: [
      {
        id: 'esp-04-5-q1',
        difficulty: 'easy',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'O Guia PMBOK 6ª Edição trouxe atualizações relevantes na área de Gerenciamento dos Riscos do Projeto, que passou a contar com 7 processos. Assinale a alternativa que identifica corretamente o processo **introduzido nessa edição** e o **grupo de processos** ao qual pertence.',
        options: [
          {
            key: 'A',
            text: 'Realizar a Análise Qualitativa dos Riscos — grupo de Iniciação.',
            explanation:
              'Incorreta. Esse processo já existia em edições anteriores e pertence ao grupo de Planejamento.',
          },
          {
            key: 'B',
            text: 'Identificar os Riscos — grupo de Execução.',
            explanation:
              'Incorreta. Já existia e pertence ao grupo de Planejamento (embora executado iterativamente ao longo do projeto).',
          },
          {
            key: 'C',
            text: 'Controlar os Riscos — grupo de Encerramento.',
            explanation:
              'Incorreta. Esse era o nome na 5ª edição; na 6ª foi renomeado para *Monitorar os Riscos* e pertence a Monitoramento e Controle.',
          },
          {
            key: 'D',
            text: 'Implementar Respostas aos Riscos — grupo de Execução.',
            explanation:
              'Correta! A grande novidade da 6ª edição em Riscos foi criar *Implementar Respostas aos Riscos* no grupo de Execução, assegurando que os planos de resposta sejam realmente postos em prática pelos proprietários dos riscos.',
          },
          {
            key: 'E',
            text: 'Realizar a Análise Quantitativa dos Riscos — grupo de Monitoramento e Controle.',
            explanation:
              'Incorreta. Já existia na 5ª edição e pertence ao grupo de Planejamento.',
          },
        ],
        correct_option: 'D',
        general_commentary:
          'Na 5ª edição, Riscos tinha 6 processos (zero em Execução). Na 6ª edição, passou para 7: 5 em Planejamento + **1 em Execução (Implementar Respostas)** + 1 em Monitoramento e Controle (Monitorar os Riscos).',
        legal_or_normative_ref: 'PMI, Guia PMBOK 6ª Edição (2017), Capítulo 11, Seção 11.6 e Apêndice X1.',
        tags: ['riscos', 'PMBOK 6ª ed.', 'Implementar Respostas aos Riscos'],
      },
      {
        id: 'esp-04-5-q2',
        difficulty: 'medium',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'No gerenciamento de riscos de um projeto de nuvem híbrida da UFMS, o gerente adotou quatro respostas: (1) contratou seguro e cláusula de multa em contrato de preço fixo para cobrir eventual atraso do fornecedor; (2) alterou a arquitetura para remover completamente uma biblioteca obsoleta vulnerável; (3) firmou acordo de cooperação técnica com outra universidade federal especializada para viabilizar o aproveitamento conjunto de uma ferramenta aberta de IA; e (4) alocou os desenvolvedores mais experientes para garantir a entrega antecipada e conquistar um bônus de fomento. Segundo o PMBOK 6ª Edição, as estratégias 1, 2, 3 e 4 são, respectivamente:',
        options: [
          {
            key: 'A',
            text: 'Mitigar, transferir, melhorar e aceitar.',
            explanation:
              'Incorreta. Seguro/contrato preço fixo é transferir (não mitigar), e remover a causa da vulnerabilidade é prevenir/eliminar.',
          },
          {
            key: 'B',
            text: 'Prevenir, mitigar, explorar e compartilhar.',
            explanation:
              'Incorreta. Inverte os pares: 1 transfere o impacto, 2 elimina o risco, 3 compartilha oportunidade com terceiro e 4 explora para garantir a ocorrência.',
          },
          {
            key: 'C',
            text: 'Transferir, mitigar, escalar e melhorar.',
            explanation:
              'Incorreta. Remover completamente a biblioteca vulnerável elimina a ameaça (prevenir), não apenas a mitiga; e parceria com outra IFES é compartilhar (não escalar).',
          },
          {
            key: 'D',
            text: 'Escalar, prevenir, compartilhar e aceitar.',
            explanation:
              'Incorreta. Escalar ocorre quando o risco foge à autoridade/escopo do GP; e alocar os melhores especialistas para garantir a oportunidade é explorar (não aceitar).',
          },
          {
            key: 'E',
            text: 'Transferir, prevenir (eliminar), compartilhar e explorar.',
            explanation:
              'Correta! (1) Seguro/preço fixo → **Transferir** (ameaça); (2) remover completamente a causa → **Prevenir/Eliminar** (ameaça); (3) parceria com terceiro mais apto a capturar o ganho → **Compartilhar** (oportunidade); (4) garantir que a oportunidade ocorra alocando os melhores recursos → **Explorar** (oportunidade).',
          },
        ],
        correct_option: 'E',
        general_commentary:
          'A palavra-chave decide a estratégia: "remover/zerar" = Prevenir; "garantir 100%" = Explorar; "seguro/garantia" = Transferir; "parceria/consórcio" = Compartilhar; "reduzir" = Mitigar; "aumentar chance" = Melhorar.',
        legal_or_normative_ref: 'PMI, Guia PMBOK 6ª Edição (2017), Capítulo 11, Seções 11.5.2.4 e 11.5.2.5.',
        tags: ['respostas a riscos', 'ameaças', 'oportunidades', 'PMBOK 6ª ed.'],
      },
      {
        id: 'esp-04-5-q3',
        difficulty: 'hard',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Na análise quantitativa de um projeto de software da UFMS, foram identificados três riscos conhecidos e independentes: **R1** (ameaça): atraso na migração do banco, com probabilidade de 30% e impacto de −R$ 40.000,00; **R2** (ameaça): indisponibilidade do servidor de homologação, com probabilidade de 20% e impacto de −R$ 25.000,00; e **R3** (oportunidade): reuso de módulo de autenticação de outra IFES, com probabilidade de 40% e economia estimada de +R$ 15.000,00. Considerando o cálculo do **Valor Monetário Esperado (EMV)** líquido e a classificação das reservas no PMBOK 6ª Edição, assinale a alternativa correta.',
        options: [
          {
            key: 'A',
            text: 'O EMV líquido é de −R$ 23.000,00, devendo ser alocado como reserva gerencial dentro da linha de base de custos.',
            explanation:
              'Incorreta. Somou o valor da oportunidade como negativo (12.000 + 5.000 + 6.000 = 23.000) e errou a reserva: riscos identificados usam reserva de contingência (a gerencial fica fora da linha de base).',
          },
          {
            key: 'B',
            text: 'O EMV líquido é de −R$ 17.000,00, pois oportunidades não entram no cálculo do EMV; o valor compõe a reserva gerencial.',
            explanation:
              'Incorreta. No PMBOK, o EMV considera tanto ameaças (valores negativos) quanto oportunidades (valores positivos); além disso, −R$ 17.000,00 ignora R3 (+R$ 6.000,00).',
          },
          {
            key: 'C',
            text: 'O EMV líquido é de −R$ 11.000,00, refletindo exposição líquida a riscos conhecidos-desconhecidos, tratados por **reserva de contingência** (integrante da linha de base de custos).',
            explanation:
              'Correta! EMV(R1) = 0,30 × (−40.000) = −R$ 12.000,00; EMV(R2) = 0,20 × (−25.000) = −R$ 5.000,00; EMV(R3) = 0,40 × (+15.000) = +R$ 6.000,00. Total líquido = −12.000 − 5.000 + 6.000 = −R$ 11.000,00. Riscos identificados (conhecidos-desconhecidos) são cobertos pela reserva de contingência, que integra a linha de base de custos.',
          },
          {
            key: 'D',
            text: 'O EMV líquido é de −R$ 11.000,00, devendo ser coberto por reserva de contingência mantida **fora** da linha de base de custos.',
            explanation:
              'Incorreta. O cálculo está correto, mas a reserva de contingência fica **dentro** da linha de base de custos (quem fica fora é a reserva gerencial).',
          },
          {
            key: 'E',
            text: 'O EMV líquido é de −R$ 50.000,00, correspondente à soma algébrica direta dos impactos (−40.000 − 25.000 + 15.000) sem ponderação pelas probabilidades.',
            explanation:
              'Incorreta. O EMV exige ponderar cada impacto por sua respectiva probabilidade de ocorrência (`EMV = Σ (P × I)`).',
          },
        ],
        correct_option: 'C',
        general_commentary:
          'Fórmula do EMV: `EMV = Σ (Probabilidade × Impacto)`, usando **sinal negativo para ameaças** e **sinal positivo para oportunidades**. E sempre cheque a posição da reserva na linha de base!',
        legal_or_normative_ref: 'PMI, Guia PMBOK 6ª Edição (2017), Capítulo 7 (7.2.2.6) e Capítulo 11 (11.4.2.5).',
        tags: ['EMV', 'análise quantitativa', 'reserva de contingência', 'reserva gerencial'],
      },
    ],
  },

  'esp-05-1': {
    itemId: 'esp-05-1',
    readingTimeMinutes: 11,
    keywords: [
      'Scrum Guide 2020',
      'Empirismo',
      'Lean Thinking',
      'Valores do Scrum',
      'Fases do Scrum',
      'Time-box',
      'Cancelamento da Sprint',
    ],
    theoryMarkdown: `# Fases da Metodologia Scrum e Fundamentos (Scrum Guide 2020)

O **Scrum** é um *framework* leve que ajuda pessoas, equipes e organizações a gerar valor por meio de soluções adaptativas para problemas complexos. No **Guia Scrum 2020** (Schwaber & Sutherland), fundamenta-se no **empirismo** (conhecimento vem da experiência e das decisões baseadas no que é observado) e no **Lean Thinking** (reduz desperdício e foca no essencial).

## Pilares Empíricos e Valores

- **3 Pilares do Empirismo:** **Transparência** (trabalho visível a quem faz e a quem recebe), **Inspeção** (verificação frequente dos artefatos e do progresso rumo às metas) e **Adaptação** (ajustar o processo ou o material assim que desvios forem detectados). *Sem transparência, a inspeção é enganosa; sem inspeção, a adaptação não ocorre.*
- **5 Valores do Scrum:** **Compromisso**, **Foco**, **Abertura**, **Respeito** e **Coragem** *(mnemônico: **C-F-A-R-C**)*.

## Fases Clássicas do Scrum (Visão de Ciclo de Vida)

Na literatura clássica de Engenharia de Software (Schwaber; Pressman/Sommerville), o ciclo Scrum é apresentado em **3 macrofases**:

1. **Pré-jogo (Iniciação / Planejamento e Arquitetura):** definição da visão do produto, criação inicial do *Product Backlog*, estimativas preliminares e desenho arquitetural de alto nível.
2. **Jogo / Desenvolvimento (Sprints iterativas e incrementais):** coração do Scrum, formado por **Sprints** de duração fixa (**1 mês ou menos**). Cada nova Sprint inicia-se *imediatamente* após a conclusão da anterior.
3. **Pós-jogo (Encerramento / Release):** quando não restam requisitos prioritários para a versão, realiza-se integração final, documentação de encerramento e liberação do produto em produção.

## Os 5 Eventos do Scrum e seus *Time-Boxes* (Sprint de 1 mês)

| Evento | *Time-Box* (Sprint 1 mês) | Sprint de 2 semanas | Propósito Principal |
| --- | --- | --- | --- |
| **Sprint** | Até **1 mês** | 2 semanas | Contêiner de todos os demais eventos |
| **Sprint Planning** | Máx. **8 horas** | Geralmente menor (~4 h) | Definir *Por quê* (Sprint Goal), *O quê* e *Como* |
| **Daily Scrum** | **15 minutos** *(fixo!)* | **15 minutos** *(fixo!)* | Inspecionar progresso rumo à Sprint Goal e adaptar o plano |
| **Sprint Review** | Máx. **4 horas** | Geralmente menor (~2 h) | Inspecionar o resultado da Sprint e adaptar o Product Backlog |
| **Sprint Retrospective** | Máx. **3 horas** | Geralmente menor (~1,5 h) | Planejar melhorias de **qualidade e eficácia** (encerra a Sprint) |

## Cancelamento da Sprint

Uma Sprint pode ser cancelada se a **Meta da Sprint (*Sprint Goal*) se tornar obsoleta** (ex.: mudança de estratégia ou de legislação). **Somente o Product Owner** tem autoridade para cancelar uma Sprint.

> **Atenção de Prova (FAPEC):** A **Daily Scrum dura sempre 15 minutos**, **independentemente** da duração da Sprint! Já Planning (8 h), Review (4 h) e Retrospective (3 h) são *time-boxes* máximos para Sprint de 1 mês e costumam ser menores em Sprints mais curtas.`,
    review: {
      summaryBullets: [
        '**Base teórica (2020):** Empirismo (**Transparência, Inspeção, Adaptação**) + **Lean Thinking** (reduzir desperdício, focar no essencial).',
        '**5 Valores do Scrum:** Compromisso, Foco, Abertura, Respeito e Coragem.',
        '**3 fases clássicas:** Pré-jogo (planejamento/arquitetura), Jogo (Sprints iterativas e incrementais) e Pós-jogo (encerramento/release).',
        '**Time-boxes (Sprint de 1 mês):** Planning 8 h, Daily 15 min (SEMPRE!), Review 4 h, Retrospective 3 h. Não existe "Sprint 0" nem intervalo entre Sprints.',
        '**Cancelamento:** apenas o **Product Owner** pode cancelar a Sprint, e somente quando a **Sprint Goal** fica obsoleta.',
      ],
      mindMapMarkdown: `- Scrum — Teoria, Fases e Eventos
  - Fundamentos (Guia 2020)
    - Empirismo: Transparência → Inspeção → Adaptação
    - Lean Thinking (menos desperdício)
    - 5 Valores: Compromisso, Foco, Abertura, Respeito, Coragem
  - Macrofases Clássicas
    - Pré-jogo (visão, backlog inicial, arquitetura)
    - Jogo (Sprints consecutivas ≤ 1 mês)
    - Pós-jogo (integração final e release)
  - 5 Eventos Oficiais
    - Sprint (contêiner; cancelada só pelo PO)
    - Sprint Planning (≤ 8 h / 1 mês)
    - Daily Scrum (15 min fixo)
    - Sprint Review (≤ 4 h / 1 mês)
    - Sprint Retrospective (≤ 3 h / 1 mês)`,
      examTraps: [
        'Incluir **Colaboração**, **Velocidade** ou **Empatia** como pilar do empirismo — os pilares são exclusivamente **Transparência, Inspeção e Adaptação**.',
        'Reduzir a **Daily Scrum** para 7,5 minutos em Sprints de 2 semanas — falso! A Daily tem **sempre 15 minutos**.',
        'Afirmar que o **Scrum Master** ou os **Developers** podem cancelar uma Sprint — a autoridade é **exclusiva do Product Owner**.',
        'Inverter a ordem dos dois últimos eventos: a **Sprint Review** (produto) ocorre *antes* da **Sprint Retrospective** (processo/qualidade/eficácia), que encerra a Sprint.',
      ],
      checklist: [
        { id: 'esp-05-1-c1', label: 'Recitar os 3 pilares do empirismo, o Lean Thinking e os 5 valores do Scrum.' },
        { id: 'esp-05-1-c2', label: 'Descrever as 3 macrofases clássicas do Scrum (pré-jogo, jogo e pós-jogo).' },
        { id: 'esp-05-1-c3', label: 'Citar os 5 eventos e seus time-boxes exatos para Sprint de 1 mês e de 2 semanas.' },
        { id: 'esp-05-1-c4', label: 'Explicar quem pode cancelar a Sprint e em qual única condição isso ocorre.' },
      ],
      flashcards: [
        {
          id: 'esp-05-1-f1',
          front: 'Quais são os 3 pilares e os 5 valores do Scrum?',
          back: '3 Pilares: Transparência, Inspeção e Adaptação. 5 Valores: Compromisso, Foco, Abertura, Respeito e Coragem.',
        },
        {
          id: 'esp-05-1-f2',
          front: 'Quais os time-boxes máximos de Planning, Daily, Review e Retrospective em uma Sprint de 1 mês?',
          back: 'Planning: 8 horas; Daily Scrum: 15 minutos; Review: 4 horas; Retrospective: 3 horas.',
        },
        {
          id: 'esp-05-1-f3',
          front: 'Quem tem autoridade para cancelar uma Sprint e quando isso pode acontecer?',
          back: 'Apenas o Product Owner, exclusivamente quando a Meta da Sprint (Sprint Goal) se tornar obsoleta.',
        },
        {
          id: 'esp-05-1-f4',
          front: 'Qual a diferença entre o foco da Sprint Review e o da Sprint Retrospective?',
          back: 'A Sprint Review inspeciona o resultado/Incremento da Sprint com stakeholders e adapta o Product Backlog (foco no produto). A Sprint Retrospective inspeciona pessoas, interações, processos, ferramentas e DoD para elevar qualidade e eficácia (foco no processo).',
        },
      ],
    },
    questions: [
      {
        id: 'esp-05-1-q1',
        difficulty: 'easy',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'De acordo com o Guia Scrum 2020 (Schwaber e Sutherland), o Scrum fundamenta-se no empirismo e no pensamento enxuto (*Lean Thinking*). Assinale a alternativa que apresenta **exclusivamente** os três pilares empíricos do Scrum e dois de seus cinco valores oficiais.',
        options: [
          {
            key: 'A',
            text: 'Pilares: transparência, inspeção e adaptação. Valores: coragem e abertura.',
            explanation:
              'Correta! Os 3 pilares são transparência, inspeção e adaptação; os 5 valores são compromisso, foco, abertura, respeito e coragem.',
          },
          {
            key: 'B',
            text: 'Pilares: transparência, colaboração e entrega contínua. Valores: foco e respeito.',
            explanation:
              'Incorreta. Colaboração e entrega contínua não são os pilares oficiais do empirismo no Scrum (que são transparência, inspeção e adaptação).',
          },
          {
            key: 'C',
            text: 'Pilares: planejamento, inspeção e controle. Valores: compromisso e disciplina.',
            explanation:
              'Incorreta. Planejamento e controle não são pilares do Scrum, e disciplina não integra os 5 valores oficiais.',
          },
          {
            key: 'D',
            text: 'Pilares: transparência, inspeção e velocidade. Valores: respeito e simplicidade.',
            explanation:
              'Incorreta. O terceiro pilar é adaptação (não velocidade), e simplicidade é um valor do XP (Extreme Programming), não do Scrum.',
          },
          {
            key: 'E',
            text: 'Pilares: empirismo, Lean Thinking e adaptação. Valores: coragem e hierarquia.',
            explanation:
              'Incorreta. Empirismo e Lean Thinking são os fundamentos teóricos (não dois dos três pilares), e hierarquia não é valor do Scrum.',
          },
        ],
        correct_option: 'A',
        general_commentary:
          'Não misture os valores do **Scrum** (*Compromisso, Foco, Abertura, Respeito, Coragem*) com os valores do **XP** (*Comunicação, Simplicidade, Feedback, Coragem, Respeito*).',
        legal_or_normative_ref: 'Schwaber & Sutherland, The Scrum Guide (2020) — Teoria e Valores do Scrum.',
        tags: ['Scrum Guide 2020', 'empirismo', 'valores do Scrum', 'Lean Thinking'],
      },
      {
        id: 'esp-05-1-q2',
        difficulty: 'medium',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Uma equipe da AGETIC/UFMS adota Sprints de **1 mês** no desenvolvimento do portal de eventos. Considerando os eventos e seus limites de tempo (*time-boxes*) estabelecidos no Guia Scrum 2020, bem como a visão clássica de macrofases do Scrum, assinale a alternativa correta.',
        options: [
          {
            key: 'A',
            text: 'Os *time-boxes* máximos são: Sprint Planning de 4 h, Daily Scrum de 30 min, Sprint Review de 8 h e Sprint Retrospective de 2 h.',
            explanation:
              'Incorreta. Os limites corretos para Sprint de 1 mês são 8 h (Planning), 15 min (Daily), 4 h (Review) e 3 h (Retrospective).',
          },
          {
            key: 'B',
            text: 'A Sprint Retrospective ocorre antes da Sprint Review, com duração máxima de 4 horas, contando obrigatoriamente com usuários externos.',
            explanation:
              'Incorreta. A Retrospective ocorre *depois* da Review (encerra a Sprint), dura no máximo 3 h e é um evento do Scrum Team (os stakeholders participam da Review).',
          },
          {
            key: 'C',
            text: 'Na visão clássica de fases, a definição inicial do Product Backlog e da arquitetura ocorre no pós-jogo, após o término de todas as Sprints.',
            explanation:
              'Incorreta. Visão inicial, Product Backlog inicial e arquitetura de alto nível ocorrem no **pré-jogo**; o pós-jogo corresponde ao encerramento e liberação (release).',
          },
          {
            key: 'D',
            text: 'Os *time-boxes* máximos são: Sprint Planning de 8 h, Daily Scrum de 15 min, Sprint Review de 4 h e Sprint Retrospective de 3 h, sendo a Sprint encerrada pela Retrospective.',
            explanation:
              'Correta! Todos os quatro *time-boxes* para Sprint de 1 mês estão exatos (8 h, 15 min, 4 h, 3 h), e a Sprint Retrospective conclui a Sprint imediatamente antes do início da próxima.',
          },
          {
            key: 'E',
            text: 'Entre uma Sprint e outra é obrigatório manter uma semana de descanso técnico ("Sprint de estabilização") para corrigir defeitos pendentes.',
            explanation:
              'Incorreta. No Scrum Guide, uma nova Sprint começa **imediatamente** após a conclusão da Sprint anterior, sem intervalos nem Sprints de estabilização obrigatórias.',
          },
        ],
        correct_option: 'D',
        general_commentary:
          'Memorize a sequência **8 – 15 – 4 – 3** (horas, minutos, horas, horas) para Sprint de 1 mês: Planning (8 h), Daily (15 min), Review (4 h) e Retrospective (3 h).',
        legal_or_normative_ref: 'Schwaber & Sutherland, The Scrum Guide (2020) — Eventos do Scrum.',
        tags: ['time-box', 'eventos Scrum', 'fases do Scrum', 'Sprint Retrospective'],
      },
      {
        id: 'esp-05-1-q3',
        difficulty: 'hard',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'No décimo dia de uma **Sprint de 2 semanas**, uma portaria do Ministério da Educação alterou integralmente as regras do processo seletivo que motivavam o único objetivo da Sprint em curso, tornando a *Sprint Goal* obsoleta. Paralelamente, o Scrum Master havia encurtado a *Daily Scrum* de 15 para 7 minutos, alegando proporcionalidade com a duração da Sprint. À luz do Guia Scrum 2020, assinale a alternativa correta.',
        options: [
          {
            key: 'A',
            text: 'O Scrum Master deve cancelar a Sprint em conjunto com os Developers, e o encurtamento obrigatório da Daily para 7 minutos segue a regra de proporcionalidade.',
            explanation:
              'Incorreta. Apenas o PO pode cancelar a Sprint, e a Daily Scrum é sempre um evento de 15 minutos, não sofrendo redução proporcional.',
          },
          {
            key: 'B',
            text: 'Nenhuma Sprint pode ser cancelada antes de seu término, pois Sprints têm duração fixa; quanto à Daily, seu *time-box* é realmente de 7 minutos.',
            explanation:
              'Incorreta. Uma Sprint pode sim ser cancelada caso a Sprint Goal se torne obsoleta, e a Daily tem *time-box* de 15 minutos.',
          },
          {
            key: 'C',
            text: 'Somente o Product Owner tem autoridade para cancelar a Sprint diante da obsolescência da *Sprint Goal*, e a justificativa do Scrum Master está incorreta, pois o *time-box* da *Daily Scrum* é de 15 minutos independentemente da duração da Sprint.',
            explanation:
              'Correta! A Sprint só pode ser cancelada se a Sprint Goal se tornar obsoleta, e a autoridade é exclusiva do PO. Além disso, a Daily Scrum tem sempre 15 minutos (pode acabar antes se concluída, mas o *time-box* oficial não é reduzido proporcionalmente à duração da Sprint).',
          },
          {
            key: 'D',
            text: 'Qualquer stakeholder afetado pela portaria do MEC pode cancelar a Sprint, e o *time-box* da Daily Scrum é de 15 minutos por semana de Sprint.',
            explanation:
              'Incorreta. Stakeholders podem influenciar o PO, mas **somente o PO** tem autoridade para cancelar; e a Daily dura 15 min por dia, não por semana.',
          },
          {
            key: 'E',
            text: 'O Product Owner deve estender a Sprint em mais 2 semanas para acomodar a portaria do MEC, mantendo a *Sprint Goal* original.',
            explanation:
              'Incorreta. A duração da Sprint não é estendida no meio do caminho, e se a Sprint Goal se tornou obsoleta, cabe ao PO decidir pelo cancelamento.',
          },
        ],
        correct_option: 'C',
        general_commentary:
          'Questão típica de nível difícil da FAPEC: reúne duas regras textuais do Scrum Guide 2020 — (1) cancelamento **exclusivo do PO** se *Sprint Goal* obsoleta e (2) **Daily = 15 min** independentemente da duração da Sprint.',
        legal_or_normative_ref: 'Schwaber & Sutherland, The Scrum Guide (2020) — A Sprint e Daily Scrum.',
        tags: ['cancelamento da Sprint', 'Product Owner', 'Daily Scrum', 'time-box'],
      },
    ],
  },

  'esp-05-2': {
    itemId: 'esp-05-2',
    readingTimeMinutes: 11,
    keywords: [
      'Scrum Team',
      'Product Owner',
      'Scrum Master',
      'Developers',
      'Autogerenciável',
      'Papéis XP',
      'Papéis Kanban',
    ],
    theoryMarkdown: `# Funções e Papéis segundo Métodos Ágeis

No **Guia Scrum 2020**, a unidade fundamental é o **Scrum Team** — uma equipe pequena (**tipicamente 10 pessoas ou menos**), **sem subequipes nem hierarquias**, **multifuncional** (*cross-functional*: possui todas as habilidades necessárias para criar valor a cada Sprint) e **autogerenciável** (*self-managing*: decide internamente *quem* faz *o quê*, *quando* e *como*).

*(Atualização importante: em 2020, o Guia passou a chamar os papéis de **responsabilidades / accountabilities** e substituiu "Development Team" por **Developers** e "auto-organizável" por **autogerenciável**.)*

## As 3 Responsabilidades do Scrum Team (Guia 2020)

| Responsabilidade | Composição | Responsabilidades Exclusivas | Vedações / Limites |
| --- | --- | --- | --- |
| **Product Owner (PO)** | **1 única pessoa** (não um comitê!) | Maximizar o valor do produto; gerenciar o *Product Backlog*; comunicar a *Product Goal*; cancelar a Sprint se *Sprint Goal* obsoleta | Pode delegar tarefas operacionais, mas **não transfere a responsabilidade**; não microgerencia o *como* dos Developers |
| **Scrum Master (SM)** | **1 pessoa** (verdadeiro líder que serve) | Estabelecer o Scrum conforme o Guia; responder pela **eficácia** do Scrum Team; remover impedimentos; treinar equipe, PO e organização | **Não é chefe/gerente funcional**, não atribui tarefas, não aprova escopo nem cancela Sprint |
| **Developers** | Profissionais que criam qualquer aspecto do Incremento | Criar e adaptar o *Sprint Backlog*; garantir qualidade aderindo à *Definition of Done*; adaptar o plano diariamente; responsabilizar-se mutuamente | Inclui designers, QAs, DBAs, analistas e programadores — não apenas "codificadores" |

## A Quem o Scrum Master Serve?

1. **Ao Scrum Team:** *coaching* em autogerenciamento e multifuncionalidade; foco em Incrementos de alto valor; **remoção de impedimentos**; garantia de eventos produtivos dentro do *time-box*.
2. **Ao Product Owner:** técnicas para definição eficaz da *Product Goal* e gestão do *Product Backlog*; facilitação da colaboração com stakeholders.
3. **À Organização:** liderar, treinar e orientar a adoção do Scrum; remover barreiras entre stakeholders e Scrum Teams.

## Comparação Rápida: Scrum × XP × Kanban

- **XP (Extreme Programming):** define *Customer* (Cliente — define histórias e prioridades), *Programmer* (escreve código e testes), *Coach* (orienta práticas XP), *Tracker* (acompanha métricas e progresso) e *Tester* (apoia testes de aceitação).
- **Kanban:** parte do princípio *"comece com o que você faz agora"*, **não prescrevendo papéis obrigatórios** inicialmente. Em práticas modernas (*Kanban Maturity Model*), adota dois papéis de serviço: **SRM** (*Service Request Manager* — entende necessidades do cliente e prioriza demandas) e **SDM** (*Service Delivery Manager* — gerencia o fluxo e facilita entregas).

> **Atenção de Prova (FAPEC):** Se um Scrum Team ficar grande demais (> 10 pessoas), o Guia Scrum 2020 recomenda **reorganizá-lo em múltiplos Scrum Teams coesos**, compartilhando o **mesmo produto, a mesma *Product Goal*, o mesmo *Product Backlog* e o mesmo *Product Owner***!`,
    review: {
      summaryBullets: [
        '**Scrum Team (2020):** tipicamente **≤ 10 pessoas**, sem subequipes/hierarquias, **multifuncional** e **autogerenciável** (quem, o quê, quando e como).',
        '**Product Owner:** **uma única pessoa** (jamais comitê!), responsável por maximizar valor e pelo *Product Backlog* (pode delegar trabalho, nunca a responsabilidade).',
        '**Scrum Master:** verdadeiro líder que serve (*true leader who serves*) ao Scrum Team, ao PO e à organização; responsável pela eficácia do time e remoção de impedimentos.',
        '**Developers:** todos que produzem qualquer aspecto do Incremento (dev, QA, UX, DBA); donos do *Sprint Backlog*.',
        '**XP e Kanban:** XP usa *Customer, Programmer, Coach, Tracker, Tester*; Kanban não exige papéis obrigatórios (opcionalmente adota **SDM** e **SRM**).',
      ],
      mindMapMarkdown: `- Papéis nos Métodos Ágeis
  - Scrum Guide 2020 (Accountabilities)
    - Scrum Team (≤ 10, multifuncional, autogerenciável)
    - Product Owner (1 pessoa; valor + Product Backlog)
    - Scrum Master (líder que serve; eficácia + impedimentos)
      - Serve: Scrum Team | PO | Organização
    - Developers (Sprint Backlog + DoD + Incremento)
  - Extreme Programming (XP)
    - Customer | Programmer | Coach | Tracker | Tester
  - Kanban
    - Sem papéis obrigatórios na adoção inicial
    - Papéis modernos: SDM (fluxo) e SRM (demandas/cliente)`,
      examTraps: [
        'Dizer que o **Product Owner** pode ser um comitê de diretores — falso! Ele pode representar as necessidades de muitos stakeholders, mas é **uma única pessoa**.',
        'Afirmar que o **Scrum Master** gerencia o *Product Backlog*, distribui tarefas diárias aos Developers ou aprova o Incremento — nenhuma dessas atribuições é dele!',
        'Usar a faixa antiga "3 a 9 desenvolvedores" como se fosse a regra do Guia 2020 — em 2020 o Guia simplificou para **Scrum Team tipicamente com 10 ou menos pessoas** (incluindo PO e SM).',
        'Achar que *Kanban* proíbe ou substitui papéis existentes — pelo contrário, respeita papéis e cargos atuais ao começar.',
      ],
      checklist: [
        { id: 'esp-05-2-c1', label: 'Explicar o que mudou no Scrum Guide 2020 quanto ao nome e à composição dos papéis.' },
        { id: 'esp-05-2-c2', label: 'Distinguir claramente o que é exclusivo do PO, do Scrum Master e dos Developers.' },
        { id: 'esp-05-2-c3', label: 'Listar como o Scrum Master serve ao Scrum Team, ao PO e à organização.' },
        { id: 'esp-05-2-c4', label: 'Comparar os papéis do Scrum com os de XP (Coach/Tracker/Customer) e Kanban (SDM/SRM).' },
      ],
      flashcards: [
        {
          id: 'esp-05-2-f1',
          front: 'Por que o Product Owner pode delegar tarefas do Product Backlog, mas nunca a responsabilidade?',
          back: 'Porque no Scrum o PO é uma única pessoa integralmente responsável (accountable) por maximizar o valor e pela gestão eficaz do Product Backlog — mesmo que peça a Developers para redigir ou ordenar itens.',
        },
        {
          id: 'esp-05-2-f2',
          front: 'O que significa dizer que o Scrum Team é "autogerenciável" no Guia 2020?',
          back: 'Significa que a própria equipe decide internamente quem faz o quê, quando e como (evolução do termo "auto-organizável" de 2017, que definia quem e como).',
        },
        {
          id: 'esp-05-2-f3',
          front: 'Qual o papel do Coach e do Tracker no Extreme Programming (XP)?',
          back: 'Coach orienta a equipe na adoção e disciplina das práticas XP (análogo ao Scrum Master). Tracker acompanha métricas, velocidade e progresso das iterações/releases dando feedback ao time.',
        },
        {
          id: 'esp-05-2-f4',
          front: 'Qual a diferença entre SDM e SRM no método Kanban?',
          back: 'SDM (Service Delivery Manager) foca no fluxo de trabalho e na eficiência das entregas (análogo ao SM). SRM (Service Request Manager) entende as necessidades dos clientes e prioriza demandas (análogo ao PO).',
        },
      ],
    },
    questions: [
      {
        id: 'esp-05-2-q1',
        difficulty: 'easy',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Durante a estruturação de um projeto ágil para o novo sistema de pós-graduação da UFMS, três pró-reitorias sugeriram formar um comitê colegiado de 5 membros para exercer, em conjunto, a função de **Product Owner**. Segundo o Guia Scrum 2020, essa proposta é:',
        options: [
          {
            key: 'A',
            text: 'Adequada, pois em instituições públicas o Product Owner deve ser sempre um comitê com decisões por votação.',
            explanation:
              'Incorreta. O Guia Scrum 2020 afirma textualmente que o Product Owner é **uma pessoa, não um comitê**.',
          },
          {
            key: 'B',
            text: 'Inadequada, pois o Product Owner deve ser **uma única pessoa**, que pode representar as necessidades das pró-reitorias no *Product Backlog*, mantendo-se exclusivamente responsável por maximizar o valor do produto.',
            explanation:
              'Correta! Para evitar prioridades conflitantes e indecisões, o PO é sempre uma única pessoa (embora ouça e represente diversos stakeholders). Quem desejar alterar o Product Backlog deve fazê-lo convencendo o PO.',
          },
          {
            key: 'C',
            text: 'Adequada, desde que os 5 membros também atuem como Scrum Masters em regime de rodízio semanal.',
            explanation:
              'Incorreta. Não há previsão de comitê de PO nem de rodízio obrigatório de Scrum Masters.',
          },
          {
            key: 'D',
            text: 'Inadequada, pois o *Product Backlog* deve ser gerenciado diretamente pelos Developers, sendo o Product Owner dispensável quando há stakeholders definidos.',
            explanation:
              'Incorreta. O PO é responsabilidade obrigatória do Scrum Team e é o responsável pelo *Product Backlog* (os Developers são donos do *Sprint Backlog*).',
          },
          {
            key: 'E',
            text: 'Inadequada apenas porque o Product Owner pode delegar sua responsabilidade integral (*accountability*) ao Scrum Master.',
            explanation:
              'Incorreta. O PO pode delegar a execução operacional de atividades do backlog, mas **nunca transfere a responsabilidade** (*accountability*).',
          },
        ],
        correct_option: 'B',
        general_commentary:
          'Frase literal mais cobrada sobre o PO: *"O Product Owner é **uma pessoa, não um comitê**."* As decisões dele devem ser respeitadas por toda a organização.',
        legal_or_normative_ref: 'Schwaber & Sutherland, The Scrum Guide (2020) — Product Owner.',
        tags: ['Product Owner', 'Scrum Guide 2020', 'Product Backlog'],
      },
      {
        id: 'esp-05-2-q2',
        difficulty: 'medium',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Em relação às características do **Scrum Team** e à responsabilidade do **Scrum Master** no Guia Scrum 2020, assinale a alternativa correta.',
        options: [
          {
            key: 'A',
            text: 'O Scrum Master atua como chefe hierárquico dos Developers, atribuindo individualmente as tarefas do *Sprint Backlog* e aprovando férias e avaliações disciplinares.',
            explanation:
              'Incorreta. No Scrum Team não há hierarquias; os Developers são autogerenciáveis e criam seu próprio plano (*Sprint Backlog*).',
          },
          {
            key: 'B',
            text: 'Apenas programadores que escrevem código-fonte podem receber o título de *Developers*; analistas de testes e designers UX formam uma subequipe separada.',
            explanation:
              'Incorreta. O Scrum Team não possui subequipes; *Developers* são todas as pessoas comprometidas em criar qualquer aspecto de um Incremento utilizável.',
          },
          {
            key: 'C',
            text: 'Quando um Scrum Team cresce para 18 pessoas no mesmo produto, deve permanecer em um único time com 3 Product Backlogs independentes.',
            explanation:
              'Incorreta. Quando fica grande demais (> 10 pessoas), recomenda-se dividir em múltiplos Scrum Teams coesos compartilhando o **mesmo** Product Backlog, Product Goal e Product Owner.',
          },
          {
            key: 'D',
            text: 'O Scrum Master serve exclusivamente aos Developers, não tendo atribuições junto ao Product Owner ou à organização.',
            explanation:
              'Incorreta. O Scrum Master serve em três frentes: ao Scrum Team, ao Product Owner e à organização.',
          },
          {
            key: 'E',
            text: 'O Scrum Team é multifuncional, autogerenciável e tem tipicamente 10 ou menos pessoas; o Scrum Master é um verdadeiro líder que serve ao time, ao PO e à organização, sendo responsável pela eficácia do Scrum Team.',
            explanation:
              'Correta! Reflete fielmente as atualizações do Guia Scrum 2020: tamanho típico ≤ 10 pessoas, time multifuncional e autogerenciável (*self-managing*), e Scrum Master como "verdadeiro líder que serve" responsável pela eficácia do time e pelo estabelecimento do Scrum.',
          },
        ],
        correct_option: 'E',
        general_commentary:
          'Duas atualizações do Guia 2020 muito cobradas: (1) *self-managing* (autogerenciável) no lugar de *self-organizing*; (2) Scrum Master descrito como *"true leader who serves"* responsável pela eficácia do time.',
        legal_or_normative_ref: 'Schwaber & Sutherland, The Scrum Guide (2020) — Scrum Team e Scrum Master.',
        tags: ['Scrum Master', 'Scrum Team', 'autogerenciável', 'Developers'],
      },
      {
        id: 'esp-05-2-q3',
        difficulty: 'hard',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Comparando as funções e os papéis previstos em **Scrum**, **Extreme Programming (XP)** e **Kanban**, assinale a alternativa que estabelece uma correlação correta.',
        options: [
          {
            key: 'A',
            text: 'O método Kanban exige, já no primeiro dia de adoção, a extinção de todos os cargos existentes e a criação obrigatória dos papéis de Product Owner e Tracker.',
            explanation:
              'Incorreta. Kanban segue a abordagem evolucionária ("comece com o que você faz agora") e não exige a extinção de cargos existentes; *Tracker* é papel do XP.',
          },
          {
            key: 'B',
            text: 'No XP, o *Coach* é o responsável por redigir histórias de usuário e definir o valor de negócio, papel equivalente ao Product Owner no Scrum.',
            explanation:
              'Incorreta. No XP quem define histórias, prioridades e testes de aceitação de negócio é o **Customer (Cliente)**; o *Coach* orienta as práticas da equipe (análogo ao Scrum Master).',
          },
          {
            key: 'C',
            text: 'Enquanto o Scrum define *PO*, *Scrum Master* e *Developers*, o XP clássico prevê papéis como *Customer*, *Coach*, *Tracker* e *Programmer*, e o Kanban não prescreve papéis obrigatórios iniciais, podendo adotar *Service Request Manager* (SRM) e *Service Delivery Manager* (SDM).',
            explanation:
              'Correta! Resume com precisão os papéis de cada abordagem: Scrum (PO, SM, Developers), XP (Customer, Coach, Tracker, Programmer, Tester) e Kanban (sem papéis obrigatórios iniciais; em níveis maduros adota SRM focado em demanda/cliente e SDM focado no fluxo/entrega).',
          },
          {
            key: 'D',
            text: 'No Kanban moderno, o *Service Delivery Manager* (SDM) prioriza o portfólio estratégico do cliente, enquanto o *Service Request Manager* (SRM) codifica o software.',
            explanation:
              'Incorreta. O SDM foca no fluxo de entrega e remoção de bloqueios, e o SRM foca no entendimento das necessidades do cliente e seleção/priorização de demandas.',
          },
          {
            key: 'E',
            text: 'No Scrum, o *Tracker* é o papel oficial encarregado de conduzir a *Daily Scrum* e atualizar o gráfico *Burndown*.',
            explanation:
              'Incorreta. *Tracker* pertence ao XP, não ao Scrum; no Scrum existem apenas três responsabilidades oficiais (PO, SM e Developers).',
          },
        ],
        correct_option: 'C',
        general_commentary:
          'Mapa de analogias: **PO** (Scrum) ≈ **Customer** (XP) ≈ **SRM** (Kanban); **Scrum Master** (Scrum) ≈ **Coach** (XP) ≈ **SDM** (Kanban).',
        legal_or_normative_ref: 'Scrum Guide (2020); Kent Beck, Extreme Programming Explained; Kanban University (KMM).',
        tags: ['XP', 'Kanban', 'SDM', 'SRM', 'comparação ágil'],
      },
    ],
  },

  'esp-05-3': {
    itemId: 'esp-05-3',
    readingTimeMinutes: 12,
    keywords: [
      'Product Backlog',
      'User Stories',
      'INVEST',
      'Story Points',
      'Planning Poker',
      'Velocity',
      'Definition of Done',
      'Compromissos Scrum',
    ],
    theoryMarkdown: `# Requisitos e Estimativa de Esforços no Scrum

No Scrum, os requisitos não são congelados em uma especificação exaustiva inicial. O **Product Backlog** é uma lista **emergente e ordenada** do que é necessário para melhorar o produto — é a **única fonte de trabalho** realizado pelo Scrum Team.

## Hierarquia Ágil e *User Stories* (Práticas Complementares)

- **Épicos:** grandes necessidades de negócio que não cabem em uma única Sprint e são decompostas em histórias menores.
- **Histórias de Usuário (*User Stories*):** descrições curtas centradas no valor, no formato: *"Como [persona], quero [ação/funcionalidade], para [benefício/valor]"*. Acompanham **critérios de aceitação** (condições verificáveis de satisfação).
- **Critérios INVEST (boa história):** **I**ndependente, **N**egociável, **V**aliosa, **E**stimável, **S**mall (pequena) e **T**estável.
- **Refinamento do Product Backlog:** atividade **contínua** (*não* é evento formal com *time-box* fixo!) de quebrar, detalhar, ordenar e estimar itens. *Os Developers que farão o trabalho são responsáveis pelo dimensionamento (estimativa).*

## Estimativa Relativa e *Velocity*

Em vez de estimar diretamente em horas absolutas, equipes ágeis costumam usar **estimativas relativas** (comparando complexidade, esforço e incerteza):

| Técnica | Escala / Formato | Destaque de Prova |
| --- | --- | --- |
| **Story Points** | Numérica relativa (sem unidade fixa de hora) | Combina **esforço, complexidade e incerteza/risco** |
| **Planning Poker** | **Fibonacci modificada** (1, 2, 3, 5, 8, 13, 20, 40, 100) | Cartas reveladas **simultaneamente** para evitar o **efeito âncora**; divergências geram debate e nova rodada |
| **T-Shirt Sizing** | PP (XS), P (S), M, G (L), GG (XL) | Ideal para estimativas rápidas de alto nível (épicos) |

- **Velocity (Velocidade):** média histórica de *Story Points* **efetivamente concluídos conforme a *Definition of Done*** por Sprint. Serve para **previsibilidade** (ex.: 140 pts restantes ÷ 28 pts/Sprint = 5 Sprints) — **jamais** para comparar equipes diferentes (cada time tem sua própria escala!). Itens **incompletos não pontuam** na *Velocity* da Sprint.

## Os 3 Compromissos Oficiais (Scrum Guide 2020) e DoR vs. DoD

| Artefato Oficial | Compromisso Oficial (2020) | O que garante |
| --- | --- | --- |
| **Product Backlog** | **Product Goal** (Meta do Produto) | Objetivo de longo prazo; foco do planejamento |
| **Sprint Backlog** | **Sprint Goal** (Meta da Sprint) | Único objetivo da Sprint; gera coerência e foco |
| **Increment** | **Definition of Done (DoD)** | Descrição formal da qualidade exigida do Incremento |

- **DoD (*Definition of Done*):** compromisso **oficial e obrigatório** do Scrum. Se um item não atende à DoD, **não pode ser liberado nem apresentado na Sprint Review** e retorna ao *Product Backlog*.
- **DoR (*Definition of Ready*):** prática complementar (**NÃO é compromisso oficial** do Guia Scrum!) que indica quando um item está suficientemente claro para entrar na Sprint.

> **Atenção de Prova (FAPEC):** No Guia Scrum 2020, o *Product Backlog* tem **ordem** (não apenas "prioridade"), os **Developers** (não o PO nem o SM!) estimam o esforço, e a antiga referência a "até 10% da capacidade para refinamento" foi **removida**!`,
    review: {
      summaryBullets: [
        '**Product Backlog:** lista emergente e ordenada; única fonte de trabalho do Scrum Team; refinada continuamente (não é evento formal).',
        '**User Stories e INVEST:** formato *Como/Quero/Para*; boas histórias são Independentes, Negociáveis, Valiosas, Estimáveis, Pequenas e Testáveis.',
        '**Estimativa relativa:** *Story Points* (complexidade + esforço + incerteza), *Planning Poker* (Fibonacci, evita efeito âncora) e *T-Shirt Sizing*. Quem estima são os **Developers**!',
        '**Velocity:** soma apenas itens **100% concluídos (DoD)**; serve para prever prazos do *mesmo* time (nunca comparar times distintos!).',
        '**3 compromissos (2020):** Product Backlog → *Product Goal*; Sprint Backlog → *Sprint Goal*; Increment → *Definition of Done* (DoR não é oficial!).',
      ],
      mindMapMarkdown: `- Requisitos e Estimativas no Scrum
  - Product Backlog (emergente, ordenado)
    - Épicos → User Stories (INVEST) + Critérios de Aceitação
    - Refinamento contínuo (não é evento formal)
  - Estimativa Relativa (feita pelos Developers)
    - Story Points (esforço + complexidade + incerteza)
    - Planning Poker (Fibonacci; revelação simultânea)
    - T-Shirt Sizing (épicos / alto nível)
    - Velocity (só itens Done; previsão de Sprints)
  - Artefatos e Compromissos (Guia 2020)
    - Product Backlog → Product Goal
    - Sprint Backlog → Sprint Goal
    - Increment → Definition of Done (DoD)
    - DoR = prática complementar (não oficial)`,
      examTraps: [
        'Contabilizar itens **parcialmente prontos** (ex.: 80% codificados, sem testes) no cálculo da **Velocity** — no Scrum, só entram itens 100% aderentes à **DoD**!',
        'Usar *Velocity* para **comparar produtividade entre duas equipes** — falso! *Story Points* são relativos à calibração interna de cada equipe.',
        'Atribuir ao **Product Owner** ou ao **Scrum Master** a estimativa de esforço dos itens — quem estima são os **Developers** (o PO apenas ajuda a esclarecer e negociar escopo).',
        'Classificar **Definition of Ready (DoR)** como um dos 3 compromissos oficiais do Scrum Guide 2020 — os 3 oficiais são *Product Goal*, *Sprint Goal* e *Definition of Done*.',
      ],
      checklist: [
        { id: 'esp-05-3-c1', label: 'Escrever uma User Story válida com critérios de aceitação e decifrar o acrônimo INVEST.' },
        { id: 'esp-05-3-c2', label: 'Explicar como funciona o Planning Poker e por que as cartas são reveladas ao mesmo tempo.' },
        { id: 'esp-05-3-c3', label: 'Calcular a Velocity média (excluindo itens incompletos) e prever quantas Sprints faltam.' },
        { id: 'esp-05-3-c4', label: 'Associar os 3 artefatos aos seus 3 compromissos oficiais (2020) e diferenciar DoD de DoR.' },
      ],
      flashcards: [
        {
          id: 'esp-05-3-f1',
          front: 'O que representa cada letra do acrônimo INVEST para histórias de usuário?',
          back: 'Independent (Independente), Negotiable (Negociável), Valuable (Valiosa), Estimable (Estimável), Small (Pequena) e Testable (Testável).',
        },
        {
          id: 'esp-05-3-f2',
          front: 'Por que as cartas do Planning Poker são reveladas simultaneamente?',
          back: 'Para evitar o viés cognitivo do efeito âncora (influência da primeira opinião ou de membros mais seniores), promovendo consenso baseado em debate técnico.',
        },
        {
          id: 'esp-05-3-f3',
          front: 'O que acontece se um item do Product Backlog não atender à Definition of Done ao final da Sprint?',
          back: 'Ele NÃO pode ser liberado nem apresentado na Sprint Review; retorna ao Product Backlog para futura consideração (e não entra na Velocity da Sprint).',
        },
        {
          id: 'esp-05-3-f4',
          front: 'Quais são os 3 artefatos do Scrum e seus 3 respectivos compromissos no Guia 2020?',
          back: 'Product Backlog → Product Goal; Sprint Backlog → Sprint Goal; Increment → Definition of Done (DoD).',
        },
      ],
    },
    questions: [
      {
        id: 'esp-05-3-q1',
        difficulty: 'easy',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Sobre o *Product Backlog*, seu refinamento e o uso de *User Stories* em projetos que aplicam Scrum, assinale a alternativa correta.',
        options: [
          {
            key: 'A',
            text: 'O *Product Backlog* deve ser completamente congelado antes da primeira Sprint, proibindo a inserção de novos requisitos durante o projeto.',
            explanation:
              'Incorreta. O *Product Backlog* é um artefato vivo, **emergente** e ordenado, que evolui enquanto o produto existir.',
          },
          {
            key: 'B',
            text: 'O refinamento do *Product Backlog* é o sexto evento formal do Scrum, possuindo *time-box* obrigatório de exatamente 4 horas semanais.',
            explanation:
              'Incorreta. O Scrum tem apenas 5 eventos (Sprint, Planning, Daily, Review e Retrospective); o refinamento é uma **atividade contínua**, sem *time-box* fixo.',
          },
          {
            key: 'C',
            text: 'No acrônimo INVEST, a letra "N" significa *Não-negociável*, pois uma história de usuário funciona como contrato técnico imutável.',
            explanation:
              'Incorreta. A letra "N" significa **Negociável** (*Negotiable*) — a história é um convite à conversa, não um contrato rígido.',
          },
          {
            key: 'D',
            text: 'O *Product Backlog* é a única fonte de trabalho empreendido pelo Scrum Team, e boas *User Stories* seguem o formato persona–ação–benefício, atendendo aos critérios INVEST e acompanhadas de critérios de aceitação.',
            explanation:
              'Correta! Reúne a definição oficial do Guia Scrum 2020 (única fonte de trabalho do time) e a prática complementar consolidada de *User Stories* (Como/Quero/Para + INVEST + critérios de aceitação).',
          },
          {
            key: 'E',
            text: 'O dimensionamento (estimativa de tamanho) dos itens do *Product Backlog* é atribuição exclusiva do Product Owner, sem participação dos Developers.',
            explanation:
              'Incorreta. No Guia Scrum 2020, os **Developers** que realizarão o trabalho são responsáveis pelo dimensionamento.',
          },
        ],
        correct_option: 'D',
        general_commentary:
          'Distinga sempre o que é **oficial do Guia Scrum** (*Product Backlog*, refinamento contínuo, dimensionamento pelos Developers) do que é **prática complementar** (*User Stories*, épicos, INVEST, *Story Points*).',
        legal_or_normative_ref: 'Schwaber & Sutherland, The Scrum Guide (2020) — Product Backlog; Mike Cohn, User Stories Applied.',
        tags: ['Product Backlog', 'User Stories', 'INVEST', 'refinamento'],
      },
      {
        id: 'esp-05-3-q2',
        difficulty: 'medium',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Uma equipe Scrum da UFMS, operando com Sprints de **2 semanas**, utilizou *Planning Poker* (sequência de Fibonacci modificada) para estimar seus itens em *Story Points*. Nas últimas 4 Sprints, os pontos **concluídos conforme a *Definition of Done*** foram: Sprint 1 = 24 pts; Sprint 2 = 30 pts; Sprint 3 = 26 pts; e Sprint 4 = 32 pts (nesta última, uma história de 8 pts ficou 75% pronta, sem testes integrados). Restando **140 Story Points** no *Product Backlog*, a *Velocity* média da equipe e a previsão para concluir o restante do backlog são, respectivamente:',
        options: [
          {
            key: 'A',
            text: '28 Story Points/Sprint e 5 Sprints (10 semanas).',
            explanation:
              'Correta! A história incompleta de 8 pts NÃO entra na *Velocity* (não atendeu à DoD). Logo: Velocity = (24 + 30 + 26 + 32) ÷ 4 = 112 ÷ 4 = 28 pts/Sprint. Previsão: 140 ÷ 28 = 5 Sprints × 2 semanas = 10 semanas.',
          },
          {
            key: 'B',
            text: '30 Story Points/Sprint e aproximadamente 4,7 Sprints.',
            explanation:
              'Incorreta. Incluiu indevidamente os 8 pts da história incompleta: (112 + 8) ÷ 4 = 30 pts/Sprint.',
          },
          {
            key: 'C',
            text: '29,5 Story Points/Sprint e aproximadamente 4,7 Sprints.',
            explanation:
              'Incorreta. Somou 75% da história incompleta (6 pts → 118 ÷ 4 = 29,5). No Scrum não existe crédito parcial de *Story Points*!',
          },
          {
            key: 'D',
            text: '28 Story Points/Sprint e 4 Sprints (8 semanas).',
            explanation:
              'Incorreta. A *Velocity* média é 28 pts/Sprint, mas 28 × 4 = 112 pts (faltariam 28 pts); 140 ÷ 28 = 5 Sprints.',
          },
          {
            key: 'E',
            text: '32 Story Points/Sprint e aproximadamente 4,4 Sprints, pois deve-se usar sempre o maior pico histórico.',
            explanation:
              'Incorreta. A previsão utiliza a média histórica das Sprints recentes, não o pico máximo isolado.',
          },
        ],
        correct_option: 'A',
        general_commentary:
          'Regra inviolável da *Velocity*: **ou é 100% *Done* ou vale zero** na Sprint! Nunca dê crédito parcial (ex.: 75% de 8 = 6 pts) — o item volta ao *Product Backlog* para ser reestimado/priorizado.',
        legal_or_normative_ref: 'Scrum Guide (2020) — Incremento e DoD; Mike Cohn, Agile Estimating and Planning.',
        tags: ['Velocity', 'Story Points', 'Planning Poker', 'estimativa ágil'],
      },
      {
        id: 'esp-05-3-q3',
        difficulty: 'hard',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'No Guia Scrum 2020, cada um dos três artefatos contém um **compromisso oficial** destinado a reforçar a transparência e o foco na medição do progresso. Sobre esses compromissos e a diferença entre *Definition of Done* (DoD) e *Definition of Ready* (DoR), assinale a alternativa correta.',
        options: [
          {
            key: 'A',
            text: 'Os três compromissos oficiais são *Definition of Ready* (Product Backlog), *Burndown Chart* (Sprint Backlog) e *Definition of Done* (Incremento).',
            explanation:
              'Incorreta. Nem DoR nem *Burndown Chart* são compromissos oficiais do Guia Scrum 2020.',
          },
          {
            key: 'B',
            text: 'A *Definition of Done* é opcional quando a organização não possui padrões de qualidade, podendo cada *Developer* adotar critérios distintos dentro do mesmo produto.',
            explanation:
              'Incorreta. Se a organização não tiver um padrão, o próprio Scrum Team **deve** criar uma DoD apropriada; e quando vários times trabalham no mesmo produto, devem definir e cumprir mutuamente a mesma DoD.',
          },
          {
            key: 'C',
            text: 'Um Incremento só nasce ao final da *Sprint Review*; portanto, apenas um único Incremento pode ser criado em cada Sprint.',
            explanation:
              'Incorreta. Um Incremento nasce no momento em que um item atende à DoD, podendo ser criados **múltiplos Incrementos** dentro de uma mesma Sprint e entregues antes da Review.',
          },
          {
            key: 'D',
            text: 'Os compromissos oficiais vinculam *Sprint Goal* ao Product Backlog, *Product Goal* ao Sprint Backlog e *Definition of Ready* ao Incremento.',
            explanation:
              'Incorreta. Inverte *Product Goal* com *Sprint Goal* e troca *DoD* por *DoR*.',
          },
          {
            key: 'E',
            text: 'Os compromissos oficiais são *Product Goal* (Product Backlog), *Sprint Goal* (Sprint Backlog) e *Definition of Done* (Incremento); a *Definition of Ready* (DoR) é uma prática complementar não prescrita como compromisso no Guia Scrum.',
            explanation:
              'Correta! Apresenta com exatidão o pareamento Artefato → Compromisso introduzido no Guia Scrum 2020 e distingue a DoD (obrigatória) da DoR (prática complementar).',
          },
        ],
        correct_option: 'E',
        general_commentary:
          'Trinca de ouro do Scrum 2020: **Product Backlog → Product Goal | Sprint Backlog → Sprint Goal | Increment → Definition of Done**. Se múltiplos times atuam no mesmo produto, compartilham a mesma DoD (como mínimo comum).',
        legal_or_normative_ref: 'Schwaber & Sutherland, The Scrum Guide (2020) — Artefatos do Scrum.',
        tags: ['compromissos Scrum', 'DoD', 'DoR', 'Product Goal', 'Sprint Goal'],
      },
    ],
  },

  'esp-05-4': {
    itemId: 'esp-05-4',
    readingTimeMinutes: 13,
    keywords: [
      'Sprint Backlog',
      'Quadro Scrum / Kanban',
      'Limite de WIP',
      'Burndown vs Burnup',
      'CFD',
      'Lead Time e Cycle Time',
      'Throughput',
      'Lei de Little',
    ],
    theoryMarkdown: `# Operação de Projeto Scrum e Gerenciamento de Tarefas

Na operação diária de um projeto Scrum, o **Sprint Backlog** é o plano altamente visível e em tempo real criado **pelos Developers e para os Developers**. Segundo o Guia Scrum 2020, ele é composto por **3 elementos**:

1. **Sprint Goal** *(por quê)* — o objetivo único da Sprint.
2. **Itens selecionados do Product Backlog** *(o quê)* — conjunto de demandas puxadas para a Sprint.
3. **Plano acionável** *(como)* — tarefas técnicas para entregar o Incremento.

Durante a **Daily Scrum** (15 min), os Developers inspecionam o progresso rumo à *Sprint Goal* e adaptam o *Sprint Backlog*. *Importante:* o Guia Scrum 2020 **removeu a obrigatoriedade das "3 perguntas clássicas"** — os Developers escolhem livremente a estrutura da reunião (ex.: *walking the board*, percorrendo o quadro da direita para a esquerda).

## Quadro de Tarefas, Limite de WIP e Impedimentos

- **Quadro Scrum / Kanban:** visualiza o fluxo (*To Do → Doing → In Review → Done*). No Scrum puro, é zerado/renovado a cada Sprint; combinado com Kanban (*Scrumban*), aplica **limites explícitos de WIP** (*Work in Progress*) por coluna para evitar sobrecarga, troca de contexto e gargalos (*"pare de começar, comece a terminar"*).
- **Gestão de impedimentos:** bloqueios que os Developers não conseguem resolver sozinhos (ex.: liberação de firewall, acesso a base legada) são registrados e o **Scrum Master** atua para provocar sua remoção.

## Gráficos de Acompanhamento: Burndown, Burnup e CFD

| Gráfico | Eixo Vertical (Y) | Principal Vantagem / Leitura |
| --- | --- | --- |
| **Burndown** | **Trabalho restante** (desce até 0) | Simples e imediato; **não** evidencia facilmente se a curva subiu por atraso ou por aumento de escopo |
| **Burnup** | **Trabalho concluído** + linha separada de **escopo total** | Torna **mudanças de escopo imediatamente visíveis** (excelente para releases!) |
| **CFD** *(Diagrama de Fluxo Cumulativo)* | Quantidade acumulada de itens por etapa (áreas empilhadas) | **Altura vertical** = WIP; **largura horizontal** ≈ Cycle Time; **inclinação de Done** = Throughput; faixa alargando = **gargalo** |

## Métricas de Fluxo e Lei de Little

- **Lead Time:** tempo total desde a **solicitação/entrada do item no backlog** até a entrega final ao cliente.
- **Cycle Time:** tempo desde o **início efetivo do trabalho** (*Doing*) até a conclusão (*Done*) — é um subconjunto do *Lead Time*.
- **Throughput (vazão):** taxa de itens concluídos por unidade de tempo (ex.: 3 tarefas/dia).
- **Lei de Little (em fluxo estável):** **WIP = Throughput × Cycle Time** → logo **Cycle Time = WIP ÷ Throughput**.

## Incremento Potencialmente Utilizável

Todo Incremento é aditivo aos anteriores, rigorosamente verificado para funcionar em conjunto e deve atender à **Definition of Done**. Um Incremento pode ser entregue aos stakeholders **antes do fim da Sprint** — a *Sprint Review* nunca deve funcionar como um portão burocrático (*gate*) para liberar valor.

> **Atenção de Prova (FAPEC):** O **Sprint Backlog** pode ser atualizado ao longo da Sprint pelos Developers conforme mais é aprendido, **desde que não coloque em risco a *Sprint Goal***! E não confunda **Lead Time** (visão do cliente: pedido → entrega) com **Cycle Time** (visão do time: início → fim).`,
    review: {
      summaryBullets: [
        '**Sprint Backlog (3 partes):** *Sprint Goal* (por quê) + itens do Product Backlog (o quê) + plano acionável (como). Pertence exclusivamente aos **Developers**.',
        '**Daily Scrum (2020):** 15 min, dos Developers; as **3 perguntas clássicas deixaram de ser obrigatórias** (pode-se usar qualquer técnica focada na *Sprint Goal*).',
        '**Burndown vs. Burnup:** Burndown mostra trabalho *restante* (desce); Burnup separa linha de *concluído* e linha de *escopo total* (revela *scope creep*!).',
        '**CFD:** altura = **WIP**; largura horizontal ≈ **Cycle Time**; inclinação = **Throughput**; faixa alargando = **gargalo**.',
        '**Lei de Little:** `WIP = Throughput × Cycle Time` (em sistema estável). *Lead Time* (pedido → entrega) ≥ *Cycle Time* (início → conclusão).',
      ],
      mindMapMarkdown: `- Operação Scrum e Fluxo de Tarefas
  - Sprint Backlog (dos Developers)
    - Sprint Goal (por quê) + Itens (o quê) + Plano (como)
    - Atualizado durante a Sprint (Daily Scrum sem 3 perguntas fixas)
  - Gestão Visual
    - Quadro (To Do / Doing / Done) + Limite de WIP
    - Gestão de impedimentos (SM provoca remoção)
  - Gráficos
    - Burndown (trabalho restante ↓)
    - Burnup (concluído ↑ + escopo total)
    - CFD (altura=WIP, largura=CT, inclinação=Throughput)
  - Métricas de Fluxo
    - Lead Time (solicitação → entrega)
    - Cycle Time (início → conclusão)
    - Throughput (itens / período)
    - Lei de Little: WIP = Throughput × Cycle Time`,
      examTraps: [
        'Afirmar que o **Scrum Master** é o dono do *Sprint Backlog* ou que o **PO** pode incluir tarefas diretamente nele sem negociar — o *Sprint Backlog* é **plano dos Developers**!',
        'Dizer que o Guia Scrum 2020 **obriga** os Developers a responderem às 3 perguntas clássicas na Daily — elas foram removidas em 2020.',
        'Confundir **Lead Time** com **Cycle Time**: *Lead Time* começa no pedido/backlog (inclui fila de espera!); *Cycle Time* começa apenas quando o time puxa o item para execução.',
        'Trocar a leitura do **CFD**: **altura vertical = WIP** (não *Cycle Time*!), **largura horizontal = Cycle Time** (não *WIP*!).',
      ],
      checklist: [
        { id: 'esp-05-4-c1', label: 'Citar os 3 componentes do Sprint Backlog e explicar quem pode alterá-lo durante a Sprint.' },
        { id: 'esp-05-4-c2', label: 'Explicar por que o gráfico Burnup é superior ao Burndown para evidenciar mudanças de escopo.' },
        { id: 'esp-05-4-c3', label: 'Identificar WIP, Cycle Time, Throughput e gargalos em um Cumulative Flow Diagram (CFD).' },
        { id: 'esp-05-4-c4', label: 'Diferenciar Lead Time de Cycle Time e aplicar a Lei de Little (`WIP = Throughput × Cycle Time`).' },
      ],
      flashcards: [
        {
          id: 'esp-05-4-f1',
          front: 'Quais são os 3 elementos que compõem o Sprint Backlog no Guia Scrum 2020?',
          back: '1) A Sprint Goal (o porquê); 2) O conjunto de itens do Product Backlog selecionados para a Sprint (o quê); e 3) Um plano acionável para entregar o Incremento (o como).',
        },
        {
          id: 'esp-05-4-f2',
          front: 'Qual a vantagem prática do gráfico Burnup sobre o Burndown?',
          back: 'O Burnup plota uma linha separada para o escopo total e outra para o trabalho concluído acumulado, tornando imediatamente visível quando houve aumento ou redução de escopo.',
        },
        {
          id: 'esp-05-4-f3',
          front: 'Como ler WIP, Cycle Time e Throughput em um CFD (Diagrama de Fluxo Cumulativo)?',
          back: 'Altura vertical entre curvas = WIP; distância horizontal aproximada = Cycle Time; inclinação da curva de concluídos (Done) = Throughput. Faixa alargando indica gargalo.',
        },
        {
          id: 'esp-05-4-f4',
          front: 'Qual a relação da Lei de Little entre WIP, Throughput e Cycle Time?',
          back: 'Em fluxo estável: WIP = Throughput × Cycle Time. Reduzir o WIP (mantendo Throughput) reduz diretamente o Cycle Time médio!',
        },
      ],
    },
    questions: [
      {
        id: 'esp-05-4-q1',
        difficulty: 'easy',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Durante a execução de uma Sprint no desenvolvimento de um aplicativo institucional da UFMS, os *Developers* realizam a *Daily Scrum* e mantêm atualizado o *Sprint Backlog*. De acordo com o Guia Scrum 2020, assinale a alternativa correta.',
        options: [
          {
            key: 'A',
            text: 'O *Sprint Backlog* é um documento congelado pertencente ao Scrum Master, não podendo receber novas tarefas técnicas após a *Sprint Planning*.',
            explanation:
              'Incorreta. O *Sprint Backlog* pertence aos **Developers** e é atualizado ao longo da Sprint à medida que mais se aprende.',
          },
          {
            key: 'B',
            text: 'O *Sprint Backlog* é composto pela *Sprint Goal* (por quê), pelos itens selecionados do *Product Backlog* (o quê) e pelo plano acionável (como), pertencendo aos *Developers*; na *Daily Scrum*, eles podem escolher qualquer estrutura focada na *Sprint Goal*.',
            explanation:
              'Correta! Reproduz exatamente a composição tripartite do *Sprint Backlog* e a flexibilização da *Daily Scrum* no Guia Scrum 2020 (sem prescrição obrigatória das 3 perguntas clássicas).',
          },
          {
            key: 'C',
            text: 'Na *Daily Scrum*, cada integrante é obrigado a responder estritamente às três perguntas clássicas reportando-se ao Product Owner, que avalia o desempenho individual.',
            explanation:
              'Incorreta. A *Daily* é um evento **dos Developers** (não é reunião de prestação de contas ao PO), e as três perguntas deixaram de ser obrigatórias em 2020.',
          },
          {
            key: 'D',
            text: 'Os *Developers* devem aguardar obrigatoriamente a *Sprint Review* para liberar qualquer Incremento aos usuários, mesmo quando um item já atende integralmente à *Definition of Done*.',
            explanation:
              'Incorreta. Um Incremento pode ser entregue aos stakeholders **antes** do término da Sprint; a *Sprint Review* não deve ser um portão para liberar valor.',
          },
          {
            key: 'E',
            text: 'A *Sprint Goal* pode ser substituída unilateralmente por qualquer desenvolvedor durante a *Daily Scrum* para facilitar o fechamento do quadro.',
            explanation:
              'Incorreta. A *Sprint Goal* é o compromisso da Sprint e não deve sofrer alterações que a comprometam; ajustes de escopo do *Sprint Backlog* são negociados com o PO sem pôr a meta em risco.',
          },
        ],
        correct_option: 'B',
        general_commentary:
          'Lembre-se do trio do *Sprint Backlog*: **Por quê** (*Sprint Goal*) + **O quê** (itens do backlog) + **Como** (plano acionável). E a *Daily Scrum* é para os *Developers* inspecionarem e adaptarem o plano — nunca um relatório de status para chefia!',
        legal_or_normative_ref: 'Schwaber & Sutherland, The Scrum Guide (2020) — Daily Scrum e Sprint Backlog.',
        tags: ['Sprint Backlog', 'Daily Scrum', 'Incremento', 'Scrum Guide 2020'],
      },
      {
        id: 'esp-05-4-q2',
        difficulty: 'medium',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'O patrocinador de um sistema de gestão patrimonial da UFMS reclamou que, no gráfico de acompanhamento da *release*, a linha de trabalho restante ficou praticamente horizontal por duas Sprints seguidas, dando a falsa impressão de que a equipe não havia entregue nada — quando, na verdade, a equipe concluiu 30 *Story Points* por Sprint, mas o *Product Owner* adicionou outros 30 *Story Points* de novos requisitos em cada ciclo. Para tornar **mudanças de escopo imediatamente transparentes**, a equipe deve adotar um gráfico:',
        options: [
          {
            key: 'A',
            text: 'De Gantt tradicional, eliminando o uso do *Product Backlog* e do quadro de tarefas.',
            explanation:
              'Incorreta. O gráfico de Gantt mostra cronograma de barras/dependências, não sendo o gráfico ágil clássico para contrastar trabalho acumulado e variações contínuas de escopo.',
          },
          {
            key: 'B',
            text: '*Burndown* de tarefas em horas, pois ele sempre separa em duas linhas distintas o escopo adicionado e o esforço concluído.',
            explanation:
              'Incorreta. O *Burndown* clássico exibe apenas **uma** linha (trabalho restante), mascarando o efeito simultâneo de entregas e acréscimos de escopo — exatamente o problema descrito no enunciado!',
          },
          {
            key: 'C',
            text: '*Burnup*, que exibe uma curva ascendente de trabalho concluído acumulado e uma linha independente representando o escopo total ao longo do tempo.',
            explanation:
              'Correta! No gráfico *Burnup*, a equipe vê claramente os 30 pts/Sprint sendo entregues (curva de concluído subindo) **e** o salto na linha superior de escopo total (+30 pts/Sprint), eliminando falsas interpretações de baixa produtividade.',
          },
          {
            key: 'D',
            text: 'De Pareto, que relaciona causa-raiz de defeitos ao limite de WIP do quadro Kanban.',
            explanation:
              'Incorreta. O diagrama de Pareto prioriza causas de problemas pela regra 80/20, não acompanha progresso acumulado vs. variação de escopo.',
          },
          {
            key: 'E',
            text: 'De Ishikawa (espinha de peixe), obrigatório pelo Guia Scrum 2020 para acompanhar o *Sprint Backlog*.',
            explanation:
              'Incorreta. Ishikawa analisa causa-raiz de problemas; ademais, o Guia Scrum não torna nenhum gráfico específico obrigatório.',
          },
        ],
        correct_option: 'C',
        general_commentary:
          'Questão clássica de concurso de TI: *Burndown* desce (trabalho restante) e **oculta** aumento de escopo quando entrega ≈ acréscimo; *Burnup* sobe com **duas linhas** (trabalho concluído + escopo total) e **escancara** o *scope creep*!',
        legal_or_normative_ref: 'PMI & Agile Alliance, Agile Practice Guide (2017) — Medições em Projetos Ágeis.',
        tags: ['Burnup', 'Burndown', 'mudança de escopo', 'métricas ágeis'],
      },
      {
        id: 'esp-05-4-q3',
        difficulty: 'hard',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Uma equipe híbrida Scrum/Kanban da AGETIC/UFMS opera em fluxo estável, limitando o trabalho em progresso médio (**WIP**) da etapa de desenvolvimento até a conclusão a **12 tarefas**, com vazão média (**Throughput**) de **3 tarefas por dia útil**. Além disso, cada demanda aguarda, em média, **5 dias úteis** na fila do backlog antes de ser puxada para execução. Com base na **Lei de Little**, nas métricas de fluxo e na interpretação do **Diagrama de Fluxo Cumulativo (CFD)**, assinale a alternativa correta.',
        options: [
          {
            key: 'A',
            text: 'O *Cycle Time* médio é de **4 dias úteis**, o *Lead Time* médio é de **9 dias úteis**, e, no CFD, o WIP corresponde à **distância vertical** entre as curvas de entrada e saída.',
            explanation:
              'Correta! Pela Lei de Little: `Cycle Time = WIP ÷ Throughput = 12 ÷ 3 = 4 dias úteis`. Somando os 5 dias médios de espera no backlog: `Lead Time = 5 + 4 = 9 dias úteis`. No CFD, a altura vertical mede o WIP, a distância horizontal aproxima o Cycle Time e a inclinação mede o Throughput.',
          },
          {
            key: 'B',
            text: 'O *Cycle Time* médio é de **9 dias úteis**, o *Lead Time* médio é de **4 dias úteis**, e, no CFD, o WIP corresponde à distância horizontal entre as curvas.',
            explanation:
              'Incorreta. Inverte *Lead Time* (sempre ≥ *Cycle Time*, pois inclui a espera no backlog) e inverte a leitura do CFD (WIP é vertical, Cycle Time é horizontal).',
          },
          {
            key: 'C',
            text: 'O *Cycle Time* médio é de **36 dias úteis** (12 × 3), o *Lead Time* médio é de **41 dias úteis**, e o alargamento de uma faixa do CFD indica ausência de gargalos.',
            explanation:
              'Incorreta. Aplicou a Lei de Little invertida: `WIP = Throughput × Cycle Time`, logo `Cycle Time = 12 ÷ 3 = 4` (não 12 × 3 = 36). Além disso, faixa que se alarga indica **gargalo** (entrada > saída).',
          },
          {
            key: 'D',
            text: 'O *Cycle Time* médio é de **4 dias úteis**, o *Lead Time* médio também é de **4 dias úteis** (pois fila não entra no cálculo), e a inclinação da curva *Done* representa o WIP.',
            explanation:
              'Incorreta. A fila no backlog **entra** no *Lead Time* (5 + 4 = 9 dias úteis), e a inclinação da curva *Done* representa o **Throughput**, não o WIP.',
          },
          {
            key: 'E',
            text: 'Se a equipe dobrar o limite de WIP para 24 tarefas mantendo o *Throughput* em 3 tarefas/dia útil, o *Cycle Time* cairá pela metade (2 dias úteis).',
            explanation:
              'Incorreta. Mantido o *Throughput* em 3, dobrar o WIP para 24 **dobra** o *Cycle Time* para `24 ÷ 3 = 8 dias úteis`! Por isso limitar o WIP acelera a entrega.',
          },
        ],
        correct_option: 'A',
        general_commentary:
          'Guarde a intuição da **Lei de Little** (`CT = WIP ÷ TH`): manter **menos** tarefas abertas ao mesmo tempo (**menor WIP**) reduz diretamente o **Cycle Time**! E no CFD: **V**ertical = WIP, **H**orizontal = tempo (CT/LT), **I**nclinação = Throughput.',
        legal_or_normative_ref: 'Kanban Guide (2020); PMI, Agile Practice Guide (2017) — Lei de Little e CFD.',
        tags: ['Lei de Little', 'Lead Time', 'Cycle Time', 'Throughput', 'CFD'],
      },
    ],
  },
};
