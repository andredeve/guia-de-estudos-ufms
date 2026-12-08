import type { EditalContentMap } from '../../types/editalContent';

export const ING_CONTENT: EditalContentMap = {
  'ing-01': {
    itemId: 'ing-01',
    readingTimeMinutes: 10,
    keywords: [
      'skimming',
      'sentido global',
      'topic sentence',
      'predição textual',
      'propósito comunicativo',
      'tom do autor',
      'inferência autorizada',
      'extrapolação',
    ],
    theoryMarkdown: `# Compreensão e Interpretação de Texto: Sentido Global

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

> **Atenção de Prova (FAPEC):** desconfie de alternativas com termos absolutistas (*sempre, nunca, todos, apenas, exclusivamente, definitivamente*) quando o texto original usar **atenuadores (*hedging*)** como *may, might, tend to, often, gradually, some, partially*.`,
    review: {
      summaryBullets: [
        '**Predição primeiro:** título, fonte, subtítulo e tipografia revelam o gênero e o tema antes da leitura detalhada.',
        '**Skimming = visão global:** leia título, introdução, tópicos frasais e conclusão para captar a ideia central sem travar em vocabulário desconhecido.',
        '**Topic sentence:** no inglês acadêmico/técnico, o núcleo do parágrafo geralmente abre o período e é detalhado depois.',
        '**Propósito e tom:** identifique verbos e adjetivos avaliativos (*cautious, neutral, critical*) para distinguir texto informativo de opinativo.',
        '**Inferência ≠ extrapolação:** inferir exige lastro textual explícito; extrapolar adiciona informações ou generalizações ausentes no trecho.',
      ],
      mindMapMarkdown: `- Sentido Global do Texto (ing-01)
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
    - Erros clássicos: extrapolação, redução e contradição`,
      examTraps: [
        'Confundir um exemplo secundário (supporting detail) com a ideia central (main idea / gist) do texto.',
        'Aceitar uma afirmação verdadeira no mundo real (ex.: norma de TI que você conhece), mas ausente no texto (extrapolação).',
        'Ignorar marcadores de atenuação (may, often, some, gradually) e marcar alternativas absolutistas (sempre, todos, jamais, elimina totalmente).',
        'Trocar skimming (sentido global/ideia principal) por scanning (busca rápida por dado específico como data, sigla ou percentual).',
      ],
      checklist: [
        {
          id: 'ing-01-c1',
          label: 'Consigo explicar a diferença prática entre predição, skimming e tópico frasal (topic sentence)?',
        },
        {
          id: 'ing-01-c2',
          label: 'Sei identificar o propósito comunicativo e o tom do autor a partir de pistas lexicais (hedging e adjetivos)?',
        },
        {
          id: 'ing-01-c3',
          label: 'Reconheço quando uma alternativa traz paráfrase fiel em vez de cópia literal de palavras do texto?',
        },
        {
          id: 'ing-01-c4',
          label: 'Distingo inferência autorizada de extrapolação, redução indevida e contradição em questões A–E?',
        },
      ],
      flashcards: [
        {
          id: 'ing-01-f1',
          front: 'Qual é o foco da estratégia de leitura chamada skimming?',
          back: 'Captar rapidamente o sentido global / ideia central (main idea) do texto, observando título, introdução, tópicos frasais (primeiras frases) e conclusão.',
        },
        {
          id: 'ing-01-f2',
          front: 'O que é o topic sentence e onde ele costuma aparecer em textos acadêmicos em inglês?',
          back: 'É a frase que sintetiza a ideia nuclear do parágrafo. Na escrita acadêmica/técnica em inglês (dedutiva), aparece normalmente logo na primeira frase.',
        },
        {
          id: 'ing-01-f3',
          front: 'Qual é a diferença entre inferência autorizada e extrapolação?',
          back: 'A inferência autorizada decorre logicamente de pistas presentes no texto; a extrapolação acrescenta conclusões, causas ou generalizações sem respaldo textual.',
        },
        {
          id: 'ing-01-f4',
          front: 'Como os marcadores de hedging (may, might, tend to, partially) ajudam a eliminar distratores?',
          back: 'Eles indicam cautela e grau moderado de certeza, permitindo descartar alternativas absolutistas com "sempre", "nunca", "todos" ou "garante 100%".',
        },
      ],
    },
    questions: [
      {
        id: 'ing-01-q1',
        difficulty: 'easy',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement: `Leia o texto a seguir:

> **Open-Source Governance in Public Universities**
> Across Latin America, federal universities are gradually replacing costly proprietary licenses with open-source administrative platforms. Rather than acting merely as a budget-cutting measure, this shift strengthens institutional autonomy and transparency. When internal IT teams control the source code, they can audit security vulnerabilities, integrate legacy academic databases, and share improvements with partner institutions. However, successful adoption demands continuous staff training and formal project governance; without clear maintenance policies, initially free software can quickly generate hidden operational costs.

Com base na estratégia de *skimming* (sentido global), no título e no tópico frasal, assinale a alternativa que expressa corretamente a ideia central do texto.`,
        options: [
          {
            key: 'A',
            text: 'A substituição de licenças proprietárias por software livre elimina definitivamente qualquer custo operacional nas universidades federais.',
            explanation:
              'Incorreta. Há contradição direta com o período final: sem políticas claras de manutenção, o software inicialmente gratuito pode gerar rapidamente custos operacionais ocultos ("hidden operational costs").',
          },
          {
            key: 'B',
            text: 'As equipes internas de TI resistem às plataformas de código aberto porque não conseguem auditar falhas de segurança em seu código-fonte.',
            explanation:
              'Incorreta. O texto afirma exatamente o oposto: quando as equipes internas controlam o código-fonte, podem auditar vulnerabilidades de segurança ("they can audit security vulnerabilities").',
          },
          {
            key: 'C',
            text: 'A adoção gradual de plataformas open-source por universidades públicas amplia autonomia e transparência além da economia, mas exige capacitação contínua e governança formal para evitar custos ocultos.',
            explanation:
              'Correta! Sintetiza de forma equilibrada o sentido global: o movimento gradual (título e tópico frasal), os ganhos institucionais além do corte de gastos e a ressalva final sobre treinamento e governança.',
          },
          {
            key: 'D',
            text: 'O artigo apresenta um tutorial técnico detalhado para migrar bancos de dados acadêmicos legados para provedores privados de nuvem.',
            explanation:
              'Incorreta. Há extrapolação e erro de propósito comunicativo: o texto é informativo/analítico, não é um tutorial nem menciona provedores privados de nuvem.',
          },
          {
            key: 'E',
            text: 'Todas as universidades latino-americanas já encerraram por completo seus contratos com fornecedores de software proprietário.',
            explanation:
              'Incorreta. Generalização absoluta indevida: o texto utiliza o presente contínuo com atenuador ("are gradually replacing"), indicando um processo gradual em andamento.',
          },
        ],
        correct_option: 'C',
        general_commentary:
          'Em questões de sentido global (skimming), a alternativa correta costuma integrar a tese de abertura (tópico frasal) e a ressalva introduzida por conector adversativo (aqui, "However"), evitando tanto recortes parciais quanto exageros absolutistas.',
        legal_or_normative_ref:
          'Edital UFMS 2026 — Língua Inglesa (item 1); Grellet, F. Developing Reading Skills (Cambridge University Press).',
        tags: ['skimming', 'sentido-global', 'topic-sentence', 'parafrase'],
      },
      {
        id: 'ing-01-q2',
        difficulty: 'medium',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement: `Leia a passagem a seguir:

> Generative AI coding assistants have reshaped daily software development, enabling engineers to draft boilerplate modules and unit tests in seconds. Yet recent empirical studies advise measured optimism. While junior developers report noticeable speed gains on routine tasks, repositories flooded with unreviewed generated snippets often suffer from duplicated logic and subtle architectural drift. Treating these tools as autonomous replacements rather than supervised collaborators overlooks the core essence of software engineering: long-term maintainability and explicit accountability.

Considerando as escolhas lexicais e a progressão argumentativa do texto, o propósito comunicativo predominante e o tom adotado pelo autor são, respectivamente:`,
        options: [
          {
            key: 'A',
            text: 'Ponderar ganhos e riscos dos assistentes de IA na programação, defendendo seu uso supervisionado — tom analítico e cauteloso.',
            explanation:
              'Correta! O autor reconhece benefícios práticos ("reshaped daily software development", "noticeable speed gains"), mas apresenta ressalvas baseadas em estudos ("advise measured optimism", "duplicated logic") e conclui defendendo supervisão humana — típico tom analítico e cauteloso.',
          },
          {
            key: 'B',
            text: 'Exigir o banimento imediato de ferramentas de IA generativa em repositórios de engenharia de software — tom alarmista e proibitivo.',
            explanation:
              'Incorreta. O autor não propõe proibir as ferramentas, mas usá-las como colaboradoras supervisionadas ("supervised collaborators"), em vez de substitutas autônomas.',
          },
          {
            key: 'C',
            text: 'Promover comercialmente um novo assistente de código voltado a desenvolvedores iniciantes — tom publicitário e entusiasmado.',
            explanation:
              'Incorreta. Não há propaganda de produto específico nem entusiasmo irrestrito; a expressão-chave é "measured optimism" (otimismo moderado/cauteloso).',
          },
          {
            key: 'D',
            text: 'Reconstituir cronologicamente a história das linguagens de programação e dos testes unitários — tom narrativo e nostálgico.',
            explanation:
              'Incorreta. O texto discute um fenômeno contemporâneo com foco argumentativo-analítico, sem relato cronológico ou nostalgia.',
          },
          {
            key: 'E',
            text: 'Ridicularizar desenvolvedores juniores que escrevem testes automatizados — tom sarcástico e depreciativo.',
            explanation:
              'Incorreta. Desenvolvedores juniores são citados de maneira neutra e factual por relatarem ganhos de velocidade em tarefas rotineiras, sem ironia ou depreciação.',
          },
        ],
        correct_option: 'A',
        general_commentary:
          'Pistas lexicais como "Yet", "empirical studies", "measured optimism" e "rather than" sinalizam equilíbrio argumentativo. Bancas de concurso frequentemente criam distratores extremando o tom do autor (alarmista, sarcástico, publicitário).',
        legal_or_normative_ref:
          'Edital UFMS 2026 — Língua Inglesa (item 1); Nuttall, C. Teaching Reading Skills in a Foreign Language.',
        tags: ['proposito-comunicativo', 'tom-do-autor', 'hedging', 'interpretacao'],
      },
      {
        id: 'ing-01-q3',
        difficulty: 'hard',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement: `Leia o texto a seguir:

> Many public agencies assume that adopting agile terminology automatically makes their software projects responsive. Teams rename monthly status meetings as "sprint reviews" and fill digital boards with color-coded cards, yet procurement rules, rigid annual budgets, and multi-layered approval gates remain untouched. In such environments, delivery cycles stay slow while developers experience higher administrative friction from maintaining both legacy reports and agile artifacts. True agility emerges only when governance structures evolve alongside engineering practices.

Com base **exclusivamente** no texto, assinale a única **inferência autorizada** (sem extrapolação, redução indevida ou contradição).`,
        options: [
          {
            key: 'A',
            text: 'A legislação brasileira de licitações proíbe formalmente a realização de reuniões denominadas sprint reviews em órgãos públicos.',
            explanation:
              'Incorreta. Trata-se de extrapolação: o texto não menciona o Brasil nem afirma que normas de compras proíbem reuniões ágeis; apenas aponta que regras de contratação permanecem inalteradas.',
          },
          {
            key: 'B',
            text: 'O uso de quadros digitais com cartões coloridos é a principal causa da lentidão nos ciclos de entrega de software.',
            explanation:
              'Incorreta. Trata-se de redução/distorção causal: os cartões são citados como exemplo de adoção superficial; a lentidão decorre da manutenção de regras rígidas e múltiplas camadas de aprovação.',
          },
          {
            key: 'C',
            text: 'Métodos ágeis são estruturalmente incompatíveis com qualquer órgão governamental ou universidade pública.',
            explanation:
              'Incorreta. Trata-se de contradição/generalização: a frase final indica que a agilidade verdadeira é possível desde que as estruturas de governança evoluam junto com as práticas de engenharia.',
          },
          {
            key: 'D',
            text: 'Os desenvolvedores do setor público recusam-se a preencher relatórios tradicionais por preferirem exclusivamente artefatos ágeis.',
            explanation:
              'Incorreta. Trata-se de extrapolação: o texto afirma que os desenvolvedores sofrem maior atrito administrativo por manterem ambos os controles, e não que se recusam a preenchê-los.',
          },
          {
            key: 'E',
            text: 'Adotar apenas rótulos e ritos ágeis superficiais, mantendo intacta a governança rígida, pode ampliar a carga burocrática da equipe sem acelerar as entregas.',
            explanation:
              'Correta! Infere-se diretamente da combinação entre a permanência das regras antigas ("remain untouched"), a manutenção de relatórios legados somados a artefatos ágeis ("higher administrative friction") e a continuidade de ciclos lentos ("delivery cycles stay slow").',
          },
        ],
        correct_option: 'E',
        general_commentary:
          'Para testar se uma inferência é autorizada, pergunte: "Consigo sublinhar exatamente as frases que comprovam cada parte desta alternativa?" Se precisar presumir uma lei, país ou intenção não escrita, é extrapolação.',
        legal_or_normative_ref:
          'Edital UFMS 2026 — Língua Inglesa (item 1); Grellet, F. Developing Reading Skills (estratégias de inferência).',
        tags: ['inferencia', 'extrapolacao', 'setor-publico', 'agilidade'],
      },
    ],
  },

  'ing-02': {
    itemId: 'ing-02',
    readingTimeMinutes: 12,
    keywords: [
      'scanning',
      'localização de ideias',
      'cognatos verdadeiros',
      'transparent words',
      'falsos cognatos',
      'false friends',
      'sensible vs sensitive',
    ],
    theoryMarkdown: `# Localização de Ideias e Palavras Cognatas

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

> **Atenção de Prova (FAPEC):** em questões de tradução contextual ou substituição lexical, **nunca** julgue um falso cognato isolado. Verifique a classe gramatical e o contexto: *novel approach* = "abordagem inédita"; *security notice* = "aviso de segurança"; *cloud fabric* = "malha de nuvem"; *job application* = "candidatura a vaga" (≠ *web application* = "aplicativo web").`,
    review: {
      summaryBullets: [
        '**Scanning = busca cirúrgica:** localize primeiro a âncora (data, número, sigla ou palavra-chave) no texto e só então leia a frase inteira ao redor.',
        '**Inversão de dados:** bancas trocam números entre duas entidades vizinhas (ex.: alunos × servidores, Fase 1 × Fase 2) — confira sujeito e complemento.',
        '**Actually ≠ currently:** *actually* = "na verdade"; "atualmente" é *currently* ou *nowadays*.',
        '**Sensible ≠ sensitive:** *sensible* = "sensato/razoável"; *sensitive* = "sensível" (como *sensitive data* = dados sensíveis na LGPD).',
        '**Polissemia em TI:** *library* (biblioteca de software), *policy* (diretriz de segurança), *resume* (retomar execução), *application* (aplicativo ou candidatura), *fabric* (malha).',
      ],
      mindMapMarkdown: `- Localização de Ideias e Cognatos (ing-02)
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
    - Adjetivos críticos: comprehensive, novel, sensible × sensitive`,
      examTraps: [
        'Traduzir "actually" como "atualmente" e "eventually" como "por acaso / de vez em quando" (o sentido correto é "na verdade" e "por fim/finalmente").',
        'Inverter o par parônimo "sensible" (sensato) e "sensitive" (sensível) em trechos sobre orçamento ou privacidade de dados.',
        'Confundir "pretend" (fingir) com "intend" (pretender), ou "attend" (comparecer/participar) com "atender alguém".',
        'No scanning, achar o número certo no texto e marcar a alternativa sem notar que a banca trocou a fase, a unidade ou a entidade associada.',
      ],
      checklist: [
        {
          id: 'ing-02-c1',
          label: 'Consigo localizar datas, siglas, percentuais e valores rapidamente usando scanning e conferir a quem pertencem?',
        },
        {
          id: 'ing-02-c2',
          label: 'Domino a diferença entre actually, currently e eventually sem hesitar?',
        },
        {
          id: 'ing-02-c3',
          label: 'Sei diferenciar sensible × sensitive, pretend × intend e push × pull em contextos de TI?',
        },
        {
          id: 'ing-02-c4',
          label: 'Reconheço o significado real de comprehensive, novel, resume, library, policy, notice, realize, prejudice, fabric, parents e data?',
        },
      ],
      flashcards: [
        {
          id: 'ing-02-f1',
          front: 'Qual é a diferença entre sensible e sensitive?',
          back: 'Sensible = sensato, prudente, razoável (ex.: sensible choice). Sensitive = sensível, delicado, sigiloso (ex.: sensitive personal data).',
        },
        {
          id: 'ing-02-f2',
          front: 'O que significam actually, currently e eventually?',
          back: 'Actually = na verdade / de fato; currently = atualmente / no momento; eventually = por fim / finalmente / com o tempo.',
        },
        {
          id: 'ing-02-f3',
          front: 'Traduza os falsos cognatos: comprehensive, novel, prejudice, parents e fabric.',
          back: 'Comprehensive = abrangente/completo; novel = novo/inédito (ou romance); prejudice = preconceito; parents = pais (pai e mãe); fabric = tecido (ou malha/estrutura em TI).',
        },
        {
          id: 'ing-02-f4',
          front: 'O que significam os verbos pretend, intend, attend, resume e realize?',
          back: 'Pretend = fingir; intend = pretender; attend = comparecer/participar de; resume = retomar/recomeçar; realize = perceber/dar-se conta (ou concretizar).',
        },
      ],
    },
    questions: [
      {
        id: 'ing-02-q1',
        difficulty: 'easy',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement: `Leia o informe técnico a seguir:

> Launched in March 2023 by the Digital Innovation Directorate (DID), Project Horizon modernized 14 academic portals across five regional campuses. During Phase 1, completed in November 2023, network latency dropped by 38%, serving approximately 26,400 active students and 1,850 staff members. Phase 2 began in February 2024 with a budget of BRL 4.2 million earmarked exclusively for Single Sign-On (SSO) integration and automated accessibility audits compliant with WCAG 2.1 standards. Full rollout is scheduled for August 2026.

Empregando a estratégia de *scanning* para localização de dados específicos, é correto afirmar, segundo o texto, que:`,
        options: [
          {
            key: 'A',
            text: 'A Fase 1 do Projeto Horizon foi concluída em março de 2023 e modernizou portais em 14 campi regionais.',
            explanation:
              'Incorreta. Março de 2023 foi o lançamento ("Launched in March 2023"); a Fase 1 foi concluída em novembro de 2023, e foram 14 portais em cinco campi regionais ("14 academic portals across five regional campuses").',
          },
          {
            key: 'B',
            text: 'O orçamento de BRL 4,2 milhões da Fase 2 foi destinado exclusivamente à integração de Single Sign-On (SSO) e a auditorias automatizadas de acessibilidade conforme a norma WCAG 2.1.',
            explanation:
              'Correta! Confirma-se literalmente no período: "Phase 2 began in February 2024 with a budget of BRL 4.2 million earmarked exclusively for Single Sign-On (SSO) integration and automated accessibility audits compliant with WCAG 2.1 standards."',
          },
          {
            key: 'C',
            text: 'A redução de 38% na latência da rede está prevista para ocorrer apenas em agosto de 2026.',
            explanation:
              'Incorreta. A queda de 38% na latência já ocorreu durante a Fase 1 ("dropped by 38%"); agosto de 2026 é o prazo da implantação completa ("Full rollout").',
          },
          {
            key: 'D',
            text: 'O projeto atende aproximadamente 26.400 servidores técnico-administrativos e 1.850 estudantes ativos.',
            explanation:
              'Incorreta. Clássica inversão numérica: o texto informa 26.400 estudantes ativos ("active students") e 1.850 servidores ("staff members").',
          },
          {
            key: 'E',
            text: 'A Diretoria de Inovação Digital (DID) iniciou a Fase 2 em novembro de 2023.',
            explanation:
              'Incorreta. Novembro de 2023 foi o término da Fase 1; a Fase 2 iniciou-se em fevereiro de 2024 ("began in February 2024").',
          },
        ],
        correct_option: 'B',
        general_commentary:
          'No scanning, localizar o número ou a data é apenas metade do trabalho: sempre leia quem praticou a ação, o verbo (passado × futuro) e a unidade associada, pois as bancas adoram permutar datas e quantidades entre fases vizinhas.',
        legal_or_normative_ref:
          'Edital UFMS 2026 — Língua Inglesa (item 2); Grellet, F. Developing Reading Skills (scanning).',
        tags: ['scanning', 'localizacao-de-dados', 'numeros-e-datas', 'siglas'],
      },
      {
        id: 'ing-02-q2',
        difficulty: 'medium',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement: `Leia o trecho a seguir:

> Several users assumed the legacy authentication module was deprecated; **actually**, it still validates daily logins for remote laboratories. After the security team updates the encryption **library**, the automated backup routine will **resume** at midnight. Although the migration encountered unexpected conflicts, the revised access **policy** will **eventually** unify every campus service under a single credential.

Os vocábulos destacados são falsos cognatos (*false friends*) frequentes em textos de tecnologia. Assinale a alternativa que apresenta a tradução contextualmente adequada para **todos** os cinco termos, na ordem em que ocorrem.`,
        options: [
          {
            key: 'A',
            text: 'atualmente — livraria — resumir — polícia — casualmente.',
            explanation:
              'Incorreta. Traz exatamente as cinco traduções literais enganosas dos falsos cognatos em vez de seus sentidos reais em inglês.',
          },
          {
            key: 'B',
            text: 'atualmente — biblioteca — retomar — política — ocasionalmente.',
            explanation:
              'Incorreta. Erra nas extremidades: "actually" significa "na verdade" (não "atualmente", que é "currently") e "eventually" significa "por fim/finalmente" (não "ocasionalmente").',
          },
          {
            key: 'C',
            text: 'na verdade — livraria — resumir — política — por acaso.',
            explanation:
              'Incorreta. "Library" é "biblioteca" (livraria = "bookstore"), "resume" é "retomar" (resumir = "summarize") e "eventually" é "por fim/finalmente".',
          },
          {
            key: 'D',
            text: 'na verdade — biblioteca — retomar — política (diretriz) — por fim / finalmente.',
            explanation:
              'Correta! Todos os cinco falsos cognatos estão fielmente traduzidos conforme o contexto de TI: actually (na verdade), library (biblioteca de criptografia), resume (retomar a rotina), policy (política/diretriz de acesso) e eventually (por fim/finalmente).',
          },
          {
            key: 'E',
            text: 'na verdade — biblioteca — currículo — polícia — raramente.',
            explanation:
              'Incorreta. Após "will", "resume" é verbo ("retomar"), não o substantivo "résumé" (currículo); além disso, "policy" não é "polícia" ("police") e "eventually" não significa "raramente".',
          },
        ],
        correct_option: 'D',
        general_commentary:
          'Observe sempre a classe gramatical: "will resume" exige verbo ("retomar"); "encryption library" é biblioteca de código; "access policy" é política/diretriz de acesso. O trio actually / currently / eventually é recordista em provas federais.',
        legal_or_normative_ref:
          'Edital UFMS 2026 — Língua Inglesa (item 2); Cambridge Dictionary — False Friends.',
        tags: ['falsos-cognatos', 'false-friends', 'vocabulario-ti', 'traducao-contextual'],
      },
      {
        id: 'ing-02-q3',
        difficulty: 'hard',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement: `Leia a passagem a seguir:

> When IT analysts **attend** stakeholder workshops, they should never **pretend** that a **novel** architecture solves every bottleneck overnight. A **comprehensive** risk assessment requires distinguishing between **sensible** budgetary limits and **sensitive** personal data protected by privacy laws. Only after testing prototypes with end users did the steering committee **realize** that legacy workflows needed redesign before any new software deployment.

Considerando o sentido contextual dos termos destacados (falsos cognatos e o par *sensible / sensitive*), assinale a alternativa **correta**.`,
        options: [
          {
            key: 'A',
            text: 'Attend equivale a "participar de / comparecer a"; pretend significa "fingir"; novel indica "novo / inédito"; comprehensive significa "abrangente / completo"; sensible refere-se a "sensato / razoável"; sensitive remete a "sensível"; e realize expressa "perceber / dar-se conta".',
            explanation:
              'Correta! Cada um dos sete termos corresponde exatamente ao seu valor semântico e sintático no trecho, incluindo o contraste clássico entre "sensible" (limites orçamentários sensatos) e "sensitive" (dados pessoais sensíveis).',
          },
          {
            key: 'B',
            text: 'Attend significa "atender clientes no balcão"; pretend equivale a "pretender / planejar"; e realize traduz-se como "executar uma tarefa".',
            explanation:
              'Incorreta. "Attend workshops" = participar/comparecer a oficinas; "pretend" = fingir (pretender é "intend"); "realize that..." = perceber / dar-se conta de que.',
          },
          {
            key: 'C',
            text: 'Novel refere-se a "romance literário"; comprehensive significa "compreensivo / empático"; e sensible indica dados "sensíveis" protegidos por lei.',
            explanation:
              'Incorreta. Como adjetivo antes de "architecture", "novel" significa "novo/inédito"; "comprehensive" é "abrangente/completo"; e "sensible" significa "sensato" (quem indica dados sensíveis é "sensitive").',
          },
          {
            key: 'D',
            text: 'Sensible e sensitive são sinônimos intercambiáveis no trecho, ambos traduzíveis por "sigiloso", enquanto pretend significa "ter a intenção de".',
            explanation:
              'Incorreta. O próprio texto contrapõe os termos ("distinguishing between sensible budgetary limits and sensitive personal data"): são parônimos de sentidos distintos. Além disso, "pretend" é "fingir".',
          },
          {
            key: 'E',
            text: 'Comprehensive equivale a "fácil de entender"; attend significa "aguardar"; e realize expressa "reduzir custos operacionais".',
            explanation:
              'Incorreta. "Fácil de entender" seria "comprehensible" (não "comprehensive", que é "abrangente"); "attend" não é "aguardar" ("wait for"); e "realize" no trecho indica percepção ("perceber").',
          },
        ],
        correct_option: 'A',
        general_commentary:
          'Guarde dois pares mortais de prova: sensible (sensato) × sensitive (sensível) e comprehensive (abrangente/completo) × comprehensible (compreensível). Em "did the committee realize that...", o verbo seguido de "that" quase sempre equivale a "perceber/dar-se conta".',
        legal_or_normative_ref:
          'Edital UFMS 2026 — Língua Inglesa (item 2); Swan, M. Practical English Usage (Oxford University Press).',
        tags: ['falsos-cognatos', 'sensible-sensitive', 'paronimos', 'comprehensive'],
      },
    ],
  },

  'ing-03': {
    itemId: 'ing-03',
    readingTimeMinutes: 13,
    keywords: [
      'discourse markers',
      'conectores',
      'phrasal verbs',
      'formação de palavras',
      'prefixos e sufixos',
      'contraste e concessão',
      'causa e efeito',
    ],
    theoryMarkdown: `# Conhecimento de Vocabulário Fundamental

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

> **Atenção de Prova (FAPEC):** duas trocas adoradas em concurso: (1) substituir *despite* por *although* sem reestruturar a frase (erro sintático!); e (2) confundir *unless* ("a menos que" = *if ... not*) com *until* ("até que") ou *besides* ("além disso") com *beside* ("ao lado de").`,
    review: {
      summaryBullets: [
        '**Although × despite:** *although / even though* exigem oração (sujeito + verbo); *despite / in spite of* exigem substantivo ou *-ing*.',
        '**Polissemia de conectores:** *since* e *as* podem indicar causa ("já que"); *while* pode indicar contraste ("ao passo que"); *yet* no início de frase significa "no entanto".',
        '**Unless = if not:** traduz-se por "a menos que / salvo se"; *provided that* e *as long as* = "desde que"; *otherwise* = "caso contrário".',
        '**Phrasal verbs têm sentido idiomático:** não traduza literalmente *carry out* (realizar), *roll out* (implantar), *look into* (investigar) ou *come up with* (propor/criar).',
        '**Afixos revelam sentido e classe:** *un-/dis-* (negação), *mis-* (erro), *-less* (sem), *-ful* (com), *-ness/-ment/-tion* (substantivo), *-able* (adjetivo), *-ly* (advérbio).',
      ],
      mindMapMarkdown: `- Vocabulário Fundamental (ing-03)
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
    - Sufixo adverbial: -ly`,
      examTraps: [
        'Substituir "despite" / "in spite of" por "although" diretamente antes de um substantivo (sem incluir sujeito e verbo).',
        'Traduzir "yet" sempre como "ainda": quando atua como conector entre orações, equivale a "contudo / no entanto".',
        'Traduzir "therefore / thus / hence" como causa em vez de consequência/conclusão (inversão lógica!).',
        'Achar que o prefixo "mis-" significa apenas negação neutra, quando ele expressa erro ou execução inadequada (ex.: misconfiguration = configuração incorreta).',
      ],
      checklist: [
        {
          id: 'ing-03-c1',
          label: 'Sei classificar rapidamente os conectores de contraste, causa, consequência, adição e condição?',
        },
        {
          id: 'ing-03-c2',
          label: 'Distingo o uso sintático de although/because (oração) frente a despite/in spite of/due to (sintagma nominal)?',
        },
        {
          id: 'ing-03-c3',
          label: 'Lembro o sentido idiomático dos 10 phrasal verbs essenciais (carry out, find out, point out, set up, roll out, shut down, look into, give up, come up with, deal with)?',
        },
        {
          id: 'ing-03-c4',
          label: 'Consigo deduzir palavras desconhecidas usando os afixos un-, dis-, mis-, -less, -ful, -ness, -ment, -tion, -able e -ly?',
        },
      ],
      flashcards: [
        {
          id: 'ing-03-f1',
          front: 'Qual é a diferença sintática entre although e despite (ou in spite of)?',
          back: 'Although exige oração completa (sujeito + verbo). Despite / in spite of exigem substantivo, pronome ou verbo em -ing (nunca "despite of"!).',
        },
        {
          id: 'ing-03-f2',
          front: 'Traduza os conectores de condição: unless, provided that, as long as e otherwise.',
          back: 'Unless = a menos que; provided that / as long as = desde que; otherwise = caso contrário.',
        },
        {
          id: 'ing-03-f3',
          front: 'O que significam os phrasal verbs roll out, look into, come up with e shut down?',
          back: 'Roll out = lançar/implantar gradualmente; look into = investigar; come up with = criar/propor (ideia ou solução); shut down = desligar/encerrar.',
        },
        {
          id: 'ing-03-f4',
          front: 'Que ideias e classes gramaticais os afixos mis-, -less, -ness e -able conferem às palavras?',
          back: 'mis- = erro/incorreção (prefixo); -less = ausência/"sem" (adjetivo); -ness = estado/qualidade (substantivo); -able = capacidade/possibilidade (adjetivo).',
        },
      ],
    },
    questions: [
      {
        id: 'ing-03-q1',
        difficulty: 'easy',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement: `Leia o texto a seguir:

> **Although** the university upgraded its primary database cluster last semester, portal slowdowns persisted throughout enrollment week due to peak authentication requests. **Therefore**, the infrastructure team redesigned the caching layer before the next academic term; **moreover**, they distributed read queries across three replica nodes. Analysts warned that response times would degrade again **unless** automated load testing became mandatory before every major release.

As relações lógico-semânticas estabelecidas pelos conectores destacados (*Although*, *Therefore*, *moreover* e *unless*) são, respectivamente:`,
        options: [
          {
            key: 'A',
            text: 'causa — contraste — condição — consequência.',
            explanation:
              'Incorreta. Nenhum dos quatro conectores foi classificado corretamente nessa ordem; "Although" não introduz causa, e "unless" não é consequência.',
          },
          {
            key: 'B',
            text: 'condição — adição — consequência — concessão.',
            explanation:
              'Incorreta. Inverte completamente os valores dos conectores: "Therefore" é conclusão/consequência e "moreover" é adição.',
          },
          {
            key: 'C',
            text: 'adição — concessão — causa — oposição.',
            explanation:
              'Incorreta. "Although" expressa concessão (não adição) e "moreover" expressa adição (não causa).',
          },
          {
            key: 'D',
            text: 'concessão/contraste — consequência/conclusão — adição — condição negativa.',
            explanation:
              'Correta! "Although" = embora (concessão/contraste); "Therefore" = portanto (consequência/conclusão); "moreover" = além disso (adição); "unless" = a menos que (condição negativa).',
          },
          {
            key: 'E',
            text: 'concessão/contraste — finalidade — alternância — comparação.',
            explanation:
              'Incorreta. Apenas "Although" está correto; "Therefore" não indica finalidade ("in order to"), "moreover" não indica alternância ("or / alternatively") e "unless" não expressa comparação.',
          },
        ],
        correct_option: 'D',
        general_commentary:
          'Os quatro grandes blocos de conectores cobrados pela FAPEC são contraste, causa/efeito, adição e condição. Mesmo sem conhecer todo o vocabulário técnico, mapear os conectores revela o esqueleto lógico do parágrafo.',
        legal_or_normative_ref:
          'Edital UFMS 2026 — Língua Inglesa (item 3); Murphy, R. English Grammar in Use (Cambridge University Press).',
        tags: ['conectores', 'discourse-markers', 'concessao', 'condicao'],
      },
      {
        id: 'ing-03-q2',
        difficulty: 'medium',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement: `Leia o trecho a seguir:

> Before engineers **roll out** the new academic scheduling module across all regional units, they must **carry out** an independent accessibility audit and **set up** an isolated staging environment. During a preliminary usability session, reviewers helped the project team **find out** why mobile menus failed to load on older devices and **point out** unclear error messages that confused first-year students.

Assinale a alternativa que apresenta equivalentes semânticos adequados em português para os *phrasal verbs* destacados, respeitando a ordem de ocorrência no texto.`,
        options: [
          {
            key: 'A',
            text: 'recolher — carregar para fora — encerrar — descartar — cancelar.',
            explanation:
              'Incorreta. Traduções literais ou invertidas: "carry out" não é "carregar para fora", e "set up" significa configurar/montar (encerrar seria "shut down").',
          },
          {
            key: 'B',
            text: 'lançar/implantar gradualmente — realizar/executar — configurar/montar — descobrir — apontar/destacar.',
            explanation:
              'Correta! Cada phrasal verb está fielmente traduzido no contexto de projetos de software: roll out (implantar), carry out (executar auditoria), set up (configurar ambiente), find out (descobrir o motivo) e point out (apontar/destacar mensagens).',
          },
          {
            key: 'C',
            text: 'adiar — transportar — desmontar — investigar superficialmente — apagar.',
            explanation:
              'Incorreta. "Adiar" seria "put off"; "carry out" é executar/realizar; "point out" é destacar/indicar, nunca apagar.',
          },
          {
            key: 'D',
            text: 'desativar — prosseguir — reiniciar — inventar — ocultar.',
            explanation:
              'Incorreta. "Desativar/desligar" equivale a "shut down"; "inventar/propor" aproxima-se de "come up with"; "find out" é descobrir algo que já existia.',
          },
          {
            key: 'E',
            text: 'suspender — desistir — atualizar — aprovar — rejeitar.',
            explanation:
              'Incorreta. "Desistir" seria "give up", não "carry out"; nenhum dos cinco significados corresponde ao emprego idiomático no trecho.',
          },
        ],
        correct_option: 'B',
        general_commentary:
          'Phrasal verbs têm significado próprio, distinto da soma isolada de verbo + partícula. Memorize-os sempre em colocações reais (chunks) de TI: roll out a module, carry out an audit, set up an environment, look into a bug.',
        legal_or_normative_ref:
          'Edital UFMS 2026 — Língua Inglesa (item 3); McCarthy, M. & O’Dell, F. English Phrasal Verbs in Use.',
        tags: ['phrasal-verbs', 'vocabulario-ti', 'expressoes-idiomaticas'],
      },
      {
        id: 'ing-03-q3',
        difficulty: 'hard',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement: `Leia a passagem a seguir:

> **Despite** stringent uptime targets established by the university governance board, an earlier **misconfiguration** rendered the backup gateway **unreliable** for nearly four hours. **Provided that** engineering teams automate configuration checks before deployment, similar outages can be prevented; **otherwise**, even minor security patches may cause **disruptive** downtime. Some departments still inspect server metrics manually, **whereas** others rely on continuous observability dashboards to detect failures **effortlessly**.

Analisando os conectores e os processos de formação de palavras presentes na passagem, assinale a afirmação **correta**.`,
        options: [
          {
            key: 'A',
            text: 'Despite pode ser substituído diretamente por although sem qualquer alteração sintática no sintagma "stringent uptime targets".',
            explanation:
              'Incorreta. "Despite" é preposição e rege sintagma nominal (ou -ing), enquanto "although" é conjunção subordinativa e exige oração com sujeito e verbo (ex.: "Although the board established stringent targets...").',
          },
          {
            key: 'B',
            text: 'Em misconfiguration e unreliable, os prefixos mis- e un- indicam, respectivamente, repetição e intensidade elevada.',
            explanation:
              'Incorreta. O prefixo "mis-" indica erro/modo incorreto (configuração incorreta) e "un-" expressa negação/oposição (não confiável). Repetição seria "re-".',
          },
          {
            key: 'C',
            text: 'Provided that expressa condição (equivalente a as long as), otherwise introduz a consequência da hipótese contrária ("caso contrário"), whereas marca contraste direto ("enquanto que"), e effortlessly combina -less (ausência) e -ly (advérbio de modo).',
            explanation:
              'Correta! Todas as classificações semânticas e morfológicas estão precisas: provided that = as long as ("desde que"); otherwise = "caso contrário"; whereas = contraste; effort + -less ("sem esforço", adj.) + -ly ("sem esforço / facilmente", adv.).',
          },
          {
            key: 'D',
            text: 'Os sufixos -able (em unreliable) e -ive (em disruptive) formam substantivos abstratos equivalentes aos terminados em -ness e -ment.',
            explanation:
              'Incorreta. Tanto "-able" quanto "-ive" são sufixos formadores de adjetivos (unreliable = não confiável; disruptive = disruptivo/perturbador). Substantivos abstratos usam -ness, -ment ou -tion.',
          },
          {
            key: 'E',
            text: 'O conector otherwise equivale semanticamente a nevertheless e furthermore, podendo ser traduzido no trecho por "além disso".',
            explanation:
              'Incorreta. "Otherwise" é condicional alternativo ("caso contrário"); "nevertheless" indica contraste ("no entanto"); e "furthermore" indica adição ("além disso"). São três classes distintas.',
          },
        ],
        correct_option: 'C',
        general_commentary:
          'Note o empilhamento de sufixos em inglês: substantivo (effort) → adjetivo negativo (effortless, com -less) → advérbio de modo (effortlessly, com -ly). Decompor a palavra em raiz + afixos resolve itens difíceis rapidamente.',
        legal_or_normative_ref:
          'Edital UFMS 2026 — Língua Inglesa (item 3); Quirk, R. et al. A Comprehensive Grammar of the English Language.',
        tags: ['conectores', 'prefixos-sufixos', 'morfologia', 'sintaxe-textual'],
      },
    ],
  },

  'ing-04': {
    itemId: 'ing-04',
    readingTimeMinutes: 14,
    keywords: [
      'referência pronominal',
      'tempos verbais',
      'voz passiva',
      'verbos modais',
      'formas em -ing',
      'noun phrases',
      'comparativos e superlativos',
    ],
    theoryMarkdown: `# Aspectos Gramaticais em Nível Funcional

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

- **Obrigação / necessidade:** **must** (forte/norma), **have to** (exigência externa). Atenção: *mustn't* = proibição; *don't have to* = falta de obrigação ("não precisa").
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

> **Atenção de Prova (FAPEC):** em *had been backed up*, há **dupla marcação** (Past Perfect + voz passiva). E jamais traduza toda palavra em *-ing* como "-ndo": só vira gerúndio contínuo em português quando acompanhada do verbo *to be* (ou equivalente progressivo)!`,
    review: {
      summaryBullets: [
        '**Former × latter:** *the former* retoma o primeiro de dois elementos citados; *the latter* retoma o segundo/último.',
        '**Present Perfect × Simple Past:** *has/have + V3* conecta passado ao presente (ou tempo indefinido); *Simple Past* encerra a ação em momento específico.',
        '**Voz passiva técnica (*be + V3*):** foque no objeto/processo recebido, não procure um agente humano obrigatório.',
        '**Modais calibram força:** *must / have to* (obrigação) > *should / ought to* (recomendação) > *may / could / might* (possibilidade).',
        '**Ordem inversa nos noun phrases:** o núcleo é o **último** substantivo da sequência (*public software project management **policy*** = política...).',
      ],
      mindMapMarkdown: `- Gramática Funcional (ing-04)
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
    - Comparativos (-er / more ... than) e superlativos (the -est / the most)`,
      examTraps: [
        'Inverter "the former" (1º citado) e "the latter" (2º citado) em questões de referência anafórica.',
        'Confundir "mustn’t" (proibição: "não deve/não pode") com "don’t have to" (ausência de obrigação: "não precisa").',
        'Traduzir "noun phrases" longos da esquerda para a direita, elegendo um adjetivo ou modificador como núcleo em vez do último substantivo.',
        'Traduzir toda palavra terminada em -ing como verbo no gerúndio ("-ndo"), ignorando seu papel de substantivo, adjetivo ou forma pós-preposição.',
      ],
      checklist: [
        {
          id: 'ing-04-c1',
          label: 'Consigo rastrear o antecedente de it, they, them, their, which, whose, that, this/these/those e former/latter?',
        },
        {
          id: 'ing-04-c2',
          label: 'Diferencio Simple Past, Present Perfect, Past Perfect e voz passiva na leitura de textos técnicos?',
        },
        {
          id: 'ing-04-c3',
          label: 'Sei distinguir o grau de obrigação/certeza de must, have to, should, ought to, can, could, may e might?',
        },
        {
          id: 'ing-04-c4',
          label: 'Traduzo corretamente sintagmas nominais longos (ordem inversa), as 4 funções do -ing e comparativos/superlativos?',
        },
      ],
      flashcards: [
        {
          id: 'ing-04-f1',
          front: 'Qual é a diferença entre the former e the latter em um parágrafo?',
          back: 'Dados dois elementos mencionados anteriormente, "the former" retoma o primeiro e "the latter" retoma o segundo (último).',
        },
        {
          id: 'ing-04-f2',
          front: 'Qual é a diferença de sentido entre mustn’t e don’t have to?',
          back: 'Mustn’t expressa proibição ("é proibido / não pode"). Don’t have to expressa falta de obrigação ("não precisa / é facultativo").',
        },
        {
          id: 'ing-04-f3',
          front: 'Como traduzir o sintagma nominal "public software project management policy"?',
          back: 'Comece pelo núcleo (último substantivo: policy) e volte: "política pública de gestão de projetos de software".',
        },
        {
          id: 'ing-04-f4',
          front: 'Cite as quatro funções principais da terminação -ing em inglês.',
          back: '1) Substantivo/gerúndio (sujeito ou objeto); 2) Após preposição (by analyzing); 3) Adjetivo pré-modificador (recurring errors); 4) Tempo verbal contínuo (be + -ing).',
        },
      ],
    },
    questions: [
      {
        id: 'ing-04-q1',
        difficulty: 'easy',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement: `Leia o texto a seguir:

> Software architects recently evaluated two integration strategies for the university portal: synchronous REST APIs and event-driven messaging queues. While the **former** simplifies immediate query responses, the **latter** absorbs sudden traffic spikes without dropping requests. Both approaches rely on strict documentation, **which** helps newly hired analysts audit workflows faster. The engineering unit also interviewed department managers **whose** legacy systems depend on nightly batch transfers, assuring **them** that existing files will remain compatible throughout the transition.

Quanto à coesão referencial (referência anafórica) no texto, assinale a alternativa que associa **corretamente** cada termo destacado ao seu referente.`,
        options: [
          {
            key: 'A',
            text: 'the former → event-driven messaging queues; the latter → synchronous REST APIs.',
            explanation:
              'Incorreta. Há inversão clássica: na lista "synchronous REST APIs and event-driven messaging queues", o primeiro (the former) é APIs REST síncronas e o segundo (the latter) é filas de mensagens.',
          },
          {
            key: 'B',
            text: 'which → immediate query responses; them → existing files.',
            explanation:
              'Incorreta. "Which" retoma o antecedente "strict documentation" (não "immediate query responses"), e "them" retoma os destinatários da garantia: "department managers" (não "existing files").',
          },
          {
            key: 'C',
            text: 'whose → software architects; the former → legacy systems.',
            explanation:
              'Incorreta. "Whose" liga "department managers" aos seus sistemas legados ("gerentes cujos sistemas legados..."), e "the former" aparece muito antes de "legacy systems".',
          },
          {
            key: 'D',
            text: 'them → newly hired analysts; which → sudden traffic spikes.',
            explanation:
              'Incorreta. A unidade de engenharia entrevistou os gerentes de departamento e assegurou a eles ("them" = department managers) a compatibilidade dos arquivos. "Which" refere-se a "strict documentation".',
          },
          {
            key: 'E',
            text: 'the former → synchronous REST APIs; the latter → event-driven messaging queues; which → strict documentation; whose → department managers; them → department managers.',
            explanation:
              'Correta! Todos os cinco elos anafóricos concordam em posição, número e sentido: the former (1º), the latter (2º), which (documentação rigorosa), whose (posse dos gerentes) e them (os próprios gerentes entrevistados).',
          },
        ],
        correct_option: 'E',
        general_commentary:
          'Dica mnemônica para nunca errar: Former começa com F (First = primeiro); Latter começa com L (Last = último). Em pronomes relativos, releia substituindo o pronome pelo candidato a referente para confirmar a lógica verbal.',
        legal_or_normative_ref:
          'Edital UFMS 2026 — Língua Inglesa (item 4); Swan, M. Practical English Usage (referência anafórica).',
        tags: ['referencia-pronominal', 'anafora', 'former-latter', 'coesao'],
      },
      {
        id: 'ing-04-q2',
        difficulty: 'medium',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement: `Leia a passagem a seguir:

> Since 2022, the university **has migrated** over 70% of its internal services to containerized environments. Before the final cutover took place last July, critical databases **had been backed up** across two geographically separated data centers. According to the new resilience standard, recovery drills **must** be executed twice a year, audit logs **should** be retained in immutable storage, and temporary service interruptions **might** occur during quarterly kernel upgrades.

Considerando o valor funcional dos tempos verbais, da voz passiva e dos verbos modais destacados, assinale a alternativa **correta**.`,
        options: [
          {
            key: 'A',
            text: 'has migrated está no Simple Past e indica uma migração encerrada definitivamente em 2022, sem vínculo com o presente.',
            explanation:
              'Incorreta. "has migrated" é Present Perfect (has + particípio) e, combinado com "Since 2022", expressa um processo iniciado em 2022 cujo resultado/andamento persiste no presente.',
          },
          {
            key: 'B',
            text: 'had been backed up está na voz ativa e indica que o backup foi feito depois da virada final ocorrida em julho passado.',
            explanation:
              'Incorreta. Duplo erro: a estrutura "had been + particípio" é voz passiva (os bancos sofreram a ação de backup) no Past Perfect, indicando anterioridade ("Before") em relação a "took place".',
          },
          {
            key: 'C',
            text: 'has migrated (Present Perfect) indica processo iniciado em 2022 com reflexo atual; had been backed up (Past Perfect passivo) marca ação anterior a took place; e must, should e might expressam, respectivamente, obrigação, recomendação e possibilidade.',
            explanation:
              'Correta! Descreve com precisão o papel funcional de cada forma verbal e a escala de modalidade: must (obrigação normativa), should (recomendação) e might (possibilidade moderada/remota).',
          },
          {
            key: 'D',
            text: 'must e might expressam o mesmo grau de obrigatoriedade, indicando recomendações opcionais aos administradores de TI.',
            explanation:
              'Incorreta. "must" impõe obrigação estrita ("devem obrigatoriamente"), ao passo que "might" indica apenas eventual possibilidade ("podem vir a ocorrer").',
          },
          {
            key: 'E',
            text: 'should indica proibição categórica de manter registros de auditoria em armazenamento imutável.',
            explanation:
              'Incorreta. "should" é afirmativo e expressa recomendação positiva ("devem/deveriam ser retidos"). Proibição seria "must not / may not".',
          },
        ],
        correct_option: 'C',
        general_commentary:
          'A combinação de Past Perfect passivo (had been + V3) com "before + Simple Past" é marca clássica de relatórios técnicos de incidentes e migrações. Nos modais, sempre cheque a escada: obrigação (must/have to) ≠ conselho (should/ought to) ≠ possibilidade (may/might/could).',
        legal_or_normative_ref:
          'Edital UFMS 2026 — Língua Inglesa (item 4); Murphy, R. English Grammar in Use (tenses, passive voice & modals).',
        tags: ['tempos-verbais', 'voz-passiva', 'verbos-modais', 'present-perfect'],
      },
      {
        id: 'ing-04-q3',
        difficulty: 'hard',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement: `Leia o texto a seguir:

> **Implementing** a **public software project management policy** requires **more transparent** metrics than informal spreadsheets can offer. By **analyzing** **recurring** bottlenecks across campus departments, the governance office published the **most consistent** annual report since the digital transformation program began. Currently, engineers are **testing** automated dashboards designed to shorten approval queues and make resource allocation significantly **faster**.

Sobre o sintagma nominal (*noun phrase*), as formas em *-ing* e os graus de comparação destacados, assinale a alternativa **correta**.`,
        options: [
          {
            key: 'A',
            text: 'O núcleo do sintagma nominal "public software project management policy" é "public", devendo ser traduzido como "público da política de gestão de software".',
            explanation:
              'Incorreta. No sintagma nominal inglês, os modificadores precedem o núcleo. O núcleo é o último substantivo ("policy"), lido da direita para a esquerda.',
          },
          {
            key: 'B',
            text: 'As quatro formas em -ing (Implementing, analyzing, recurring e testing) funcionam como verbos no Present Continuous e devem ser traduzidas com a terminação "-ndo".',
            explanation:
              'Incorreta. Apenas "are testing" integra o Present Continuous. As demais atuam como sujeito substantivado, forma pós-preposição e adjetivo.',
          },
          {
            key: 'C',
            text: 'more transparent e faster são formas no grau superlativo, enquanto most consistent expressa comparativo de igualdade.',
            explanation:
              'Incorreta. "more transparent ... than" e "faster" são comparativos de superioridade, e "the most consistent" é superlativo de superioridade (igualdade usa "as ... as").',
          },
          {
            key: 'D',
            text: 'O núcleo de "public software project management policy" é "policy" ("política pública de gestão de projetos de software"); Implementing atua como sujeito substantivado, analyzing é regido pela preposição by, recurring funciona como adjetivo, testing integra o Present Continuous, more transparent e faster são comparativos de superioridade, e most consistent é superlativo de superioridade.',
            explanation:
              'Correta! Identifica com exatidão o núcleo do sintagma nominal em ordem inversa, diferencia cada uma das quatro funções sintáticas do sufixo -ing e classifica corretamente os graus comparativo (adjetivo longo e curto) e superlativo.',
          },
          {
            key: 'E',
            text: 'Em "By analyzing", a preposição by introduz o agente da voz passiva, e "recurring bottlenecks" significa "os gargalos estão recorrendo".',
            explanation:
              'Incorreta. A construção "by + -ing" indica meio/modo ("ao analisar / por meio da análise de"), não agente da passiva. Já "recurring" é adjetivo pré-modificador ("gargalos recorrentes").',
          },
        ],
        correct_option: 'D',
        general_commentary:
          'Este é o tripé sintático da leitura instrumental em TI: (1) ler noun phrases de trás para frente a partir do núcleo; (2) reconhecer as 4 funções do -ing sem vício do gerúndio; e (3) diferenciar comparativos (-er / more) de superlativos (-est / most).',
        legal_or_normative_ref:
          'Edital UFMS 2026 — Língua Inglesa (item 4); Quirk, R. et al. A Comprehensive Grammar of the English Language.',
        tags: ['noun-phrases', 'formas-ing', 'comparativos', 'superlativos'],
      },
    ],
  },
};
