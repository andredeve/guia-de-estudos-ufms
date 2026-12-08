import type { EditalContentMap } from '../../types/editalContent';

export const ESP_PART1_CONTENT: EditalContentMap = {
  'esp-01-1': {
    itemId: 'esp-01-1',
    readingTimeMinutes: 10,
    keywords: [
      'Entrevistas',
      'Questionários',
      'Etnografia',
      'Observação',
      'Análise documental',
      'Grupos focais',
      'Amostragem',
      'Triangulação',
    ],
    theoryMarkdown: `# Técnicas de Coleta de Dados na Engenharia de Software

A coleta de dados (elicitação empírica) sustenta a descoberta de necessidades, processos reais e restrições antes da construção do software. Em instituições multicâmpus como a UFMS, nenhuma técnica isolada basta: cada método captura uma camada distinta de informação — do explícito (normas e formulários) ao **conhecimento tácito** (rotinas informais que os usuários executam sem conseguir verbalizar).

## Principais Técnicas de Coleta

- **Entrevistas:** interação direta com *stakeholders*.
  - *Estruturada (fechada):* roteiro fixo e perguntas predefinidas; facilita comparação e tabulação, mas limita a exploração de temas emergentes.
  - *Semiestruturada:* combina roteiro-guia com perguntas abertas de aprofundamento; é a mais adotada na prática por equilibrar foco e flexibilidade.
  - *Aberta (não estruturada):* sem roteiro rígido; útil em domínios pouco conhecidos, porém mais custosa para analisar e sujeita a divagações.
- **Questionários (*surveys*):** ideais para coletar dados quantitativos (escala Likert, múltipla escolha) de públicos amplos e dispersos geograficamente, com baixo custo por respondente e opção de anonimato. Sofrem com baixa taxa de retorno, impossibilidade de esclarecimento imediato e risco de viés nas perguntas.
- **Observação e Etnografia:** o analista acompanha o trabalho no ambiente real. A observação pode ser *passiva* (silenciosa, *job shadowing*) ou *ativa* (com perguntas ou protocolo *think-aloud*). A **etnografia** (Sommerville) aprofunda a imersão social para revelar **requisitos sociais e organizacionais** e divergências entre o processo oficial e o real. Cuidado com o **Efeito Hawthorne** (alteração de comportamento ao saber que está sendo observado).
- **Análise documental:** exame de leis, resoluções, regimentos, contratos, manuais de sistemas legados, planilhas e *logs*. Não interrompe os usuários e prepara boas entrevistas, mas pode refletir regras **desatualizadas**.
- **Grupos focais (*focus groups*):** sessão moderada (em geral 6 a 12 participantes) que usa a interação grupal para explorar percepções, dores e prioridades. Exige moderação firme para evitar pensamento de grupo (*groupthink*) e domínio de participantes mais vocais.

## Quadro Comparativo

| Técnica | Tipo de Dado Principal | Principal Vantagem | Principal Limitação |
| --- | --- | --- | --- |
| Entrevista | Qualitativo / aprofundado | Esclarecimento imediato e empatia | Baixa escala; fraca para conhecimento tácito |
| Questionário | Quantitativo / padronizado | Alto alcance geográfico e anonimato | Baixa taxa de retorno; risco de ambiguidade |
| Etnografia / Observação | Comportamental / tácito | Revela o trabalho real e fatores sociais | Alto tempo/custo; não gera inovação disruptiva |
| Análise documental | Normativo / histórico | Não interrompe usuários; boa base inicial | Documentos frequentemente obsoletos |
| Grupo focal | Qualitativo / interativo | Gera insights pelo debate entre pares | Viés hierárquico e *groupthink* |

## Amostragem e Triangulação

Quando não é viável ouvir toda a população (ex.: milhares de discentes e servidores da UFMS), aplica-se **amostragem**:
- **Probabilística** (cada elemento tem chance conhecida e não nula): aleatória simples, sistemática, **estratificada** (assegura proporcionalidade entre estratos como docentes, técnicos e discentes) e por conglomerados.
- **Não probabilística**: conveniência, intencional/julgamento, cotas e bola de neve.

A **triangulação** combina múltiplas fontes, técnicas (ex.: análise documental + entrevistas + observação) ou analistas para cruzar evidências, reduzir vieses individuais e elevar a confiabilidade e a completude dos dados coletados.

> **Atenção de Prova (FAPEC):** Segundo Sommerville, a **etnografia** é excelente para descobrir processos *existentes* e conhecimento tácito, mas **não** é eficaz para inventar funcionalidades totalmente novas ou inovações tecnológicas disruptivas — nesses casos, deve ser combinada com prototipação e oficinas criativas.`,
    review: {
      summaryBullets: [
        '**Entrevista semiestruturada:** equilibra roteiro prévio e aprofundamento livre, sendo o formato mais versátil em elicitação.',
        '**Questionário:** privilegia alcance, baixo custo unitário e anonimato, mas exige perguntas inequívocas e sofre com baixa adesão.',
        '**Etnografia:** revela conhecimento tácito, cooperação informal e requisitos sociais/organizacionais do processo atual.',
        '**Amostragem estratificada:** garante representação proporcional de subgrupos relevantes (ex.: docentes, técnicos e discentes).',
        '**Triangulação:** cruza múltiplas técnicas, fontes ou avaliadores para mitigar vieses e ampliar a validade dos dados.',
      ],
      mindMapMarkdown: `- Coleta de Dados
  - Interação Direta
    - Entrevista (estruturada, semiestruturada, aberta)
    - Grupo focal (6–12 participantes, moderador, risco de groupthink)
  - Alcance em Massa
    - Questionários / Surveys (Likert, múltipla escolha, anônimo)
    - Amostragem
      - Probabilística (aleatória, sistemática, estratificada, conglomerados)
      - Não probabilística (conveniência, intencional, cotas, bola de neve)
  - Imersão e Evidências
    - Observação (passiva vs ativa) e Etnografia (tácito, Efeito Hawthorne)
    - Análise documental (normas, legados, formulários, logs)
  - Validade Metodológica
    - Triangulação (de fontes, de técnicas e de analistas)`,
      examTraps: [
        'Afirmar que entrevistas fechadas/estruturadas são as melhores para explorar um domínio desconhecido (na verdade, prefere-se entrevista aberta ou semiestruturada).',
        'Dizer que a etnografia é a técnica principal para conceber funcionalidades inéditas e inovadoras (ela capta o trabalho existente e o conhecimento tácito).',
        'Confundir análise documental como substituta integral dos usuários — documentos prescrevem o processo formal, mas frequentemente estão desatualizados frente à prática.',
        'Confundir amostragem estratificada (divide em grupos homogêneos e sorteia dentro de *todos* os estratos) com amostragem por conglomerados (sorteia *alguns* grupos inteiros).',
      ],
      checklist: [
        { id: 'esp-01-1-c1', label: 'Sei diferenciar entrevista estruturada, semiestruturada e aberta quanto a roteiro, profundidade e tabulação.' },
        { id: 'esp-01-1-c2', label: 'Consigo explicar o papel da etnografia (Sommerville) e o que é o Efeito Hawthorne na observação.' },
        { id: 'esp-01-1-c3', label: 'Distingo amostragem probabilística (estratificada vs conglomerados) de não probabilística.' },
        { id: 'esp-01-1-c4', label: 'Sei justificar o uso de triangulação na coleta de dados em projetos com múltiplos públicos.' },
      ],
      flashcards: [
        {
          id: 'esp-01-1-f1',
          front: 'Qual técnica é mais indicada para captar conhecimento tácito e atalhos informais não descritos nos manuais?',
          back: 'Observação in loco / Etnografia, pois acompanha o usuário executando a tarefa real em seu contexto social e organizacional.',
        },
        {
          id: 'esp-01-1-f2',
          front: 'O que é o Efeito Hawthorne na coleta de dados?',
          back: 'É a tendência de os participantes modificarem seu comportamento habitual pelo simples fato de saberem que estão sendo observados.',
        },
        {
          id: 'esp-01-1-f3',
          front: 'Qual a principal diferença entre amostragem estratificada e amostragem por conglomerados?',
          back: 'Na estratificada, todos os estratos (subgrupos) são amostrados proporcionalmente; na por conglomerados, sorteiam-se alguns grupos/unidades inteiras para coleta.',
        },
        {
          id: 'esp-01-1-f4',
          front: 'Para que serve a triangulação na elicitação de requisitos?',
          back: 'Combinar múltiplas técnicas, fontes de dados ou analistas para validar achados de forma cruzada, reduzir vieses e aumentar completude e confiabilidade.',
        },
      ],
    },
    questions: [
      {
        id: 'esp-01-1-q1',
        difficulty: 'easy',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'A equipe de TI da UFMS precisa levantar o nível de satisfação e as dificuldades mais frequentes no portal acadêmico junto a cerca de 22.000 estudantes distribuídos em diversos câmpus do estado, dispondo de prazo curto e orçamento restrito. Considerando custo por respondente, alcance geográfico e padronização das respostas, a técnica de coleta de dados mais adequada é:',
        options: [
          {
            key: 'A',
            text: 'Entrevista aberta individual com todos os estudantes.',
            explanation: 'Incorreta. Entrevistas abertas com 22.000 pessoas são inviáveis em prazo e custo e produzem dados não padronizados de análise lenta.',
          },
          {
            key: 'B',
            text: 'Etnografia de imersão prolongada em cada residência estudantil.',
            explanation: 'Incorreta. A etnografia tem alto custo e foco qualitativo em profundidade com poucos participantes, não sendo voltada a levantamentos massivos.',
          },
          {
            key: 'C',
            text: 'Questionário estruturado eletrônico (survey) aplicado com apoio de amostragem.',
            explanation: 'Correta! Questionários oferecem amplo alcance geográfico, baixo custo unitário, anonimato e facilidade de tabulação quantitativa, sobretudo quando aliados à amostragem.',
          },
          {
            key: 'D',
            text: 'Análise exclusiva do código-fonte do sistema legado.',
            explanation: 'Incorreta. O código-fonte não mede percepção de satisfação nem dificuldades subjetivas relatadas pelos estudantes.',
          },
          {
            key: 'E',
            text: 'Grupo focal único reunindo simultaneamente representantes de todos os cursos em plenária.',
            explanation: 'Incorreta. Grupos focais funcionam bem com cerca de 6 a 12 participantes; uma plenária massiva inviabiliza a moderação e a coleta padronizada.',
          },
        ],
        correct_option: 'C',
        general_commentary:
          'Sempre associe público grande + dispersão geográfica + baixo custo + dados quantitativos a questionários (surveys). Lembre-se, contudo, de suas fragilidades: baixa taxa de retorno e risco de perguntas ambíguas.',
        legal_or_normative_ref: 'BABOK Guide v3 (Cap. 10 — Técnicas: Survey/Questionnaire); Wiegers & Beatty — Software Requirements, 3ª ed.',
        tags: ['Coleta de dados', 'Questionário', 'Survey', 'Amostragem'],
      },
      {
        id: 'esp-01-1-q2',
        difficulty: 'medium',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Durante o redesenho do sistema de protocolo de uma universidade federal, os analistas leram o manual oficial e entrevistaram a chefia, mas notaram que os servidores da ponta continuavam utilizando planilhas paralelas e combinações informais para priorizar processos urgentes que não conseguiam explicar claramente em entrevista. Com base em Sommerville, a técnica mais eficaz para revelar esses requisitos implícitos e sua principal limitação são, respectivamente:',
        options: [
          {
            key: 'A',
            text: 'Etnografia (observação no ambiente real); pouca adequação para descobrir funcionalidades totalmente novas que não existem no processo atual.',
            explanation: 'Correta! Segundo Sommerville, a etnografia captura conhecimento tácito, cooperação real e requisitos sociais/organizacionais, porém se baseia na observação do trabalho existente, não sendo ideal para inventar recursos inovadores.',
          },
          {
            key: 'B',
            text: 'Análise documental; incapacidade de ser executada sem interromper a rotina operacional dos servidores.',
            explanation: 'Incorreta. A análise documental justamente não interrompe os usuários e falha ao revelar rotinas informais ausentes dos manuais.',
          },
          {
            key: 'C',
            text: 'Entrevista fechada; impossibilidade de comparar respostas entre diferentes entrevistados.',
            explanation: 'Incorreta. Entrevistas fechadas facilitam a comparação entre respondentes, mas são ineficazes para captar conhecimento tácito não verbalizado.',
          },
          {
            key: 'D',
            text: 'Grupo focal com a chefia; eliminação completa do risco de pensamento de grupo (groupthink).',
            explanation: 'Incorreta. Grupos focais sofrem com groupthink e, especialmente com chefia presente, podem inibir o relato de práticas informais dos servidores.',
          },
          {
            key: 'E',
            text: 'Questionário anônimo com escala Likert; impossibilidade de aplicação a mais de 15 respondentes.',
            explanation: 'Incorreta. Questionários escalam facilmente para grandes públicos, mas não revelam em profundidade rotinas tácitas desconhecidas de antemão pelo elaborador.',
          },
        ],
        correct_option: 'A',
        general_commentary:
          'Questão clássica de Sommerville: etnografia revela (1) como as pessoas *realmente* trabalham (não como o manual diz) e (2) requisitos derivados de cooperação e cultura organizacional, mas não substitui técnicas voltadas à inovação.',
        legal_or_normative_ref: 'Sommerville — Engenharia de Software, 10ª ed. (Cap. 4 — Engenharia de Requisitos / Etnografia).',
        tags: ['Etnografia', 'Conhecimento tácito', 'Sommerville', 'Observação'],
      },
      {
        id: 'esp-01-1-q3',
        difficulty: 'hard',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Um analista de TI planeja coletar requisitos para um novo portal de serviços institucionais que atende 15.000 discentes, 1.500 docentes e 1.800 técnicos administrativos. Para garantir que cada categoria seja representada proporcionalmente na pesquisa quantitativa e, ao mesmo tempo, reduzir vieses decorrentes do uso de um único instrumento de coleta, o analista deve combinar, respectivamente:',
        options: [
          {
            key: 'A',
            text: 'Amostragem por conveniência e validação exclusiva por entrevista estruturada.',
            explanation: 'Incorreta. Amostragem por conveniência é não probabilística e não garante proporcionalidade estatística; usar uma única técnica não elimina vieses.',
          },
          {
            key: 'B',
            text: 'Amostragem por conglomerados e protocolo de observação passiva isolada.',
            explanation: 'Incorreta. Na amostragem por conglomerados sorteiam-se grupos inteiros (ex.: alguns câmpus ou turmas), não garantindo por si só proporcionalidade de todas as categorias; além disso, observação isolada não reduz viés de método único.',
          },
          {
            key: 'C',
            text: 'Amostragem bola de neve e análise documental restrita a normas vigentes.',
            explanation: 'Incorreta. Bola de neve é não probabilística (indicação em cadeia, usada para populações de difícil acesso) e análise documental isolada não promove cruzamento metodológico.',
          },
          {
            key: 'D',
            text: 'Amostragem aleatória simples sem estratos e entrevista não estruturada com a alta gestão.',
            explanation: 'Incorreta. Na aleatória simples pura, subgrupos minoritários (docentes e técnicos) podem ficar sub-representados por acaso, e ouvir apenas a alta gestão introduz viés de fonte.',
          },
          {
            key: 'E',
            text: 'Amostragem probabilística estratificada proporcional e triangulação de técnicas e fontes.',
            explanation: 'Correta! A amostragem estratificada proporcional divide a população em estratos (discentes, docentes e técnicos) e sorteia proporcionalmente de todos eles; a triangulação cruza múltiplas técnicas e fontes para reduzir vieses e aumentar a confiabilidade.',
          },
        ],
        correct_option: 'E',
        general_commentary:
          'Quando o enunciado mencionar garantia de proporcionalidade entre categorias distintas de uma população, marque amostragem estratificada; quando mencionar redução de vieses pelo cruzamento de métodos/fontes, marque triangulação.',
        legal_or_normative_ref: 'Gil — Métodos e Técnicas de Pesquisa Social; BABOK Guide v3; Easterbrook et al. (Empirical Software Engineering).',
        tags: ['Amostragem estratificada', 'Triangulação', 'Pesquisa empírica', 'Elicitação'],
      },
    ],
  },

  'esp-01-2': {
    itemId: 'esp-01-2',
    readingTimeMinutes: 10,
    keywords: [
      'Brainstorming',
      'JAD',
      'Workshop de requisitos',
      'Técnica Delphi',
      'Facilitador',
      'Pauta e ata',
      'Parking lot',
      'Escopo',
    ],
    theoryMarkdown: `# Técnicas de Reunião e Facilitação Colaborativa

Reuniões colaborativas aceleram o entendimento compartilhado, reduzem ciclos de retrabalho e resolvem conflitos entre áreas distintas (como pró-reitorias, coordenações de curso e equipe de TI). Contudo, sem técnica e mediação adequadas, degeneram em perda de tempo, imposição hierárquica e decisões ambíguas.

## Principais Técnicas de Reunião e Consenso

- ***Brainstorming* (Tempestade de Ideias — Osborn):** busca gerar grande volume de ideias em curto prazo, operando em **duas fases rigidamente separadas**:
  1. *Fase divergente (geração):* foco em **quantidade**, **suspensão total de críticas**, estímulo a ideias ousadas e combinação de ideias alheias (*hitchhiking*).
  2. *Fase convergente (avaliação):* agrupamento, refinamento, descarte de duplicatas e priorização (ex.: votação por pontos / *dot voting*).
  - Variante: ***brainwriting* (ex.: 6-3-5)** — geração escrita silenciosa que reduz inibição de participantes tímidos e efeito de autoridade.
- **JAD (*Joint Application Design*):** técnica estruturada criada na IBM (fim dos anos 1970) baseada em sessões intensivas (geralmente de 2 a 5 dias, preferencialmente fora do ambiente rotineiro) reunindo negócio e TI para definir escopo e requisitos com decisões rápidas. Papéis clássicos:
  - *Facilitador (mediador):* **neutro**, conduz a agenda, controla o tempo e media conflitos — **não** impõe requisitos.
  - *Escriba (relator):* registra requisitos, modelos, decisões e pendências em tempo real.
  - *Patrocinador executivo:* garante alinhamento estratégico, recursos e decisão final em impasses.
  - *Usuários/especialistas e equipe de TI:* fornecem regras de negócio e avaliam viabilidade técnica.
- **Workshops de requisitos:** oficinas estruturadas e mais flexíveis (BABOK v3) com objetivo delimitado e entregável concreto ao final (mapa de processos, *backlog* priorizado, matriz de decisões). O JAD pode ser entendido como uma forma clássica e altamente formalizada de workshop.
- **Técnica Delphi:** busca **consenso entre especialistas** por meio de **rodadas iterativas de questionários com anonimato** e *feedback* estatístico controlado entre rodadas, **sem encontro presencial direto**. Neutraliza pressão hierárquica, carisma pessoal e *groupthink*. *(Na variante **Wideband Delphi**, de Boehm, há discussão moderada em grupo entre rodadas, mantendo as estimativas individuais anônimas.)*

## Quadro Comparativo

| Técnica | Presença Simultânea? | Anonimato? | Foco Principal |
| --- | --- | --- | --- |
| *Brainstorming* | Sim | Não (exceto *brainwriting*) | Criatividade e volume inicial de ideias |
| JAD | Sim (intensivo) | Não | Consenso acelerado de escopo/requisitos negócio + TI |
| Workshop de requisitos | Sim (focado) | Não | Produção colaborativa de artefatos específicos |
| Delphi clássica | **Não** (assíncrona) | **Sim** | Consenso técnico entre especialistas sem viés social |

## Pauta, Ata, Mediação e Definição de Escopo

- **Pauta (agenda):** distribuída **antes** da reunião com objetivo, tópicos, *timebox* (tempo por item), participantes, responsáveis e leitura prévia.
- **Ata:** registro **objetivo** (não é transcrição literal!) contendo data, presentes/ausentes, **decisões tomadas**, **encaminhamentos** (*o quê, quem e prazo*) e pendências.
- **Mediação e *Parking Lot*:** o facilitador mantém o foco na pauta, equilibra a participação e estaciona assuntos relevantes porém fora do tópico atual em um ***parking lot*** ("estacionamento") para tratamento posterior.
- **Escopo e critérios de decisão:** formalizar explicitamente o que está **dentro** e **fora** do escopo (*in-scope* vs *out-of-scope*), definindo previamente a regra decisória (consenso, maioria, voto ponderado ou deliberação do patrocinador).

> **Atenção de Prova (FAPEC):** Não confunda **criticar ideias durante o *brainstorming*** (proibido na fase divergente!) nem atribuir ao **facilitador do JAD** o papel de aprovar requisitos ou decidir o escopo sozinho (ele deve permanecer neutro; quem decide escopo/negócio são os *stakeholders* e o patrocinador).`,
    review: {
      summaryBullets: [
        '**Brainstorming:** separa geração divergente (sem críticas, foco em quantidade) de avaliação convergente (filtro e priorização).',
        '**JAD:** sessões colaborativas intensivas e estruturadas com papéis claros — facilitador neutro, escriba, patrocinador, usuários e TI.',
        '**Delphi clássica:** rodadas iterativas de questionários **anônimos**, com feedback controlado e sem confronto presencial.',
        '**Pauta vs Ata:** a pauta antecede e organiza (*timebox*); a ata sucede e registra decisões, responsáveis e prazos (sem transcrição literal).',
        '**Parking lot:** recurso de mediação para anotar temas relevantes fora de pauta sem sequestrar o foco da reunião.',
      ],
      mindMapMarkdown: `- Técnicas de Reunião
  - Geração e Consenso
    - Brainstorming (divergência sem crítica -> convergência)
    - Brainwriting (6-3-5, escrito, reduz timidez)
    - Delphi (anônimo, rodadas, feedback controlado, especialistas)
    - Wideband Delphi (inclui discussão + voto individual anônimo)
  - Oficinas Estruturadas
    - JAD (Joint Application Design)
      - Facilitador neutro
      - Escriba / relator
      - Patrocinador executivo
      - Usuários e TI
    - Workshops de requisitos (foco e entregável claro)
  - Governança da Reunião
    - Pauta prévia (objetivos + timebox)
    - Mediação (equilíbrio de fala + parking lot)
    - Ata objetiva (decisões + plano de ação + prazos)
    - Fronteira de escopo (in-scope vs out-of-scope)`,
      examTraps: [
        'Afirmar que no brainstorming as ideias devem ser criticadas e filtradas imediatamente à medida que surgem (isso bloqueia a criatividade; a avaliação ocorre apenas na segunda fase).',
        'Dizer que a técnica Delphi exige debate presencial acalorado com identificação pública dos autores das opiniões (é exatamente o oposto: anonimato e rodadas controladas).',
        'Atribuir ao facilitador de uma sessão JAD a função de tomar decisões técnicas/de negócio ou redigir a ata simultaneamente como papel principal (redigir é do escriba; decidir é do patrocinador/negócio).',
        'Definir a ata de reunião como transcrição integral palavra por palavra de todas as falas (ata eficaz é objetiva: decisões, ações, responsáveis e prazos).',
      ],
      checklist: [
        { id: 'esp-01-2-c1', label: 'Sei separar as regras da fase divergente e da fase convergente do brainstorming.' },
        { id: 'esp-01-2-c2', label: 'Identifico os papéis do JAD (facilitador, escriba, patrocinador, usuários, TI) e suas fronteiras.' },
        { id: 'esp-01-2-c3', label: 'Diferencio a técnica Delphi clássica da Wideband Delphi e explico por que ela reduz groupthink.' },
        { id: 'esp-01-2-c4', label: 'Sei os elementos obrigatórios de uma pauta, de uma ata eficaz e a utilidade do parking lot.' },
      ],
      flashcards: [
        {
          id: 'esp-01-2-f1',
          front: 'Quais são os dois papéis de suporte essenciais em uma sessão JAD além dos usuários, TI e patrocinador?',
          back: 'O Facilitador (neutro, conduz o processo, tempo e conflitos) e o Escriba/Relator (documenta requisitos, modelos, decisões e pendências).',
        },
        {
          id: 'esp-01-2-f2',
          front: 'Por que a técnica Delphi utiliza anonimato entre os especialistas?',
          back: 'Para evitar viés de autoridade, efeito manada, pressão social e domínio de opiniões por participantes mais carismáticos ou hierarquicamente superiores.',
        },
        {
          id: 'esp-01-2-f3',
          front: 'Para que serve o "parking lot" (estacionamento) durante um workshop de requisitos?',
          back: 'Para registrar visivelmente assuntos relevantes que fogem à pauta ou ao timebox atual, preservando o foco da reunião sem descartar os temas.',
        },
        {
          id: 'esp-01-2-f4',
          front: 'Qual o princípio do método Brainwriting 6-3-5?',
          back: '6 participantes escrevem 3 ideias em rodadas de 5 minutos, passando a folha adiante para evoluir as ideias alheias silenciosamente, mitigando inibição e interrupções.',
        },
      ],
    },
    questions: [
      {
        id: 'esp-01-2-q1',
        difficulty: 'easy',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Durante uma sessão de brainstorming conduzida para propor melhorias no aplicativo móvel institucional da UFMS, um gestor começa a reprovar em voz alta as primeiras sugestões dos servidores, alegando inviabilidade orçamentária imediata. À luz das boas práticas dessa técnica, a postura correta do facilitador é:',
        options: [
          {
            key: 'A',
            text: 'Apoiar a crítica imediata, pois o brainstorming prioriza poucas ideias já validadas financeiramente desde o primeiro minuto.',
            explanation: 'Incorreta. A fase inicial do brainstorming prioriza quantidade e liberdade criativa, não validação orçamentária imediata.',
          },
          {
            key: 'B',
            text: 'Lembrar o grupo de suspender julgamentos na fase de geração de ideias e reservar a análise de viabilidade para a fase posterior de avaliação.',
            explanation: 'Correta! O brainstorming separa a etapa divergente (geração livre sem críticas, foco em volume e combinação de ideias) da etapa convergente (filtragem, avaliação e priorização).',
          },
          {
            key: 'C',
            text: 'Encerrar a sessão e substituir a técnica por análise de código-fonte do aplicativo.',
            explanation: 'Incorreta. Não há razão para encerrar a oficina; basta restabelecer as regras básicas de facilitação da técnica.',
          },
          {
            key: 'D',
            text: 'Permitir que apenas o gestor de maior cargo apresente ideias válidas para economizar tempo.',
            explanation: 'Incorreta. Restringir a fala à maior autoridade destrói a diversidade criativa e caracteriza viés hierárquico.',
          },
          {
            key: 'E',
            text: 'Exigir que cada ideia seja acompanhada de um diagrama de classes UML completo antes de ser anotada.',
            explanation: 'Incorreta. Exigir detalhamento técnico formal na fase divergente inibe o fluxo rápido de sugestões.',
          },
        ],
        correct_option: 'B',
        general_commentary:
          'A regra de ouro do brainstorming (Alex Osborn) é adiar o julgamento: primeiro divergir em quantidade e associações livres; depois convergir avaliando viabilidade e prioridade.',
        legal_or_normative_ref: 'BABOK Guide v3 (Cap. 10 — Brainstorming); Osborn — Applied Imagination.',
        tags: ['Brainstorming', 'Facilitação', 'Divergência', 'Reuniões'],
      },
      {
        id: 'esp-01-2-q2',
        difficulty: 'medium',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Sobre a técnica JAD (Joint Application Design) aplicada à definição de escopo e requisitos de sistemas de informação, assinale a alternativa CORRETA:',
        options: [
          {
            key: 'A',
            text: 'Deve reunir exclusivamente analistas e programadores, mantendo os usuários finais afastados para evitar mudanças de escopo.',
            explanation: 'Incorreta. A essência do JAD é justamente a participação conjunta e colaborativa de usuários finais, gestores/negócio e equipe de TI.',
          },
          {
            key: 'B',
            text: 'Opera por meio de questionários assíncronos e anônimos, dispensando reuniões síncronas entre os envolvidos.',
            explanation: 'Incorreta. Essa é a característica da técnica Delphi clássica, não do JAD.',
          },
          {
            key: 'C',
            text: 'Dispensa o envio prévio de pauta e o registro formal de decisões, privilegiando conversas informais sem documentação.',
            explanation: 'Incorreta. O JAD é uma técnica altamente estruturada, com preparação, pauta definida, timebox e documentação formal conduzida pelo escriba.',
          },
          {
            key: 'D',
            text: 'Emprega sessões estruturadas e intensivas conduzidas por um facilitador neutro, com apoio de um escriba para registro e respaldo de um patrocinador executivo.',
            explanation: 'Correta! O JAD organiza workshops estruturados reunindo negócio e TI, sustentados por facilitador imparcial, escriba/relator e patrocinador com autoridade decisória.',
          },
          {
            key: 'E',
            text: 'Transfere ao facilitador a prerrogativa exclusiva de aprovar os requisitos de negócio e descartar demandas dos usuários.',
            explanation: 'Incorreta. O facilitador conduz o processo e media conflitos com neutralidade; não é o dono dos requisitos nem substitui o patrocinador/negócio.',
          },
        ],
        correct_option: 'D',
        general_commentary:
          'Em provas sobre JAD, revise os três pilares: (1) participação conjunta negócio + TI em sessões estruturadas, (2) neutralidade do facilitador e (3) registro formal pelo escriba com apoio do patrocinador executivo.',
        legal_or_normative_ref: 'Wood & Silver — Joint Application Development; BABOK Guide v3 (Workshops); Pressman & Maxim — Engenharia de Software.',
        tags: ['JAD', 'Workshop', 'Facilitador', 'Escriba'],
      },
      {
        id: 'esp-01-2-q3',
        difficulty: 'hard',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Um comitê de especialistas em segurança da informação e governança de TI de diferentes universidades federais precisa chegar a um consenso sobre requisitos críticos de privacidade e critérios de priorização de um sistema nacional. Sabe-se que há forte disparidade hierárquica entre os participantes e histórico de intimidação em debates presenciais. Qual técnica mitiga diretamente esse problema e qual é sua dinâmica correta?',
        options: [
          {
            key: 'A',
            text: 'Técnica Delphi: múltiplas rodadas de consulta anônima aos especialistas, com retorno estatístico/sintético controlado das respostas entre as rodadas até a convergência.',
            explanation: 'Correta! A técnica Delphi clássica preserva o anonimato, evita confronto direto e fornece feedback controlado entre rodadas iterativas, neutralizando pressão hierárquica e groupthink.',
          },
          {
            key: 'B',
            text: 'Brainstorming aberto em plenária: identificação nominal de cada sugestão seguida de defesa oral obrigatória diante dos diretores.',
            explanation: 'Incorreta. Exposição nominal e defesa oral frente a superiores acentuam o viés de autoridade e inibem opiniões divergentes.',
          },
          {
            key: 'C',
            text: 'JAD sem facilitador: debate presencial livre durante cinco dias, no qual a posição mais vocal prevalece automaticamente.',
            explanation: 'Incorreta. JAD exige facilitador neutro e, ainda assim, envolve interação presencial não anônima, menos indicada quando o risco central é intimidação hierárquica.',
          },
          {
            key: 'D',
            text: 'Grupo focal heterogêneo: reunião presencial gravada em vídeo com chefes e subordinados na mesma mesa para forçar alinhamento rápido.',
            explanation: 'Incorreta. Misturar chefes e subordinados em grupo focal presencial agrava a autocensura e compromete a sinceridade das respostas.',
          },
          {
            key: 'E',
            text: 'Parking lot decisório: encerramento imediato da pauta e transferência da escolha ao escriba responsável pela ata.',
            explanation: 'Incorreta. Parking lot serve apenas para estacionar temas fora de pauta, e o escriba apenas registra a reunião, sem poder decisório.',
          },
        ],
        correct_option: 'A',
        general_commentary:
          'Palavras-chave que apontam imediatamente para Delphi: "consenso de especialistas", "anonimato", "rodadas iterativas", "feedback controlado" e "mitigação de hierarquia/efeito manada".',
        legal_or_normative_ref: 'PMI — PMBOK Guide; BABOK Guide v3; Linstone & Turoff — The Delphi Method.',
        tags: ['Técnica Delphi', 'Consenso', 'Anonimato', 'Groupthink'],
      },
    ],
  },

  'esp-01-3': {
    itemId: 'esp-01-3',
    readingTimeMinutes: 11,
    keywords: [
      'Engenharia de Requisitos',
      'Estudo de viabilidade',
      'Ciclo iterativo',
      'Sommerville',
      'Pressman',
      'Scope creep',
      'Volatilidade',
      'Curva de Boehm',
    ],
    theoryMarkdown: `# Engenharia de Requisitos: Fundamentos e Ciclo de Vida

A **Engenharia de Requisitos (ER)** é a disciplina da Engenharia de Software responsável por estabelecer, de forma sistemática e iterativa, **o que** o sistema deve fazer e sob quais restrições deve operar, construindo a ponte entre as necessidades dos *stakeholders* e o projeto técnico. Diferentemente do desenho detalhado ("como"), a ER concentra-se no **espaço do problema**.

## Por que a ER é Crítica? (Curva de Boehm)

Segundo a clássica relação de custo de **Barry Boehm**, defeitos introduzidos na fase de requisitos aumentam exponencialmente o custo de correção quando descobertos tardiamente: um erro corrigido durante a elicitação pode custar **1×**, na codificação cerca de **5× a 10×**, em testes **20×** e em produção até **50× a 100×** mais. Em contratações públicas de TI (como na UFMS), falhas de ER refletem-se diretamente em aditivos, retrabalho e sistemas rejeitados pelos usuários.

## O Ciclo de Vida da ER: Sommerville vs. Pressman

Na visão de **Sommerville**, o processo de ER **não é estritamente sequencial**, mas **iterativo e intercalado** (frequentemente representado em **espiral**), pois elicitação, análise, especificação e validação retroalimentam-se continuamente, enquanto o gerenciamento ocorre de forma transversal.

| Autor | Etapas / Atividades do Processo de ER | Destaque de Prova |
| --- | --- | --- |
| **Sommerville** (9ª/10ª ed.) | 1. Estudo de viabilidade (entrada)<br>2. Elicitação e análise<br>3. Especificação<br>4. Validação<br>5. Gerenciamento (contínuo) | Modelo em **espiral**: atividades intercaladas em ciclos incrementais |
| **Pressman & Maxim** | 1. Concepção (*inception*)<br>2. Levantamento (*elicitation*)<br>3. Elaboração (*elaboration*)<br>4. Negociação (*negotiation*)<br>5. Especificação (*specification*)<br>6. Validação (*validation*)<br>7. Gestão (*management*) | Explicita **concepção**, **elaboração** (modelagem) e **negociação** (*ganha-ganha*) |

### Dimensões do Estudo de Viabilidade

Antes de investir na especificação completa, avalia-se se o projeto merece prosseguir:
- **Técnica:** a tecnologia disponível suporta o problema?
- **Econômica/Financeira:** benefícios justificam custos (TCO, ROI, orçamento)?
- **Operacional/Organizacional:** o sistema se encaixa na cultura, processos e objetivos institucionais?
- **Legal e de Cronograma:** atende à legislação (ex.: LGPD, normas federais) e ao prazo exigido?

## Problemas Clássicos de Requisitos (Christel & Kang / Pressman)

1. **Problemas de escopo:** fronteira do sistema mal definida ou inserção prematura de detalhes técnicos desnecessários.
2. **Problemas de entendimento:** *stakeholders* não têm clareza do que precisam (**IKIWISI** — *"só saberei quando vir"*), vocabulários distintos entre negócio e TI, omissões de conhecimento tácito, ambiguidades e conflitos entre áreas.
3. **Problemas de volatilidade:** requisitos evoluem por mudanças legais, políticas, tecnológicas e pelo próprio aprendizado durante o projeto.

Fenômenos recorrentes associados: ***scope creep*** (expansão gradual e descontrolada do escopo sem controle de mudanças) e ***gold plating*** (equipe adiciona recursos extras não solicitados pelo cliente, elevando custo e risco).

> **Atenção de Prova (FAPEC):** As atividades da Engenharia de Requisitos **não** ocorrem uma única vez em cascata rígida. Em Sommerville, elicitação, especificação e validação formam voltas iterativas em espiral, e **Pressman** lista **7 tarefas** (incluindo *negociação*, que busca acordo *ganha-ganha* diante de conflitos e restrições).`,
    review: {
      summaryBullets: [
        '**Foco da ER:** define *o quê* construir (espaço do problema) e sob quais restrições, antes de detalhar *como* implementar.',
        '**Curva de Boehm:** corrigir um defeito de requisito em produção custa dezenas de vezes mais do que corrigi-lo na fase de requisitos.',
        '**Sommerville:** processo iterativo/espiral com estudo de viabilidade, elicitação/análise, especificação, validação e gerenciamento.',
        '**Pressman:** detalha 7 tarefas — concepção, levantamento, elaboração, negociação, especificação, validação e gestão.',
        '**Três grandes problemas (Christel & Kang):** escopo, entendimento e volatilidade (além de *scope creep* e *gold plating*).',
      ],
      mindMapMarkdown: `- Fundamentos de ER
  - Importância
    - Espaço do problema ("o quê")
    - Curva de Boehm (custo exponencial de erros tardios)
  - Ciclo de Vida (Iterativo / Espiral)
    - Estudo de Viabilidade (técnica, econômica, operacional, legal, prazo)
    - Elicitação e Análise (descoberta, classificação, priorização/negociação)
    - Especificação (documentação estruturada)
    - Validação (aderência à necessidade real)
    - Gerenciamento (transversal / controle de mudanças)
  - Pressman (7 atividades)
    - Concepção -> Levantamento -> Elaboração -> Negociação -> Especificação -> Validação -> Gestão
  - Problemas Clássicos
    - Escopo (fronteira vaga, scope creep, gold plating)
    - Entendimento (jargão, conflito, tácito, IKIWISI)
    - Volatilidade (leis, gestão, aprendizado)`,
      examTraps: [
        'Tratar o processo de ER de Sommerville como estritamente linear/sequencial (na realidade, suas atividades são intercaladas e iterativas em espiral).',
        'Confundir *scope creep* (aumento descontrolado de escopo por solicitações sem controle formal) com *gold plating* (inserção voluntária pela equipe de funções *não* solicitadas pelo cliente).',
        'Achar que o estudo de viabilidade analisa apenas viabilidade técnica ou financeira — ele abrange também aspectos operacionais/organizacionais, legais e de prazo.',
        'Confundir a fase de Negociação de Pressman com imposição unilateral: o objetivo é solução *ganha-ganha* (priorizar, conciliar conflitos e balancear custo/prazo/risco).',
      ],
      checklist: [
        { id: 'esp-01-3-c1', label: 'Sei listar e explicar as atividades da ER em Sommerville e compará-las às 7 tarefas de Pressman.' },
        { id: 'esp-01-3-c2', label: 'Consigo descrever as dimensões do estudo de viabilidade (técnica, econômica, operacional, legal, prazo).' },
        { id: 'esp-01-3-c3', label: 'Explico os 3 grupos de problemas de elicitação (escopo, entendimento e volatilidade).' },
        { id: 'esp-01-3-c4', label: 'Diferencio com segurança scope creep, gold plating e fenômeno IKIWISI.' },
      ],
      flashcards: [
        {
          id: 'esp-01-3-f1',
          front: 'Quais são as 7 tarefas da Engenharia de Requisitos segundo Pressman & Maxim?',
          back: 'Concepção, Levantamento (Elicitação), Elaboração, Negociação, Especificação, Validação e Gestão de Requisitos.',
        },
        {
          id: 'esp-01-3-f2',
          front: 'Qual a diferença entre scope creep e gold plating?',
          back: 'Scope creep é a expansão descontrolada do escopo por novas demandas aceitas sem controle formal; gold plating é quando a própria equipe adiciona funcionalidades extras não solicitadas pelo cliente.',
        },
        {
          id: 'esp-01-3-f3',
          front: 'O que demonstra a curva de custo de correção de defeitos de Barry Boehm?',
          back: 'Que o custo de corrigir um erro cresce exponencialmente quanto mais tarde ele é detectado no ciclo de vida — defeitos de requisitos descobertos em produção são drasticamente mais caros.',
        },
        {
          id: 'esp-01-3-f4',
          front: 'Por que Sommerville representa o processo de ER como uma espiral?',
          back: 'Porque elicitação, análise, especificação e validação são atividades iterativas e intercaladas que evoluem em ciclos sucessivos de detalhamento até a maturidade dos requisitos.',
        },
      ],
    },
    questions: [
      {
        id: 'esp-01-3-q1',
        difficulty: 'easy',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Antes de iniciar a especificação detalhada de um novo sistema de gestão de estágios na UFMS, a diretoria de TI realiza uma breve análise para responder se o projeto alinha-se aos objetivos institucionais, se pode ser implementado com a tecnologia e equipe disponíveis, se respeita o orçamento previsto e se cumpre a legislação vigente. Essa atividade inicial do ciclo de Engenharia de Requisitos denomina-se:',
        options: [
          {
            key: 'A',
            text: 'Teste de regressão.',
            explanation: 'Incorreta. Teste de regressão verifica se alterações no software já construído não quebraram funcionalidades existentes.',
          },
          {
            key: 'B',
            text: 'Refatoração arquitetural.',
            explanation: 'Incorreta. Refatoração reorganiza a estrutura interna de código existente sem alterar seu comportamento externo.',
          },
          {
            key: 'C',
            text: 'Homologação em produção.',
            explanation: 'Incorreta. Homologação ocorre após a construção do software, para aceite pelos usuários.',
          },
          {
            key: 'D',
            text: 'Análise estática de código.',
            explanation: 'Incorreta. Análise estática inspeciona código-fonte já implementado, sem relação com a avaliação inicial de conveniência do projeto.',
          },
          {
            key: 'E',
            text: 'Estudo de viabilidade.',
            explanation: 'Correta! O estudo de viabilidade avalia rapidamente aspectos organizacionais/operacionais, técnicos, econômicos, legais e de prazo para decidir se vale a pena prosseguir com o desenvolvimento.',
          },
        ],
        correct_option: 'E',
        general_commentary:
          'O estudo de viabilidade funciona como filtro estratégico inicial ("vale a pena fazer?"). Na Administração Pública federal, dialoga diretamente com o Estudo Técnico Preliminar (ETP).',
        legal_or_normative_ref: 'Sommerville — Engenharia de Software, 9ª/10ª ed. (Cap. 4 — Processos de Engenharia de Requisitos).',
        tags: ['Estudo de viabilidade', 'Ciclo de ER', 'Sommerville'],
      },
      {
        id: 'esp-01-3-q2',
        difficulty: 'medium',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'No desenvolvimento de um módulo de bolsas acadêmicas, um desenvolvedor decidiu, por conta própria e sem pedido da pró-reitoria, implementar um painel animado em 3D com recomendações automáticas, consumindo duas semanas extras. Em paralelo, em outro módulo, o gerente aceitou verbalmente cinco novas demandas do cliente durante o projeto sem reavaliar prazo, custo ou submeter ao controle de mudanças. Esses dois problemas correspondem, respectivamente, a:',
        options: [
          {
            key: 'A',
            text: 'Scope creep e validação contínua.',
            explanation: 'Incorreta. A primeira situação é gold plating (não scope creep), e a segunda não é validação contínua, mas perda de controle do escopo.',
          },
          {
            key: 'B',
            text: 'Efeito Hawthorne e triangulação.',
            explanation: 'Incorreta. Efeito Hawthorne e triangulação são conceitos de coleta empírica de dados, não de desvio de escopo.',
          },
          {
            key: 'C',
            text: 'Gold plating e scope creep.',
            explanation: 'Correta! Gold plating ("banho de ouro") ocorre quando a equipe inclui recursos extras não solicitados pelo cliente; scope creep é a expansão descontrolada do escopo por novas demandas aceitas sem gestão formal de mudanças.',
          },
          {
            key: 'D',
            text: 'Estudo de viabilidade e negociação ganha-ganha.',
            explanation: 'Incorreta. Ambas as práticas descritas são antipadrões que geram risco e atraso, o oposto de negociação estruturada.',
          },
          {
            key: 'E',
            text: 'Volatilidade legal e concepção iterativa.',
            explanation: 'Incorreta. Nenhuma das duas situações decorreu de alteração legislativa nem de concepção planejada.',
          },
        ],
        correct_option: 'C',
        general_commentary:
          'Dica de memorização: Gold Plating = "presente" não pedido dado pela equipe técnica; Scope Creep = escopo "rastejando" e crescendo por pedidos do cliente aceitos sem controle formal.',
        legal_or_normative_ref: 'Pressman & Maxim — Engenharia de Software, 8ª/9ª ed.; PMI — PMBOK Guide; Wiegers & Beatty — Software Requirements.',
        tags: ['Gold plating', 'Scope creep', 'Problemas de requisitos', 'Escopo'],
      },
      {
        id: 'esp-01-3-q3',
        difficulty: 'hard',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Comparando as abordagens de Engenharia de Requisitos de Ian Sommerville e Roger Pressman (com Bruce Maxim), bem como a categorização clássica de problemas de levantamento (Christel e Kang), assinale a afirmação CORRETA:',
        options: [
          {
            key: 'A',
            text: 'Sommerville recomenda executar elicitação, especificação e validação em etapas estritamente estanques, proibindo retorno a etapas anteriores após o início da especificação.',
            explanation: 'Incorreta. Sommerville enfatiza que o processo de ER é iterativo e intercalado (em espiral), com revisitas contínuas entre descoberta, especificação e validação.',
          },
          {
            key: 'B',
            text: 'Pressman decompõe a ER em sete tarefas — incluindo elaboração e negociação — e destaca três categorias clássicas de dificuldades no levantamento: problemas de escopo, de entendimento e de volatilidade.',
            explanation: 'Correta! Pressman lista concepção, levantamento, elaboração, negociação, especificação, validação e gestão, além de citar Christel e Kang com os problemas de escopo, entendimento e volatilidade.',
          },
          {
            key: 'C',
            text: 'Segundo a curva de Boehm, defeitos inseridos na fase de requisitos possuem custo de correção constante, independentemente de serem encontrados na especificação ou em produção.',
            explanation: 'Incorreta. O custo cresce exponencialmente ao longo das fases; erros de requisitos detectados em produção são os mais onerosos do ciclo de vida.',
          },
          {
            key: 'D',
            text: 'Na tarefa de negociação proposta por Pressman, conflitos entre stakeholders devem ser resolvidos eliminando o diálogo e impondo sempre a preferência do setor com maior orçamento.',
            explanation: 'Incorreta. Pressman defende abordagem ganha-ganha (win-win), conciliando conflitos por meio de priorização, análise de riscos e troca balanceada entre escopo, prazo e custo.',
          },
          {
            key: 'E',
            text: 'A atividade de gerenciamento de requisitos ocorre exclusivamente antes da elicitação, sendo encerrada assim que a primeira versão da especificação é emitida.',
            explanation: 'Incorreta. O gerenciamento de requisitos é transversal e contínuo, estendendo-se por todo o desenvolvimento e manutenção do sistema.',
          },
        ],
        correct_option: 'B',
        general_commentary:
          'Memorize a tríade de Christel & Kang citada por Pressman: problemas de (1) escopo, (2) entendimento e (3) volatilidade. E lembre que Pressman detalha 7 tarefas, destacando a negociação ganha-ganha.',
        legal_or_normative_ref: 'Pressman & Maxim — Engenharia de Software, 8ª/9ª ed. (Compreendendo Requisitos); Sommerville — Engenharia de Software, 10ª ed. (Cap. 4).',
        tags: ['Pressman', 'Sommerville', 'Christel e Kang', 'Processo de ER'],
      },
    ],
  },

  'esp-02-1': {
    itemId: 'esp-02-1',
    readingTimeMinutes: 12,
    keywords: [
      'Requisito funcional',
      'Requisito não funcional',
      'Regra de negócio',
      'Requisito de domínio',
      'Requisitos de usuário',
      'Requisitos de sistema',
      'ISO/IEC/IEEE 29148',
      'Sommerville',
    ],
    theoryMarkdown: `# Conceitos e Taxonomia de Requisitos de Software

Classificar corretamente os requisitos evita omissões arquiteturais, facilita a priorização e melhora a comunicação entre negócio e equipe técnica. Enquanto os requisitos de **usuário** usam linguagem natural e diagramas de alto nível para clientes e gestores, os requisitos de **sistema** detalham com precisão técnica funções, entradas, saídas e restrições para arquitetos, desenvolvedores e testadores.

## Taxonomia Fundamental

- **Requisito Funcional (RF):** descreve **o que** o sistema deve fazer — serviços fornecidos, entradas, processamentos, saídas e reações a eventos (e, quando relevante, o que explicitamente *não* deve fazer). *Ex.: "O sistema deve emitir certidão negativa de débitos da biblioteca em PDF assinado."*
- **Requisito Não Funcional (RNF):** estabelece **restrições** e **atributos de qualidade** sobre os serviços ou sobre o processo de desenvolvimento. Costuma ser uma **propriedade emergente** (impacta toda a arquitetura, não apenas um módulo). Segundo Sommerville, falhar em um único RNF crítico (ex.: disponibilidade ou segurança) pode inutilizar o sistema inteiro.
- **Requisito de Domínio:** deriva do domínio de aplicação (não da preferência isolada de um usuário). Pode ser **funcional ou não funcional**, refletindo leis, fórmulas ou padrões da área (ex.: cálculo do Coeficiente de Rendimento Acadêmico na UFMS).
- **Regra de Negócio (RN):** política, diretriz, norma ou cálculo que governa a organização **independentemente de existir software** (ex.: aprovação exige frequência ≥ 75%). Não é requisito de software em si, mas **origina** RFs e RNFs.

## Classificação dos RNFs segundo Sommerville

| Categoria (Sommerville) | Origem / Foco | Exemplos Práticos (UFMS / IFES) |
| --- | --- | --- |
| **De Produto** | Comportamento em execução do software | Desempenho (resposta ≤ 2 s para 95% das requisições), usabilidade, confiabilidade (99,5%), segurança, portabilidade |
| **Organizacionais** | Políticas e procedimentos da organização cliente ou desenvolvedora | Uso de GitLab institucional, entrega em contêineres, linguagem Java/Python padronizada, processo ágil, normas operacionais |
| **Externos** | Fatores externos ao sistema e ao processo de desenvolvimento | Conformidade com a **LGPD**, Lei de Acesso à Informação, **eMAG** (acessibilidade), ética e interoperabilidade com Gov.br/SIAFI |

> **Metas vs. RNFs verificáveis:** "O sistema deve ser rápido e intuitivo" é uma **meta vaga**, não um RNF testável. Um bom RNF traz métrica objetiva (ex.: "tempo médio de conclusão de matrícula ≤ 3 minutos por novos usuários após 10 minutos de instrução").

## Qualidades de Bons Requisitos (ISO/IEC/IEEE 29148)

Para um **requisito individual** ser considerado bem formulado, deve ser:
- **Necessário:** sua remoção gera lacuna inaceitável.
- **Independente de implementação:** expressa *o quê*, sem impor prematuramente *como* codificar.
- **Não ambíguo:** admite **uma única** interpretação.
- **Completo e consistente:** contém o necessário sem contradições.
- **Singular:** trata de um único requisito por sentença (evite combinar múltiplas obrigações com "e/ou").
- **Viável (*feasible*):** realizável dentro das restrições técnicas, de custo e prazo.
- **Rastreável e verificável:** possui ID único ligado à origem/testes e pode ser comprovado objetivamente.

Já o **conjunto** de requisitos (na SRS) deve ser completo, consistente, viável, compreensível e validável (a antiga IEEE 830 destacava ainda: *classificado por importância/estabilidade* e *modificável*).

> **Atenção de Prova (FAPEC):** Pegadinha recorrente! **Conformidade com a LGPD** é RNF **Externo** (regulatório/legal), **padrão de linguagem/ferramenta exigido pela AGETIC** é RNF **Organizacional** (de processo/implementação), e **tempo de resposta / disponibilidade** é RNF **de Produto**!`,
    review: {
      summaryBullets: [
        '**Usuário vs Sistema:** usuário = alto nível para gestores/clientes; sistema = especificação detalhada/contratual para equipe técnica.',
        '**RF vs RNF:** RF define serviços ("o quê"); RNF define atributos de qualidade e restrições (frequentemente propriedades emergentes globais).',
        '**Regra de negócio ≠ RF:** a RN existe independentemente do software (lei/política institucional) e dá origem a RFs e RNFs.',
        '**Tríade RNF (Sommerville):** **Produto** (execução), **Organizacionais** (políticas/processos internos) e **Externos** (leis, ética, interoperabilidade).',
        '**ISO/IEC/IEEE 29148:** bons requisitos são necessários, singulares, não ambíguos, verificáveis, viáveis, rastreáveis e independentes de implementação.',
      ],
      mindMapMarkdown: `- Taxonomia de Requisitos
  - Nível de Abstração (Sommerville)
    - Requisitos de Usuário (linguagem natural + diagramas, clientes)
    - Requisitos de Sistema (detalhados, contrato técnico, devs/QA)
  - Natureza
    - Funcionais (RF — serviços e reações)
    - Não Funcionais (RNF — restrições e qualidades)
      - Produto (desempenho, usabilidade, confiabilidade, segurança)
      - Organizacionais (processo, ambiente, padrões internos)
      - Externos (legais/LGPD, éticos, interoperabilidade)
    - De Domínio (RF ou RNF oriundo da área de aplicação)
    - Regras de Negócio (políticas independentes do software)
  - Atributos de Qualidade (ISO/IEC/IEEE 29148)
    - Individual (necessário, singular, não ambíguo, verificável, viável, rastreável)
    - Conjunto (completo, consistente, compreensível, validável)`,
      examTraps: [
        'Classificar exigência legal (ex.: LGPD, LAI, eMAG) como RNF Organizacional ou de Produto — em Sommerville, requisitos legais/regulatórios são **Externos**.',
        'Classificar padrão interno de desenvolvimento (ex.: "usar linguagem Java e Scrum") como RNF de Produto — trata-se de RNF **Organizacional**.',
        'Afirmar que requisitos de domínio são sempre não funcionais (eles podem ser funcionais *ou* não funcionais, pois derivam do domínio do problema).',
        'Achar que "o sistema deve ser seguro e amigável" satisfaz a verificabilidade da ISO/IEC/IEEE 29148 (trata-se de meta subjetiva; falta métrica objetiva).',
      ],
      checklist: [
        { id: 'esp-02-1-c1', label: 'Sei distinguir RF, RNF, Requisito de Domínio e Regra de Negócio em exemplos concretos.' },
        { id: 'esp-02-1-c2', label: 'Classifico sem hesitar qualquer RNF em Produto, Organizacional ou Externo (Sommerville).' },
        { id: 'esp-02-1-c3', label: 'Sei diferenciar requisitos de usuário de requisitos de sistema quanto a público e detalhe.' },
        { id: 'esp-02-1-c4', label: 'Reconheço e reescrevo requisitos ambíguos/não verificáveis conforme a ISO/IEC/IEEE 29148.' },
      ],
      flashcards: [
        {
          id: 'esp-02-1-f1',
          front: 'Como Sommerville classifica os Requisitos Não Funcionais (RNFs)?',
          back: 'Em 3 grupos: (1) de Produto (comportamento em execução), (2) Organizacionais (políticas/processos internos) e (3) Externos (regulatórios/legais, éticos e de interoperabilidade).',
        },
        {
          id: 'esp-02-1-f2',
          front: 'Qual a diferença entre Regra de Negócio e Requisito Funcional?',
          back: 'A Regra de Negócio é uma política, norma ou cálculo que governa a organização independentemente do software; o RF descreve a funcionalidade que o sistema executa para aplicá-la.',
        },
        {
          id: 'esp-02-1-f3',
          front: 'Por que RNFs costumam ser mais críticos que RFs isolados segundo Sommerville?',
          back: 'Porque afetam o sistema como um todo (propriedades emergentes/arquiteturais); o descumprimento de um único RNF crítico (ex.: segurança ou desempenho) pode tornar todo o sistema inutilizável.',
        },
        {
          id: 'esp-02-1-f4',
          front: 'O que significa o atributo "singular" na ISO/IEC/IEEE 29148?',
          back: 'Cada sentença de requisito deve declarar apenas um único requisito (sem fundir múltiplas exigências distintas), facilitando rastreamento, priorização e verificação individual.',
        },
      ],
    },
    questions: [
      {
        id: 'esp-02-1-q1',
        difficulty: 'easy',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'No levantamento de um sistema de reservas de laboratórios da UFMS, foram registradas as seguintes sentenças:\nI. "O sistema deve permitir ao docente cancelar uma reserva com até 2 horas de antecedência."\nII. "O sistema deve responder a 95% das consultas de disponibilidade em no máximo 1,5 segundo."\nIII. "O sistema deve estar em conformidade com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018)."\n\nRespectivamente, I, II e III são exemplos de:',
        options: [
          {
            key: 'A',
            text: 'RNF de produto, RNF organizacional e RF.',
            explanation: 'Incorreta. A sentença I descreve uma ação/serviço (RF), não um RNF de produto; e III é RNF externo, não RF.',
          },
          {
            key: 'B',
            text: 'RF, RNF externo e RNF organizacional.',
            explanation: 'Incorreta. Tempo de resposta (II) é RNF de produto (desempenho/eficiência), e conformidade com a LGPD (III) é RNF externo (legal).',
          },
          {
            key: 'C',
            text: 'Regra de negócio, RF e RNF de produto.',
            explanation: 'Incorreta. I especifica explicitamente uma função do sistema ("o sistema deve permitir..."), II é desempenho (RNF de produto) e III é legal (RNF externo).',
          },
          {
            key: 'D',
            text: 'RF, RNF de produto e RNF externo.',
            explanation: 'Correta! I é Requisito Funcional (ação de cancelar reserva); II é RNF de Produto (eficiência/desempenho em execução); III é RNF Externo (regulatório/legal — LGPD).',
          },
          {
            key: 'E',
            text: 'RF, RNF organizacional e RNF de produto.',
            explanation: 'Incorreta. Tempo de resposta pertence aos RNFs de produto, e a LGPD é exigência legal externa à organização.',
          },
        ],
        correct_option: 'D',
        general_commentary:
          'A classificação de RNFs de Sommerville é uma das mais cobradas em provas de Engenharia de Software: desempenho/usabilidade/segurança = Produto; padrões/linguagens internas = Organizacional; leis/ética/interoperabilidade = Externo.',
        legal_or_normative_ref: 'Sommerville — Engenharia de Software, 10ª ed. (Cap. 4 — Requisitos Funcionais e Não Funcionais).',
        tags: ['RF', 'RNF', 'Sommerville', 'Classificação'],
      },
      {
        id: 'esp-02-1-q2',
        difficulty: 'medium',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Em uma especificação de requisitos de sistema, constou a seguinte exigência: "O módulo de emissão de diplomas deverá ser desenvolvido utilizando a linguagem Java, versionado no repositório Git institucional e seguindo o processo interno de entrega contínua da diretoria de TI." De acordo com a taxonomia de Sommerville, trata-se de um requisito não funcional:',
        options: [
          {
            key: 'A',
            text: 'De produto, na subcategoria de usabilidade.',
            explanation: 'Incorreta. Usabilidade diz respeito à facilidade de uso do software em execução pelo usuário final.',
          },
          {
            key: 'B',
            text: 'Organizacional, pois deriva de políticas, padrões e procedimentos internos de desenvolvimento e implementação.',
            explanation: 'Correta! Padrões de linguagem, ferramentas de versionamento e processos de entrega impostos pela organização pertencem aos requisitos não funcionais organizacionais.',
          },
          {
            key: 'C',
            text: 'Externo, na subcategoria de requisitos éticos.',
            explanation: 'Incorreta. Não decorre de legislação, ética pública ou fator externo à instituição, mas de diretriz interna de TI.',
          },
          {
            key: 'D',
            text: 'Funcional, por detalhar ferramentas operacionais usadas pela equipe de programação.',
            explanation: 'Incorreta. Linguagem de programação e repositório não são serviços prestados pelo software ao usuário; são restrições de processo/implementação (RNF).',
          },
          {
            key: 'E',
            text: 'De produto, na subcategoria de confiabilidade.',
            explanation: 'Incorreta. Confiabilidade mede a capacidade do software de manter operação livre de falhas sob condições especificadas.',
          },
        ],
        correct_option: 'B',
        general_commentary:
          'Guarde os três subgrupos dos RNFs organizacionais em Sommerville: ambientais (ambiente operacional), operacionais (como o sistema será usado) e de desenvolvimento/processo (linguagens, padrões, métodos de entrega).',
        legal_or_normative_ref: 'Sommerville — Engenharia de Software, 10ª ed. (Cap. 4 — Requisitos Não Funcionais).',
        tags: ['RNF organizacional', 'Sommerville', 'Padrões internos'],
      },
      {
        id: 'esp-02-1-q3',
        difficulty: 'hard',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Considere o requisito a seguir, extraído da minuta de um edital de software: "O portal deverá ser rápido, moderno e amigável, permitindo que o usuário consulte e exporte relatórios ou aprove solicitações sempre que achar conveniente, utilizando obrigatoriamente uma tabela hash em memória na camada de controle." À luz das características de um bom requisito individual na ISO/IEC/IEEE 29148, essa redação viola simultaneamente:',
        options: [
          {
            key: 'A',
            text: 'Apenas o atributo de viabilidade, pois tabelas hash não podem ser implementadas em sistemas web.',
            explanation: 'Incorreta. Tabelas hash são trivialmente viáveis; o erro está em impor detalhe de implementação, usar termos subjetivos/ambíguos e misturar vários requisitos.',
          },
          {
            key: 'B',
            text: 'Exclusivamente o atributo de necessidade, por conter funcionalidades úteis de relatório.',
            explanation: 'Incorreta. Consultar relatórios pode ser perfeitamente necessário; os defeitos graves são de formulação (subjetividade, ambiguidade, não singularidade e imposição de implementação).',
          },
          {
            key: 'C',
            text: 'Verificabilidade, não ambiguidade, singularidade e independência de implementação.',
            explanation: 'Correta! "Rápido, moderno e amigável" viola verificabilidade; "sempre que achar conveniente" e "ou" geram ambiguidade; misturar consulta, exportação e aprovação fere a singularidade; exigir "tabela hash em memória" viola a independência de implementação.',
          },
          {
            key: 'D',
            text: 'Somente a rastreabilidade para trás, uma vez que todos os termos empregados são objetivos e testáveis.',
            explanation: 'Incorreta. Termos como "rápido", "moderno" e "amigável" são clássicos exemplos de expressões subjetivas e não testáveis.',
          },
          {
            key: 'E',
            text: 'Apenas a consistência externa com regras de domínio, sendo plenamente aceito quanto à clareza e testabilidade.',
            explanation: 'Incorreta. O texto é vago, composto e prescritivo quanto ao código, falhando em clareza e testabilidade.',
          },
        ],
        correct_option: 'C',
        general_commentary:
          'Na análise de redação de requisitos (ISO/IEC/IEEE 29148), procure quatro alertas imediatos: (1) adjetivos vagos ("rápido/amigável"), (2) conectivos múltiplos ("e/ou" misturando ações), (3) expressões imprecisas ("se possível", "quando conveniente") e (4) imposição desnecessária de código/estrutura interna.',
        legal_or_normative_ref: 'ISO/IEC/IEEE 29148:2018 (Characteristics of Individual Requirements); IEEE Std 830-1998.',
        tags: ['ISO/IEC/IEEE 29148', 'Qualidade de requisitos', 'Verificabilidade', 'Singularidade'],
      },
    ],
  },

  'esp-02-2': {
    itemId: 'esp-02-2',
    readingTimeMinutes: 12,
    keywords: [
      'SRS',
      'IEEE 830',
      'ISO/IEC/IEEE 29148',
      'Tabela de decisão',
      'História de usuário',
      'INVEST',
      'BDD / Gherkin',
      'Especificação formal',
    ],
    theoryMarkdown: `# Técnicas de Especificação de Requisitos

Especificar requisitos consiste em registrar de modo claro, organizado e verificável o que foi elicitado e analisado, adequando o grau de formalismo ao risco do projeto e ao público leitor.

## Espectro das Técnicas de Especificação

1. **Linguagem natural livre:** expressiva e compreendida por todos, mas vulnerável à **ambiguidade**, falta de padronização e **amalgamação** (misturar vários requisitos em um único parágrafo).
2. **Linguagem natural estruturada:** usa formulários/templates fixos (ex.: ID, Descrição, Entradas, Saídas, Pré/Pós-condições, Ação, Efeitos colaterais) e verbos normativos padronizados (**deve** = obrigatório; **deveria** = recomendado; **pode** = opcional — *shall/should/may* na ISO/IEC/IEEE 29148).
3. **SRS (*Software Requirements Specification* — IEEE 830 → ISO/IEC/IEEE 29148):**
   - A **ISO/IEC/IEEE 29148** substituiu e consolidou a antiga **IEEE 830-1998** (além de distinguir *StRS* de *stakeholders*, *SyRS* de sistema e *SRS* de software).
   - Estrutura clássica da SRS: **(1) Introdução** (propósito, escopo, definições, referências, visão geral), **(2) Descrição Geral** (perspectiva do produto, funções, perfil de usuários, restrições, premissas/dependências) e **(3) Requisitos Específicos** (interfaces externas, funções, desempenho/RNFs, banco lógico e atributos).
4. **Tabelas de decisão:** ideais para regras de negócio com **múltiplas condições combinadas**. Dividem-se em 4 quadrantes: lista de condições, entradas de condição, lista de ações e entradas de ação. Com *n* condições binárias (S/N), a tabela completa possui **2ⁿ regras/colunas** (podendo ser simplificada com o símbolo de indiferença \`—\`).
5. **Histórias de Usuário (*User Stories*), 3Cs, INVEST e BDD/Gherkin:**
   - Formato: *"Como [papel], quero [ação], para que [benefício/valor]."*
   - **3Cs (Ron Jeffries):** *Card* (cartão), *Conversation* (conversa) e *Confirmation* (critérios de aceitação).
   - **INVEST (Bill Wake):** **I**ndependente, **N**egociável, **V**aliosa, **E**stimável, **P**equena (*Small*) e **T**estável.
   - **BDD / Gherkin:** critérios de aceitação executáveis na estrutura **Dado** (*Given* — contexto inicial), **Quando** (*When* — evento/ação), **Então** (*Then* — resultado esperado).
6. **Modelos gráficos (semiformais):** UML (casos de uso, atividades, sequência, estados), BPMN, DER. Complementam o texto, especialmente para **fluxos e mudanças de estado**.
7. **Especificação formal (notação matemática):** baseada em lógica, conjuntos ou máquinas de estados (ex.: Z, VDM, B, Alloy, Redes de Petri). Elimina ambiguidades e permite provas matemáticas, mas tem alto custo e baixa legibilidade para clientes — reservada a **sistemas críticos** (aviação, saúde, defesa).

## Comparativo de Formalismo e Uso

| Técnica | Nível de Formalismo | Melhor Aplicação | Principal Limitação |
| --- | --- | --- | --- |
| Linguagem natural estruturada | Baixo a médio | Requisitos de usuário/sistema em SRS | Ainda sujeita a nuances semânticas |
| Tabela de decisão | Médio (tabular) | Regras combinatórias complexas | Cresce exponencialmente (2ⁿ) |
| História de usuário + Gherkin | Baixo/médio (ágil) | Backlogs ágeis e testes BDD | Insuficiente sozinha para contratos rígidos sem critérios claros |
| Modelos gráficos (UML/BPMN) | Semiformal | Fluxos, estados, interações e dados | Não captura facilmente RNFs quantitativos |
| Métodos formais (Z, VDM, B) | Alto (matemático) | Sistemas críticos de segurança | Alto custo e difícil leitura pelo cliente |

> **Atenção de Prova (FAPEC):** No acrônimo **INVEST**, o **"N"** é de **Negociável** (a história **não** é um contrato fixo fechado; ela convida à conversa — 3Cs!) e o **"S"** é de **Small (Pequena)**, não de *Simples* ou *Segura*.`,
    review: {
      summaryBullets: [
        '**ISO/IEC/IEEE 29148:** substituiu/unificou a IEEE 830 e padroniza *shall* (obrigatório), *should* (recomendado) e *may* (opcional).',
        '**SRS clássica:** divide-se em Introdução, Descrição Geral e Requisitos Específicos.',
        '**Tabela de decisão:** 4 quadrantes (condições, entradas de condição, ações, entradas de ação); *n* condições binárias geram 2ⁿ regras completas.',
        '**User Stories:** seguem 3Cs (*Card, Conversation, Confirmation*) e critérios **INVEST** (Independent, Negotiable, Valuable, Estimable, Small, Testable).',
        '**Especificação formal (Z, VDM, B):** máxima precisão matemática e mínima ambiguidade, indicada sobretudo para sistemas críticos.',
      ],
      mindMapMarkdown: `- Especificação de Requisitos
  - Textual e Normativa
    - Linguagem natural (livre vs estruturada)
    - SRS (IEEE 830 -> ISO/IEC/IEEE 29148)
      - 1. Introdução
      - 2. Descrição Geral
      - 3. Requisitos Específicos
  - Tabular e Lógica
    - Tabelas de decisão (4 quadrantes, 2ⁿ combinações binárias)
  - Ágil e Executável
    - Histórias de Usuário (Como / Quero / Para que)
    - 3Cs (Card, Conversation, Confirmation)
    - INVEST (Independent, Negotiable, Valuable, Estimable, Small, Testable)
    - BDD / Gherkin (Dado / Quando / Então)
  - Gráfica e Matemática
    - Semiformal (UML, BPMN, DER)
    - Formal (Z, VDM, B, Alloy — sistemas críticos)`,
      examTraps: [
        'Trocar letras do acrônimo INVEST (ex.: colocar "Específica" no S, "Necessária" no N ou "Integrada" no I).',
        'Inverter as cláusulas do Gherkin/BDD: *Given/Dado* é pré-condição/contexto; *When/Quando* é a ação/evento; *Then/Então* é o resultado verificável.',
        'Afirmar que especificações formais (como Z ou VDM) devem ser usadas para facilitar a leitura por usuários leigos (na verdade, são difíceis para clientes e focam precisão em sistemas críticos).',
        'Calcular o número de regras completas de uma tabela de decisão binária como 2 × n em vez de 2ⁿ (ex.: 4 condições S/N geram 2⁴ = 16 colunas, não 8!).',
      ],
      checklist: [
        { id: 'esp-02-2-c1', label: 'Sei os 3 blocos principais da SRS (IEEE 830) e a relação de sucessão com a ISO/IEC/IEEE 29148.' },
        { id: 'esp-02-2-c2', label: 'Consigo montar e calcular a quantidade de regras de uma tabela de decisão binária (2ⁿ).' },
        { id: 'esp-02-2-c3', label: 'Recito e explico os 3Cs, todas as 6 letras de INVEST e as cláusulas Dado/Quando/Então do Gherkin.' },
        { id: 'esp-02-2-c4', label: 'Sei indicar quando preferir especificação formal vs semiformal vs linguagem natural estruturada.' },
      ],
      flashcards: [
        {
          id: 'esp-02-2-f1',
          front: 'Qual o significado completo do acrônimo INVEST para Histórias de Usuário?',
          back: 'Independent (Independente), Negotiable (Negociável), Valuable (Valiosa), Estimable (Estimável), Small (Pequena) e Testable (Testável).',
        },
        {
          id: 'esp-02-2-f2',
          front: 'Quantas colunas (regras) possui uma tabela de decisão completa com 4 condições binárias (Sim/Não)?',
          back: '2⁴ = 16 regras completas (antes de eventuais simplificações por indiferença).',
        },
        {
          id: 'esp-02-2-f3',
          front: 'Qual a função de cada cláusula na sintaxe Gherkin (BDD): Dado, Quando e Então?',
          back: 'Dado (Given) define o contexto/pré-condição; Quando (When) descreve o evento ou ação do ator; Então (Then) especifica o resultado/comportamento observável esperado.',
        },
        {
          id: 'esp-02-2-f4',
          front: 'Qual norma internacional substituiu e consolidou a antiga IEEE 830 para especificação de requisitos?',
          back: 'A ISO/IEC/IEEE 29148 (que aborda Engenharia de Requisitos e especifica documentos como StRS, SyRS e SRS).',
        },
      ],
    },
    questions: [
      {
        id: 'esp-02-2-q1',
        difficulty: 'easy',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Uma equipe ágil da UFMS está refinando histórias de usuário para o sistema de auxílio estudantil e decide avaliá-las segundo o modelo INVEST (Bill Wake). Nesse acrônimo, as letras N, V e S representam, respectivamente:',
        options: [
          {
            key: 'A',
            text: 'Negociável, Valiosa e Pequena (Small).',
            explanation: 'Correta! INVEST corresponde a Independent (Independente), Negotiable (Negociável), Valuable (Valiosa), Estimable (Estimável), Small (Pequena) e Testable (Testável).',
          },
          {
            key: 'B',
            text: 'Normativa, Verificável e Segura.',
            explanation: 'Incorreta. N é Negociável (não normativa), V é Valiosa (verificável aproxima-se do T de Testável) e S é Small/Pequena (não segura).',
          },
          {
            key: 'C',
            text: 'Necessária, Versionada e Simples.',
            explanation: 'Incorreta. Nenhum desses três termos compõe o acrônimo original de Bill Wake.',
          },
          {
            key: 'D',
            text: 'Negociável, Volátil e Sequencial.',
            explanation: 'Incorreta. Embora N seja Negociável, V é Valiosa (não volátil) e S é Small/Pequena (não sequencial).',
          },
          {
            key: 'E',
            text: 'Não ambígua, Válida e Singular.',
            explanation: 'Incorreta. Esses são atributos de requisitos na ISO/IEC/IEEE 29148, não as letras de INVEST.',
          },
        ],
        correct_option: 'A',
        general_commentary:
          'INVEST é presença constante em provas de requisitos ágeis. Lembre-se de que uma história deve ser "Negociável" justamente porque complementa a conversa contínua (os 3Cs de Ron Jeffries: Card, Conversation, Confirmation).',
        legal_or_normative_ref: 'Mike Cohn — User Stories Applied; Bill Wake (modelo INVEST); BABOK Guide v3.',
        tags: ['User Stories', 'INVEST', 'Requisitos ágeis'],
      },
      {
        id: 'esp-02-2-q2',
        difficulty: 'medium',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'A política de concessão de bolsa-permanência avalia simultaneamente cinco condições booleanas (Sim/Não): matrícula ativa, renda per capita dentro do teto, ausência de vínculo empregatício, residência fora da cidade do câmpus e entrega de documentação completa. Para especificar exaustivamente todas as combinações possíveis sem omissões antes de simplificar casos indiferentes, o analista deve elaborar uma tabela de decisão completa com quantas regras (colunas)?',
        options: [
          {
            key: 'A',
            text: '5 regras.',
            explanation: 'Incorreta. 5 é apenas o número de condições (n), não o total de combinações possíveis.',
          },
          {
            key: 'B',
            text: '10 regras.',
            explanation: 'Incorreta. Resulta do erro clássico de multiplicar 2 × 5 em vez de calcular a potência 2⁵.',
          },
          {
            key: 'C',
            text: '16 regras.',
            explanation: 'Incorreta. 16 corresponde a 2⁴ (4 condições binárias), não a 5 condições.',
          },
          {
            key: 'D',
            text: '25 regras.',
            explanation: 'Incorreta. 25 corresponde a 5², confundindo base e expoente da contagem combinatória.',
          },
          {
            key: 'E',
            text: '32 regras.',
            explanation: 'Correta! Como cada uma das 5 condições assume 2 valores possíveis (Sim/Não), pelo princípio multiplicativo a tabela de decisão completa contém 2⁵ = 32 regras/colunas.',
          },
        ],
        correct_option: 'E',
        general_commentary:
          'Em tabelas de decisão, se as condições não forem todas binárias, multiplique a quantidade de valores possíveis de cada condição (ex.: k₁ × k₂ × ... × kₙ). Para n condições binárias, o total é 2ⁿ.',
        legal_or_normative_ref: 'Wiegers & Beatty — Software Requirements, 3ª ed.; BABOK Guide v3 (Decision Modelling).',
        tags: ['Tabela de decisão', 'Regras de negócio', 'Especificação'],
      },
      {
        id: 'esp-02-2-q3',
        difficulty: 'hard',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Analise as afirmativas sobre técnicas e normas de especificação de requisitos:\nI. No padrão BDD/Gherkin, o cenário "Dado que o discente possui 1 livro em atraso; Quando solicita novo empréstimo; Então o sistema bloqueia a operação e exibe o valor da multa" emprega corretamente pré-condição, ação e resultado esperado.\nII. A especificação formal baseada em lógica matemática (como Z ou VDM) é a opção mais recomendada para substituir reuniões com usuários leigos em sistemas administrativos simples, por ter baixo custo e leitura intuitiva.\nIII. Na norma ISO/IEC/IEEE 29148 (que sucedeu a IEEE 830), empregam-se verbos padronizados para distinguir obrigatoriedade, distinguindo o que é mandatório (deve / shall) do que é apenas recomendação ou opção.\n\nEstá CORRETO o que se afirma em:',
        options: [
          {
            key: 'A',
            text: 'I, apenas.',
            explanation: 'Incorreta. O item III também está correto, pois a ISO/IEC/IEEE 29148 padroniza verbos normativos (shall, should, may) e sucedeu a IEEE 830.',
          },
          {
            key: 'B',
            text: 'II, apenas.',
            explanation: 'Incorreta. O item II é falso: métodos formais possuem alto custo, exigem especialistas e são pouco compreensíveis para usuários leigos, sendo indicados principalmente a sistemas críticos.',
          },
          {
            key: 'C',
            text: 'I e II, apenas.',
            explanation: 'Incorreta. O item II está errado quanto ao custo, legibilidade e indicação de uso da especificação formal.',
          },
          {
            key: 'D',
            text: 'I e III, apenas.',
            explanation: 'Correta! Tanto a sintaxe Gherkin (Dado = contexto, Quando = evento, Então = resultado) quanto o uso de verbos normativos na ISO/IEC/IEEE 29148 estão corretos; já o item II inverte as características dos métodos formais.',
          },
          {
            key: 'E',
            text: 'I, II e III.',
            explanation: 'Incorreta. O item II contradiz a literatura de Engenharia de Software sobre especificações formais.',
          },
        ],
        correct_option: 'D',
        general_commentary:
          'Escolha sempre o formalismo proporcional à criticidade do sistema: Gherkin/User Stories brilham em critérios de aceitação executáveis; SRS/29148 estrutura especificações completas; métodos formais (Z, VDM, B) justificam-se em sistemas críticos de segurança.',
        legal_or_normative_ref: 'ISO/IEC/IEEE 29148:2018; Sommerville — Engenharia de Software, 10ª ed. (Cap. 4 e Cap. 10); North — BDD.',
        tags: ['BDD', 'Gherkin', 'ISO/IEC/IEEE 29148', 'Especificação formal'],
      },
    ],
  },

  'esp-02-3': {
    itemId: 'esp-02-3',
    readingTimeMinutes: 11,
    keywords: [
      'Rastreabilidade',
      'Matriz RTM',
      'Forward e Backward',
      'Baseline',
      'CCB',
      'Controle de mudanças',
      'Análise de impacto',
      'Requisitos voláteis',
    ],
    theoryMarkdown: `# Gerenciamento de Requisitos

Requisitos **inevitavelmente mudam** devido a alterações legais, reorganizações internas, novas tecnologias e aprendizado dos usuários. O **gerenciamento de requisitos** é o processo contínuo de identificar, versionar, rastrear e controlar mudanças nos requisitos ao longo de todo o ciclo de vida, mantendo o alinhamento entre negócio, especificação, projeto, código e testes.

## Identificação Única e Rastreabilidade

Todo requisito precisa de um **identificador único, persistente e não reutilizável** (se \`RF-014\` for cancelado, seu código **nunca** deve ser reaproveitado por outro requisito), acompanhado de atributos (versão, autor, status, prioridade, fonte, estabilidade).

A **rastreabilidade bidirecional** acompanha a vida do requisito nos dois sentidos:
- **Para trás (*Backward*):** liga o requisito à sua **origem** (lei, objetivo estratégico, *stakeholder*, ata). Responde *"por que este requisito existe?"* e ajuda a detectar ***gold plating***.
- **Para frente (*Forward*):** liga o requisito aos **artefatos derivados** (componentes de arquitetura, código-fonte, casos de teste, manuais). Responde *"onde está implementado e verificado?"* e viabiliza a **análise de impacto**.

Quanto aos níveis de abstração:
- **Rastreabilidade Vertical:** conecta artefatos de **níveis distintos** (ex.: objetivo de negócio ↔ RF ↔ módulo de código ↔ caso de teste).
- **Rastreabilidade Horizontal:** conecta artefatos do **mesmo nível** (ex.: dependência entre \`RF-02\` e \`RF-09\`; conflito entre RNF de segurança e RNF de usabilidade; versões do mesmo requisito).

A **Matriz de Rastreabilidade de Requisitos (RTM)** consolida esses vínculos em formato tabular. *(Exemplo: requisito sem vínculo com caso de teste indica lacuna de verificação; módulo de código sem requisito associado indica funcionalidade órfã.)*

## Baseline, Controle de Mudanças e CCB

A **baseline (linha de base)** é a versão **formalmente revisada, aprovada e congelada** de um conjunto de requisitos. Após estabelecida, **nenhuma alteração pode ser feita diretamente**: qualquer ajuste passa pelo fluxo formal de controle de mudanças:

| Etapa | Descrição | Responsável Típico |
| --- | --- | --- |
| 1. Solicitação e triagem | Registro da *Change Request* (CR) e checagem de validade do problema | Solicitante / Analista |
| 2. **Análise de impacto** | Uso da RTM para mapear requisitos, módulos, testes, prazo, custo e riscos afetados | Equipe técnica / Analista |
| 3. **Deliberação** | Aprovar, rejeitar, adiar ou pedir esclarecimentos | **CCB** (*Change Control Board*) |
| 4. Implementação e versão | Atualizar SRS/baseline, incrementar versão, aplicar mudança e comunicar | Equipe / Gerente de Config. |

O **CCB (Comitê de Controle de Mudanças)** é um colegiado multidisciplinar com autoridade para decidir sobre mudanças na baseline (ex.: patrocinador, gerente de projeto, analista, arquiteto, representante de negócio/QA).

## Requisitos Estáveis vs. Voláteis (Sommerville)

- **Estáveis (duradouros):** ligados às atividades centrais da instituição (ex.: matricular aluno, emitir histórico).
- **Voláteis:** propensos a alterações. Subdividem-se em 4 tipos:
  1. **Mutáveis:** mudam por fatores externos (leis, tributos, normativos do MEC).
  2. **Emergentes:** surgem à medida que os envolvidos compreendem melhor o sistema.
  3. **Consequenciais:** decorrem da introdução do próprio sistema e mudança nos hábitos de trabalho.
  4. **De compatibilidade:** dependem da evolução de outros sistemas ou processos integrados.

> **Atenção de Prova (FAPEC):** Estabelecer uma **baseline** **não** significa que os requisitos jamais poderão mudar! Significa que, a partir daquele marco, toda mudança exige **processo formal** (análise de impacto + aprovação do CCB + novo versionamento).`,
    review: {
      summaryBullets: [
        '**Rastreabilidade *backward* vs *forward*:** *backward* aponta para a origem (evita *gold plating*); *forward* aponta para projeto, código e testes (análise de impacto).',
        '**Vertical vs Horizontal:** vertical liga níveis diferentes (negócio → RF → código → teste); horizontal liga itens do mesmo nível (RF ↔ RF).',
        '**Baseline:** versão aprovada que só muda via controle formal de mudanças — **não** proíbe mudanças para sempre.',
        '**CCB:** comitê que avalia a análise de impacto (custo, prazo, risco, escopo) para aprovar, rejeitar ou adiar uma solicitação de mudança.',
        '**Voláteis (Sommerville):** mutáveis, emergentes, consequenciais e de compatibilidade (distintos dos estáveis/duradouros).',
      ],
      mindMapMarkdown: `- Gerenciamento de Requisitos
  - Identificação e Versionamento
    - ID único e não reutilizável
    - Atributos (status, prioridade, autor, versão)
  - Rastreabilidade (Matriz RTM)
    - Direção: Backward (origem) e Forward (destino)
    - Eixo: Vertical (entre níveis) e Horizontal (mesmo nível)
  - Controle de Mudanças
    - Baseline (linha de base aprovada)
    - Solicitação (CR) -> Análise de impacto -> Decisão do CCB -> Atualização
  - Classificação de Estabilidade (Sommerville)
    - Estáveis / Duradouros (núcleo do negócio)
    - Voláteis
      - Mutáveis (ambiente/leis)
      - Emergentes (entendimento crescente)
      - Consequenciais (efeito do novo sistema)
      - De compatibilidade (sistemas/processos externos)`,
      examTraps: [
        'Inverter *backward* e *forward*: *backward* (para trás) vai para a **origem** (stakeholder/lei); *forward* (para frente) vai para **artefatos derivados** (design/código/teste).',
        'Inverter rastreabilidade vertical e horizontal: ligar RF a caso de teste é **vertical** (níveis distintos); ligar RF-01 a RF-02 é **horizontal** (mesmo nível).',
        'Dizer que o ID de um requisito excluído deve ser reutilizado para manter a numeração sequencial sem lacunas (isso corrompe histórico, auditoria e rastreabilidade!).',
        'Afirmar que após a criação da baseline nenhuma mudança é admitida (mudanças são admitidas, desde que via fluxo formal e aprovação do CCB).',
      ],
      checklist: [
        { id: 'esp-02-3-c1', label: 'Sei diferenciar rastreabilidade backward/forward e vertical/horizontal com exemplos.' },
        { id: 'esp-02-3-c2', label: 'Sei interpretar lacunas em uma Matriz de Rastreabilidade (ex.: sem origem vs sem teste).' },
        { id: 'esp-02-3-c3', label: 'Descrevo na ordem correta o fluxo de controle de mudanças envolvendo baseline, análise de impacto e CCB.' },
        { id: 'esp-02-3-c4', label: 'Distingo os 4 subtipos de requisitos voláteis de Sommerville (mutáveis, emergentes, consequenciais e de compatibilidade).' },
      ],
      flashcards: [
        {
          id: 'esp-02-3-f1',
          front: 'Na Matriz de Rastreabilidade, o que indica um requisito sem vínculo backward (sem origem)?',
          back: 'Possível gold plating ou requisito desnecessário/órfão, pois não se justifica por nenhum objetivo de negócio, norma ou demanda de stakeholder.',
        },
        {
          id: 'esp-02-3-f2',
          front: 'Por que nunca se deve reutilizar o identificador único de um requisito excluído?',
          back: 'Para preservar a integridade histórica, a auditoria e evitar referências cruzadas falsas em atas, commits, defeitos e baselines anteriores.',
        },
        {
          id: 'esp-02-3-f3',
          front: 'Qual o papel do CCB (Change Control Board)?',
          back: 'Avaliar solicitações de mudança com base na análise de impacto (custo, prazo, escopo, qualidade e risco) e decidir formalmente por aprovar, rejeitar ou adiar alterações na baseline.',
        },
        {
          id: 'esp-02-3-f4',
          front: 'O que são requisitos voláteis "consequenciais" segundo Sommerville?',
          back: 'São requisitos que surgem como consequência da própria introdução do novo sistema na organização, alterando práticas e processos de trabalho dos usuários.',
        },
      ],
    },
    questions: [
      {
        id: 'esp-02-3-q1',
        difficulty: 'easy',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Após aprovação formal pela pró-reitoria e pela diretoria de TI da UFMS, a versão 1.0 da especificação de requisitos de um sistema acadêmico é estabelecida como referência oficial para projeto, codificação e testes. Na terminologia de gerenciamento de requisitos, essa versão formalmente aprovada denomina-se:',
        options: [
          {
            key: 'A',
            text: 'Wireframe exploratório.',
            explanation: 'Incorreta. Wireframe exploratório é um rascunho visual de baixa fidelidade de interface, não um marco formal de requisitos aprovados.',
          },
          {
            key: 'B',
            text: 'Baseline (linha de base).',
            explanation: 'Correta! Baseline é a versão formalmente revisada e aprovada de um conjunto de requisitos (ou artefatos) que serve de base para o trabalho subsequente e só pode ser alterada via controle formal de mudanças.',
          },
          {
            key: 'C',
            text: 'Parking lot.',
            explanation: 'Incorreta. Parking lot é uma lista auxiliar usada em reuniões para estacionar temas fora da pauta.',
          },
          {
            key: 'D',
            text: 'Walkthrough informal.',
            explanation: 'Incorreta. Walkthrough é uma técnica de revisão/validação conduzida pelo autor, não uma versão aprovada de artefato.',
          },
          {
            key: 'E',
            text: 'Efeito Hawthorne.',
            explanation: 'Incorreta. Efeito Hawthorne refere-se à mudança de comportamento de pessoas ao serem observadas.',
          },
        ],
        correct_option: 'B',
        general_commentary:
          'Baseline é o pilar tanto do gerenciamento de requisitos quanto da gerência de configuração de software (SCM): define o ponto de controle a partir do qual mudanças deixam de ser livres e passam a ser governadas.',
        legal_or_normative_ref: 'Sommerville — Engenharia de Software, 10ª ed. (Cap. 4 e Cap. 25); IEEE / ISO/IEC/IEEE 29148; Wiegers & Beatty.',
        tags: ['Baseline', 'Gerenciamento de requisitos', 'Controle de mudanças'],
      },
      {
        id: 'esp-02-3-q2',
        difficulty: 'medium',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Durante uma auditoria de qualidade na Matriz de Rastreabilidade de Requisitos (RTM) de um portal institucional, constatou-se que: (1) o requisito RF-021 está ligado aos casos de teste CT-088 e CT-089 e ao módulo de código M-07, mas não aponta nenhuma norma, ata ou stakeholder de origem; (2) o requisito RF-012 possui vínculo de dependência direta com o requisito RF-015. Considerando os conceitos de rastreabilidade, afirma-se corretamente que:',
        options: [
          {
            key: 'A',
            text: 'Em (1) há falha na rastreabilidade para trás (backward), e em (2) há exemplo de rastreabilidade horizontal.',
            explanation: 'Correta! A ausência de ligação com a origem (stakeholder/norma) indica lacuna na rastreabilidade backward (para trás); já o vínculo de dependência entre dois requisitos do mesmo nível (RF-012 e RF-015) caracteriza rastreabilidade horizontal.',
          },
          {
            key: 'B',
            text: 'Em (1) há falha na rastreabilidade para frente (forward), e em (2) há exemplo de rastreabilidade vertical.',
            explanation: 'Incorreta. RF-021 já possui rastreabilidade forward (ligação com código e testes), e a ligação RF ↔ RF está no mesmo nível de abstração (horizontal, não vertical).',
          },
          {
            key: 'C',
            text: 'Em (1) a rastreabilidade bidirecional está completa, pois todo requisito só precisa apontar para casos de teste.',
            explanation: 'Incorreta. Rastreabilidade bidirecional exige os dois sentidos: origem (backward) e artefatos derivados (forward).',
          },
          {
            key: 'D',
            text: 'Em (2) trata-se de falha grave de versionamento, pois requisitos de um mesmo sistema nunca podem depender uns dos outros.',
            explanation: 'Incorreta. Interdependências entre requisitos são naturais e devem justamente ser documentadas para análise de impacto.',
          },
          {
            key: 'E',
            text: 'Em (1) o requisito RF-021 deve ser excluído e seu código reaproveitado imediatamente para um novo requisito aprovado.',
            explanation: 'Incorreta. Primeiro investiga-se a origem; mesmo que excluído, o ID RF-021 jamais deve ser reutilizado em outro requisito.',
          },
        ],
        correct_option: 'A',
        general_commentary:
          'Domine os dois pares: Backward (origem) vs Forward (destino: design, código, teste) e Vertical (níveis distintos) vs Horizontal (mesmo nível, como RF ↔ RF).',
        legal_or_normative_ref: 'Wiegers & Beatty — Software Requirements, 3ª ed. (Cap. 29 — Requirements Tracing); Sommerville, 10ª ed.',
        tags: ['Rastreabilidade', 'RTM', 'Backward', 'Horizontal'],
      },
      {
        id: 'esp-02-3-q3',
        difficulty: 'hard',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Durante a execução de um contrato de software já com baseline aprovada, uma nova portaria do Ministério da Educação alterou os critérios de cálculo de cotas no ingresso acadêmico. A coordenação de graduação enviou um e-mail diretamente a um programador solicitando a alteração imediata no código. Segundo as boas práticas de gerenciamento de requisitos (Sommerville), esse requisito é classificado como volátil do tipo ________, e o procedimento correto é ________.',
        options: [
          {
            key: 'A',
            text: 'consequencial; autorizar o programador a alterar o código primeiro e atualizar a baseline apenas ao final do contrato.',
            explanation: 'Incorreta. Alteração por norma externa não é consequencial (que decorre da implantação do próprio sistema), e alterar código antes de aprovar a mudança viola o controle da baseline.',
          },
          {
            key: 'B',
            text: 'estável; rejeitar automaticamente a demanda porque baselines aprovadas não admitem alterações por força de lei.',
            explanation: 'Incorreta. Mudança regulatória caracteriza requisito volátil mutável, e baselines podem ser atualizadas mediante fluxo formal.',
          },
          {
            key: 'C',
            text: 'emergente; dispensar análise de impacto e aprovar a alteração exclusivamente pelo desenvolvedor.',
            explanation: 'Incorreta. Requisitos emergentes decorrem do maior entendimento do problema durante o projeto, e o desenvolvedor não substitui o CCB.',
          },
          {
            key: 'D',
            text: 'de compatibilidade; reescrever todo o projeto do zero sem registrar solicitação de mudança.',
            explanation: 'Incorreta. Requisitos de compatibilidade derivam de mudanças em outros sistemas/processos integrados, e a mudança deve ser formalizada, não iniciada do zero sem controle.',
          },
          {
            key: 'E',
            text: 'mutável; registrar a solicitação de mudança, realizar análise de impacto via rastreabilidade e submetê-la à deliberação do CCB antes de alterar a baseline.',
            explanation: 'Correta! Mudanças derivadas do ambiente externo (como portarias/leis) são requisitos voláteis mutáveis. Toda mudança pós-baseline exige registro da solicitação, análise de impacto (custo/prazo/módulos/testes) e aprovação do CCB.',
          },
        ],
        correct_option: 'E',
        general_commentary:
          'Mesmo quando a mudança é legal e obrigatória, o controle formal continua indispensável: o CCB não "revoga a lei", mas aprova o impacto em prazo, custo, escopo, contratos e prioridade de entrega.',
        legal_or_normative_ref: 'Sommerville — Engenharia de Software, 9ª/10ª ed. (Cap. 4 — Gerenciamento de Requisitos); PMI — PMBOK Guide.',
        tags: ['Requisitos voláteis', 'CCB', 'Análise de impacto', 'Controle de mudanças'],
      },
    ],
  },

  'esp-02-4': {
    itemId: 'esp-02-4',
    readingTimeMinutes: 11,
    keywords: [
      'Validação de requisitos',
      'Verificação vs Validação',
      'Inspeção de Fagan',
      'Walkthrough',
      'Consistência',
      'Completude',
      'Casos de teste',
      'Prototipação',
    ],
    theoryMarkdown: `# Técnicas de Validação de Requisitos

A **validação de requisitos** tem o propósito de demonstrar que os requisitos especificados definem **realmente o sistema que o cliente deseja e precisa**. Como corrigir erros na fase de requisitos é drasticamente mais barato do que após a codificação, validar cedo protege prazo, orçamento e aceitação dos usuários.

## Verificação vs. Validação (Boehm)

- **Verificação:** *"Estamos construindo o produto corretamente?"* — avalia **conformidade interna** de um artefato frente às especificações, padrões ou fase anterior (ex.: a SRS segue o template IEEE 29148? O código implementa a SRS?).
- **Validação:** *"Estamos construindo o produto correto?"* — avalia **adequação ao uso pretendido** e às necessidades reais dos *stakeholders* (ex.: a SRS descreve o que a comunidade acadêmica realmente precisa?).

## As 5 Checagens Clássicas de Sommerville

Durante a validação, cada requisito e o conjunto da SRS passam por cinco verificações centrais:
1. **Validade:** as funções propostas refletem as necessidades reais dos usuários? (Há consenso entre diferentes grupos?)
2. **Consistência:** existem contradições ou conflitos entre requisitos (inclusive entre setores distintos)?
3. **Completude:** todas as funções, restrições, entradas, saídas e exceções requeridas foram contempladas?
4. **Realismo (viabilidade):** os requisitos podem ser implementados com a tecnologia, equipe, orçamento e prazo disponíveis?
5. **Verificabilidade (testabilidade):** é possível definir testes ou medições objetivas para comprovar que o sistema final atende ao requisito?

## Principais Técnicas de Validação

- **Revisões de requisitos (revisões técnicas / por pares):** análise sistemática da SRS por equipe de revisores (clientes + TI).
  - **Inspeção (Fagan):** modalidade **mais formal e rigorosa**. Usa *checklists*, métricas de defeitos, etapas estruturadas (*planejamento, visão geral, preparação individual, reunião de inspeção, retrabalho e acompanhamento*) e papéis definidos: **Moderador**, **Autor**, **Leitor** (parafraseia o texto), **Inspetores** e **Escriba**. **Regra de ouro:** avalia o **artefato**, *nunca* o desempenho pessoal do autor.
  - ***Walkthrough* (revisão guiada):** modalidade **semiformal/informal**, conduzida pelo **próprio autor**, que percorre o documento passo a passo para esclarecer dúvidas, alinhar entendimento e recolher sugestões.
  - **Revisão informal (*peer review / desk check*):** leitura rápida entre colegas, baixo custo e sem papéis rígidos.
- **Prototipação:** apresenta modelo executável ou visual para o usuário interagir e confirmar expectativas (eficaz contra o efeito *IKIWISI*).
- **Geração de casos de teste (aceitação):** derivar casos de teste diretamente dos requisitos *antes* de codificar. Se não for possível escrever um teste objetivo, o requisito está vago/ambíguo ou **não verificável** e precisa ser refeito!
- **Análise automatizada de consistência:** ferramentas verificam sintaxe, tipos e contradições em modelos estruturados ou especificações formais.

## Comparativo: Inspeção vs. *Walkthrough*

| Critério | Inspeção (Fagan) | *Walkthrough* |
| --- | --- | --- |
| Grau de formalidade | Alto (mais rigorosa) | Baixo a médio (semiformal) |
| Quem conduz a reunião? | **Moderador** (diferente do autor) | **Próprio autor** |
| Uso de *checklists* e métricas | Sim (obrigatório) | Opcional / mínimo |
| Preparação individual prévia | Obrigatória e formal | Leve ou dispensada |
| Objetivo principal | Detectar defeitos formalmente | Alinhamento, aprendizado e feedback |

> **Atenção de Prova (FAPEC):** Na **Inspeção de Fagan**, o **moderador não deve ser o autor** do documento (para manter imparcialidade) e o foco da reunião é **detectar defeitos**, *não* perder tempo redesenhando soluções no ato (a correção ocorre na etapa de **retrabalho**).`,
    review: {
      summaryBullets: [
        '**Verificação vs Validação:** verificação = "produto *corretamente*" (conformidade); validação = "produto *correto*" (necessidade real).',
        '**5 checagens (Sommerville):** validade, consistência, completude, realismo e verificabilidade.',
        '**Inspeção (Fagan):** mais formal; conduzida por **moderador** (≠ autor), com *checklist*, preparação prévia, métricas e foco em detectar defeitos.',
        '**Walkthrough:** conduzido pelo **próprio autor**, mais informal, excelente para disseminar conhecimento e colher feedback.',
        '**Geração de casos de teste:** revela rapidamente requisitos ambíguos, incompletos ou **não verificáveis** antes da codificação.',
      ],
      mindMapMarkdown: `- Validação de Requisitos
  - Distinção Clássica (Boehm)
    - Verificação (conformidade com norma/especificação)
    - Validação (aderência à necessidade real do cliente)
  - 5 Checagens de Sommerville
    - Validade (é o que o usuário precisa?)
    - Consistência (há conflitos?)
    - Completude (falta algo?)
    - Realismo (é viável em prazo/custo/tecnologia?)
    - Verificabilidade (é testável?)
  - Técnicas
    - Revisões
      - Inspeção formal de Fagan (moderador ≠ autor, checklists, métricas)
      - Walkthrough (guiado pelo autor, semiformal)
      - Desk check / peer review (informal)
    - Prototipação (interação direta com usuário)
    - Geração de casos de teste de aceitação
    - Checagem automatizada (modelos formais/CASE)`,
      examTraps: [
        'Inverter as frases de Boehm: *verificação* = construir o produto **corretamente**; *validação* = construir o produto **correto**.',
        'Afirmar que no *walkthrough* quem conduz é um moderador independente, ou que na inspeção formal o autor modera a própria reunião (é exatamente o inverso!).',
        'Dizer que a inspeção de requisitos serve para avaliar a produtividade/desempenho do analista autor para fins punitivos (inspeções avaliam o produto, não a pessoa).',
        'Achar que a geração de casos de teste só ocorre após a programação — derivar testes de aceitação na fase de ER é técnica clássica de validação de requisitos.',
      ],
      checklist: [
        { id: 'esp-02-4-c1', label: 'Diferencio verificação de validação usando a definição clássica de Barry Boehm.' },
        { id: 'esp-02-4-c2', label: 'Sei enumerar e aplicar as 5 checagens de validação de Sommerville.' },
        { id: 'esp-02-4-c3', label: 'Comparo Inspeção de Fagan e Walkthrough quanto a liderança, formalidade, papéis e métricas.' },
        { id: 'esp-02-4-c4', label: 'Explico por que derivar casos de teste na fase de requisitos ajuda a encontrar defeitos.' },
      ],
      flashcards: [
        {
          id: 'esp-02-4-f1',
          front: 'Qual a diferença entre Verificação e Validação segundo Barry Boehm?',
          back: 'Verificação: "Estamos construindo o produto corretamente?" (conformidade com especificação/padrão). Validação: "Estamos construindo o produto correto?" (atende à necessidade real do cliente).',
        },
        {
          id: 'esp-02-4-f2',
          front: 'Quais são as 5 checagens da validação de requisitos segundo Sommerville?',
          back: 'Validade, consistência, completude, realismo (viabilidade) e verificabilidade (testabilidade).',
        },
        {
          id: 'esp-02-4-f3',
          front: 'Quais são os papéis clássicos em uma Inspeção formal (Fagan)?',
          back: 'Moderador (lidera e é ≠ do autor), Autor (esclarece e faz o retrabalho), Leitor (parafraseia o documento), Inspetores/Revisores (buscam defeitos) e Escriba/Relator (registra os achados).',
        },
        {
          id: 'esp-02-4-f4',
          front: 'Como a geração de casos de teste valida requisitos antes da existência de código?',
          back: 'Se um testador não consegue criar entradas, condições e resultados esperados objetivos para um requisito, fica evidenciado que ele é ambíguo, incompleto ou não verificável.',
        },
      ],
    },
    questions: [
      {
        id: 'esp-02-4-q1',
        difficulty: 'easy',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Durante a validação do documento de requisitos de um sistema de bolsas, o revisor identificou que o requisito RF-04 afirma "o pagamento ocorre até o 5º dia útil de cada mês", enquanto o requisito RF-27 declara "os pagamentos só podem ser liberados após o 10º dia útil". Segundo as checagens de validação de Sommerville, esse problema viola diretamente o critério de:',
        options: [
          {
            key: 'A',
            text: 'Realismo.',
            explanation: 'Incorreta. Realismo (viabilidade) verifica se os requisitos podem ser executados com a tecnologia, prazo e orçamento disponíveis.',
          },
          {
            key: 'B',
            text: 'Portabilidade.',
            explanation: 'Incorreta. Portabilidade é um atributo de qualidade/RNF de produto (execução em diferentes ambientes), não uma das cinco checagens de validação de requisitos de Sommerville.',
          },
          {
            key: 'C',
            text: 'Consistência.',
            explanation: 'Correta! A checagem de consistência garante que não existam conflitos ou contradições entre descrições e requisitos no mesmo documento.',
          },
          {
            key: 'D',
            text: 'Rastreabilidade para frente.',
            explanation: 'Incorreta. Rastreabilidade para frente liga requisitos a projeto, código e testes; o defeito descrito é uma contradição lógica entre dois requisitos.',
          },
          {
            key: 'E',
            text: 'Modularidade de código.',
            explanation: 'Incorreta. Modularidade de código é propriedade de projeto/implementação, não uma checagem de contradição textual na SRS.',
          },
        ],
        correct_option: 'C',
        general_commentary:
          'Associe rapidamente as 5 checagens de Sommerville: contradição = Consistência; falta de item = Completude; impossibilidade técnica/financeira = Realismo; impossibilidade de testar = Verificabilidade; não atende ao que o usuário quer = Validade.',
        legal_or_normative_ref: 'Sommerville — Engenharia de Software, 10ª ed. (Cap. 4 — Validação de Requisitos).',
        tags: ['Validação', 'Consistência', 'Sommerville', 'Checagens'],
      },
      {
        id: 'esp-02-4-q2',
        difficulty: 'medium',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Com relação às revisões de requisitos, em especial comparando a Inspeção formal (Fagan) e o Walkthrough, assinale a alternativa CORRETA:',
        options: [
          {
            key: 'A',
            text: 'No walkthrough, a reunião deve ser conduzida por um auditor externo, sendo proibida a participação do autor do documento.',
            explanation: 'Incorreta. No walkthrough, é justamente o próprio autor quem conduz e apresenta o documento passo a passo.',
          },
          {
            key: 'B',
            text: 'Na inspeção de Fagan, o principal propósito da reunião é punir o autor pelos erros encontrados e reescrever todo o documento em conjunto durante a sessão.',
            explanation: 'Incorreta. A inspeção avalia o artefato (nunca pune o autor) e foca em detectar/registrar defeitos; as correções são feitas depois, na fase de retrabalho.',
          },
          {
            key: 'C',
            text: 'O walkthrough é mais formal e rigoroso do que a inspeção, exigindo obrigatoriamente coleta estatística de defeitos e preparação individual controlada.',
            explanation: 'Incorreta. As definições estão invertidas: a inspeção formal é o método mais rigoroso, com checklists, preparação prévia e métricas.',
          },
          {
            key: 'D',
            text: 'Na inspeção de Fagan, a sessão é liderada por um moderador distinto do autor, apoia-se em checklists e preparação individual prévia, e segue etapas formais que incluem retrabalho e acompanhamento.',
            explanation: 'Correta! A inspeção de Fagan é a revisão mais formal: tem papéis bem definidos (moderador imparcial, autor, leitor, inspetores, escriba), preparação individual, checklists, registro de métricas, retrabalho e follow-up.',
          },
          {
            key: 'E',
            text: 'Ambas as técnicas só podem ser aplicadas após a compilação do código-fonte e execução dos testes unitários.',
            explanation: 'Incorreta. Revisões estáticas (inspeções e walkthroughs) aplicam-se a qualquer artefato, inclusive documentos de requisitos antes de existir qualquer linha de código.',
          },
        ],
        correct_option: 'D',
        general_commentary:
          'Lembre o espectro de formalidade (do menor para o maior): Desk check / revisão informal → Walkthrough (guiado pelo autor) → Revisão técnica → Inspeção formal de Fagan (moderador independente + checklist + métricas).',
        legal_or_normative_ref: 'IEEE Std 1028 (Software Reviews and Audits); Sommerville, 10ª ed.; Wiegers & Beatty — Software Requirements.',
        tags: ['Inspeção de Fagan', 'Walkthrough', 'Revisão de requisitos'],
      },
      {
        id: 'esp-02-4-q3',
        difficulty: 'hard',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Uma equipe de garantia da qualidade (QA) da UFMS executou duas ações antes da fase de codificação de um novo sistema de editais:\n• Ação 1: conferiu se a SRS continha todas as seções obrigatórias do padrão institucional, numeração única e verbos normativos adequados.\n• Ação 2: apresentou um protótipo interativo aos coordenadores de pesquisa e derivou cenários de teste de aceitação para confirmar se o fluxo atendia às necessidades reais de submissão e se cada exigência era objetivamente testável.\n\nConsiderando a distinção clássica de Boehm e as técnicas de Engenharia de Requisitos, conclui-se que:',
        options: [
          {
            key: 'A',
            text: 'A Ação 1 exemplifica verificação (conformidade com padrão), enquanto a Ação 2 exemplifica validação de requisitos (adequação às necessidades reais e checagem de verificabilidade por casos de teste).',
            explanation: 'Correta! Conferir aderência ao template/norma é verificação ("construir corretamente"); confirmar com usuários reais via protótipo e derivar testes de aceitação para atestar aderência ao propósito e testabilidade caracteriza validação de requisitos ("construir o produto correto").',
          },
          {
            key: 'B',
            text: 'A Ação 1 exemplifica validação, e a Ação 2 é inválida porque casos de teste de aceitação não podem ser derivados antes da entrega do executável final.',
            explanation: 'Incorreta. Inverte verificação e validação, além de errar sobre testes: gerar casos de teste a partir da SRS é técnica consagrada de validação em Sommerville.',
          },
          {
            key: 'C',
            text: 'Ambas as ações representam exclusivamente testes dinâmicos de caixa-branca sobre a arquitetura.',
            explanation: 'Incorreta. Não há código-fonte ainda; testes caixa-branca analisam estrutura interna de código em execução.',
          },
          {
            key: 'D',
            text: 'A Ação 2 substitui integralmente qualquer revisão de consistência e elimina a necessidade de baseline.',
            explanation: 'Incorreta. Prototipação e casos de teste complementam revisões formais, mas não dispensam checagem de consistência nem baseline de requisitos.',
          },
          {
            key: 'E',
            text: 'A Ação 1 responde à pergunta "estamos construindo o produto correto?", pois checar a estrutura do documento comprova satisfação do cliente.',
            explanation: 'Incorreta. Um documento pode seguir 100% do template (verificado) e ainda assim especificar o sistema errado para o cliente (não validado).',
          },
        ],
        correct_option: 'A',
        general_commentary:
          'Pegadinha clássica: um artefato pode passar na verificação (impecável no formato e nas regras internas) e falhar na validação (não resolve o problema real do usuário). Por isso ambas as atividades são complementares.',
        legal_or_normative_ref: 'Sommerville — Engenharia de Software, 10ª ed. (Cap. 4 e Cap. 8); ISO/IEC/IEEE 29148; Boehm (1984).',
        tags: ['Verificação', 'Validação', 'Boehm', 'Casos de teste'],
      },
    ],
  },

  'esp-02-5': {
    itemId: 'esp-02-5',
    readingTimeMinutes: 10,
    keywords: [
      'Prototipação',
      'Protótipo descartável',
      'Protótipo evolutivo',
      'Baixa fidelidade',
      'Alta fidelidade',
      'Wireframe',
      'Mockup',
      'Dívida técnica',
    ],
    theoryMarkdown: `# Prototipação de Software e Interfaces

Um **protótipo** é uma versão inicial, rápida e parcial de um sistema (ou de sua interface) construída para demonstrar conceitos, experimentar alternativas de projeto e, principalmente, **descobrir e validar requisitos** junto aos usuários antes de comprometer altos investimentos na implementação completa.

## Descartável (Exploratório) vs. Evolutivo

| Critério | Protótipo Descartável (*Throwaway*) | Protótipo Evolutivo (*Evolutionary*) |
| --- | --- | --- |
| **Objetivo central** | Esclarecer requisitos **pouco compreendidos** e testar viabilidade | Entregar um sistema funcional que evolui com feedback contínuo |
| **Foco inicial (Sommerville)** | Funcionalidades **mal entendidas** e de maior risco | Funcionalidades **bem entendidas** desde o início |
| **Destino do código** | **Descartado** após validar requisitos; o sistema final é reescrito | **Refinado e expandido** até virar o sistema em produção |
| **Qualidade / RNFs iniciais** | Sacrificados em favor da velocidade (pode usar dados fictícios) | Exige **boa arquitetura, padrões e testes** desde o começo |
| **Maior risco** | Pressão gerencial para colocar o protótipo em produção | Evolução sem arquitetura sólida degrada a manutenibilidade |

## Níveis de Fidelidade e Artefatos Visuais

A fidelidade mede o quão próximo o protótipo está do produto final em aparência, conteúdo e interatividade:
- **Baixa fidelidade:** esboços (*sketches*), **protótipo em papel** e ***wireframes*** simples (estrutura em tons de cinza, sem estética final). Altíssima velocidade e baixo custo; incentiva críticas honestas sobre **fluxo e navegação**, pois o usuário não se distrai com cores ou logotipos.
- **Média fidelidade:** *wireframes* digitais detalhados e clicáveis (*wireflows*), hierarquia clara de informação e textos mais próximos do real, ainda sem visual definitivo nem *back-end*.
- **Alta fidelidade:** aparência muito próxima do produto final, com tipografia, paleta, microinterações e fluxos clicáveis — ou **protótipo funcional** com código real. Excelente para testes de usabilidade e aprovação executiva, porém mais caro e sujeito a criar falsa sensação de "sistema pronto".

**Distinga os 3 termos que bancas confundem:**
- ***Wireframe:*** esqueleto estrutural (baixa fidelidade, foco em layout e hierarquia).
- ***Mockup:*** representação visual detalhada e fiel (alta fidelidade visual, porém **estático** — sem interatividade).
- **Protótipo:** modelo **interativo/simulável** (em papel ou digital/funcional) que permite testar fluxos e comportamento.

## Benefícios e Riscos (Sommerville e Pressman)

**Benefícios:** melhor usabilidade; maior aderência às necessidades reais; identificação precoce de omissões e mal-entendidos; melhor comunicação TI–usuário; redução de retrabalho e de esforço de treinamento; verificação rápida de viabilidade técnica.

**Riscos clássicos:**
1. **Colocar protótipo descartável em produção** sob pressão de prazo → gera dívida técnica severa, falhas de segurança, baixo desempenho e manutenção caríssima.
2. **Negligenciar RNFs** (desempenho, confiabilidade, acessibilidade, tratamento de exceções) que ficam ocultos no protótipo.
3. **Expectativa irreal do cliente** (confundir interface pronta com sistema integrado e testado).
4. **Iterações sem fim** (ausência de critério de parada) e **comprometimento prematuro** com linguagem/framework inadequado.
5. **Falta de documentação:** não atualizar a SRS após os aprendizados do protótipo.

> **Atenção de Prova (FAPEC):** Guarde o contraste de Sommerville: o protótipo **descartável** começa pelos requisitos **menos compreendidos** (para reduzir incerteza), ao passo que o desenvolvimento **evolutivo** começa pelos requisitos **mais bem compreendidos** (para construir uma base confiável que cresce a cada versão).`,
    review: {
      summaryBullets: [
        '**Descartável (*throwaway*):** rápido, foca nos requisitos **mal compreendidos** e tem seu código descartado após a validação.',
        '**Evolutivo:** foca inicialmente nos requisitos **bem compreendidos**, exige engenharia sólida e evolui até a produção.',
        '**Wireframe vs Mockup vs Protótipo:** esqueleto estrutural (wireframe), visual estático (mockup) e simulação interativa (protótipo).',
        '**Baixa fidelidade (papel/wireframe):** barato, rápido e estimula críticas sinceras ao fluxo sem distração estética.',
        '**Principal armadilha:** ceder à pressão do cliente/gestor para entregar um protótipo descartável como produto final em produção.',
      ],
      mindMapMarkdown: `- Prototipação
  - Quanto ao Destino
    - Descartável / Exploratório (foco no mal compreendido -> descarta código)
    - Evolutivo (foco no bem compreendido -> vira sistema final)
  - Quanto à Fidelidade
    - Baixa (sketches, protótipo em papel, wireframes simples)
    - Média (wireframes digitais clicáveis, wireflows)
    - Alta (protótipos interativos realistas / funcionais)
  - Artefatos Clássicos
    - Wireframe (estrutura, baixa fidelidade)
    - Mockup (estética alta, estático)
    - Protótipo (interativo, testa fluxo)
  - Trade-offs (Sommerville / Pressman)
    - Benefícios (usabilidade, menos retrabalho, valida requisitos)
    - Riscos (ir para produção sem RNFs, expectativa irreal, sem documentação)`,
      examTraps: [
        'Inverter o ponto de partida em Sommerville: descartável começa pelo *mal* compreendido; evolutivo começa pelo *bem* compreendido.',
        'Chamar *mockup* de artefato altamente interativo e executável (mockup é representação visual de alta fidelidade, porém **estática**).',
        'Afirmar que protótipos descartáveis devem ser mantidos em produção para "economizar dinheiro" — a economia ilusória gera alto custo de manutenção e falhas de RNFs.',
        'Achar que protótipos de alta fidelidade são sempre melhores no início do projeto (na fase inicial, baixa fidelidade é superior por ser barata, rápida e evitar apego prematuro ao visual).',
      ],
      checklist: [
        { id: 'esp-02-5-c1', label: 'Sei comparar protótipo descartável e evolutivo em foco inicial, qualidade e destino do código.' },
        { id: 'esp-02-5-c2', label: 'Diferencio com clareza wireframe, mockup e protótipo interativo/funcional.' },
        { id: 'esp-02-5-c3', label: 'Sei justificar quando usar baixa, média ou alta fidelidade ao longo do projeto.' },
        { id: 'esp-02-5-c4', label: 'Cito ao menos 4 riscos clássicos da prototipação segundo Pressman e Sommerville.' },
      ],
      flashcards: [
        {
          id: 'esp-02-5-f1',
          front: 'Qual o maior risco de um protótipo descartável segundo Pressman e Sommerville?',
          back: 'O cliente ou gestor pressionar para colocar o protótipo diretamente em produção, ignorando que ele foi construído rapidamente sem RNFs (desempenho, segurança, confiabilidade) nem arquitetura sustentável.',
        },
        {
          id: 'esp-02-5-f2',
          front: 'Diferencie wireframe, mockup e protótipo.',
          back: 'Wireframe é o esqueleto estrutural (baixa fidelidade); mockup é o layout visual detalhado e estático; protótipo é um modelo interativo/simulável para testar fluxos e usabilidade.',
        },
        {
          id: 'esp-02-5-f3',
          front: 'Por que protótipos em papel (baixa fidelidade) costumam gerar críticas mais honestas no início da elicitação?',
          back: 'Porque seu aspecto inacabado evita distrações com cores/fontes e deixa o usuário mais à vontade para sugerir mudanças estruturais sem sentir que está desperdiçando trabalho pronto.',
        },
        {
          id: 'esp-02-5-f4',
          front: 'Em termos de requisitos, onde foca inicialmente o protótipo descartável vs. o evolutivo?',
          back: 'O descartável foca nos requisitos mal compreendidos (para esclarecê-los); o evolutivo foca inicialmente nos requisitos bem compreendidos (para construir base estável e incremental).',
        },
      ],
    },
    questions: [
      {
        id: 'esp-02-5-q1',
        difficulty: 'easy',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'No início do projeto de um novo portal de eventos da UFMS, a equipe de UX elaborou três artefatos distintos: (1) um esboço estrutural em tons de cinza indicando apenas a posição de menus, caixas e botões; (2) uma imagem estática com paleta de cores oficial, tipografia e ícones definitivos; e (3) um modelo digital clicável que simula a navegação completa de inscrição. Esses artefatos são denominados, respectivamente:',
        options: [
          {
            key: 'A',
            text: 'Mockup, wireframe e baseline.',
            explanation: 'Incorreta. Inverte wireframe e mockup, e baseline não é um modelo navegável de interface.',
          },
          {
            key: 'B',
            text: 'Protótipo funcional, tabela de decisão e wireframe.',
            explanation: 'Incorreta. O esboço em tons de cinza é wireframe, não protótipo funcional, e tabela de decisão é artefato lógico-tabular.',
          },
          {
            key: 'C',
            text: 'Wireframe, protótipo evolutivo e diagrama de classes.',
            explanation: 'Incorreta. Uma imagem estática estilizada é mockup, não protótipo evolutivo, e o modelo clicável é protótipo interativo.',
          },
          {
            key: 'D',
            text: 'Mockup, protótipo em papel e SRS.',
            explanation: 'Incorreta. O primeiro é wireframe (esqueleto), o segundo é mockup (visual estático) e o terceiro é protótipo interativo.',
          },
          {
            key: 'E',
            text: 'Wireframe, mockup e protótipo interativo.',
            explanation: 'Correta! Wireframe = esqueleto estrutural de baixa fidelidade; mockup = representação visual detalhada e estática; protótipo interativo = simulação clicável de fluxos e comportamento.',
          },
        ],
        correct_option: 'E',
        general_commentary:
          'Trinca muito cobrada em UX e Engenharia de Requisitos: Wireframe (estrutura) → Mockup (estética estática) → Protótipo (interatividade).',
        legal_or_normative_ref: 'Wiegers & Beatty — Software Requirements, 3ª ed. (Cap. 15 — Prototypes); Rogers, Sharp & Preece — Design de Interação.',
        tags: ['Wireframe', 'Mockup', 'Protótipo', 'Fidelidade'],
      },
      {
        id: 'esp-02-5-q2',
        difficulty: 'medium',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Para validar rapidamente as telas de um sistema de gestão de frotas, a equipe montou em cinco dias uma aplicação com banco de dados em memória, senhas fixas no código, sem tratamento de erros e sem testes de carga. Encantada com o visual na demonstração, a diretoria solicitou que aquela mesma versão fosse liberada imediatamente para uso definitivo de todos os câmpus. Esse cenário ilustra um risco clássico de:',
        options: [
          {
            key: 'A',
            text: 'Especificação formal em notação Z com excesso de rigor matemático.',
            explanation: 'Incorreta. O cenário descreve prototipação rápida de interface sem RNFs, oposto de métodos formais.',
          },
          {
            key: 'B',
            text: 'Adoção correta de protótipo evolutivo, já que senhas fixas aceleram a implantação em produção.',
            explanation: 'Incorreta. Protótipos evolutivos exigem qualidade, arquitetura e segurança desde o início; senhas fixas no código são vulnerabilidade grave.',
          },
          {
            key: 'C',
            text: 'Pressão para colocar um protótipo descartável em produção, negligenciando requisitos não funcionais e gerando severa dívida técnica.',
            explanation: 'Correta! Pressman e Sommerville alertam que o principal perigo da prototipação descartável é o cliente enxergar "software funcionando" e pressionar pela entrega imediata sem segurança, confiabilidade, desempenho ou manutenibilidade.',
          },
          {
            key: 'D',
            text: 'Triangulação excessiva de técnicas de coleta de dados.',
            explanation: 'Incorreta. Não há excesso de triangulação, mas má gestão de expectativas sobre o papel de um protótipo descartável.',
          },
          {
            key: 'E',
            text: 'Inspeção formal de Fagan conduzida sem escriba.',
            explanation: 'Incorreta. O episódio trata de uso indevido de protótipo descartável, não de reunião de inspeção.',
          },
        ],
        correct_option: 'C',
        general_commentary:
          'Ao apresentar um protótipo descartável, o analista deve deixar explícito no acordo com os stakeholders que se trata de artefato exploratório para validação e que o código será descartado antes da construção definitiva.',
        legal_or_normative_ref: 'Pressman & Maxim — Engenharia de Software, 8ª/9ª ed. (Modelo de Prototipação); Sommerville, 10ª ed. (Cap. 2 e Cap. 4).',
        tags: ['Protótipo descartável', 'Riscos', 'Pressman', 'Sommerville'],
      },
      {
        id: 'esp-02-5-q3',
        difficulty: 'hard',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Sobre as diferenças entre prototipação descartável (exploratória) e desenvolvimento por prototipação evolutiva, segundo Ian Sommerville, assinale a opção CORRETA:',
        options: [
          {
            key: 'A',
            text: 'A prototipação descartável deve iniciar pelos requisitos mais bem compreendidos e estáveis, adiando os requisitos obscuros para depois da implantação.',
            explanation: 'Incorreta. O objetivo do protótipo descartável é justamente atacar primeiro os requisitos *mal compreendidos* para reduzir incertezas antes de construir o sistema real.',
          },
          {
            key: 'B',
            text: 'A prototipação evolutiva inicia-se pelos requisitos mais bem compreendidos, exigindo padrões adequados de engenharia porque o artefato será refinado até constituir o produto final; já a descartável prioriza esclarecer requisitos mal compreendidos e tem seu código descartado.',
            explanation: 'Correta! Esse é exatamente o contraste destacado por Sommerville entre abordagem evolutiva (base sólida sobre o que é bem compreendido) e descartável (exploração rápida do que é incerto).',
          },
          {
            key: 'C',
            text: 'Na prototipação descartável, é obrigatório otimizar desempenho, escalabilidade, documentação completa e tolerância a falhas antes da primeira demonstração ao usuário.',
            explanation: 'Incorreta. Otimizar todos os RNFs num protótipo descartável anularia sua principal vantagem (rapidez e baixo custo para validar requisitos incertos).',
          },
          {
            key: 'D',
            text: 'A prototipação de alta fidelidade é sempre preferível à prototipação em papel na primeira semana de descoberta, por ter menor custo e maior facilidade de descarte.',
            explanation: 'Incorreta. Protótipos em papel (baixa fidelidade) são muito mais baratos, rápidos e fáceis de descartar nas fases iniciais de descoberta.',
          },
          {
            key: 'E',
            text: 'O uso de protótipos elimina a necessidade de documentar requisitos não funcionais e de manter uma especificação formal em contratos públicos.',
            explanation: 'Incorreta. Protótipos normalmente não evidenciam adequadamente RNFs (como disponibilidade, segurança, conformidade legal) e não dispensam a documentação formal de requisitos.',
          },
        ],
        correct_option: 'B',
        general_commentary:
          'Memorize a inversão de Sommerville: Descartável → começa pelo **incerto** (para aprender e jogar fora); Evolutivo → começa pelo **certo** (para crescer com qualidade até produção).',
        legal_or_normative_ref: 'Sommerville — Engenharia de Software, 9ª/10ª ed. (Cap. 2 e Cap. 4 — Prototipação).',
        tags: ['Protótipo evolutivo', 'Protótipo descartável', 'Sommerville', 'Fidelidade'],
      },
    ],
  },

  'esp-02-6': {
    itemId: 'esp-02-6',
    readingTimeMinutes: 14,
    keywords: [
      'Casos de uso',
      'UML',
      'Include e Extend',
      'Generalização',
      'Ator primário',
      'Cockburn',
      'Larman',
      'Use Case Patterns',
    ],
    theoryMarkdown: `# Casos de Uso e Padrões de Casos de Uso (*Use Case Patterns*)

Criados por Ivar Jacobson e incorporados à **UML**, os **casos de uso** capturam **requisitos funcionais** descrevendo interações entre agentes externos (**atores**) e o sistema para produzir um **resultado de valor observável**.

## Elementos do Diagrama de Casos de Uso (UML 2.5)

- **Fronteira do sistema (*subject*):** retângulo que separa o que está dentro (elipses de casos de uso) do que está fora (atores).
- **Ator:** **papel** desempenhado por pessoa, organização, hardware ou **outro sistema externo** (nunca um nome próprio como "Maria", mas o papel *Discente* ou *Sistema Gov.br*).
  - **Ator primário:** dispara o caso de uso para alcançar seu objetivo principal (usual à esquerda).
  - **Ator secundário (de suporte):** presta serviço ao sistema durante a execução, como *gateway* de e-mail ou SIAFI (usual à direita).
- **Caso de uso:** elipse nomeada por **verbo no infinitivo + objeto** (ex.: *Solicitar Matrícula*).

## Relacionamentos UML — Atenção Total às Setas!

| Relacionamento | Notação da Seta | Direção Obrigatória | Semântica |
| --- | --- | --- | --- |
| **Associação** | Linha contínua | Ator — Caso de Uso | Comunicação/interação |
| **\`«include»\`** | Tracejada, ponta aberta | **BASE → INCLUÍDO** | **Obrigatório**: sempre executado; reutiliza comportamento comum |
| **\`«extend»\`** | Tracejada, ponta aberta | **EXTENSOR → BASE** | **Opcional / condicional**: inserido em *extension point* se condição ocorrer |
| **Generalização** | Contínua, triângulo vazio | **FILHO → PAI** | Herança entre **Ator → Ator** ou **Caso de Uso → Caso de Uso** |

*Exemplo UFMS:* **Solicitar Matrícula** \`«include»\` → **Autenticar Usuário** (obrigatório). Já **Solicitar Aproveitamento de Disciplina** \`«extend»\` → **Solicitar Matrícula** (opcional; a seta **aponta para a base**!).

## Especificação Textual (Larman e Cockburn)

O diagrama mostra apenas o panorama; a riqueza do requisito está no **texto**!
- **Formatos segundo Craig Larman:** *breve* (1 parágrafo do cenário principal), *casual* (parágrafos informais incluindo alguns alternativos) e *completo / detalhado* (*fully dressed*).
- **Campos do template completo:** ID/Nome, Atores (primário/secundário), Objetivo, **Pré-condições** (verdadeiras antes de iniciar), **Pós-condições** (garantias de sucesso e mínimas ao final), **Cenário Principal de Sucesso** (*happy path*), **Fluxos Alternativos** (variações válidas que contornam ou complementam o fluxo) e **Fluxos de Exceção** (erros/falhas que impedem o sucesso normal).
- **Níveis de objetivo (Alistair Cockburn):** *Sumário (nuvem)*, ***Objetivo do Usuário (nível do mar — foco principal da ER)*** e *Subfunção (peixe/submarino — evitar excesso)*.

## Padrões de Casos de Uso (*Use Case Patterns*)

- **Adolph, Bramble, Cockburn & Pols (*Patterns for Effective Use Cases*):** catalogam padrões para **redigir e estruturar** bons casos de uso, como *UserValuedTransactions* (cada caso de uso entrega valor ao ator), *CompleteSingleGoal*, *VerbPhraseName*, *TechnologyNeutral* (evitar detalhes de UI como "clicar no botão verde"), *ScenarioPlusFragments* e *TwoTierReview*.
- **Padrões recorrentes de modelagem:**
  - **CRUD (*Create, Read, Update, Delete*):** agrupar manutenção cadastral simples (ex.: *Gerenciar Laboratórios*) em um único caso de uso para evitar explosão de elipses triviais.
  - **Busca/Consulta**, **Geração de Relatório**, **Autenticação/Autorização**, **Auditoria/Notificação** e **Fluxo de Aprovação (*Workflow*)**.

> **Atenção de Prova (FAPEC):** A pegadinha número 1 da UML é a **direção da seta de \`«extend»\`**: enquanto \`«include»\` sai da **Base → Incluído**, o \`«extend»\` sai do **Extensor → Base**! Além disso, **nunca** existe generalização entre um Ator e um Caso de Uso.`,
    review: {
      summaryBullets: [
        '**`«include»`:** seta tracejada **Base → Incluído**; execução **obrigatória** (a base depende do incluído).',
        '**`«extend»`:** seta tracejada **Extensor → Base**; execução **opcional/condicional** em *extension point* (a base independe do extensor).',
        '**Generalização:** linha contínua com triângulo vazio **Filho → Pai**; só liga Ator→Ator ou Caso de Uso→Caso de Uso.',
        '**Especificação textual (Larman/Cockburn):** breve, casual ou completa; foco no nível **objetivo do usuário (nível do mar)**.',
        '**Use Case Patterns (Adolph & Bramble / prática):** neutralidade tecnológica, transação de valor e agrupamento **CRUD** contra explosão de elipses.',
      ],
      mindMapMarkdown: `- Casos de Uso (UML 2.5)
  - Elementos
    - Fronteira do sistema (subject)
    - Atores (papéis externos: primário vs secundário; pode ser outro sistema)
    - Casos de uso (elipses: verbo no infinitivo + objeto)
  - Relacionamentos (Setas!)
    - Associação (Ator — UC)
    - «include» (Base --> Incluído | obrigatório)
    - «extend» (Extensor --> Base | opcional + extension point)
    - Generalização (Filho --|> Pai | herança)
  - Especificação Textual
    - Larman: breve, casual, completo (pré/pós, principal, alternativos, exceção)
    - Cockburn: nuvem (sumário), nível do mar (usuário), peixe (subfunção)
  - Use Case Patterns
    - Escrita (Adolph/Bramble): TechnologyNeutral, CompleteSingleGoal, VerbPhraseName
    - Domínio: CRUD, Busca, Relatório, Autorização, Workflow`,
      examTraps: [
        'Desenhar ou descrever a seta de `«extend»` partindo da base para o extensor (o correto é **Extensor → Base**, ao contrário do `«include»`).',
        'Achar que "ator" na UML é sempre um ser humano — sistemas externos, temporizadores e dispositivos de hardware também são atores quando interagem com o sistema.',
        'Confundir o caso de uso com decomposição funcional de telas/botões (transformar "Clicar em Salvar" ou "Abrir Tela" em elipse viola o princípio de valor observável).',
        'Achar que o caso de uso base conhece e depende do caso de uso extensor no `«extend»` (a base é completa por si só; quem conhece a base é o extensor).',
      ],
      checklist: [
        { id: 'esp-02-6-c1', label: 'Sei desenhar e interpretar sem errar a direção das setas de «include», «extend» e generalização.' },
        { id: 'esp-02-6-c2', label: 'Diferencio ator primário de ator secundário e sei que sistemas externos podem ser atores.' },
        { id: 'esp-02-6-c3', label: 'Conheço os campos do template completo (pré/pós-condições, cenário principal, alternativos e exceção).' },
        { id: 'esp-02-6-c4', label: 'Explico Use Case Patterns de Adolph/Bramble e quando consolidar operações em um caso de uso CRUD.' },
      ],
      flashcards: [
        {
          id: 'esp-02-6-f1',
          front: 'Qual a direção da seta em «include» e em «extend» na UML 2.5?',
          back: 'Em «include»: Base → Incluído (obrigatório). Em «extend»: Extensor → Base (opcional/condicional, via extension point). Ambas usam linha tracejada com seta aberta.',
        },
        {
          id: 'esp-02-6-f2',
          front: 'Um sistema externo (como Gov.br ou SIAFI) pode ser modelado como ator em um diagrama de casos de uso?',
          back: 'Sim! Ator representa qualquer papel externo que interage com o sistema — pessoas, organizações, hardware ou outros sistemas (geralmente como ator secundário/de suporte).',
        },
        {
          id: 'esp-02-6-f3',
          front: 'Qual é o nível de objetivo principal de Cockburn para escrever casos de uso de um sistema?',
          back: 'O nível do mar (Objetivo do Usuário / User Goal), que representa uma meta completa de valor realizada por um ator primário em uma sessão de trabalho.',
        },
        {
          id: 'esp-02-6-f4',
          front: 'Por que o padrão CRUD costuma agrupar Incluir, Consultar, Alterar e Excluir em um único caso de uso?',
          back: 'Para evitar a explosão de dezenas de casos de uso triviais e fragmentados quando as quatro operações compartilham o mesmo ator e regras simples (ex.: "Gerenciar Fornecedores").',
        },
      ],
    },
    questions: [
      {
        id: 'esp-02-6-q1',
        difficulty: 'easy',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Em um diagrama de casos de uso UML do sistema de concursos da UFMS, toda vez que o candidato executa "Realizar Inscrição", o sistema obrigatoriamente executa "Validar CPF". Além disso, apenas quando o candidato declarar baixa renda, poderá acionar opcionalmente o comportamento "Solicitar Isenção de Taxa" em um ponto de extensão. A modelagem correta desses dois relacionamentos é:',
        options: [
          {
            key: 'A',
            text: 'Seta «extend» de "Realizar Inscrição" para "Validar CPF" e seta «include» de "Realizar Inscrição" para "Solicitar Isenção de Taxa".',
            explanation: 'Incorreta. Inverte a semântica de obrigatoriedade («include») e opcionalidade («extend»).',
          },
          {
            key: 'B',
            text: 'Seta «include» de "Validar CPF" para "Realizar Inscrição" e seta «extend» de "Realizar Inscrição" para "Solicitar Isenção de Taxa".',
            explanation: 'Incorreta. As duas setas estão com a direção invertida em relação à especificação UML.',
          },
          {
            key: 'C',
            text: 'Generalização de "Realizar Inscrição" para ambos os casos de uso, por se tratarem de etapas sequenciais.',
            explanation: 'Incorreta. Generalização representa herança ("é um tipo de"), não inclusão obrigatória nem extensão condicional.',
          },
          {
            key: 'D',
            text: 'Seta tracejada «include» de "Realizar Inscrição" → "Validar CPF" e seta tracejada «extend» de "Solicitar Isenção de Taxa" → "Realizar Inscrição".',
            explanation: 'Correta! «include» (obrigatório) parte da base para o incluído; «extend» (opcional/condicional) parte do extensor para a base, ambas em linha tracejada com seta aberta.',
          },
          {
            key: 'E',
            text: 'Seta tracejada «include» de "Realizar Inscrição" → "Validar CPF" e seta tracejada «extend» de "Realizar Inscrição" → "Solicitar Isenção de Taxa".',
            explanation: 'Incorreta. Embora o «include» esteja correto, a seta de «extend» foi desenhada na direção oposta (deve apontar do extensor para a base).',
          },
        ],
        correct_option: 'D',
        general_commentary:
          'Macete infalível para UML: pense em **dependência**! No «include», a base precisa do incluído (Base → Incluído). No «extend», o extensor se apoia na base, que vive bem sozinha (Extensor → Base).',
        legal_or_normative_ref: 'OMG — Unified Modeling Language (UML) Specification v2.5.1 (Cap. 18 — UseCases).',
        tags: ['UML', 'Casos de uso', 'Include', 'Extend'],
      },
      {
        id: 'esp-02-6-q2',
        difficulty: 'medium',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Na modelagem do caso de uso "Emitir Guia de Recolhimento da União (GRU)", o estudante acessa o portal para gerar o boleto, e o sistema acadêmico consulta externamente o web service do Tesouro Nacional (PagTesouro) para registrar o título. Em relação aos elementos da especificação e do diagrama UML, assinale a alternativa CORRETA:',
        options: [
          {
            key: 'A',
            text: 'O PagTesouro não pode ser representado como ator, pois a UML admite apenas seres humanos como atores.',
            explanation: 'Incorreta. Atores na UML representam papéis externos que interagem com o sistema, incluindo outros sistemas de software e dispositivos de hardware.',
          },
          {
            key: 'B',
            text: 'O estudante deve ser posicionado dentro do retângulo de fronteira do sistema, por ser usuário autenticado da universidade.',
            explanation: 'Incorreta. Todos os atores ficam obrigatoriamente *fora* da fronteira do sistema; apenas os casos de uso ficam dentro.',
          },
          {
            key: 'C',
            text: 'A queda de comunicação com o web service externo deve ser descrita na seção de pré-condições, nunca como fluxo de exceção.',
            explanation: 'Incorreta. Falhas durante a execução pertencem aos fluxos de exceção; pré-condições descrevem o que deve ser verdadeiro *antes* do início do caso de uso.',
          },
          {
            key: 'D',
            text: 'Deve-se criar um relacionamento de generalização ligando o ator Estudante diretamente ao caso de uso "Emitir GRU".',
            explanation: 'Incorreta. Generalização nunca liga Ator a Caso de Uso; entre eles utiliza-se associação.',
          },
          {
            key: 'E',
            text: 'O Estudante é ator primário (inicia o caso de uso para obter seu objetivo) e o PagTesouro é ator secundário/de suporte (fornece serviço externo ao sistema).',
            explanation: 'Correta! O ator primário dispara o caso de uso buscando seu resultado de valor; o ator secundário apoia o sistema no cumprimento desse objetivo, podendo ser um sistema externo.',
          },
        ],
        correct_option: 'E',
        general_commentary:
          'Ator ≠ usuário humano: é qualquer entidade externa que troca mensagens com o sistema. Na especificação de Larman/Cockburn, erros de integração vão nos fluxos de exceção (ou extensões de falha), e garantias mínimas asseguram que o estado do sistema não fique corrompido.',
        legal_or_normative_ref: 'OMG UML 2.5.1; Craig Larman — Utilizando UML e Padrões, 3ª ed.; Cockburn — Writing Effective Use Cases.',
        tags: ['Ator primário', 'Ator secundário', 'Fronteira do sistema', 'Fluxo de exceção'],
      },
      {
        id: 'esp-02-6-q3',
        difficulty: 'hard',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Um analista revisou um catálogo de casos de uso e encontrou três problemas: (1) o cadastro simples de salas estava pulverizado em quatro casos de uso separados ("Incluir Sala", "Editar Sala", "Consultar Sala" e "Excluir Sala") com poucas linhas cada; (2) os passos textuais diziam "o usuário clica no botão azul #0055AA da barra superior e seleciona o checkbox"; e (3) havia uma elipse "Digitar senha" tratada como objetivo principal. À luz dos Use Case Patterns (Adolph, Bramble, Cockburn e Pols) e da abordagem de Cockburn/Larman, a correção mais adequada é:',
        options: [
          {
            key: 'A',
            text: 'Consolidar as operações simples no padrão CRUD ("Gerenciar Salas"), reescrever os passos de forma neutra em relação à tecnologia/interface (TechnologyNeutral) e elevar o nível de granularidade para objetivos de valor do usuário (nível do mar).',
            explanation: 'Correta! O padrão CRUD evita explosão de elipses triviais; a escrita neutra em tecnologia (TechnologyNeutral / estilo essencial de Larman) desacopla o requisito de detalhes voláteis de UI; e "Digitar senha" é subfunção/passo atômico, não um caso de uso de objetivo do usuário (nível do mar).',
          },
          {
            key: 'B',
            text: 'Dividir ainda mais cada cadastro em um caso de uso por campo de formulário e detalhar o código CSS de cada botão para garantir completude.',
            explanation: 'Incorreta. Pulverizar por campo é decomposição funcional excessiva (antipadrão), e fixar CSS acopla o requisito a detalhes voláteis de interface.',
          },
          {
            key: 'C',
            text: 'Eliminar todos os fluxos alternativos e de exceção, mantendo apenas o diagrama de elipses sem texto explicativo.',
            explanation: 'Incorreta. O diagrama é apenas um índice visual; os fluxos textuais (principal, alternativos e exceção) constituem a essência do caso de uso.',
          },
          {
            key: 'D',
            text: 'Rebaixar todos os casos de uso do sistema ao nível "peixe/submarino" de Cockburn, pois passos elementares de clique são o foco principal da Engenharia de Requisitos.',
            explanation: 'Incorreta. O foco principal da ER em Cockburn é o nível do mar (Objetivo do Usuário), não subfunções de baixo nível.',
          },
          {
            key: 'E',
            text: 'Substituir todos os verbos no infinitivo por substantivos puros (ex.: "Sala", "Senha") e incluir o esquema físico SQL no cenário principal.',
            explanation: 'Incorreta. O padrão VerbPhraseName recomenda verbo ativo + objeto (ex.: "Gerenciar Salas"), e esquema físico SQL viola a independência de implementação.',
          },
        ],
        correct_option: 'A',
        general_commentary:
          'Bons casos de uso seguem o "estilo essencial" (independente de UI/tecnologia), entregam valor observável em uma sessão (nível do mar de Cockburn) e usam o padrão CRUD com parcimônia para manter o modelo enxuto e legível.',
        legal_or_normative_ref: 'Adolph, Bramble, Cockburn & Pols — Patterns for Effective Use Cases; Cockburn — Writing Effective Use Cases; Larman, 3ª ed.',
        tags: ['Use Case Patterns', 'CRUD', 'Cockburn', 'TechnologyNeutral'],
      },
    ],
  },
};
