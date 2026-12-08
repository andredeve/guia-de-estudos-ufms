import type { PastExamPassage, PastExamQuestion } from '../../types/pastExams';

export const UFMS_2022_PART4_PASSAGES: PastExamPassage[] = [];

export const UFMS_2022_PART4_QUESTIONS: PastExamQuestion[] = [
  {
    id: 'ufms-2022-q46',
    examId: 'ufms-2022-gps',
    number: 46,
    sectionTitle: 'Conhecimentos Específicos',
    mappedDiscipline: 'ESP',
    weight: 2,
    editalRelevance: 'direct',
    relatedChecklistIds: ['esp-04-1', 'esp-04-2', 'esp-04-3', 'esp-04-5'],
    statement: 'Sobre o gerenciamento de projeto, assinale a alternativa correta.',
    options: [
      {
        key: 'A',
        text: 'Segundo estudos recentes do PMI, um gerente de projetos deve conhecer profundamente aspectos técnicos, estratégicos e de negócio, envolvendo-se o mínimo possível em aspectos de liderança, uma vez que seu foco é o projeto.',
        explanation:
          'Incorreta. O Triângulo de Talentos do PMI (PMBOK 6ª ed., seção 3.4) exige justamente o equilíbrio entre três conjuntos de habilidades: gerenciamento técnico de projetos, gerenciamento estratégico e de negócios e **liderança** (orientar, motivar e dirigir uma equipe).',
      },
      {
        key: 'B',
        text: 'A definição de escopo do projeto é dispensável em projetos que utilizam metodologias ágeis, uma vez que nesses projetos os requisitos mudam com frequência. Sendo assim, o escopo também muda com a mesma frequência.',
        explanation:
          'Incorreta. Em ambientes ágeis ou adaptativos o escopo **não é dispensável**; ele é gerenciado de forma iterativa e contínua (por exemplo, por meio de um backlog priorizado), sendo definido e refinado continuamente antes e durante cada iteração.',
      },
      {
        key: 'C',
        text: 'Conforme o Guia PMBOK, com relação ao ciclo de vida do projeto, todos os projetos podem ser mapeados em uma estrutura genérica, contendo as fases de início de projeto, organização e preparação, execução do trabalho e término do projeto.',
        explanation:
          'Correta! De acordo com o Guia PMBOK (seção de Ciclo de Vida do Projeto), independentemente do tamanho ou complexidade, os projetos podem ser mapeados na estrutura genérica de ciclo de vida composta por quatro estágios: início do projeto, organização e preparação, execução do trabalho e encerramento/término do projeto.',
      },
      {
        key: 'D',
        text: 'Em projetos com alta variabilidade, o gerenciamento de custo do projeto deve estar restrito ao orçamento definido pelo patrocinador. Portanto, é dispensável a formalização de um plano de gerenciamento de custos.',
        explanation:
          'Incorreta. Mesmo em projetos com alta variabilidade (ambientes ágeis/adaptativos), o PMBOK 6ª ed. prevê o planejamento do gerenciamento de custos, recorrendo a métodos leves de estimativa e revisões frequentes de previsões, sem dispensar a governança e o planejamento de custos.',
      },
      {
        key: 'E',
        text: 'O principal objetivo do planejamento de gerenciamento de riscos é garantir que o processo de desenvolvimento não falhe, de forma que toda a equipe se antecipe aos riscos identificados.',
        explanation:
          'Incorreta. O gerenciamento de riscos **não garante** ausência absoluta de falhas; seu objetivo é aumentar a probabilidade e/ou o impacto dos riscos positivos (oportunidades) e diminuir a probabilidade e/ou o impacto dos riscos negativos (ameaças), otimizando as chances de sucesso do projeto.',
      },
    ],
    correctOption: 'C',
    isAnnulled: false,
    commentary:
      'Questão clássica da FAPEC cobrando conceitos panorâmicos do Guia PMBOK 6ª edição (Triângulo de Talentos, estrutura genérica do ciclo de vida, considerações para ambientes ágeis e objetivo de riscos). Atenção para não confundir a estrutura genérica do **ciclo de vida do projeto** (4 estágios: início, organização e preparação, execução do trabalho e término) com os **5 grupos de processos** (iniciação, planejamento, execução, monitoramento e controle, encerramento).',
    legalOrNormativeRef: 'PMI — Guia PMBOK 6ª edição (Seções 1.2.4, 3.4, 5, 7 e 11).',
    tags: ['PMBOK 6ª ed.', 'ciclo de vida do projeto', 'Triângulo de Talentos', 'gerenciamento de projetos'],
  },
  {
    id: 'ufms-2022-q47',
    examId: 'ufms-2022-gps',
    number: 47,
    sectionTitle: 'Conhecimentos Específicos',
    mappedDiscipline: 'ESP',
    weight: 2,
    editalRelevance: 'direct',
    relatedChecklistIds: ['esp-05-2', 'esp-05-3'],
    statement: 'Sobre as metodologias ágeis, assinale a alternativa correta.',
    options: [
      {
        key: 'A',
        text: 'O manifesto ágil desencoraja a utilização de documentação, contratos e controles, uma vez que esses artefatos não geram valores para as partes interessadas.',
        explanation:
          'Incorreta. O Manifesto Ágil afirma explicitamente que, embora valorize mais os itens à esquerda (software em funcionamento, colaboração com o cliente, responder a mudanças), **há valor nos itens à direita** (documentação abrangente, negociação de contratos, seguir um plano). Ele não desencoraja nem nega seu valor.',
      },
      {
        key: 'B',
        text: 'O papel do *Scrum Master* é garantir que a metodologia Scrum seja seguida por todos.',
        explanation:
          'Incorreta segundo o gabarito definitivo da banca. Além de o Scrum ser um *framework* (e não uma metodologia prescritiva), o *Scrum Master* atua como líder servidor/facilitador que ajuda a todos a compreender e adotar a teoria e a prática do Scrum — não como um fiscal rígido que impõe uma metodologia.',
      },
      {
        key: 'C',
        text: 'As fases de um projeto SCRUM são análogas às fases de um projeto em cascata, exceto pela produção de artefatos documentais, uma vez que metodologias ágeis não utilizam documentação em seus processos.',
        explanation:
          'Incorreta. O Scrum adota desenvolvimento **iterativo e incremental** (em *Sprints*), muito distinto do modelo sequencial em cascata, e utiliza artefatos e documentação leve (como *Product Backlog*, *Sprint Backlog* e Incremento).',
      },
      {
        key: 'D',
        text: '*User Story* é a principal ferramenta da metodologia Scrum para compreensão dos requisitos de um item do *Product Backlog*, uma vez que trata as necessidades ou os objetivos de negócios sob o ponto de vista do usuário do produto de forma concisa, simples e leve.',
        explanation:
          'Incorreta. *User Stories* (histórias de usuário) são uma prática originária do **Extreme Programming (XP)** e **não** integram oficialmente o Guia do Scrum, que apenas define itens do *Product Backlog* sem prescrever formato obrigatório.',
      },
      {
        key: 'E',
        text: 'Para o Scrum, o papel do *Product Owner* é o de definir, comunicar e manter a visão do produto relativamente constante ao longo do projeto.',
        explanation:
          'Correta! Na literatura de Scrum adotada pela banca, o *Product Owner* (PO) é o responsável por maximizar o valor do produto, definir e comunicar claramente a visão (e a Meta do Produto) às partes interessadas e ao time, mantendo-a coerente ao longo do projeto enquanto o *Product Backlog* evolui.',
      },
    ],
    correctOption: 'E',
    isAnnulled: false,
    commentary:
      'A banca explorou duas pegadinhas recorrentes sobre agilidade: (1) *User Story* é prática complementar (oriunda do XP), não prescrição oficial do Guia do Scrum; (2) o Manifesto Ágil reconhece valor nos itens à direita. Note também o gabarito oficial em E (visão do produto atribuída ao PO), descartando B pela ideia reducionista de impor uma "metodologia".',
    legalOrNormativeRef: 'Manifesto Ágil (2001); Scrum Guide (Schwaber & Sutherland); Guia Prático Ágil (PMI).',
    tags: ['Scrum', 'metodologias ágeis', 'Product Owner', 'Scrum Master', 'Manifesto Ágil'],
  },
  {
    id: 'ufms-2022-q48',
    examId: 'ufms-2022-gps',
    number: 48,
    sectionTitle: 'Conhecimentos Específicos',
    mappedDiscipline: 'ESP',
    weight: 2,
    editalRelevance: 'direct',
    relatedChecklistIds: ['esp-05-1', 'esp-05-4'],
    statement:
      'O termo Scrum vem do jogo de rugby. É a jogada em que ficam todos juntos, cada um apoiando os demais, frente a frente como time adversário. Acontece sempre que a bola para ou sai de campo. Cada scrum força os times a se auto-organizar e a reiniciar o jogo. Sobre o *framework* Scrum, é correto afirmar:',
    options: [
      {
        key: 'A',
        text: 'transparência, inspeção e adaptação formam os três pilares do método Scrum.',
        explanation:
          'Correta! O Scrum fundamenta-se no empirismo (e no pensamento *lean*), sustentado exatamente pelos três pilares do controle empírico de processos: **transparência**, **inspeção** e **adaptação**.',
      },
      {
        key: 'B',
        text: 'o Scrum define que uma *sprint*, como é chamado o ciclo de desenvolvimento, tenha duração de 15 dias.',
        explanation:
          'Incorreta. O Guia do Scrum estabelece que a *Sprint* tem duração fixa (*time-box*) de **um mês ou menos** (não fixa obrigatoriamente em 15 dias).',
      },
      {
        key: 'C',
        text: 'o *Product Owner* e o *Scrum Master* são responsáveis por definirem os itens de cada *Sprint*.',
        explanation:
          'Incorreta. A seleção dos itens do *Product Backlog* para a *Sprint* (que comporão o *Sprint Backlog*) é feita pelos **Desenvolvedores** (*Developers*), em discussão com o *Product Owner* durante a *Sprint Planning* — os Desenvolvedores avaliam quanto podem concluir na *Sprint*, e o *Scrum Master* não define itens.',
      },
      {
        key: 'D',
        text: 'o Scrum é dividido em 4 fases: planejamento, desenvolvimento, teste e entrega.',
        explanation:
          'Incorreta. O Scrum não se organiza em 4 fases sequenciais, mas em ciclos iterativos (*Sprints*) que contêm 4 eventos formais de inspeção e adaptação: *Sprint Planning*, *Daily Scrum*, *Sprint Review* e *Sprint Retrospective*.',
      },
      {
        key: 'E',
        text: 'um dos ritos do Scrum, chamado *Daily*, é realizado diariamente e tem duração aproximada de 15 minutos nessa reunião, o foco é que os desenvolvedores troquem experiência entre si, digam ao *Scrum Master* o que foi feito no dia anterior e o que será feito no dia. Por ser uma reunião da equipe, a participação do *Product Owner* é opcional.',
        explanation:
          'Incorreta. A *Daily Scrum* tem *time-box* **máximo** de 15 minutos (não "aproximada") e **não** é uma reunião de reporte de status ao *Scrum Master*; ela é um evento **dos Desenvolvedores para os Desenvolvedores**, voltado a inspecionar o progresso em direção à Meta da *Sprint* e adaptar o *Sprint Backlog*.',
      },
    ],
    correctOption: 'A',
    isAnnulled: false,
    commentary:
      'Questão direta sobre os pilares empíricos do Scrum (**Transparência, Inspeção e Adaptação** — mnemônico TIA). Guarde os dois distratores favoritos de provas: duração da *Sprint* (1 mês ou menos, nunca fixa em 15 dias) e natureza da *Daily Scrum* (evento de planejamento diário dos *Developers*, nunca prestação de contas ao *Scrum Master*).',
    legalOrNormativeRef: 'Scrum Guide — Ken Schwaber & Jeff Sutherland (Teoria do Scrum e Eventos).',
    tags: ['Scrum', 'pilares do Scrum', 'Sprint', 'Daily Scrum', 'empirismo'],
  },
  {
    id: 'ufms-2022-q49',
    examId: 'ufms-2022-gps',
    number: 49,
    sectionTitle: 'Conhecimentos Específicos',
    mappedDiscipline: 'ESP',
    weight: 2,
    editalRelevance: 'direct',
    relatedChecklistIds: ['esp-06-1', 'esp-06-2'],
    statement:
      'Uma forma de modelarmos um processo é por meio da utilização de notações gráficas, também conhecida por mapeamento de processo. Sobre o mapeamento de processos BPMN, assinale a alternativa correta.',
    options: [
      {
        key: 'A',
        text: 'O CBOK 4.0 define um modelo de processo, como a representação integral e completa de um processo real.',
        explanation:
          'Incorreta. Um modelo de processo é uma **abstração/representação simplificada** da realidade construída para um propósito específico — nunca uma representação integral e completa de todos os aspectos de um processo real.',
      },
      {
        key: 'B',
        text: 'Para modelar um processo de negócios de forma eficaz e eficiente, o analista de processos especializado em BPM deve utilizar ferramentas especializadas, como o MS-Visio ou bpmn.io.',
        explanation:
          'Incorreta. O BPM CBOK destaca que a modelagem de processos pode ser feita com recursos simples (como quadro branco, papel ou *post-its*), planilhas ou editores gráficos, não dependendo obrigatoriamente de ferramentas especializadas como Visio ou bpmn.io para ser eficaz.',
      },
      {
        key: 'C',
        text: 'Utilizamos caixas pretas para definir fronteiras entre processos, por exemplo o mapeamento de um processo de compras, no qual o processo referente à solicitação da compra pelo demandante, em seu início e no envio para a área financeira ao final, são fronteiras externas ao processo de compras, representados por meio de caixas pretas.',
        explanation:
          'Correta! Na notação BPMN, uma piscina (*pool*) do tipo **caixa-preta** (*black-box pool* / piscina recolhida) oculta os detalhes internos de um participante ou processo externo, delimitando claramente as fronteiras do processo modelado e exibindo apenas as trocas de mensagens (*message flows*) com ele.',
      },
      {
        key: 'D',
        text: 'Dentro das definições de processos de negócio, podemos afirmar que os processos primários são aqueles que não agregam valores aos clientes.',
        explanation:
          'Incorreta. É exatamente o oposto: **processos primários** (ou finalísticos/essenciais) são ponta a ponta, interfuncionais e **entregam valor diretamente ao cliente**. Os que não entregam valor diretamente ao cliente (mas dão apoio ou governança) são os processos de suporte e os de gerenciamento.',
      },
      {
        key: 'E',
        text: 'BPMN foi desenvolvido para uma grande quantidade de tipos de modelagem; sua limitação está na incapacidade de criar processos de negócio ponta a ponta.',
        explanation:
          'Incorreta. A especificação BPMN 2.0 (OMG) foi justamente projetada para suportar a criação de **processos de negócio ponta a ponta**, abrangendo processos privados (internos), públicos (abstratos), colaborações e coreografias.',
      },
    ],
    correctOption: 'C',
    isAnnulled: false,
    commentary:
      'Em BPMN, domine a diferença entre piscina **caixa-branca** (exibe o fluxo interno de atividades e *lanes* do processo sob análise) e piscina **caixa-preta** (recolhida, sem fluxo interno, usada para delimitar fronteiras e interagir via fluxo de mensagem). Revise também os 3 tipos de processos do BPM CBOK: primários, de suporte e de gerenciamento.',
    legalOrNormativeRef: 'ABPMP — BPM CBOK v4.0; OMG — BPMN 2.0 Specification.',
    tags: ['BPMN', 'BPM CBOK', 'caixa preta', 'pool', 'processos primários'],
  },
  {
    id: 'ufms-2022-q50',
    examId: 'ufms-2022-gps',
    number: 50,
    sectionTitle: 'Conhecimentos Específicos',
    mappedDiscipline: 'ESP',
    weight: 2,
    editalRelevance: 'direct',
    relatedChecklistIds: ['esp-06-2', 'esp-06-3'],
    statement:
      'Modelagem de processos de negócio é o conjunto de atividades envolvidas na criação de representações de processos de negócios existentes ou propostos, podendo prover uma perspectiva de ponta a ponta ou uma porção dos processos primários, de suporte ou de gerenciamento. Sobre a modelagem de processos, é correto afirmar que:',
    options: [
      {
        key: 'A',
        text: 'um mapa fornece a representação de um determinado estado do negócio e seus recursos; apresenta grande precisão sobre aquilo que está sendo modelado.',
        explanation:
          'Incorreta. A banca inverteu os conceitos: quem representa um determinado estado do negócio e seus recursos com **grande precisão** (permitindo inclusive análise aprofundada e simulação) é o **modelo**, e não o mapa.',
      },
      {
        key: 'B',
        text: 'um modelo é uma visão abrangente dos principais componentes do processo e seus relacionamentos',
        explanation:
          'Incorreta. Essa é a definição de **mapa de processo** (nível intermediário entre diagrama e modelo, oferecendo visão abrangente dos principais componentes, atores, eventos, resultados e relacionamentos).',
      },
      {
        key: 'C',
        text: 'diagramas podem fornecer simulação manual ou automatizada do processo.',
        explanation:
          'Incorreta. Diagramas possuem nível de detalhamento inicial e simplificado; **modelos** (mais precisos e completos) é que suportam simulação manual ou automatizada e execução em motores BPMS.',
      },
      {
        key: 'D',
        text: 'modelos são adequados para capturas rápidas de ideias, sendo simples de utilizar, no entanto, não permitem simulações manuais ou automatizadas.',
        explanation:
          'Incorreta. A captura rápida e simples de ideias é característica dos **diagramas**; já os **modelos** têm maior rigor e **permitem** simulações manuais ou automatizadas.',
      },
      {
        key: 'E',
        text: 'diagramas são utilizados para retratar os principais elementos de um fluxo de processos, mas omitem detalhes de entendimento dos fluxos de trabalho.',
        explanation:
          'Correta! Segundo o BPM CBOK, os três estágios evolutivos da representação são: **Diagrama** (retrata os principais elementos de um fluxo, omitindo detalhes menores de entendimento), **Mapa** (fornece visão mais abrangente e detalhada dos componentes) e **Modelo** (representação de alta precisão, apta à simulação e execução).',
      },
    ],
    correctOption: 'E',
    isAnnulled: false,
    commentary:
      'Tríade campeã de provas em BPM CBOK (em ordem crescente de precisão e detalhamento): **Diagrama** (simples, rápido, omite detalhes) → **Mapa** (visão abrangente de componentes, atores, entradas/saídas) → **Modelo** (alta precisão do estado do negócio e recursos, permite simulação/automação). A FAPEC trocou os três rótulos nas opções A–D.',
    legalOrNormativeRef: 'ABPMP — Guia para o Gerenciamento de Processos de Negócio (BPM CBOK v3.0 / v4.0).',
    tags: ['BPM CBOK', 'modelagem de processos', 'diagrama', 'mapa', 'modelo'],
  },
  {
    id: 'ufms-2022-q51',
    examId: 'ufms-2022-gps',
    number: 51,
    sectionTitle: 'Conhecimentos Específicos',
    mappedDiscipline: 'ESP',
    weight: 2,
    editalRelevance: 'direct',
    relatedChecklistIds: ['esp-07-1'],
    statement:
      'O Modelo de Referência MPS para Software (MR-MPS-SW) define níveis de maturidade, que são uma combinação entre processos e sua capacidade. O nível de maturidade F é composto pelos processos do nível G, acrescidos dos processos de Aquisição, Garantia de Qualidade, Gerência de Configuração, Gerência de Portfólio de Projetos e Medição. Sobre os processos do nível de maturidade F, assinale a alternativa correta.',
    options: [
      {
        key: 'A',
        text: 'O processo de Aquisição (AQU) não se aplica à seleção de fornecedores, mas tão somente à aquisição de produtos ou serviços.',
        explanation:
          'Incorreta. No MR-MPS-SW:2012, o propósito de **Aquisição (AQU)** é gerenciar a aquisição de produtos que satisfaçam às necessidades expressas pelo adquirente — e seus resultados esperados **incluem** expressamente estabelecer critérios e **selecionar fornecedores** (AQU 2 e AQU 3).',
      },
      {
        key: 'B',
        text: 'A Gerência de Configuração (GCO) é uma etapa restrita ao ciclo de vida do software.',
        explanation:
          'Incorreta. A **Gerência de Configuração (GCO)** não é uma simples etapa restrita ao código/software: seu propósito é estabelecer e manter a integridade de **todos os produtos de trabalho** de um processo ou projeto (documentos, planos, especificações, código, dados) e disponibilizá-los a todos os envolvidos ao longo do projeto.',
      },
      {
        key: 'C',
        text: 'A Gerência de Portfólio de Trabalho (GPT) deve iniciar e manter projetos que sejam necessários, suficientes e sustentáveis, de forma a atender aos objetivos estratégicos da organização.',
        explanation:
          'Correta! Reproduz literalmente o propósito do processo de portfólio do Nível F no MR-MPS-SW:2012: "iniciar e manter projetos que sejam necessários, suficientes e sustentáveis, de forma a atender aos objetivos estratégicos da organização". (Observação: no Guia MR-MPS-SW:2012, a denominação oficial é **Gerência de Portfólio de Projetos — GPP**, embora o caderno de prova tenha grafado "Gerência de Portfólio de Trabalho (GPT)".)',
      },
      {
        key: 'D',
        text: 'A Garantia de Qualidade (GQA) assegura que os produtos não apresentarão defeitos.',
        explanation:
          'Incorreta. O propósito da **Garantia de Qualidade (GQA)** é assegurar que os produtos de trabalho e a execução dos processos estejam em **conformidade** com os planos, procedimentos e padrões estabelecidos — não garantir ausência absoluta de defeitos.',
      },
      {
        key: 'E',
        text: 'O processo de Medição (MED) tem o propósito de mensurar quantitativamente o sucesso de um produto, utilizando base histórica comparativa.',
        explanation:
          'Incorreta. O propósito de **Medição (MED)** no MR-MPS-SW:2012 é coletar, armazenar, analisar e relatar os dados relativos aos produtos desenvolvidos e aos processos implementados na organização e em seus projetos, de forma a apoiar os objetivos organizacionais (o uso de baselines históricas de desempenho estatístico pertence a níveis superiores, como o Nível B).',
      },
    ],
    correctOption: 'C',
    isAnnulled: false,
    commentary:
      'Para o item 7 do edital UFMS 2026 (Guia de Implementação Nível F do MR-MPS-SW:2012), memorize os **7 processos** exigidos no Nível F: os **2 do Nível G** (GRE — Gerência de Requisitos; GPR — Gerência de Projetos) + os **5 novos do Nível F** (AQU — Aquisição; GCO — Gerência de Configuração; GQA — Garantia de Qualidade; GPP — Gerência de Portfólio de Projetos; MED — Medição), além do propósito literal de cada um.',
    legalOrNormativeRef: 'SOFTEX — MPS.BR: Guia Geral MPS de Software e Guia de Implementação Parte 2: Nível F (MR-MPS-SW:2012).',
    tags: ['MPS.BR', 'MR-MPS-SW', 'Nível F', 'GPP', 'GQA', 'GCO', 'MED', 'AQU'],
  },
  {
    id: 'ufms-2022-q52',
    examId: 'ufms-2022-gps',
    number: 52,
    sectionTitle: 'Conhecimentos Específicos',
    mappedDiscipline: 'ESP',
    weight: 2,
    editalRelevance: 'direct',
    relatedChecklistIds: ['esp-07-1'],
    statement:
      'O Modelo de Processo de Software Brasileiro MPS.BR estabelece patamares de evolução de processos, caracterizando estágios de melhoria da implementação de processos na organização. O nível de maturidade em que se encontra uma organização permite prever o seu desempenho futuro ao executar um ou mais processos. O MR-MPS-SW define sete níveis de maturidade. Sobre o nível F de maturidade no modelo MR-MPS-SW, é correto afirmar que:',
    options: [
      {
        key: 'A',
        text: 'o Nível MR-MPS-SW é definido.',
        explanation:
          'Incorreta. "Definido" é a denominação do **Nível C** de maturidade no MR-MPS-SW (e não do Nível F).',
      },
      {
        key: 'B',
        text: 'o Nível MR-MPS-SW é parcialmente gerenciado.',
        explanation:
          'Incorreta. "Parcialmente Gerenciado" é a denominação do **Nível G** (o mais baixo/inicial da escala de maturidade do MR-MPS-SW).',
      },
      {
        key: 'C',
        text: 'o Nível MR-MPS-SW é gerenciado quantitativamente.',
        explanation:
          'Incorreta. "Gerenciado Quantitativamente" é a denominação do **Nível B** de maturidade no MR-MPS-SW.',
      },
      {
        key: 'D',
        text: 'o Nível MR-MPS-SW é gerenciado.',
        explanation:
          'Correta! No MR-MPS-SW, o **Nível F** corresponde exatamente ao nível **Gerenciado** (equivalente em abrangência ao Nível 2 — *Managed* — do CMMI-DEV).',
      },
      {
        key: 'E',
        text: 'o Nível MR-MPS-SW é parcialmente definido.',
        explanation:
          'Incorreta. "Parcialmente Definido" é a denominação do **Nível E** de maturidade no MR-MPS-SW.',
      },
    ],
    correctOption: 'D',
    isAnnulled: false,
    commentary:
      'Questão de memorização obrigatória sobre os 7 níveis do MR-MPS-SW (do menos maduro ao mais maduro): **G** = Parcialmente Gerenciado; **F** = **Gerenciado**; **E** = Parcialmente Definido; **D** = Largamente Definido; **C** = Definido; **B** = Gerenciado Quantitativamente; **A** = Em Otimização. (No caderno original, a banca omitiu a letra "F" após "Nível" nas alternativas, pois ela já constava no comando da questão.)',
    legalOrNormativeRef: 'SOFTEX — MPS.BR: Guia Geral MPS de Software (MR-MPS-SW:2012), Tabela de Níveis de Maturidade.',
    tags: ['MPS.BR', 'MR-MPS-SW', 'níveis de maturidade', 'Nível F', 'gerenciado'],
  },
  {
    id: 'ufms-2022-q53',
    examId: 'ufms-2022-gps',
    number: 53,
    sectionTitle: 'Conhecimentos Específicos',
    mappedDiscipline: 'ESP',
    weight: 2,
    editalRelevance: 'direct',
    relatedChecklistIds: ['esp-04-1', 'esp-04-2', 'esp-10-1'],
    statement:
      'O Guia PMBOK define um projeto como um esforço temporário para criar um produto, serviço ou resultado exclusivo. Acerca da gestão de projetos de software, é correto afirmar que:',
    options: [
      {
        key: 'A',
        text: 'os processos podem conter atividades sobrepostas que ocorrem ao longo de todo o projeto.',
        explanation:
          'Correta! Conforme o Guia PMBOK 6ª ed. (seção 1.2.4.5), os processos de gerenciamento de projetos são logicamente interligados, podem ser executados uma única vez, periodicamente ou continuamente, e **contêm atividades sobrepostas** que ocorrem ao longo de todo o projeto (ou de uma fase).',
      },
      {
        key: 'B',
        text: 'o gerente de projetos é responsável pelo desenvolvimento e pela manutenção do documento de *business case* do projeto.',
        explanation:
          'Incorreta. Segundo o PMBOK 6ª ed. (seção 1.2.6.1), o **patrocinador do projeto** (*sponsor*) é geralmente o responsável pelo desenvolvimento e manutenção do *business case*; ao gerente de projetos cabe fornecer recomendações e supervisão para manter o *business case* e os demais documentos alinhados.',
      },
      {
        key: 'C',
        text: 'um projeto será bem sucedido se conseguir manter seu escopo, cronograma e orçamentos dentro dos parâmetros estabelecidos no plano de gerenciamento de projeto.',
        explanation:
          'Incorreta. O PMBOK 6ª ed. (seção 1.2.6.4) ressalta que cumprir a tríplice restrição (escopo, tempo, custo e qualidade) **não basta**: o sucesso do projeto também deve ser medido em relação ao alcance dos **objetivos de negócio e benefícios estratégicos** pretendidos.',
      },
      {
        key: 'D',
        text: 'os projetos administrados por um escritório de gerenciamento de projetos devem possuir correlação entre si.',
        explanation:
          'Incorreta. Os projetos apoiados ou administrados por um PMO **não precisam** ser relacionados entre si (a exigência de relacionamento para obtenção de benefícios não disponíveis se gerenciados isoladamente é característica de um **programa**).',
      },
      {
        key: 'E',
        text: 'nem toda mudança no plano de gerenciamento do projeto será submetida ao controle de mudanças.',
        explanation:
          'Incorreta. Segundo o PMBOK 6ª ed. (seções 4.2 e 4.6), após a definição da linha de base, o plano de gerenciamento do projeto só pode ser alterado mediante solicitação de mudança formalmente submetida ao processo **Realizar o Controle Integrado de Mudanças**.',
      },
    ],
    correctOption: 'A',
    isAnnulled: false,
    commentary:
      'Excelente questão de revisão do Capítulo 1 do PMBOK 6ª edição! Repare nos clássicos pontos de pegadinha: o *business case* é de responsabilidade do **patrocinador** (não do GP); sucesso do projeto inclui **valor de negócio** (não apenas prazo/custo/escopo); e projetos em um PMO ou portfólio **não precisam** estar correlacionados.',
    legalOrNormativeRef: 'PMI — Guia PMBOK 6ª edição (Seções 1.2.4.5, 1.2.6.1, 1.2.6.4, 2.4.4.3 e 4.6).',
    tags: ['PMBOK 6ª ed.', 'processos', 'business case', 'sucesso do projeto', 'controle de mudanças'],
  },
  {
    id: 'ufms-2022-q54',
    examId: 'ufms-2022-gps',
    number: 54,
    sectionTitle: 'Conhecimentos Específicos',
    mappedDiscipline: 'ESP',
    weight: 2,
    editalRelevance: 'direct',
    relatedChecklistIds: ['esp-11-1'],
    statement:
      'Um portfólio é um conjunto de projetos, programas, portfólios subsidiários e operações gerenciados em grupo para alcançar objetivos estratégicos. Sobre o gerenciamento de portfólio, assinale a alternativa correta.',
    options: [
      {
        key: 'A',
        text: 'Os gerentes de portfólio podem coordenar equipes de projetos para cumprir os objetivos relativos ao portfólio agregado.',
        explanation:
          'Incorreta. Segundo a Tabela 1-3 do PMBOK 6ª ed. (linha *Gerenciamento*), os gerentes de portfólio gerenciam ou coordenam o **pessoal de gerenciamento de portfólio** (ou equipe de programas/projetos com responsabilidades de reporte ao portfólio agregado); quem gerencia diretamente a equipe do projeto é o gerente de projetos.',
      },
      {
        key: 'B',
        text: 'Os gerentes do portfólio elaboram progressivamente informações de alto nível, em planos detalhados, ao longo do ciclo de vida dos projetos do portfólio.',
        explanation:
          'Incorreta. A elaboração progressiva de informações de alto nível em planos detalhados ao longo do ciclo de vida do projeto é atividade dos **gerentes de projeto** (Tabela 1-3 do PMBOK 6ª ed., linha *Planejamento*). Os gerentes de portfólio criam e mantêm os processos e a comunicação necessários em relação ao portfólio agregado.',
      },
      {
        key: 'C',
        text: 'O gerenciamento de portfólio foca em fazer programas e projetos da maneira “certa”.',
        explanation:
          'Incorreta. Inversão clássica do PMBOK 6ª ed. (seção 1.2.3.3): o gerenciamento de **portfólio** foca em fazer os programas e projetos **"certos"** (seleção e priorização estratégica), enquanto o gerenciamento de **projetos e programas** foca em fazê-los da **maneira "certa"**.',
      },
      {
        key: 'D',
        text: 'Os gerentes de portfólio monitoram continuamente as mudanças nos ambientes internos e externos mais abrangentes.',
        explanation:
          'Correta! Citação literal da Tabela 1-3 do Guia PMBOK 6ª ed. (Comparação de Projetos, Programas e Portfólios — linha *Mudança*, coluna *Portfólios*): os gerentes de portfólio monitoram continuamente as mudanças nos ambientes internos e externos mais abrangentes.',
      },
      {
        key: 'E',
        text: 'O gerenciamento de portfólio é definido como o gerenciamento centralizado de um ou mais portfólios para alcançar objetivos táticos da organização.',
        explanation:
          'Incorreta. O gerenciamento de portfólio busca alcançar objetivos **estratégicos** (e não meramente táticos) da organização — como, inclusive, já indicava o próprio enunciado.',
      },
    ],
    correctOption: 'D',
    isAnnulled: false,
    commentary:
      'Questão integralmente extraída da **Tabela 1-3 do PMBOK 6ª edição** (Visão Geral Comparativa de Portfólios, Programas e Projetos). Memorize especialmente a frase de ouro: **Projetos/Programas** = fazer da maneira "certa" (eficiência); **Portfólios** = fazer os projetos/programas "certos" (eficácia estratégica).',
    legalOrNormativeRef: 'PMI — Guia PMBOK 6ª edição (Seção 1.2.3.3 e Tabela 1-3).',
    tags: ['gestão de portfólio', 'PMBOK 6ª ed.', 'Tabela 1-3', 'alinhamento estratégico'],
  },
  {
    id: 'ufms-2022-q55',
    examId: 'ufms-2022-gps',
    number: 55,
    sectionTitle: 'Conhecimentos Específicos',
    mappedDiscipline: 'ESP',
    weight: 2,
    editalRelevance: 'direct',
    relatedChecklistIds: ['esp-09-1'],
    statement:
      'Segundo o Guia BABOK versão 2.0, Análise de Negócios é o conjunto de atividades e técnicas utilizadas para servir como ligação entre as partes interessadas, no intuito de compreender a estrutura, as políticas e as operações de uma organização e para recomendar soluções que permitam que a organização alcance suas metas. Sobre a atividade de Análise de Negócio, é correto afirmar que:',
    options: [
      {
        key: 'A',
        text: 'o analista de negócios precisa ter, ao menos, um entendimento da abordagem da organização em relação à definição de requisitos, para planejar o processo de gerenciamento de requisitos.',
        explanation:
          'Incorreta. No Guia BABOK v2.0 (tarefa *Planejar o Gerenciamento de Requisitos*), o planejamento não se limita à abordagem de definição de requisitos: exige entradas como a abordagem de análise de negócios, ativos de processos organizacionais, plano de análise de negócios e análise/lista de partes interessadas, abrangendo priorização, rastreabilidade, controle de mudanças e aprovação.',
      },
      {
        key: 'B',
        text: 'um analista de negócio é qualquer pessoa que executa atividade de análise de negócio, independente de cargo ou função organizacional.',
        explanation:
          'Correta! Definição literal do Guia BABOK v2.0 (seção 1.3 — *Quem é o Analista de Negócios?*, mantida também no BABOK v3.0): um analista de negócios é qualquer pessoa que realiza atividades de análise de negócios, independentemente de seu título de cargo ou função organizacional.',
      },
      {
        key: 'C',
        text: 'é possível avaliar o desempenho de uma solução, mesmo que um requisito não esteja completamente claro, desde que as partes interessadas deliberem um consenso sobre o que é satisfatório.',
        explanation:
          'Incorreta. Na área de Avaliação e Validação de Solução do BABOK v2.0, avaliar se uma solução atende às necessidades requer requisitos e métricas de avaliação **claros, verificáveis e mensuráveis**; requisitos ambíguos impedem avaliação objetiva de desempenho.',
      },
      {
        key: 'D',
        text: 'analistas de negócios devem compreender os critérios envolvidos na tomada de decisão, uma vez que devem dar suporte apropriado para que outros tomem as melhores decisões, no entanto, não devem assumir para si a responsabilidade pela tomada de decisão.',
        explanation:
          'Incorreta. Embora o analista de negócios frequentemente dê suporte para que outras partes decidam, o BABOK v2.0 (competência fundamental *Tomada de Decisão*, seção 8.1.3) reconhece que ele também pode tomar decisões em situações apropriadas ou dentro de seu escopo de atuação — não havendo proibição absoluta de assumir essa responsabilidade.',
      },
      {
        key: 'E',
        text: 'a atividade de elicitação de requisitos ocorre por meio de análise documental e análise de interface, exclusivamente.',
        explanation:
          'Incorreta. O termo restritivo **"exclusivamente"** invalida o item. O BABOK v2.0 lista várias outras técnicas de elicitação, como entrevistas, *brainstorming*, grupos focais, observação, prototipação, *workshops* de requisitos e pesquisas/questionários (*surveys*).',
      },
    ],
    correctOption: 'B',
    isAnnulled: false,
    commentary:
      'O conceito de que **analista de negócios é um papel/atividade, não um cargo** está presente tanto no BABOK v2.0 (citado pela questão) quanto no BABOK v3.0. Fique atento a advérbios restritivos ("exclusivamente") em alternativas sobre técnicas de elicitação — marca registrada de distratores da FAPEC.',
    legalOrNormativeRef: 'IIBA — Guia BABOK v2.0 (Seções 1.3, 2.5, 3, 7 e 8.1.3).',
    tags: ['análise de negócios', 'BABOK', 'IIBA', 'elicitação de requisitos'],
  },
  {
    id: 'ufms-2022-q56',
    examId: 'ufms-2022-gps',
    number: 56,
    sectionTitle: 'Conhecimentos Específicos',
    mappedDiscipline: 'ESP',
    weight: 2,
    editalRelevance: 'direct',
    relatedChecklistIds: ['esp-10-1'],
    statement:
      'Escritório de Projetos (*Project Management Office*, PMO) é definido, no Guia PMBOK, como um corpo ou entidade organizacional responsável pelo gerenciamento centralizado e coordenado de projetos sob o seu domínio. Acerca das responsabilidades de um PMO, é correto afirmar que:',
    options: [
      {
        key: 'A',
        text: 'a principal função de um PMO é dar suporte aos gerentes de projetos.',
        explanation:
          'Correta! Reprodução literal do Guia PMBOK 6ª ed. (seção 2.4.4.3 — *Escritórios de Gerenciamento de Projetos*): "A principal função de um PMO é dar suporte aos gerentes de projeto de diversas maneiras" (recursos compartilhados, metodologias/padrões, treinamento, conformidade, modelos e coordenação da comunicação).',
      },
      {
        key: 'B',
        text: 'é responsabilidade do PMO o controle dos recursos atribuídos ao projeto, para atender da melhor forma possível aos objetivos do projeto.',
        explanation:
          'Incorreta. Controlar os recursos atribuídos a um **projeto específico** para atingir os objetivos desse projeto é responsabilidade do **gerente de projetos**; o PMO otimiza o uso de **recursos organizacionais compartilhados** entre todos os projetos.',
      },
      {
        key: 'C',
        text: 'o PMO deve gerir as restrições do projeto (escopo, cronograma, qualidade e custos).',
        explanation:
          'Incorreta. Gerenciar as restrições individuais de um projeto (escopo, cronograma, custos e qualidade) é atribuição do **gerente de projetos**; o PMO gerencia metodologias, padrões, riscos/oportunidades globais, métricas e interdependências entre projetos em nível organizacional.',
      },
      {
        key: 'D',
        text: 'o monitoramento da conformidade com as políticas, procedimentos e modelos padrões de gerenciamento de projetos é uma extrapolação das funções do PMO, sendo essas funções exclusivas do gerente de projetos.',
        explanation:
          'Incorreta. Monitorar a conformidade com normas, políticas, procedimentos e modelos de gerenciamento de projetos (por meio de auditorias de projetos) **é uma das funções típicas do PMO**, especialmente do PMO do tipo **de controle**.',
      },
      {
        key: 'E',
        text: 'é responsabilidade exclusiva do PMO a comunicação entre projetos.',
        explanation:
          'Incorreta. O PMO **coordena** a comunicação entre projetos, mas essa atribuição não é "exclusiva" (gerentes de projeto, gerentes de programa e patrocinadores também se comunicam e articulam entre projetos).',
      },
    ],
    correctOption: 'A',
    isAnnulled: false,
    commentary:
      'Questão clássica sobre **PMO × Gerente de Projetos** no PMBOK 6ª ed. (seção 2.4.4.3). Revise também os **3 tipos de PMO** segundo o grau de controle: **De suporte** (baixo controle — consultivo, fornece modelos e lições aprendidas), **De controle** (moderado — exige conformidade a padrões/frameworks) e **Diretivo** (alto — assume diretamente o gerenciamento dos projetos).',
    legalOrNormativeRef: 'PMI — Guia PMBOK 6ª edição (Seção 2.4.4.3 — Escritórios de Gerenciamento de Projetos).',
    tags: ['PMO', 'escritório de projetos', 'PMBOK 6ª ed.', 'governança de projetos'],
  },
  {
    id: 'ufms-2022-q57',
    examId: 'ufms-2022-gps',
    number: 57,
    sectionTitle: 'Conhecimentos Específicos',
    mappedDiscipline: 'ESP',
    weight: 2,
    editalRelevance: 'direct',
    relatedChecklistIds: ['esp-08-5'],
    statement:
      'O Planejamento Estratégico é um planejamento mais amplo e abrangente. Sobre suas características, assinale a alternativa correta.',
    options: [
      {
        key: 'A',
        text: 'Envolve toda a organização, detalhando seus recursos e áreas de atividade, preocupando-se com objetivos de médio prazo.',
        explanation:
          'Incorreta. O planejamento estratégico é voltado para o **longo prazo** e tem abordagem genérica e sintética (não detalhada). Objetivos de **médio prazo** e foco por unidade/área pertencem ao planejamento **tático**.',
      },
      {
        key: 'B',
        text: 'É definido e elaborado em cada departamento da organização.',
        explanation:
          'Incorreta. O planejamento elaborado em cada departamento/unidade organizacional (nível intermediário) é o **planejamento tático**. O estratégico é definido pela alta administração (nível institucional) para a organização como um todo.',
      },
      {
        key: 'C',
        text: 'Preocupa-se com metas específicas.',
        explanation:
          'Incorreta. A preocupação com metas específicas, tarefas e rotinas imediatas é característica do **planejamento operacional** (curto prazo). O estratégico define objetivos amplos e globais.',
      },
      {
        key: 'D',
        text: 'O planejamento estratégico, pela sua amplitude e abrangência, é rico em detalhes sobre os requisitos organizacionais e culturais.',
        explanation:
          'Incorreta. Quanto mais alto o nível de planejamento, **menor** o grau de detalhamento. O planejamento estratégico é genérico, abrangente e sintético (macro-orientado); o rico em detalhes é o operacional.',
      },
      {
        key: 'E',
        text: 'Durante o planejamento estratégico inicial a informação está menos definida.',
        explanation:
          'Correta! Como o planejamento estratégico projeta a organização no longo prazo e lida fortemente com variáveis externas, complexas e incertas, em seu estágio inicial as informações disponíveis são menos definidas e menos detalhadas (maior grau de incerteza).',
      },
    ],
    correctOption: 'E',
    isAnnulled: false,
    commentary:
      'Clássica comparação dos três níveis de planejamento organizacional (Chiavenato): **Estratégico** (nível institucional, longo prazo, toda a organização, genérico/sintético, maior incerteza / informação menos definida); **Tático** (nível intermediário, médio prazo, cada departamento); **Operacional** (nível operacional, curto prazo, cada tarefa, analítico/detalhado, metas específicas).',
    legalOrNormativeRef: 'Chiavenato — Introdução à Teoria Geral da Administração / Planejamento Estratégico.',
    tags: ['planejamento estratégico', 'modelos de gestão', 'níveis de planejamento', 'estratégico tático operacional'],
  },
  {
    id: 'ufms-2022-q58',
    examId: 'ufms-2022-gps',
    number: 58,
    sectionTitle: 'Conhecimentos Específicos',
    mappedDiscipline: 'ESP',
    weight: 2,
    editalRelevance: 'direct',
    relatedChecklistIds: ['esp-04-5'],
    statement:
      'O gerenciamento dos riscos do projeto inclui os processos de condução do planejamento, da identificação, da análise, do planejamento das respostas, da implementação das respostas e do monitoramento dos riscos em um projeto. Sobre o processo de gerenciamento de riscos do projeto, assinale a alternativa correta.',
    options: [
      {
        key: 'A',
        text: 'O objetivo do processo de gerenciamento de riscos é o de evitar ou reduzir riscos do projeto.',
        explanation:
          'Incorreta. O PMBOK 6ª ed. considera riscos em duas faces: ameaças e oportunidades. Logo, o objetivo é **aumentar** a probabilidade/impacto dos riscos positivos (oportunidades) e **diminuir** a probabilidade/impacto dos riscos negativos (ameaças), não apenas evitar ou reduzir riscos.',
      },
      {
        key: 'B',
        text: 'O processo de identificar riscos tem o objetivo de identificar e documentar os riscos individuais e geral do projeto.',
        explanation:
          'Incorreta segundo o texto literal do PMBOK 6ª ed. (seção 11.2): *Identificar os Riscos* é o processo de identificar riscos individuais do projeto, bem como **fontes de risco geral** do projeto, e documentar suas **características**.',
      },
      {
        key: 'C',
        text: 'O processo de planejar as respostas aos riscos desenvolve alternativas, seleciona estratégias e acorda ações para lidar com a exposição geral aos riscos e também tratar os riscos individuais do projeto.',
        explanation:
          'Correta! Definição literal do processo 11.5 (*Planejar as Respostas aos Riscos*) no Guia PMBOK 6ª edição: "desenvolver alternativas, selecionar estratégias e acordar ações para lidar com a exposição geral aos riscos e também tratar os riscos individuais do projeto".',
      },
      {
        key: 'D',
        text: 'O processo de gerenciamento de riscos define risco como toda a ameaça capaz de inviabilizar ou trazer consequências significativas para o projeto.',
        explanation:
          'Incorreta. Risco é um evento ou condição incerta que, se ocorrer, provocará um efeito **positivo (oportunidade) ou negativo (ameaça)** em um ou mais objetivos do projeto — nunca restrito apenas a ameaças.',
      },
      {
        key: 'E',
        text: 'Riscos secundários são aqueles com menor probabilidade de ocorrência.',
        explanation:
          'Incorreta. **Riscos secundários** são aqueles que surgem como **resultado direto da implementação de uma resposta a um risco**. (Já os riscos que permanecem após a implementação das respostas são denominados **riscos residuais**.)',
      },
    ],
    correctOption: 'C',
    isAnnulled: false,
    commentary:
      'Repare no grau de literalidade da FAPEC com o Capítulo 11 do PMBOK 6ª edição! Memorize a diferença entre **risco residual** (o que resta depois da resposta) e **risco secundário** (o novo risco criado pela própria resposta), bem como os dois níveis de risco do PMBOK 6ª ed. (**risco individual** e **risco geral do projeto**).',
    legalOrNormativeRef: 'PMI — Guia PMBOK 6ª edição (Capítulo 11, especialmente Seções 11.2 e 11.5).',
    tags: ['gerenciamento de riscos', 'PMBOK 6ª ed.', 'planejar respostas aos riscos', 'riscos secundários'],
  },
  {
    id: 'ufms-2022-q59',
    examId: 'ufms-2022-gps',
    number: 59,
    sectionTitle: 'Conhecimentos Específicos',
    mappedDiscipline: 'ESP',
    weight: 2,
    editalRelevance: 'partial',
    editalRelevanceNote:
      'Questão elaborada sob a vigência da antiga IN SGD/ME nº 01/2019 (vinculada à revogada Lei nº 8.666/1993), que adotava a expressão "Termo de Referência ou Projeto Básico". No Edital UFMS 2026 (item 12), cobra-se a **IN SGD/ME nº 94/2022** (alinhada à Lei nº 14.133/2021), que substituiu a IN nº 01/2019. Porém, a regra do gabarito (consulta ou audiência pública do Termo de Referência) foi **mantida literalmente** no art. 12, § 5º, da IN SGD/ME nº 94/2022.',
    relatedChecklistIds: ['esp-12-1'],
    statement:
      'Termo de Referência ou Projeto Básico é um documento técnico que contém os elementos técnicos necessários e suficientes, com nível de precisão adequado, para caracterizar produto ou serviço a ser contratado e também orientar a execução e a fiscalização do contrato. Sobre o Termo de Referência ou Projeto Básico, é correto afirmar que:',
    options: [
      {
        key: 'A',
        text: 'o Termo de Referência ou Projeto Básico será assinado pelo gestor da área requisitante e aprovado pelo conselho superior do órgão ou entidade.',
        explanation:
          'Incorreta. Tanto na IN SGD/ME nº 01/2019 quanto na atual IN SGD/ME nº 94/2022 (art. 12, § 6º), o Termo de Referência é assinado pela **Equipe de Planejamento da Contratação** e pela **autoridade máxima da Área de TIC**, e aprovado pela **autoridade competente** — não pelo conselho superior.',
      },
      {
        key: 'B',
        text: 'o Termo de Referência ou Projeto Básico, a critério da área requisitante da solução ou da Área de TIC, poderá ser disponibilizado em consulta ou audiência pública, a fim de avaliar a completude e a coerência da especificação dos requisitos, a adequação e a exequibilidade dos critérios de aceitação.',
        explanation:
          'Correta! Reprodução literal do art. 12 da IN SGD/ME nº 01/2019, **mantida na atual IN SGD/ME nº 94/2022 (art. 12, § 5º)** — com a atualização para "Termo de Referência" e remissão ao art. 21 da Lei nº 14.133/2021.',
      },
      {
        key: 'C',
        text: 'é direito da contratante sustar o fornecimento total ou parcial, em qualquer tempo, sempre que considerar a medida necessária.',
        explanation:
          'Incorreta. A Administração Pública vincula-se à legalidade, à motivação e aos termos contratuais; não lhe é lícito sustar arbitrariamente o fornecimento "em qualquer tempo, sempre que considerar necessária", sem justificativa técnica/legal ou hipótese prevista em lei e no contrato.',
      },
      {
        key: 'D',
        text: 'a pesquisa de preços para aquisição de bens e contratação de serviços em geral deverá considerar, sempre que possível, os valores praticados diretamente pelo mercado local.',
        explanation:
          'Incorreta. As normas federais de pesquisa de preços (IN SGD/ME nº 01/2019 e atual IN SGD/ME nº 94/2022, art. 20, combinadas com a IN SEGES/ME nº 65/2021) determinam priorizar parâmetros oficiais, como a composição de custos unitários, o Painel de Preços/PNCP e contratações similares da Administração Pública, e não o mercado local como regra prioritária.',
      },
      {
        key: 'E',
        text: 'ainda que não conste no Termo de Referência ou Projeto Básico, é facultada ao Gestor do Contrato a aplicação de glosas, em decorrência do não atendimento de termos contratuais.',
        explanation:
          'Incorreta. Os critérios de medição, os níveis mínimos de serviço exigidos (NMS), os procedimentos de fiscalização e os respectivos **mecanismos de glosa e sanções** devem estar **expressamente previstos** no Termo de Referência e no contrato (princípios da legalidade e vinculação ao edital).',
      },
    ],
    correctOption: 'B',
    isAnnulled: false,
    commentary:
      'Atenção à atualização normativa para 2026: a antiga **IN SGD/ME nº 01/2019** foi substituída pela **IN SGD/ME nº 94/2022** (que rege contratações de TIC sob a Lei nº 14.133/2021). Na IN 94/2022, o art. 12 trata apenas de **Termo de Referência** (não mais "ou Projeto Básico"), mas preservou integralmente a faculdade de consulta/audiência pública (art. 12, § 5º) e as assinaturas obrigatórias (Equipe de Planejamento + autoridade máxima de TIC; aprovação pela autoridade competente).',
    legalOrNormativeRef:
      'IN SGD/ME nº 01/2019, art. 12 (substituída pela IN SGD/ME nº 94/2022, art. 12, §§ 5º e 6º, e art. 20).',
    tags: ['contratação de TI', 'Termo de Referência', 'IN SGD/ME 01/2019', 'IN SGD/ME 94/2022', 'consulta pública'],
  },
  {
    id: 'ufms-2022-q60',
    examId: 'ufms-2022-gps',
    number: 60,
    sectionTitle: 'Conhecimentos Específicos',
    mappedDiscipline: 'ESP',
    weight: 2,
    editalRelevance: 'partial',
    editalRelevanceNote:
      'O enunciado cita expressamente a **IN SGD/ME nº 31, de 23 de março de 2021**, que alterou a antiga **IN SGD/ME nº 01/2019** — ambas substituídas pela **IN SGD/ME nº 94, de 23 de dezembro de 2022** (norma cobrada no Edital UFMS 2026, item 12). Ainda assim, o treino é altamente útil: a regra do gabarito foi **preservada** no art. 9º, § 3º, da IN SGD/ME nº 94/2022 (agora em alinhamento ao art. 86, § 2º, da Lei nº 14.133/2021).',
    relatedChecklistIds: ['esp-12-1'],
    statement:
      'A Instrução Normativa nº 31, de 23 de março de 2021, dispõe sobre o processo de contratação de soluções de Tecnologia da Informação e Comunicação pelos órgãos e entidades do Sistema de Administração dos Recursos de Tecnologia da Informação do Poder Executivo Federal. Sobre esse processo, assinale a alternativa correta.',
    options: [
      {
        key: 'A',
        text: 'O órgão ou entidade interessada em participar de uma contratação conjunta no Sistema de Registro de Preços deverá adequar seu Estudo Técnico Preliminar e demais documentos de planejamento da contratação em conformidade com os respectivos documentos do órgão gerenciador.',
        explanation:
          'Incorreta. A norma (art. 9º da IN SGD/ME nº 01/2019, com redação dada pela IN nº 31/2021) determina que o órgão interessado em participar de contratação conjunta no SRP deverá **fundamentar a compatibilidade** do seu Estudo Técnico Preliminar e demais documentos de planejamento com o Termo de Referência/Projeto Básico do órgão gerenciador — e não simplesmente "adequar em conformidade com os respectivos documentos".',
      },
      {
        key: 'B',
        text: 'É obrigatória a execução de todas as etapas da fase de Planejamento da Contratação, independentemente do tipo de contratação, exceto nos casos de: inexigibilidade, dispensa de licitação ou licitação dispensada, formação de Ata de Registro de Preços, adesão à Ata de Registro de Preços, contratações com uso de verbas de organismos nacionais ou internacionais ou contratação de empresas públicas de TIC.',
        explanation:
          'Incorreta. Pegadinha clássica de troca de uma única palavra! A regra do art. 9º, § 1º (mantida na IN SGD/ME nº 94/2022) diz **INCLUSIVE** nos casos listados — e **não** "exceto"! (As situações que dispensam etapas específicas são exceções restritas previstas em dispositivo próprio, como contratações emergenciais.)',
      },
      {
        key: 'C',
        text: 'É vedada a contratação de apoio técnico aos processos de gestão, de planejamento e de avaliação da qualidade das soluções de TIC, sendo responsabilidade exclusiva de servidores do órgão ou entidade.',
        explanation:
          'Incorreta. O que é vedado (art. 3º, II) é terceirizar a **gestão** dos processos de TIC e de segurança da informação. Já o **apoio técnico** aos processos de gestão, planejamento e avaliação da qualidade das soluções de TIC **poderá ser objeto de contratação**, desde que sob **supervisão exclusiva** de servidores do órgão ou entidade (art. 3º, parágrafo único — mantido na IN SGD/ME nº 94/2022).',
      },
      {
        key: 'D',
        text: 'O órgão ou entidade interessada em aderir à Ata de Registro de Preços deverá registrar no Estudo Técnico Preliminar o ganho de eficiência, a viabilidade e a economicidade para a administração pública federal da utilização da ata de registro de preços.',
        explanation:
          'Correta! Reprodução literal do dispositivo incluído pela IN SGD/ME nº 31/2021 na IN SGD/ME nº 01/2019 e **plenamente mantido no art. 9º, § 3º, da atual IN SGD/ME nº 94/2022** (conforme art. 86, § 2º, da Lei nº 14.133/2021).',
      },
      {
        key: 'E',
        text: 'As soluções consideradas técnica e funcionalmente inviáveis deverão ser registradas no Estudo Técnico Preliminar de Contratação, juntamente com a realização dos cálculos de custo total de propriedades.',
        explanation:
          'Incorreta. As soluções consideradas inviáveis devem, sim, ser registradas (com justificativa) no ETP, porém **dispensando-se** a realização dos respectivos cálculos de Custo Total de Propriedade (TCO) — e não exigindo esses cálculos (art. 11, mantido na IN SGD/ME nº 94/2022).',
      },
    ],
    correctOption: 'D',
    isAnnulled: false,
    commentary:
      'Quatro armadilhas de ouro que continuam vivíssimas na **IN SGD/ME nº 94/2022**: (1) Planejamento da Contratação é obrigatório **inclusive** (não "exceto") em inexigibilidade, dispensa, ARP e empresa pública de TIC; (2) **apoio técnico** pode ser contratado, desde que sob supervisão exclusiva de servidores; (3) soluções **inviáveis** são registradas no ETP **dispensando-se** o cálculo de TCO; (4) adesão à ARP exige registrar no ETP **ganho de eficiência, viabilidade e economicidade**.',
    legalOrNormativeRef:
      'IN SGD/ME nº 31/2021 e IN SGD/ME nº 01/2019 (substituídas pela IN SGD/ME nº 94/2022, art. 3º, par. único, art. 9º, §§ 1º e 3º, e art. 11).',
    tags: ['IN SGD/ME 31/2021', 'IN SGD/ME 01/2019', 'IN SGD/ME 94/2022', 'ETP', 'Ata de Registro de Preços'],
  },
];
