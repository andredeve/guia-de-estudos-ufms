import type { EditalContentMap } from '../../types/editalContent';

export const POR_PART1_CONTENT: EditalContentMap = {
  'por-01': {
    itemId: 'por-01',
    readingTimeMinutes: 10,
    keywords: [
      'compreensão textual',
      'interpretação',
      'pressuposto',
      'subentendido',
      'extrapolação',
      'paráfrase',
      'tese e argumentos',
    ],
    theoryMarkdown: `# Compreensão e Interpretação de Textos

Na prova da FAPEC/UFMS, as questões de leitura representam a maior parcela de Língua Portuguesa. O primeiro passo para não cair em distratores é distinguir **o que o texto diz explicitamente** (compreensão) do **que ele autoriza concluir** (interpretação).

## Compreensão vs. Interpretação

| Critério | Compreensão | Interpretação |
| :--- | :--- | :--- |
| **Foco** | Superfície textual (dados explícitos) | Inferência lógica ancorada no texto |
| **Onde está a resposta?** | **Dentro** do texto (às vezes parafraseada) | **Além** da frase literal, mas sustentada por pistas |
| **Comandos típicos** | *"Segundo o texto..."*, *"O autor afirma que..."*, *"De acordo com o texto..."* | *"Infere-se que..."*, *"Depreende-se que..."*, *"Conclui-se que..."* |
| **Risco principal** | Trocar palavras e cair em alteração de sentido | Extrapolar com opiniões pessoais |

## Implícitos: Pressupostos e Subentendidos

- **Pressuposto:** ideia implícita **marcada linguisticamente** por um gatilho (verbos como *deixar de, continuar, voltar a*; advérbios como *ainda, já, até, apenas*; adjetivos avaliativos). É difícil de ser negado pelo autor sem contradição.
  - *Exemplo:* "A UFMS **continuou** expandindo seus serviços digitais." → Pressuposto: a UFMS já expandia esses serviços antes.
- **Subentendido:** insinuação **pragmática/contextual**, sem marca gramatical obrigatória. A responsabilidade interpretativa recai sobre o leitor, pois o emissor pode negar a intenção.
  - *Exemplo:* "Já são 18h e o relatório ainda está aberto na sua tela." → Subentendido possível: é hora de encerrar o expediente ou apressar a entrega.

## Os 3 Erros Clássicos de Leitura

1. **Extrapolação:** acrescentar informações, causas ou generalizações que o texto não sustenta (*"sempre"*, *"todos"*, *"unicamente"*, fatos externos verdadeiros no mundo real, mas ausentes no texto).
2. **Redução (ou restrição):** tomar uma parte pelo todo, ignorar exceções ou omitir condição essencial presente no texto.
3. **Contradição:** afirmar exatamente o oposto do que o texto declara ou inverter relação de causa e consequência.

## Tese, Argumentos e Paráfrase Fiel

- **Tese:** ponto de vista central defendido pelo autor (responde a *"o que ele quer provar?"*).
- **Argumentos:** razões que sustentam a tese (dados estatísticos, citação de autoridade, exemplificação, relação causa/consequência, alusão histórica).
- **Paráfrase fiel:** reescrita que altera a forma (sinônimos, ordem sintática, voz verbal) **preservando integralmente o sentido original**.

> **Atenção de Prova (FAPEC):** Uma alternativa pode ser **verdadeira no mundo real** e ainda assim estar **errada na questão** se o texto não a sustentar (extrapolação). Sempre valide quantificadores extremos (*apenas, jamais, todo, exclusivamente, sempre*) — eles costumam invalidar paráfrases.`,
    review: {
      summaryBullets: [
        '**Compreensão vs. Interpretação:** compreender é localizar o explícito; interpretar é realizar inferência logicamente autorizada pelas pistas textuais.',
        '**Pressuposto:** implícito com marca linguística (*ainda, já, deixar de, continuar*); não pode ser negado sem incoerência.',
        '**Subentendido:** implícito contextual/pragmático, sem marca formal obrigatória; o falante pode se esquivar dele.',
        '**Tríade do erro:** extrapolação (ir além), redução (restringir indevidamente) e contradição (inverter o sentido).',
        '**Paráfrase fiel:** muda o léxico ou a sintaxe, mantendo intactos a ideia central, o foco e as restrições do enunciado.',
      ],
      mindMapMarkdown: `- Leitura Textual (FAPEC)
  - Níveis de Leitura
    - Compreensão → explícito ("segundo o texto")
    - Interpretação → inferência autorizada ("infere-se")
  - Sentidos Implícitos
    - Pressuposto → gatilho linguístico (*já, ainda, parar de*)
    - Subentendido → inferência pragmática/contextual
  - Armadilhas (Erros Clássicos)
    - Extrapolação → adiciona o que não está lá
    - Redução → recorta parte e omite condição
    - Contradição → nega ou inverte o texto
  - Estrutura Argumentativa
    - Tese → ideia central defendida
    - Argumentos → dados, autoridade, exemplos, causa
    - Paráfrase → mesma ideia, nova formulação`,
      examTraps: [
        'Confundir verdade extratextual (conhecimento prévio sobre TI ou educação) com informação presente ou inferível do texto.',
        'Trocar pressuposto (marcado por palavras como *ainda*, *continuar*, *deixar de*) por subentendido (insinuação meramente contextual).',
        'Aceitar paráfrase com quantificadores absolutizantes (*todos, nunca, somente, exclusivamente*) quando o original usava termos modalizadores (*muitos, frequentemente, em geral*).',
        'Inverter causa e consequência ao resumir um parágrafo argumentativo.',
      ],
      checklist: [
        {
          id: 'por-01-c1',
          label: 'Sei diferenciar enunciados de compreensão ("segundo o texto") e de interpretação ("infere-se")?',
        },
        {
          id: 'por-01-c2',
          label: 'Consigo identificar marcadores linguísticos de pressuposição (*ainda, já, deixar de, voltar a*)?',
        },
        {
          id: 'por-01-c3',
          label: 'Reconheço rapidamente erros de extrapolação, redução e contradição nas alternativas?',
        },
        {
          id: 'por-01-c4',
          label: 'Separo com clareza a tese central dos argumentos de apoio e valido paráfrases sem mudar o escopo?',
        },
      ],
      flashcards: [
        {
          id: 'por-01-f1',
          front: 'Qual é a diferença essencial entre pressuposto e subentendido?',
          back: 'O pressuposto deixa marca linguística explícita (*ainda, deixar de, novamente*) e compromete o emissor; o subentendido nasce apenas do contexto/situação e pode ser negado pelo emissor.',
        },
        {
          id: 'por-01-f2',
          front: 'No enunciado "Infere-se / Depreende-se do texto que...", a questão cobra compreensão ou interpretação?',
          back: 'Interpretação: exige dedução lógica autorizada pelas pistas do texto, sem extrapolar.',
        },
        {
          id: 'por-01-f3',
          front: 'Qual erro de leitura ocorre quando a alternativa afirma algo verdadeiro na realidade, mas sem amparo no texto?',
          back: 'Extrapolação (viagem interpretativa): trazer informação externa não autorizada pelo texto.',
        },
        {
          id: 'por-01-f4',
          front: 'Em "O setor deixou de registrar falhas críticas em outubro", qual é o pressuposto e qual é o posto?',
          back: 'Posto (explícito): em outubro não houve registro de falhas críticas. Pressuposto (gatilho "deixou de"): antes de outubro, o setor registrava falhas críticas.',
        },
      ],
    },
    questions: [
      {
        id: 'por-01-q1',
        difficulty: 'easy',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Leia o fragmento a seguir:\n\n"A digitalização de processos administrativos nas universidades federais reduziu drasticamente o consumo de papel, mas ainda encontra resistência em setores acostumados a rotinas presenciais. Quando acompanhada de capacitação contínua, porém, a transição costuma gerar ganhos expressivos de transparência e celeridade."\n\nDe acordo com o texto, é correto afirmar que:',
        options: [
          {
            key: 'A',
            text: 'a digitalização eliminou totalmente o uso de papel e as rotinas presenciais nas universidades federais.',
            explanation:
              'Incorreta. Há extrapolação: o texto afirma que o consumo de papel foi reduzido drasticamente (não "eliminado totalmente") e que ainda existe resistência em setores ligados a rotinas presenciais.',
          },
          {
            key: 'B',
            text: 'a capacitação contínua favorece resultados positivos em transparência e rapidez durante a transição digital.',
            explanation:
              'Correta! É paráfrase fiel do segundo período: acompanhada de capacitação contínua, a transição costuma gerar ganhos expressivos de transparência e celeridade (rapidez).',
          },
          {
            key: 'C',
            text: 'todos os servidores técnico-administrativos resistem à informatização por falta de equipamentos adequados.',
            explanation:
              'Incorreta. Extrapola em dois pontos: o texto fala em "setores" (não "todos os servidores") e não menciona falta de equipamentos.',
          },
          {
            key: 'D',
            text: 'os ganhos de transparência ocorrem independentemente de qualquer treinamento das equipes envolvidas.',
            explanation:
              'Incorreta. Há redução/contradição: o texto condiciona os ganhos expressivos à presença de capacitação contínua ("Quando acompanhada de capacitação contínua...").',
          },
          {
            key: 'E',
            text: 'a resistência à digitalização tornou inviável o avanço da celeridade nos órgãos públicos estaduais.',
            explanation:
              'Incorreta. O texto trata de universidades federais (não órgãos estaduais) e não afirma que a resistência inviabilizou a transição.',
          },
        ],
        correct_option: 'B',
        general_commentary:
          'Em comandos de compreensão ("De acordo com o texto"), procure a paráfrase fiel que respeita modalizadores ("drasticamente", "costuma", "setores") e rejeite termos absolutos ("totalmente", "todos", "independentemente").',
        legal_or_normative_ref: 'Fiorin & Savioli, Para entender o texto — Compreensão e paráfrase.',
        tags: ['compreensão', 'paráfrase', 'extrapolação'],
      },
      {
        id: 'por-01-q2',
        difficulty: 'medium',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Considere a frase proferida em uma reunião de TI da UFMS:\n\n"A equipe de desenvolvimento voltou a adotar revisões semanais de código neste semestre."\n\nAssinale a alternativa que apresenta um **pressuposto** validado linguisticamente pela frase.',
        options: [
          {
            key: 'A',
            text: 'As revisões semanais eliminarão definitivamente todos os defeitos em produção.',
            explanation:
              'Incorreta. Trata-se de extrapolação sem qualquer suporte na frase apresentada.',
          },
          {
            key: 'B',
            text: 'A equipe foi advertida pela chefia imediata por entregar sistemas defeituosos.',
            explanation:
              'Incorreta. No máximo seria uma especulação/subentendido não comprovado; não há marcador linguístico de pressuposição para advertência.',
          },
          {
            key: 'C',
            text: 'As revisões de código continuarão sendo semanais nos próximos cinco anos.',
            explanation:
              'Incorreta. A frase restringe-se ao semestre atual e ao passado anterior; nada pressupõe sobre os próximos cinco anos.',
          },
          {
            key: 'D',
            text: 'A equipe já adotara revisões semanais de código anteriormente e interrompeu essa prática por algum período.',
            explanation:
              'Correta! A perífrase verbal "voltou a adotar" é marcador linguístico típico de pressuposição: pressupõe que a prática existiu antes, foi suspensa e agora foi retomada.',
          },
          {
            key: 'E',
            text: 'Os desenvolvedores jamais haviam realizado qualquer tipo de revisão de código antes deste semestre.',
            explanation:
              'Incorreta. Contradiz diretamente o pressuposto disparado pela expressão "voltou a adotar".',
          },
        ],
        correct_option: 'D',
        general_commentary:
          'Verbos aspectuais como "voltar a", "deixar de", "continuar a" e "passar a" são gatilhos clássicos de pressupostos em concursos: sempre mapeie o estado anterior implicado por eles.',
        legal_or_normative_ref: 'Fiorin & Savioli, Lições de texto — Pressupostos e subentendidos.',
        tags: ['pressuposto', 'implícitos', 'interpretação'],
      },
      {
        id: 'por-01-q3',
        difficulty: 'hard',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Leia o trecho:\n\n"Adotar ferramentas de inteligência artificial sem governança de dados não moderniza uma instituição; apenas acelera a produção de erros em escala. Antes de investir em algoritmos sofisticados, urge qualificar cadastros, definir responsabilidades e auditar fontes."\n\nAcerca da organização argumentativa e da distinção entre erros de leitura, assinale a análise **correta**.',
        options: [
          {
            key: 'A',
            text: 'Afirmar que "o autor condena o uso de inteligência artificial em qualquer instituição" configura erro de extrapolação/redução, pois a crítica recai sobre a adoção sem governança de dados.',
            explanation:
              'Correta! O autor não rejeita a IA de modo absoluto; ele critica adotá-la *sem governança de dados*, defendendo medidas prévias de qualificação, responsabilidade e auditoria.',
          },
          {
            key: 'B',
            text: 'A tese central do trecho é que algoritmos sofisticados são tecnicamente incapazes de operar com dados auditados.',
            explanation:
              'Incorreta. O trecho defende exatamente o oposto: que é necessário auditar fontes *antes* de investir em algoritmos sofisticados.',
          },
          {
            key: 'C',
            text: 'O segundo período contradiz o primeiro ao sugerir que a instituição nunca deverá investir em inteligência artificial.',
            explanation:
              'Incorreta. A expressão "Antes de investir" pressupõe justamente a possibilidade futura de investimento, em relação de complementaridade, não de contradição.',
          },
          {
            key: 'D',
            text: 'A expressão "apenas acelera a produção de erros" implica um subentendido elogioso à velocidade dos sistemas automatizados.',
            explanation:
              'Incorreta. O sentido é claramente crítico: a velocidade, sem governança, potencializa falhas ("erros em escala").',
          },
          {
            key: 'E',
            text: 'O autor emprega argumento de autoridade e dados estatísticos para comprovar que a governança de dados é dispensável.',
            explanation:
              'Incorreta. Não há citação de autoridade nem estatísticas no trecho, e a governança é tratada como indispensável, não dispensável.',
          },
        ],
        correct_option: 'A',
        general_commentary:
          'Em textos argumentativos, a FAPEC frequentemente transforma uma crítica **condicionada** ("fazer X sem Y gera erro") em rejeição **absoluta** ("nunca faça X"). Sempre identifique a restrição que delimita a tese.',
        legal_or_normative_ref: 'Koch & Elias, Ler e compreender os sentidos do texto.',
        tags: ['tese', 'argumentação', 'erros de leitura', 'interpretação'],
      },
    ],
  },

  'por-02': {
    itemId: 'por-02',
    readingTimeMinutes: 9,
    keywords: [
      'gêneros textuais',
      'tipos textuais',
      'tipologia textual',
      'injunção',
      'dissertação',
      'heterogeneidade tipológica',
      'Marcuschi',
    ],
    theoryMarkdown: `# Gêneros e Tipos Textuais

Uma das distinções mais cobradas em provas de Língua Portuguesa (fundamentada em **Luiz Antônio Marcuschi** e **Mikhail Bakhtin**) é a separação entre **tipos textuais** (sequências abstratas e limitadas) e **gêneros textuais** (realizações concretas e infinitas da vida social).

## Diferença Fundamental

| Critério | Tipo Textual (Tipologia) | Gênero Textual |
| :--- | :--- | :--- |
| **Quantidade** | **Limitada** (conjunto fechado: cerca de 5 tipos) | **Virtualmente infinita** (conjunto aberto e dinâmico) |
| **Natureza** | Sequência teórica definida por traços linguísticos internos | Texto concreto definido por função sociocomunicativa |
| **Critérios** | Tempos verbais, conectores, relações lógicas, léxico | Propósito, interlocutores, suporte, estilo, composição |
| **Exemplos** | Narração, descrição, exposição, argumentação, injunção | Edital, ofício, notícia, crônica, artigo de opinião, manual, e-mail, ata, receita |

## Os Principais Tipos Textuais

1. **Narração:** relata fatos e ações numa linha temporal, com enredo, personagens, tempo, espaço e narrador. Predominam verbos de ação no pretérito perfeito/imperfeito (*ex.: conto, fábula, romance, notícia*).
2. **Descrição:** retrata seres, objetos, ambientes ou processos em seus atributos (como uma "fotografia"). Predominam substantivos, adjetivos, locuções adjetivas e verbos de estado (*ser, estar, parecer*) no presente ou imperfeito (*ex.: laudo, cardápio, retrato falado*).
3. **Dissertação Expositiva (Exposição):** apresenta, informa ou explica conceitos e dados com objetividade, **sem** intenção central de convencer (*ex.: verbete de enciclopédia, relatório técnico, resumo, aula expositiva*).
4. **Dissertação Argumentativa:** defende uma **tese** por meio de argumentos para persuadir o leitor (*ex.: artigo de opinião, editorial, ensaio crítico, resenha crítica, petição*).
5. **Injunção:** orienta, instrui ou ordena comportamentos. Predominam verbos no imperativo, infinitivo ou futuro do presente com valor de obrigação.
   - *Subdivisão útil:* **instrucional** (permite adaptação: receita culinária, manual de usuário) vs. **prescritiva** (coercitiva/obrigatória: lei, edital de concurso, regimento, bula em advertências).

## Heterogeneidade e Predominância Tipológica

Na prática, **raramente um texto real apresenta apenas um tipo textual**. Os gêneros exibem **heterogeneidade tipológica** (misturam sequências), mas são classificados pela **sequência predominante**.
- *Exemplo 1:* Um **edital da UFMS** tem trechos expositivos (apresentação do cargo) e descritivos (requisitos), mas predomina o caráter **injuntivo/prescritivo** (regras de inscrição e prova).
- *Exemplo 2:* Uma **crônica** costuma mesclar narração, descrição e reflexão argumentativa.

> **Atenção de Prova (FAPEC):** Não confunda **notícia** (predominantemente informativa/narrativa, objetiva, impessoal) com **artigo de opinião** ou **editorial** (argumentativos, com tese). Lembre-se também de que **editorial** é a opinião do veículo (geralmente sem assinatura individual), enquanto o **artigo de opinião** é assinado pelo autor.`,
    review: {
      summaryBullets: [
        '**Tipo textual:** conjunto **finito** (narração, descrição, exposição, argumentação, injunção) definido por aspectos linguísticos.',
        '**Gênero textual:** conjunto **aberto/infinito** (ofício, edital, crônica, manual, e-mail) definido pela função sociocomunicativa.',
        '**Exposição vs. Argumentação:** a expositiva informa/explica sem defender tese; a argumentativa persuade com tese e argumentos.',
        '**Injunção:** guia/ordena ações (imperativo/infinitivo); pode ser instrucional (manual, receita) ou prescritiva (edital, lei).',
        '**Heterogeneidade:** um mesmo gênero combina vários tipos, sendo classificado pelo **tipo predominante**.',
      ],
      mindMapMarkdown: `- Gêneros e Tipos Textuais
  - Tipos Textuais (finitos / linguísticos)
    - Narração → ações no tempo, enredo, personagens
    - Descrição → atributos, verbos de estado, "retrato"
    - Exposição → informa/explica sem tese
    - Argumentação → defende tese, persuade
    - Injunção → instrui/prescreve (imperativo)
  - Gêneros Textuais (infinitos / sociais)
    - Jornalísticos → notícia, reportagem, editorial, artigo
    - Institucionais → ofício, edital, ata, relatório
    - Técnicos/Cotidianos → manual, receita, e-mail, bula
    - Literários → crônica, conto, romance, poema
  - Propriedade-chave
    - Heterogeneidade tipológica (mescla de tipos)
    - Classificação pela **predominância**`,
      examTraps: [
        'Chamar "receita", "ofício", "notícia" ou "edital" de *tipo textual* — eles são **gêneros textuais**.',
        'Afirmar que cada gênero admite apenas um único tipo textual puro (ignora a heterogeneidade tipológica).',
        'Classificar todo texto dissertativo como argumentativo, esquecendo a dissertação **expositiva** (informativa/conceitual).',
        'Confundir *editorial* (posição institucional do jornal, em regra não assinado) com *artigo de opinião* (assinado, responsabilidade do autor) ou *notícia* (relato objetivo).',
      ],
      checklist: [
        {
          id: 'por-02-c1',
          label: 'Sei distinguir rapidamente um *tipo textual* (5 categorias) de um *gênero textual* (práticas sociais)?',
        },
        {
          id: 'por-02-c2',
          label: 'Diferencio dissertação expositiva (explicar) de dissertação argumentativa (defender tese)?',
        },
        {
          id: 'por-02-c3',
          label: 'Identifico sequências injuntivas (instrucionais e prescritivas) pelos modos e tempos verbais?',
        },
        {
          id: 'por-02-c4',
          label: 'Consigo apontar o tipo predominante em um texto que mistura narração, descrição e opinião?',
        },
      ],
      flashcards: [
        {
          id: 'por-02-f1',
          front: 'Por que gêneros textuais podem surgir e desaparecer ao longo do tempo, enquanto tipos textuais são estáveis?',
          back: 'Porque gêneros são práticas sociocomunicativas moldadas pela cultura e tecnologia (ex.: telegrama caiu em desuso; *thread* e e-mail surgiram), já os tipos são estruturas linguísticas básicas.',
        },
        {
          id: 'por-02-f2',
          front: 'Qual é o tipo textual predominante em um manual de instalação de software e em um edital de concurso?',
          back: 'Tipo **injuntivo** (no manual, caráter instrucional; no edital, caráter prescritivo/coercitivo).',
        },
        {
          id: 'por-02-f3',
          front: 'O que é heterogeneidade tipológica?',
          back: 'É a coexistência de diferentes tipos textuais (sequências narrativas, descritivas, expositivas, argumentativas e injuntivas) dentro de um mesmo gênero textual concreto.',
        },
        {
          id: 'por-02-f4',
          front: 'Que traços verbais diferenciam, em regra, a descrição da narração?',
          back: 'A narração privilegia verbos de ação/dinâmicos (especialmente no pretérito perfeito) marcando progressão temporal; a descrição privilegia verbos de estado (*ser, estar, parecer*) no presente ou pretérito imperfeito, sem avanço temporal.',
        },
      ],
    },
    questions: [
      {
        id: 'por-02-q1',
        difficulty: 'easy',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Leia o trecho retirado de um documento interno da Agência de Tecnologia da Informação e Comunicação (Agetic/UFMS):\n\n"1. Acesse o portal de chamados com seu passaporte institucional. 2. Selecione a categoria *Sistemas Acadêmicos*. 3. Descreva o erro encontrado e anexe a captura de tela. 4. Aguarde a confirmação por e-mail em até 24 horas úteis."\n\nA tipologia textual predominante nesse trecho é:',
        options: [
          {
            key: 'A',
            text: 'narrativa.',
            explanation:
              'Incorreta. Não há relato de fatos ocorridos no tempo com personagens e enredo, mas sim orientações passo a passo.',
          },
          {
            key: 'B',
            text: 'descritiva.',
            explanation:
              'Incorreta. Embora o passo 3 contenha o verbo "descreva", o trecho não retrata atributos de um objeto/cenário; ele orienta o usuário a agir.',
          },
          {
            key: 'C',
            text: 'injuntiva.',
            explanation:
              'Correta! O emprego sequencial de verbos no imperativo ("Acesse", "Selecione", "Descreva", "anexe", "Aguarde") para instruir o procedimento do leitor caracteriza a tipologia injuntiva.',
          },
          {
            key: 'D',
            text: 'dissertativa-argumentativa.',
            explanation:
              'Incorreta. Não há defesa de tese controversa nem tentativa de persuasão por meio de argumentos.',
          },
          {
            key: 'E',
            text: 'poético-epistolar.',
            explanation:
              'Incorreta. Não corresponde a uma categoria da tipologia textual clássica; "carta" (epistolar) remete a gênero textual.',
          },
        ],
        correct_option: 'C',
        general_commentary:
          'Manuais, tutoriais, receitas, bulas e editais mobilizam comandos (imperativo, infinitivo ou futuro normativo), marca clássica da sequência **injuntiva**.',
        legal_or_normative_ref: 'Marcuschi, Produção textual, análise de gêneros e compreensão.',
        tags: ['tipologia textual', 'injunção', 'manual'],
      },
      {
        id: 'por-02-q2',
        difficulty: 'medium',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'No que se refere à diferença entre **tipos textuais** e **gêneros textuais**, assinale a alternativa **correta**.',
        options: [
          {
            key: 'A',
            text: 'Os tipos textuais são infinitos e se renovam continuamente conforme surgem novas mídias digitais.',
            explanation:
              'Incorreta. Inverte o conceito: são os **gêneros textuais** que formam conjunto aberto/infinito e se renovam com a sociedade e a tecnologia.',
          },
          {
            key: 'B',
            text: 'Ofício, ata de reunião, artigo de opinião e edital constituem exemplos clássicos de tipos textuais.',
            explanation:
              'Incorreta. Todos os citados são **gêneros textuais**, realizações concretas com função sociocomunicativa específica.',
          },
          {
            key: 'C',
            text: 'Cada gênero textual admite exclusivamente um único tipo textual, sob pena de perder sua coerência.',
            explanation:
              'Incorreta. Os gêneros são tipologicamente heterogêneos — combinam sequências diversas sem perda de coerência.',
          },
          {
            key: 'D',
            text: 'Os gêneros textuais são definidos apenas pela classe gramatical dos verbos e dos advérbios presentes no primeiro parágrafo.',
            explanation:
              'Incorreta. Os gêneros são definidos por propósitos comunicativos, contexto social, estilo, suporte e estrutura composicional.',
          },
          {
            key: 'E',
            text: 'Os tipos textuais abrangem um número limitado de categorias definidas por propriedades linguísticas, ao passo que os gêneros são textos materializados em situações comunicativas variadas.',
            explanation:
              'Correta! Sintetiza exatamente a formulação de Marcuschi: tipos = conjunto limitado de naturezas linguísticas; gêneros = textos empíricos e numerosos ligados a práticas sociais.',
          },
        ],
        correct_option: 'E',
        general_commentary:
          'Guarde a dupla de ouro: **Tipo** = finito, teórico, linguístico (5 modos). **Gênero** = infinito, concreto, sociocomunicativo (inúmeros formatos).',
        legal_or_normative_ref: 'Marcuschi, Gêneros textuais: definição e funcionalidade.',
        tags: ['gêneros textuais', 'tipos textuais', 'Marcuschi'],
      },
      {
        id: 'por-02-q3',
        difficulty: 'hard',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Analise o excerto a seguir:\n\n"Na manhã de sexta-feira, entrei na sala de servidores silenciosa, de piso elevado cinza e luzes verdes piscando em compasso regular. Enquanto observava os racks alinhados, pensei em como nossa memória institucional, antes guardada em pastas de papelão amareladas, hoje depende de impulsos elétricos tão frágeis quanto invisíveis. Talvez subestimemos o valor do backup até o instante exato em que perdemos o que parecia eterno."\n\nConsiderando a heterogeneidade tipológica e os gêneros textuais, o excerto:',
        options: [
          {
            key: 'A',
            text: 'pertence ao gênero *relatório técnico oficial*, por apresentar impessoalidade absoluta e sequência puramente expositiva.',
            explanation:
              'Incorreta. O texto é redigido em 1ª pessoa ("entrei", "pensei"), tem tom subjetivo/literário e mescla sequências, o que descaracteriza um relatório técnico oficial.',
          },
          {
            key: 'B',
            text: 'aproxima-se do gênero *crônica*, combinando sequências narrativa, descritiva e reflexivo-argumentativa a partir de um episódio cotidiano.',
            explanation:
              'Correta! Há narração ("entrei", "pensei"), descrição ("silenciosa, de piso elevado cinza e luzes verdes piscando") e reflexão subjetiva com ponto de vista sobre o cotidiano — traços marcantes da crônica.',
          },
          {
            key: 'C',
            text: 'exemplifica uma *notícia jornalística*, pois responde de maneira neutra e padronizada ao lide factual sem juízos de valor.',
            explanation:
              'Incorreta. Há forte subjetividade e reflexão pessoal ("Talvez subestimemos..."), incompatíveis com a neutralidade da notícia.',
          },
          {
            key: 'D',
            text: 'é exclusivamente *injuntivo*, visto que obriga o leitor a executar uma política institucional de backup.',
            explanation:
              'Incorreta. Não há comandos nem verbos no imperativo; a última frase formula uma ponderação ("Talvez subestimemos...").',
          },
          {
            key: 'E',
            text: 'constitui um *verbete de dicionário*, cuja finalidade é definir o vocábulo *backup* com precisão metalinguística.',
            explanation:
              'Incorreta. O termo *backup* não é definido; aparece inserido em uma reflexão sobre fragilidade da memória digital.',
          },
        ],
        correct_option: 'B',
        general_commentary:
          'A **crônica** é um dos gêneros favoritos da FAPEC justamente por reunir fatos do cotidiano, subjetividade, linguagem leve e mistura harmônica de narração, descrição e reflexão.',
        legal_or_normative_ref: 'Bakhtin, Estética da criação verbal; Marcuschi, Produção textual.',
        tags: ['crônica', 'heterogeneidade tipológica', 'gêneros textuais'],
      },
    ],
  },

  'por-03': {
    itemId: 'por-03',
    readingTimeMinutes: 8,
    keywords: [
      'funções da linguagem',
      'Roman Jakobson',
      'função referencial',
      'função emotiva',
      'função conativa',
      'função fática',
      'metalinguagem',
      'função poética',
    ],
    theoryMarkdown: `# Funções da Linguagem

O linguista **Roman Jakobson** estruturou o ato comunicativo em **6 elementos essenciais**. Cada vez que a mensagem se concentra prioritariamente em um desses elementos, destaca-se uma **função da linguagem** correspondente.

## Os 6 Elementos e as 6 Funções

| Elemento | Função da Linguagem | Foco / Finalidade | Marcas Linguísticas e Exemplos |
| :--- | :--- | :--- | :--- |
| **Referente (contexto)** | **Referencial** (ou denotativa) | Informar de modo objetivo e impessoal | 3ª pessoa, linguagem denotativa, dados. *Ex.: notícias, relatórios, textos científicos.* |
| **Emissor (remetente)** | **Emotiva** (ou expressiva) | Expressar sentimentos, opiniões e estados do emissor | 1ª pessoa, adjetivos subjetivos, interjeições, exclamações. *Ex.: diários, depoimentos, cartas pessoais.* |
| **Receptor (destinatário)** | **Conativa** (ou apelativa) | Influenciar, persuadir ou orientar o leitor/ouvinte | 2ª pessoa (ou *você*), **imperativo**, vocativos. *Ex.: propagandas, editais, manuais, discursos.* |
| **Canal (contato)** | **Fática** | Abrir, testar, manter ou encerrar o contato | Fórmulas de cumprimento e checagem: *"Alô?"*, *"Está me ouvindo?"*, *"Entende?"*, *"Até logo!"* |
| **Código** | **Metalinguística** | Usar o código para explicar o próprio código | Definições, glossários, gramáticas, dicionários, poema sobre fazer poesia, filme sobre cinema. |
| **Mensagem** | **Poética** | Valorizar a **forma** estética e expressiva da mensagem | Ritmo, rimas, aliterações, trocadilhos, figuras de linguagem. *Ex.: poemas, letras de música, slogans.* |

## Função Predominante vs. Secundária

As funções **não se excluem mutuamente**: um mesmo texto quase sempre combina várias delas.
- *Exemplo 1 (Publicidade):* *"Não deixe seu futuro para depois: estude, conquiste, brilhe!"* → Predomina a **conativa/apelativa** (convencer o leitor, verbos no imperativo), mas há função **poética** secundária (ritmo ternário e metáfora *brilhe*).
- *Exemplo 2 (Gramática/Dicionário):* *"Substantivo é a palavra que nomeia seres..."* → Predomina a **metalinguística** (língua explicando a língua), com apoio da **referencial** (objetividade).
- *Exemplo 3 (Poema sobre a escrita):* *"Lutar com palavras é a luta mais vã"* (Drummond) → Combina **poética** (ritmo/metáfora) e **metalinguística** (poesia falando de palavras).

> **Atenção de Prova (FAPEC):** Cuidado com dois sinônimos clássicos: **conativa = apelativa** (NÃO tem relação com *conotativa*!) e **referencial = denotativa/informativa**. Além disso, a função **poética** NÃO é exclusiva de poemas — aparece com força em provérbios, manchetes criativas e anúncios publicitários!`,
    review: {
      summaryBullets: [
        '**Referencial (denotativa):** foco no referente/assunto; objetividade e 3ª pessoa (notícia, relatório, ciência).',
        '**Emotiva (expressiva):** foco no emissor; subjetividade, 1ª pessoa, exclamações e interjeições.',
        '**Conativa (apelativa):** foco no receptor; persuasão/ordem com imperativo e vocativo (anúncio, manual, edital).',
        '**Fática:** foco no canal; abre, testa, prolonga ou fecha a comunicação (*"Alô?"*, *"Certo?"*, *"Tchau"*).',
        '**Metalinguística vs. Poética:** metalinguística foca o **código** (código sobre código); poética foca a **mensagem** (seleção/combinação estética).',
      ],
      mindMapMarkdown: `- Funções da Linguagem (Jakobson)
  - Referente → **Referencial / Denotativa**
    - 3ª pessoa, objetividade, dados
  - Emissor → **Emotiva / Expressiva**
    - 1ª pessoa, emoção, opinião
  - Receptor → **Conativa / Apelativa**
    - Imperativo, vocativo, persuasão
  - Canal → **Fática**
    - Teste/manutenção do contato (*"Alô?"*)
  - Código → **Metalinguística**
    - Dicionário, gramática, glossário
  - Mensagem → **Poética**
    - Ritmo, som, figuras, slogans`,
      examTraps: [
        'Confundir função **conativa** (= apelativa, foco no receptor) com sentido **conotativo** (= figurado).',
        'Achar que a função **poética** só existe em versos/poemas; ela também aparece em prosa literária, manchetes e slogans.',
        'Confundir função **referencial** com **metalinguística** em definições de dicionário: quando o objetivo é explicar uma palavra/símbolo do próprio código, prevalece a metalinguística.',
        'Tratar a frase *"Bom dia, pessoal, meu áudio está saindo bem?"* como referencial ou emotiva, quando o foco principal é testar o canal (função **fática**).',
      ],
      checklist: [
        {
          id: 'por-03-c1',
          label: 'Associo sem hesitar cada um dos 6 elementos de Jakobson à sua respectiva função?',
        },
        {
          id: 'por-03-c2',
          label: 'Conheço os sinônimos de prova (denotativa = referencial; expressiva = emotiva; apelativa = conativa)?',
        },
        {
          id: 'por-03-c3',
          label: 'Consigo identificar função metalinguística tanto em textos verbais quanto em exemplos visuais/técnicos?',
        },
        {
          id: 'por-03-c4',
          label: 'Diferencio a função predominante das funções secundárias em um anúncio ou poema?',
        },
      ],
      flashcards: [
        {
          id: 'por-03-f1',
          front: 'Qual elemento da comunicação corresponde à função fática e dê dois exemplos.',
          back: 'O **canal** (contato). Exemplos: *"Alô, está me escutando?"* e *"Perfeito, combinado, até amanhã!"*.',
        },
        {
          id: 'por-03-f2',
          front: 'Um manual de API que define "Endpoint é o endereço URL que recebe requisições HTTP" ilustra qual função?',
          back: '**Metalinguística** (com apoio da referencial), pois utiliza a linguagem para explicar termos de um código/glossário.',
        },
        {
          id: 'por-03-f3',
          front: 'Qual é a diferença entre *conativa* e *conotativa*?',
          back: '**Conativa** (= apelativa) é a função da linguagem centrada no receptor; **conotativa** refere-se ao sentido figurado das palavras.',
        },
        {
          id: 'por-03-f4',
          front: 'Por que o slogan "Comida boa, vida boa, escolha boa" apresenta função poética além da conativa?',
          back: 'Porque explora a repetição sonora e o paralelismo sintático (elaboração da própria **mensagem**) para reforçar o apelo ao consumidor.',
        },
      ],
    },
    questions: [
      {
        id: 'por-03-q1',
        difficulty: 'easy',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Durante uma videoconferência de alinhamento de projeto na UFMS, a coordenadora diz:\n\n"Bom dia, pessoal! Alô? Vocês estão me ouvindo bem? O slide apareceu aí? Certo, ok..."\n\nA função da linguagem **predominante** nessa fala é a:',
        options: [
          {
            key: 'A',
            text: 'fática.',
            explanation:
              'Correta! As expressões têm como finalidade abrir e testar o canal de comunicação (áudio e vídeo) entre os interlocutores, traço definidor da função fática.',
          },
          {
            key: 'B',
            text: 'metalinguística.',
            explanation:
              'Incorreta. A coordenadora não está definindo palavras nem explicando regras do código linguístico.',
          },
          {
            key: 'C',
            text: 'poética.',
            explanation:
              'Incorreta. Não há preocupação estética com ritmo, sonoridade ou figuras de linguagem.',
          },
          {
            key: 'D',
            text: 'emotiva.',
            explanation:
              'Incorreta. Embora haja exclamação em "Bom dia, pessoal!", o objetivo central não é expor sentimentos da emissora, e sim estabelecer contato.',
          },
          {
            key: 'E',
            text: 'referencial.',
            explanation:
              'Incorreta. A fala não transmite um conteúdo informativo objetivo sobre o projeto; apenas checa o funcionamento da ligação.',
          },
        ],
        correct_option: 'A',
        general_commentary:
          'Sempre que o enunciado verificar se o canal está ativo, iniciar uma conversa, preencher silêncios ("né?", "ham-ham", "ok") ou despedir-se, marque **função fática**.',
        legal_or_normative_ref: 'Roman Jakobson, Linguística e Comunicação — Funções da linguagem.',
        tags: ['função fática', 'Jakobson', 'canal'],
      },
      {
        id: 'por-03-q2',
        difficulty: 'medium',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Associe corretamente os enunciados às funções da linguagem predominantes:\n\nI. "A UFMS registrou aumento de 18% nas solicitações atendidas via sistema eletrônico em 2025."\nII. "Cidadão, proteja seus dados: atualize sua senha periodicamente e ative a verificação em duas etapas!"\nIII. "Confesso que fiquei profundamente emocionado ao ver o sistema que idealizei entrar no ar."\nIV. "*Algoritmo* (s.m.): sequência finita e ordenada de instruções executáveis para solucionar um problema."\n\nA sequência correta, de I a IV, é:',
        options: [
          {
            key: 'A',
            text: 'emotiva – poética – referencial – fática.',
            explanation:
              'Incorreta. O item I é objetivo (referencial), não emotivo, e o IV é definição de verbete (metalinguística), não fática.',
          },
          {
            key: 'B',
            text: 'referencial – metalinguística – conativa – poética.',
            explanation:
              'Incorreta. O item II usa vocativo e imperativo (conativa), e o III expressa sentimento em 1ª pessoa (emotiva).',
          },
          {
            key: 'C',
            text: 'referencial – conativa – emotiva – metalinguística.',
            explanation:
              'Correta! I: dado objetivo em 3ª pessoa (referencial); II: vocativo + imperativo voltado ao receptor (conativa); III: sentimento em 1ª pessoa (emotiva); IV: verbete explicando o próprio código (metalinguística).',
          },
          {
            key: 'D',
            text: 'conativa – referencial – emotiva – metalinguística.',
            explanation:
              'Incorreta. Inverte os itens I (referencial) e II (conativa).',
          },
          {
            key: 'E',
            text: 'referencial – conativa – poética – emotiva.',
            explanation:
              'Incorreta. O item III é emotivo (foco no estado afetivo do emissor) e o IV é metalinguístico (definição lexical).',
          },
        ],
        correct_option: 'C',
        general_commentary:
          'Questões de correspondência ficam rápidas procurando pistas formais: dado/3ª pessoa → referencial; vocativo/imperativo → conativa; 1ª pessoa + emoção → emotiva; verbete/definição → metalinguística.',
        legal_or_normative_ref: 'Roman Jakobson, Linguística e Comunicação.',
        tags: ['funções da linguagem', 'referencial', 'conativa', 'metalinguística'],
      },
      {
        id: 'por-03-q3',
        difficulty: 'hard',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Leia os versos adaptados como epígrafe de um curso de redação técnica:\n\n"Escrever é podar o excesso:\nmedir cada sílaba, pesar o verbo,\naté que a frase, enxuta e clara,\nmostre o que a própria língua guarda."\n\nAcerca das funções da linguagem presentes no texto, assinale a afirmação **correta**.',
        options: [
          {
            key: 'A',
            text: 'Há presença exclusiva da função referencial, pois o texto trata de redação técnica e impede qualquer traço subjetivo ou metafórico.',
            explanation:
              'Incorreta. As funções coexistem, e os versos recorrem a metáforas ("podar o excesso", "pesar o verbo") e forma poética, afastando-se da pura função referencial.',
          },
          {
            key: 'B',
            text: 'Predomina a função fática, já que os versos interrompem o discurso para testar a atenção do leitor.',
            explanation:
              'Incorreta. Não há checagem do canal de comunicação.',
          },
          {
            key: 'C',
            text: 'Predomina a função conativa, evidenciada pelo uso reiterado de vocativos e verbos no imperativo negativo.',
            explanation:
              'Incorreta. Não há vocativos nem verbos no imperativo; os verbos "podar", "medir" e "pesar" estão no infinitivo impessoal.',
          },
          {
            key: 'D',
            text: 'Não ocorre metalinguagem, porque a função metalinguística somente se manifesta em dicionários e gramáticas normativas.',
            explanation:
              'Incorreta. A metalinguagem ocorre sempre que o código fala de si mesmo — inclusive em poemas sobre o ato de escrever, músicas sobre compor e filmes sobre cinema.',
          },
          {
            key: 'E',
            text: 'Coexistem as funções poética e metalinguística, pois o texto elabora esteticamente a mensagem em versos metafóricos para refletir sobre o próprio ato de escrever e sobre a língua.',
            explanation:
              'Correta! A seleção metafórica e o ritmo em versos ativam a função **poética** (foco na mensagem), enquanto o tema — escrever, sílaba, verbo, frase, língua — ativa a função **metalinguística** (foco no código).',
          },
        ],
        correct_option: 'E',
        general_commentary:
          'Textos literários sobre a própria escrita (metapoesia) são o exemplo favorito das bancas para cobrar a **coexistência** das funções **poética** e **metalinguística**.',
        legal_or_normative_ref: 'Roman Jakobson, Linguística e Comunicação — Hierarquia das funções.',
        tags: ['função poética', 'metalinguagem', 'coexistência de funções'],
      },
    ],
  },

  'por-04': {
    itemId: 'por-04',
    readingTimeMinutes: 12,
    keywords: [
      'coesão referencial',
      'coesão sequencial',
      'anáfora e catáfora',
      'conectores',
      'coerência textual',
      'onde e aonde',
      'este e esse',
    ],
    theoryMarkdown: `# Coesão e Coerência Textual

Um texto bem construído depende de dois pilares complementares: a **coesão** (ligação formal na superfície do texto) e a **coerência** (construção lógica e semântica do sentido global).

- **Coesão sem coerência é possível?** Sim: conectivos corretos podem ligar ideias contraditórias (*"Estava chovendo forte, portanto o sol queimava a areia"*).
- **Coerência sem coesão explícita é possível?** Sim: a lógica e o contexto podem suprir conectivos (*"Olhou o monitor. Tela azul. Reiniciou o servidor."*).

## 1. Coesão Referencial

Retoma ou antecipa elementos no texto, evitando repetições desnecessárias:
- **Anáfora:** retoma termo **já citado** (*"A UFMS lançou o edital. **Ele** prevê vagas para TI."*).
- **Catáfora:** anuncia termo que **ainda será dito** (*"O foco é **este**: reduzir o tempo de resposta."*).
- **Elipse:** omissão de termo facilmente recuperável (*"Ana revisou o código; Pedro [revisou], os testes."*).
- **Substituição lexical:** uso de sinônimos, **hiperônimos** (*Linux → o sistema operacional*), **hipônimos**, epítetos ou nominalizações (*"Avaliaram o projeto. A **avaliação** foi positiva."*).

### Demonstrativos na Referência Textual e *Onde / Aonde*
- **Esse / essa / isso:** valor **anafórico** (retoma o que já foi mencionado).
- **Este / esta / isto:** valor **catafórico** (antecipa o que virá). Quando retoma **dois termos anteriores**, *este* refere-se ao **mais próximo** (último) e *aquele* ao **mais distante** (primeiro).
- **Onde** vs. **Aonde:** ambos retomam **exclusivamente lugar** (evite para tempo, situação ou causa — nesses casos use *em que / no qual*).
  - **Onde:** indica permanência/estaticidade (*em + onde*): *"A sala **onde** realizamos a reunião."*
  - **Aonde:** indica movimento/destino com termo que exige preposição *a* (*ir a, chegar a, levar a*): *"O campus **aonde** fomos."*

## 2. Coesão Sequencial (Principais Conectores)

| Relação Semântica | Conectores Clássicos |
| :--- | :--- |
| **Adição** | *e, nem, além disso, ademais, outrossim, não só... mas também* |
| **Oposição / Adversidade** | *mas, porém, contudo, todavia, entretanto, no entanto, não obstante* |
| **Concessão** | *embora, ainda que, mesmo que, **conquanto**, **posto que**, se bem que, apesar de* |
| **Causa** | *porque, visto que, já que, uma vez que, como (anteposto), **porquanto*** |
| **Consequência** | *tanto... que, tal... que, de modo que, de sorte que, de forma que* |
| **Conclusão** | *portanto, logo, por conseguinte, assim, destarte, dessarte, **pois** (após o verbo)* |
| **Finalidade** | *para que, a fim de que, com o intuito de* |
| **Condição** | *se, caso, contanto que, desde que, a menos que, salvo se* |

## 3. Coerência Textual e Progressão Temática

- **Coerência interna:** ausência de contradição lógica entre as partes do próprio texto.
- **Coerência externa:** compatibilidade com a realidade/mundo extratextual (respeitando o gênero).
- **Progressão temática:** equilíbrio entre informação dada (**tema**) e informação nova (**rema**), evitando textos circulares (tautológicos).

> **Atenção de Prova (FAPEC):** Quatro conectores derrubam muitos candidatos: **conquanto** e **posto que** são **concessivos** (= *embora*, NÃO conclusivos/causais na norma culta); **porquanto** é **causal/explicativo** (= *porque*); e **pois** antes do verbo é **explicativo**, mas **posposto ao verbo entre vírgulas** é **conclusivo** (= *portanto*: *"Estudou muito; merece, pois, aprovação"*).`,
    review: {
      summaryBullets: [
        '**Coesão vs. Coerência:** coesão é articulação formal (gramática/léxico); coerência é sentido lógico global (interna e externa).',
        '**Anáfora vs. Catáfora:** anáfora olha para trás (*esse/ele*); catáfora olha para frente (*este/seguinte*).',
        '**Este vs. Aquele:** diante de dois referentes já citados, *este* retoma o último (mais próximo) e *aquele*, o primeiro (mais distante).',
        '**Onde vs. Aonde:** só para lugar! *Onde* = permanência (*em*); *aonde* = destino/movimento (*a*). Para ideias/tempo, use *em que / no qual*.',
        '**Conectores campeões:** *conquanto / posto que* = concessão (*embora*); *outrossim* = adição; *dessarte/destarte* e *pois* (posposto) = conclusão.',
      ],
      mindMapMarkdown: `- Coesão e Coerência
  - Coesão Referencial
    - Anáfora (retoma) vs. Catáfora (antecipa)
    - Elipse (omissão recuperável)
    - Lexical (sinônimo, hiperônimo, nominalização)
    - *Este/Esse/Aquele* e *Onde/Aonde*
  - Coesão Sequencial (Conectores)
    - Adição (*ademais, outrossim*)
    - Oposição (*contudo, todavia*) vs. Concessão (*conquanto, embora*)
    - Causa (*porquanto, visto que*) vs. Consequência (*de modo que*)
    - Conclusão (*destarte, logo, pois* posposto)
    - Finalidade (*a fim de que*) e Condição (*contanto que*)
  - Coerência
    - Interna (não contradição) e Externa (mundo)
    - Progressão temática (tema + rema)`,
      examTraps: [
        'Usar **onde** para retomar conceitos abstratos, documentos ou tempo (*"a reunião onde decidimos"*, *"a época onde vivíamos"*) — o correto é **em que / na qual**.',
        'Confundir **conquanto** (= *embora*, concessiva) com **contanto que** (= *desde que*, condicional) ou **portanto** (conclusiva).',
        'Achar que **mas** (= adversativa, coordenada) pode substituir **embora** (= concessiva, subordinada) sem alterar o modo verbal: *mas* usa indicativo; *embora* exige subjuntivo!',
        'Inverter a retomada de **este** e **aquele**: em *"Scrum e Kanban: este usa fluxo contínuo; aquele usa sprints"*, *este* = Kanban (último) e *aquele* = Scrum (primeiro).',
      ],
      checklist: [
        {
          id: 'por-04-c1',
          label: 'Sei distinguir anáfora, catáfora, elipse e substituição lexical (incluindo hiperônimos)?',
        },
        {
          id: 'por-04-c2',
          label: 'Aplico corretamente *este/esse/aquele* na retomada e antecipação de termos?',
        },
        {
          id: 'por-04-c3',
          label: 'Emprego *onde*, *aonde* e *em que / no qual* sem erro em textos formais?',
        },
        {
          id: 'por-04-c4',
          label: 'Sei o valor semântico exato de *conquanto, porquanto, posto que, outrossim, destarte, contanto que* e *pois*?',
        },
      ],
      flashcards: [
        {
          id: 'por-04-f1',
          front: 'Em "Python e Java são usados no setor; esta exige tipagem estática e aquela prioriza sintaxe concisa", a quem se referem *esta* e *aquela*?',
          back: '**Esta** refere-se a *Java* (termo mais próximo/último); **aquela** refere-se a *Python* (termo mais distante/primeiro).',
        },
        {
          id: 'por-04-f2',
          front: 'Qual é o valor semântico dos conectores *conquanto*, *porquanto* e *outrossim*?',
          back: '*Conquanto* = concessão (= embora); *porquanto* = causa/explicação (= porque); *outrossim* = adição (= além disso, igualmente).',
        },
        {
          id: 'por-04-f3',
          front: 'Quando a conjunção *pois* tem valor conclusivo?',
          back: 'Quando aparece **posposta ao verbo** (geralmente isolada entre vírgulas), equivalendo a *portanto*: *"Havia risco; adiamos, pois, a entrega."* ',
        },
        {
          id: 'por-04-f4',
          front: 'Por que a frase "Vivemos uma fase onde a segurança digital é vital" viola a norma culta?',
          back: 'Porque *fase* indica tempo/situação, não lugar físico. O adequado é *"uma fase **em que** / **na qual** a segurança digital é vital"*.',
        },
      ],
    },
    questions: [
      {
        id: 'por-04-q1',
        difficulty: 'easy',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Assinale a alternativa em que o emprego de **onde** ou **aonde** está **plenamente de acordo** com a norma-padrão da Língua Portuguesa.',
        options: [
          {
            key: 'A',
            text: 'O relatório onde constam as metas de 2026 foi publicado no boletim.',
            explanation:
              'Incorreta. *Relatório* não indica lugar físico; prefere-se "O relatório **em que / no qual** constam as metas...".',
          },
          {
            key: 'B',
            text: 'Ninguém soube informar aonde ficava o laboratório antigo de redes.',
            explanation:
              'Incorreta. O verbo *ficar* indica permanência/estaticidade (exige preposição *em*), portanto o correto é **onde** ("onde ficava").',
          },
          {
            key: 'C',
            text: 'Atravessamos um período onde a capacitação em nuvem é indispensável.',
            explanation:
              'Incorreta. *Período* expressa noção temporal; deve-se usar **em que / no qual**.',
          },
          {
            key: 'D',
            text: 'O auditório aonde os novos servidores se dirigiram já estava lotado.',
            explanation:
              'Correta! *Auditório* é lugar físico e o verbo *dirigir-se* indica movimento e rege preposição *a* (quem se dirige, dirige-se **a** algum lugar) → **aonde**.',
          },
          {
            key: 'E',
            text: 'Apresentaram uma proposta onde todos os prazos seriam reduzidos pela metade.',
            explanation:
              'Incorreta. *Proposta* é noção abstrata/documento, não lugar; empregue **em que / na qual / segundo a qual**.',
          },
        ],
        correct_option: 'D',
        general_commentary:
          'Teste rápido: **onde** = *em que lugar* (estático: morar, ficar, estar, trabalhar); **aonde** = *a que lugar* (movimento com preposição *a*: ir, chegar, dirigir-se, levar). Sem ideia de lugar, troque por *em que / no qual*.',
        legal_or_normative_ref: 'Bechara, Moderna Gramática Portuguesa; Pestana, A Gramática para Concursos.',
        tags: ['onde e aonde', 'coesão referencial', 'norma-padrão'],
      },
      {
        id: 'por-04-q2',
        difficulty: 'medium',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Considere o período:\n\n"A migração do banco de dados foi concluída dentro do prazo previsto, **conquanto** a equipe contasse com recursos limitados."\n\nMantendo-se o sentido e a correção gramatical, o conector destacado pode ser substituído por:',
        options: [
          {
            key: 'A',
            text: 'embora.',
            explanation:
              'Correta! Tanto *conquanto* quanto *embora* são conjunções subordinativas **concessivas** e exigem o verbo no modo subjuntivo ("contasse").',
          },
          {
            key: 'B',
            text: 'portanto.',
            explanation:
              'Incorreta. *Portanto* indica conclusão, alterando completamente a relação lógica de concessão (além de ser incompatível com "contasse").',
          },
          {
            key: 'C',
            text: 'contanto que.',
            explanation:
              'Incorreta. *Contanto que* expressa **condição** (= *desde que*), não concessão.',
          },
          {
            key: 'D',
            text: 'porquanto.',
            explanation:
              'Incorreta. *Porquanto* expressa **causa/explicação** (= *porque*), invertendo a lógica da frase.',
          },
          {
            key: 'E',
            text: 'todavia.',
            explanation:
              'Incorreta. *Todavia* é conjunção coordenativa **adversativa**; embora pertença ao campo da oposição, não se combina gramaticalmente com o imperfeito do subjuntivo "contasse" (exigiria "contava") e desloca o foco argumentativo.',
          },
        ],
        correct_option: 'A',
        general_commentary:
          'Não confunda parônimos conectivos: **conquanto** = *embora* (concessão); **contanto que** = *desde que* (condição); **porquanto** = *porque* (causa).',
        legal_or_normative_ref: 'Cunha & Cintra, Nova Gramática do Português Contemporâneo — Conjunções.',
        tags: ['coesão sequencial', 'conectores', 'concessão'],
      },
      {
        id: 'por-04-q3',
        difficulty: 'hard',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Leia o parágrafo a seguir:\n\n"O plano estratégico definiu **isto**: ampliar a segurança cibernética em todos os câmpus. Entre as prioridades estão a **autenticação multifator** e a **criptografia de backups**; **esta** protege os dados armazenados contra vazamentos, enquanto **aquela** dificulta acessos indevidos às contas. Os gestores aprovaram a iniciativa e **o colegiado** ratificou o cronograma; as medidas devem, **pois**, iniciar em março."\n\nSobre os mecanismos coesivos empregados no parágrafo, assinale a alternativa **correta**.',
        options: [
          {
            key: 'A',
            text: 'O pronome "isto" desempenha função anafórica, retomando o termo "plano estratégico".',
            explanation:
              'Incorreta. "Isto" tem função **catafórica**, pois anuncia o que será explicitado após os dois-pontos ("ampliar a segurança cibernética...").',
          },
          {
            key: 'B',
            text: 'O pronome "esta" retoma "autenticação multifator", e "aquela" retoma "criptografia de backups".',
            explanation:
              'Incorreta. Inverte a ordem: *esta* retoma o elemento mais próximo ("criptografia de backups") e *aquela*, o mais distante ("autenticação multifator").',
          },
          {
            key: 'C',
            text: 'A palavra "isto" atua como catáfora; "esta" retoma "criptografia de backups"; "aquela" retoma "autenticação multifator"; e "pois" tem valor conclusivo.',
            explanation:
              'Correta! Todos os quatro mecanismos foram analisados com exatidão: *isto* antecipa (catáfora), *esta* = último referente, *aquela* = primeiro referente, e *pois* posposto ao verbo entre vírgulas = *portanto* (conclusivo).',
          },
          {
            key: 'D',
            text: 'O conector "pois", por estar entre vírgulas após o verbo auxiliar, introduz uma causa ou justificativa para o atraso do cronograma.',
            explanation:
              'Incorreta. Posposto ao verbo e isolado por vírgulas, *pois* assume valor **conclusivo** (= *portanto*), e o texto não menciona atraso.',
          },
          {
            key: 'E',
            text: 'Há incoerência interna no trecho, pois "criptografia de backups" não poderia ser retomada no feminino singular.',
            explanation:
              'Incorreta. O núcleo do sintagma é *criptografia* (substantivo feminino singular), perfeitamente retomado por *esta*.',
          },
        ],
        correct_option: 'C',
        general_commentary:
          'Questões avançadas de coesão integram referência (anáfora/catáfora e *este/aquele*) com sequenciação (*pois* conclusivo). Analise cada elemento em separado antes de marcar.',
        legal_or_normative_ref: 'Ingedore Koch, A coesão textual; Bechara, Moderna Gramática Portuguesa.',
        tags: ['catáfora', 'demonstrativos', 'pois conclusivo', 'coesão'],
      },
    ],
  },

  'por-05': {
    itemId: 'por-05',
    readingTimeMinutes: 11,
    keywords: [
      'sinonímia',
      'antonímia',
      'homonímia',
      'paronímia',
      'polissemia',
      'hiperonímia',
      'formas variantes',
      'VOLP',
    ],
    theoryMarkdown: `# Significação de Palavras e Expressões

A semântica lexical avalia o domínio do vocabulário formal e a precisão na escolha das palavras — ponto muito cobrado pela FAPEC tanto em reescrita quanto em preenchimento de lacunas.

## Relações de Sentido

- **Sinonímia:** palavras de sentidos semelhantes (*celeridade / rapidez*; *ratificar / confirmar*). A sinonímia absoluta é rara; prevalece a **sinonímia contextual**.
- **Antonímia:** sentidos opostos (*deferir / indeferir*; *ascensão / declínio*).
- **Hiperonímia e Hiponímia:** relação de inclusão. O **hiperônimo** é mais abrangente (*documento*, *software*); o **hipônimo** é mais específico (*ofício*, *planilha*).
- **Polissemia vs. Homonímia:**
  - **Polissemia:** **uma única palavra** (mesma origem) que assume vários sentidos relacionados conforme o contexto (*rede* de dormir / de pesca / de computadores; *linha* de costura / de código / de raciocínio; *ponto* final / de ônibus / de função).
  - **Homonímia:** **palavras distintas** (origens diferentes) que coincidem na grafia e/ou no som:
    - *Homônimos perfeitos* (mesma grafia e som): **são** (verbo ser / sadio / santo); **manga** (fruta / parte da camisa); **cedo** (verbo ceder / advérbio); **canto** (canção / ângulo).
    - *Homógrafos* (mesma grafia, som diferente): **colher** (verbo /ê/ vs. subst. /é/); **sede** (vontade de beber /ê/ vs. matriz /é/); **jogo** (subst. /ô/ vs. verbo /ó/).
    - *Homófonos* (mesmo som, grafia diferente): **seção** (setor/divisão), **sessão** (reunião/período), **cessão** (ato de ceder); **concerto** (musical) / **conserto** (reparo); **censo** (recenseamento) / **senso** (juízo); **acender** (iluminar) / **ascender** (subir); **incipiente** (iniciante) / **insipiente** (ignorante); **taxa** (tributo) / **tacha** (prego/defeito).

## Parônimos Campeões de Prova

Parônimos são palavras **parecidas** (mas diferentes) na grafia **e** na pronúncia, com sentidos distintos:

| Palavra A | Sentido | Palavra B | Sentido |
| :--- | :--- | :--- | :--- |
| **Ratificar** | Confirmar, validar | **Retificar** | Corrigir, emendar |
| **Eminente** | Elevado, ilustre | **Iminente** | Prestes a ocorrer |
| **Descrição** | Ato de descrever | **Discrição** | Reserva, prudência |
| **Deferir** | Atender, conceder | **Diferir** | Adiar; ser diferente |
| **Flagrante** | Evidente, no ato | **Fragrante** | Perfumado |
| **Mandado** | Ordem judicial | **Mandato** | Período de cargo / procuração |
| **Infligir** | Aplicar (pena) | **Infringir** | Violar (lei/norma) |
| **Tráfego** | Trânsito / fluxo de dados | **Tráfico** | Comércio ilegal |
| **Sortir** | Abastecer, variar | **Surtir** | Produzir efeito |
| **Vultoso** | De grande valor/volume | **Vultuoso** | Inchado (rosto, termo médico) |

## Formas Variantes (Duplas Grafias no VOLP)

O Vocabulário Ortográfico da Língua Portuguesa (VOLP/ABL) aceita duas grafias corretas para certos vocábulos, sem mudança de sentido: **cota / quota**, **porcentagem / percentagem**, **quatorze / catorze**, **seção / secção**, **loiro / louro**, **assoalho / soalho**, **flecha / frecha**, **maquiagem / maquilagem**, **bêbado / bêbedo**, **infarto / enfarte**.

> **Atenção de Prova (FAPEC):** O trio **seção / sessão / cessão** e a dupla **ratificar / retificar** aparecem com altíssima frequência em concursos de IFES! Dica de memória: *r**e**tificar* = deixar r**e**to (corrigir); *r**a**tificar* = **a**provar/confirmar; ***i**minente* = vai acontecer **i**mediatamente.`,
    review: {
      summaryBullets: [
        '**Polissemia vs. Homonímia:** polissemia é 1 palavra com vários sentidos ligados (*cabeça, rede*); homonímia são palavras distintas que coincidem no som e/ou grafia (*manga, são, cessão/sessão/seção*).',
        '**Tipos de homônimos:** perfeitos (grafia = som), homógrafos (só grafia =, ex.: *sede/sede*) e homófonos (só som =, ex.: *censo/senso*).',
        '**Parônimos:** parecidos (não idênticos) na escrita e na fala (*ratificar/retificar*, *eminente/iminente*, *deferir/diferir*, *mandado/mandato*).',
        '**Hiperônimo vs. Hipônimo:** geral (*veículo, tributo*) vs. específico (*ônibus, taxa*).',
        '**Variantes do VOLP:** formas igualmente válidas (*cota/quota*, *porcentagem/percentagem*, *quatorze/catorze*, *seção/secção*).',
      ],
      mindMapMarkdown: `- Significação das Palavras
  - Semelhança / Oposição / Inclusão
    - Sinonímia (contexto) e Antonímia
    - Hiperonímia (amplo) ↔ Hiponímia (específico)
  - Polissemia
    - 1 origem → vários sentidos (*rede, linha, cabeça*)
  - Homonímia (origens distintas)
    - Perfeitos (*são, cedo, manga*)
    - Homógrafos (*colher, jogo, sede*)
    - Homófonos (*seção/sessão/cessão, censo/senso*)
  - Paronímia (parecidas)
    - *ratificar/retificar*, *eminente/iminente*
    - *descrição/discrição*, *deferir/diferir*
    - *flagrante/fragrante*, *mandado/mandato*
    - *infligir/infringir*, *tráfego/tráfico*
  - Variantes (VOLP)
    - *cota/quota*, *porcentagem/percentagem*, *quatorze/catorze*`,
      examTraps: [
        'Classificar **seção / sessão / cessão** como parônimos — na pronúncia padrão eles têm o **mesmo som** (/sesãw/), sendo **homônimos homófonos**!',
        'Trocar **surtir** (produzir efeito: *"a medida surtiu efeito"*) por **sortir** (abastecer/variar: *"sortir o estoque"*).',
        'Usar **vultuoso** (inchado no rosto) no lugar de **vultoso** (de grande quantia: *"investimento vultoso"*).',
        'Achar que *catorze*, *quota* ou *percentagem* estão erradas — todas são **formas variantes oficiais** no VOLP.',
      ],
      checklist: [
        {
          id: 'por-05-c1',
          label: 'Distingo com segurança homônimos perfeitos, homógrafos, homófonos e parônimos?',
        },
        {
          id: 'por-05-c2',
          label: 'Sei preencher corretamente lacunas com *ratificar/retificar*, *eminente/iminente*, *deferir/diferir* e *seção/sessão/cessão*?',
        },
        {
          id: 'por-05-c3',
          label: 'Diferencio polissemia (mesma etimologia/sentidos ligados) de homonímia (palavras distintas)?',
        },
        {
          id: 'por-05-c4',
          label: 'Reconheço as principais formas variantes aceitas pelo VOLP (*cota/quota*, *porcentagem/percentagem*, *quatorze/catorze*)?',
        },
      ],
      flashcards: [
        {
          id: 'por-05-f1',
          front: 'Complete: "A ___ de TI solicitou a ___ de equipamentos durante a ___ ordinária do conselho."',
          back: '**seção** (setor/divisão), **cessão** (ato de ceder) e **sessão** (reunião).',
        },
        {
          id: 'por-05-f2',
          front: 'Qual é a diferença entre *infligir* e *infringir*?',
          back: '**Infligir** = aplicar pena/sanção/castigo (*infligir multa*). **Infringir** = violar/transgredir norma (*infringir a lei*).',
        },
        {
          id: 'por-05-f3',
          front: 'Qual é a diferença entre *incipiente* e *insipiente*?',
          back: '**Incipiente** (com *c*) = iniciante, que está começando (*projeto incipiente*). **Insipiente** (com *s*) = ignorante, sem saber (≠ *sapiente*).',
        },
        {
          id: 'por-05-f4',
          front: 'Dê a diferença entre *mandado* e *mandato* e entre *prescrever* e *proscrever*.',
          back: '**Mandado** = ordem judicial (*mandado de segurança*); **mandato** = cargo/procuração (*mandato de 4 anos*). **Prescrever** = receitar ou caducar; **proscrever** = proibir/banir.',
        },
      ],
    },
    questions: [
      {
        id: 'por-05-q1',
        difficulty: 'easy',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Assinale a alternativa que completa, **correta e respectivamente**, as lacunas da frase a seguir:\n\n"Após detectar um erro no edital, a banca decidiu _______ o cronograma, mas _______ os demais itens inalterados; o risco de atraso era _______, por isso o pedido de urgência foi logo _______ pela comissão."',
        options: [
          {
            key: 'A',
            text: 'ratificar – retificou – eminente – diferido',
            explanation:
              'Incorreta. Inverte todos os pares: para corrigir erro usa-se *retificar*; para confirmar, *ratificar*; risco prestes a ocorrer é *iminente*; pedido atendido é *deferido*.',
          },
          {
            key: 'B',
            text: 'retificar – ratificou – eminente – deferido',
            explanation:
              'Incorreta. *Eminente* significa "elevado, ilustre"; para risco próximo de acontecer, o termo correto é *iminente*.',
          },
          {
            key: 'C',
            text: 'retificar – ratificou – iminente – diferido',
            explanation:
              'Incorreta. *Diferido* significa "adiado" ou "distinto"; para pedido aceito/concedido, usa-se *deferido*.',
          },
          {
            key: 'D',
            text: 'ratificar – retificou – iminente – deferido',
            explanation:
              'Incorreta. Inverte os dois primeiros verbos: corrige-se (*retificar*) o erro e confirma-se (*ratificar*) o que permanece inalterado.',
          },
          {
            key: 'E',
            text: 'retificar – ratificou – iminente – deferido',
            explanation:
              'Correta! *Retificar* (corrigir), *ratificou* (confirmou), *iminente* (prestes a ocorrer) e *deferido* (concedido/atendido) preenchem perfeitamente o contexto.',
          },
        ],
        correct_option: 'E',
        general_commentary:
          'Esses quatro pares de parônimos são os mais cobrados em concursos universitários. Memorize: r**e**tificar = corr**e**gir; r**a**tificar = **a**provar; **i**minente = **i**mediato; d**e**ferir = conc**e**der.',
        legal_or_normative_ref: 'VOLP (ABL, 6ª ed.); Bechara, Moderna Gramática Portuguesa.',
        tags: ['parônimos', 'semântica', 'vocabulário'],
      },
      {
        id: 'por-05-q2',
        difficulty: 'medium',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Assinale a alternativa em que **todas** as palavras destacadas estão empregadas **adequadamente** segundo seu significado na norma-padrão.',
        options: [
          {
            key: 'A',
            text: 'A nova política de segurança **sortiu** efeito imediato, reduzindo o **tráfico** anômalo na rede do campus.',
            explanation:
              'Incorreta. Produzir efeito é **surtir** (*surtiu*), não *sortir* (abastecer); fluxo de dados em rede é **tráfego**, não *tráfico* (comércio ilegal).',
          },
          {
            key: 'B',
            text: 'O auditor agiu com **discrição** ao relatar o desvio **flagrante**, e a **cessão** do espaço físico foi aprovada na **sessão** plenária.',
            explanation:
              'Correta! *Discrição* (reserva/prudência), *flagrante* (evidente), *cessão* (ato de ceder) e *sessão* (reunião) estão todos empregados com precisão.',
          },
          {
            key: 'C',
            text: 'O juiz expediu **mandato** de segurança para impedir que o órgão **infligisse** o direito líquido e certo do candidato.',
            explanation:
              'Incorreta. Ordem judicial é **mandado** (*mandado de segurança*), e violar norma/direito é **infringir** (*infringisse*).',
          },
          {
            key: 'D',
            text: 'O projeto demandou um investimento **vultuoso**, aprovado pela **sessão** de compras após o **concerto** do orçamento.',
            explanation:
              'Incorreta. Grande quantia é **vultoso** (não *vultuoso*); setor/divisão é **seção**; reparo/ajuste é **conserto** (com *s*).',
          },
          {
            key: 'E',
            text: 'O técnico ainda é **insipiente** na ferramenta, mas demonstrou bom **censo** ao realizar o **comprimento** rigoroso do protocolo.',
            explanation:
              'Incorreta. Iniciante é **incipiente** (com *c*); juízo é **senso** (com *s*); execução de dever/protocolo é **cumprimento** (com *u*).',
          },
        ],
        correct_option: 'B',
        general_commentary:
          'Atente aos falsos amigos internos do português: *tráfego* (dados/veículos), *surtir* (efeito), *mandado* (ordem judicial), *infringir* (violar), *vultoso* (quantia), *incipiente* (iniciante), *cumprimento* (execução).',
        legal_or_normative_ref: 'VOLP (ABL, 6ª ed.); Pestana, A Gramática para Concursos.',
        tags: ['homófonos', 'parônimos', 'precisão lexical'],
      },
      {
        id: 'por-05-q3',
        difficulty: 'hard',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Analise as proposições a respeito dos fenômenos semânticos e das formas variantes registradas no Vocabulário Ortográfico da Língua Portuguesa (VOLP):\n\nI. Os pares *colher* (verbo) / *colher* (substantivo) e *sede* (matriz) / *sede* (vontade de beber) exemplificam homônimos homógrafos (heterófonos).\nII. As duplas *cota / quota*, *porcentagem / percentagem* e *quatorze / catorze* constituem formas variantes oficiais igualmente aceitas.\nIII. Em "A **rede** de computadores caiu" e "A **rede** de pescadores rasgou", ocorre polissemia, pois se trata de uma mesma palavra empregada com sentidos relacionados (estrutura entrelaçada).\nIV. Na relação entre *documento oficial* e *ofício*, o termo *ofício* atua como hiperônimo de *documento oficial*.\n\nEstá **correto** o que se afirma em:',
        options: [
          {
            key: 'A',
            text: 'I e II, apenas.',
            explanation:
              'Incorreta. A proposição III também está correta (polissemia de *rede*).',
          },
          {
            key: 'B',
            text: 'II e IV, apenas.',
            explanation:
              'Incorreta. A IV está errada (inverte hiperônimo e hipônimo), e I e III estão corretas.',
          },
          {
            key: 'C',
            text: 'I, III e IV, apenas.',
            explanation:
              'Incorreta. A II é correta (variantes oficiais no VOLP) e a IV é falsa.',
          },
          {
            key: 'D',
            text: 'I, II e III, apenas.',
            explanation:
              'Correta! I define bem homógrafos heterófonos; II traz variantes legítimas do VOLP; III ilustra polissemia de *rede* (do latim *rete*). Já IV inverte a hierarquia: *ofício* é **hipônimo** (específico) de *documento oficial* (hiperônimo).',
          },
          {
            key: 'E',
            text: 'I, II, III e IV.',
            explanation:
              'Incorreta. A proposição IV é incorreta porque *ofício* é menos abrangente (hipônimo) que *documento oficial* (hiperônimo).',
          },
        ],
        correct_option: 'D',
        general_commentary:
          'Dica de memória: **hiper**ônimo = **hiper** (maior, mais genérico); **hipo**nimo = **hipo** (menor, mais específico). E em homônimos: *homo* (igual) + *grafo* (escrita) / *fono* (som).',
        legal_or_normative_ref: 'VOLP (ABL, 6ª ed.); Cunha & Cintra, Nova Gramática.',
        tags: ['homógrafos', 'polissemia', 'variantes', 'hiperonímia'],
      },
    ],
  },

  'por-06': {
    itemId: 'por-06',
    readingTimeMinutes: 9,
    keywords: [
      'denotação',
      'conotação',
      'figuras de linguagem',
      'metáfora',
      'metonímia',
      'antítese e paradoxo',
      'eufemismo',
      'ironia',
    ],
    theoryMarkdown: `# Sentido Próprio e Figurado das Palavras

As palavras podem ser empregadas no **sentido próprio (denotativo)** ou no **sentido figurado (conotativo)**.

- **Denotação:** significado literal, objetivo, dicionarizado, independente de interpretações afetivas (*"O cabo de fibra rompeu durante a obra"*). Predomina em textos científicos, jurídicos, editais e relatórios técnicos.
- **Conotação:** significado figurado, simbólico, expressivo, criado pelo contexto (*"A nova liderança deu novo **fôlego** ao projeto"*). Predomina na literatura, publicidade, crônicas e charges.

## Principais Figuras de Linguagem em Prova

| Figura | Mecanismo | Exemplo |
| :--- | :--- | :--- |
| **Metáfora** | Comparação **implícita** (sem conectivo) | *"Aquele código legado é uma **bomba-relógio**."* |
| **Comparação (símile)** | Comparação **explícita** (com *como, qual, parece*) | *"Aquele código legado é **como** uma bomba-relógio."* |
| **Metonímia** | Substituição por **contiguidade** (parte/todo, autor/obra, marca/produto, continente/conteúdo, lugar/instituição) | *"A **Reitoria** publicou a nota"*; *"Li **Machado** ontem"*; *"Bebeu dois **copos**."* |
| **Catacrese** | Metáfora desgastada por falta de termo específico | **Pé** da mesa, **braço** da cadeira, **dente** de alho, **embarcar** no avião, **asa** da xícara. |
| **Personificação (prosopopeia)** | Atribuir traços humanos a seres inanimados ou irracionais | *"O servidor **teima** em recusar a conexão."* / *"A cidade **dormia**."* |
| **Antítese** | Aproximação de termos/ideias opostas **sem** contradição lógica | *"O relatório apontou **avanços** e **retrocessos**."* / *"Trabalhou de **dia** e de **noite**."* |
| **Paradoxo (oxímoro)** | Contradição lógica aparente na mesma realidade | *"Um **silêncio ensurdecedor**."* / *"Fogo que arde sem se ver."* |
| **Ironia** | Dizer o contrário do que se pensa (tom crítico/humorístico) | *"Que **excelente** ideia apagar o backup antes da atualização!"* |
| **Eufemismo** | Suavizar expressão dura, chocante ou desagradável | *"**Faltou com a verdade**" (= mentiu); "**desligamento**" (= demissão); "**partiu**" (= morreu).* |
| **Hipérbole** | Exagero intencional para enfatizar | *"Esperei **mil anos** pela compilação."* / *"Chorei **rios** de lágrimas."* |
| **Gradação** | Sequência progressiva (crescente = clímax; decrescente = anticlímax) | *"A equipe **planejou, construiu, validou e revolucionou** o portal."* |
| **Sinestesia** | Mistura de sensações de **sentidos diferentes** (visão, audição, tato, olfato, paladar) | *"Voz **aveludada**"* (audição + tato); *"cor **quente**"* (visão + tato); *"silêncio **amargo**"* (audição + paladar). |

> **Atenção de Prova (FAPEC):** As três duplas que mais geram erro em concursos são: (1) **metáfora** (sem conectivo) vs. **comparação** (com conectivo); (2) **metáfora** (semelhança subjetiva) vs. **metonímia** (relação lógica real de contiguidade); e (3) **antítese** (opostos compatíveis) vs. **paradoxo** (contradição que desafia a lógica).`,
    review: {
      summaryBullets: [
        '**Denotação vs. Conotação:** denotação = literal/dicionário (*D* de dicionário); conotação = figurado/criativo (*C* de contexto).',
        '**Metáfora vs. Comparação:** ambas comparam por semelhança; só a comparação usa conectivo explícito (*como, tal qual, feito*).',
        '**Metonímia vs. Catacrese:** metonímia troca por proximidade lógica (*autor pela obra, continente pelo conteúdo*); catacrese é empréstimo cristalizado por falta de nome (*pé da mesa, embarcar no trem*).',
        '**Antítese vs. Paradoxo:** antítese opõe palavras compatíveis (*luz e sombra*); paradoxo funde opostos contraditórios no mesmo ser (*dor indolor, silêncio gritante*).',
        '**Expressividade:** eufemismo suaviza; hipérbole exagera; ironia inverte com crítica; prosopopeia humaniza; sinestesia cruza sentidos.',
      ],
      mindMapMarkdown: `- Sentido Próprio e Figurado
  - Planos de Significação
    - Denotação → literal, objetivo (dicionário)
    - Conotação → figurado, expressivo (contexto)
  - Figuras de Palavra (Tropos)
    - Metáfora (sem conectivo) vs. Comparação (com conectivo)
    - Metonímia (contiguidade: autor/obra, parte/todo)
    - Catacrese (*pé da mesa, asa da xícara*)
    - Sinestesia (mistura de sentidos)
  - Figuras de Pensamento
    - Antítese (oposição) vs. Paradoxo (contradição)
    - Eufemismo (suaviza) vs. Hipérbole (exagera)
    - Ironia (sentido contrário crítico)
    - Prosopopeia / Personificação (humaniza)
    - Gradação (progressão crescente/decrescente)`,
      examTraps: [
        'Marcar **antítese** quando há contradição impossível no mesmo referente (*"clara escuridão"*, *"cego que vê tudo"*) — isso é **paradoxo (oxímoro)**.',
        'Confundir **metonímia** (*"Precisamos de mais **cérebros** na equipe"* — parte pelo todo) com **metáfora** (*"Ele é um **gênio** / um **leão**"* — semelhança).',
        'Ignorar a **catacrese** em expressões cotidianas como *"embarcar no avião"*, *"enterrar uma farpa no dedo"* ou *"cabeça de prego"*.',
        'Não perceber a **ironia** por ler a frase literalmente, fora do contexto crítico.',
      ],
      checklist: [
        {
          id: 'por-06-c1',
          label: 'Sei distinguir emprego denotativo e conotativo em frases com a mesma palavra?',
        },
        {
          id: 'por-06-c2',
          label: 'Diferencio metáfora, comparação, metonímia e catacrese sem hesitação?',
        },
        {
          id: 'por-06-c3',
          label: 'Separo antítese (oposição lógica) de paradoxo (contradição aparente)?',
        },
        {
          id: 'por-06-c4',
          label: 'Reconheço prosopopeia, eufemismo, hipérbole, ironia, gradação e sinestesia em trechos curtos?',
        },
      ],
      flashcards: [
        {
          id: 'por-06-f1',
          front: 'Qual figura ocorre em "Bebeu duas xícaras de café enquanto lia Machado de Assis"?',
          back: '**Metonímia** (duas vezes!): continente pelo conteúdo (*xícaras* = o café dentro) e autor pela obra (*Machado de Assis* = livros dele).',
        },
        {
          id: 'por-06-f2',
          front: 'Diferencie antítese de paradoxo com um exemplo de cada.',
          back: '**Antítese** aproxima opostos compatíveis (*"Alternou alegrias e tristezas"*). **Paradoxo** reúne ideias logicamente contraditórias (*"Uma tristeza alegre"* / *"Para correr, é preciso parar"*).',
        },
        {
          id: 'por-06-f3',
          front: 'Por que "embarcar no ônibus" e "dente de alho" são exemplos de catacrese?',
          back: 'Porque são metáforas desgastadas pelo uso cotidiano empregadas por falta de termo próprio (*embarcar* originalmente era só entrar em barco).',
        },
        {
          id: 'por-06-f4',
          front: 'Em "Um olhar gelado e uma voz doce encerraram a audiência", qual figura se destaca?',
          back: '**Sinestesia**, por cruzar visão + tato (*olhar gelado*) e audição + paladar (*voz doce*).',
        },
      ],
    },
    questions: [
      {
        id: 'por-06-q1',
        difficulty: 'easy',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Assinale a alternativa em que a palavra ou expressão destacada foi empregada em sentido **denotativo** (próprio/literal).',
        options: [
          {
            key: 'A',
            text: 'A burocracia excessiva **engessou** a aprovação do projeto de software.',
            explanation:
              'Incorreta. *Engessou* está em sentido conotativo (figurado), equivalendo a "paralisou, tornou rígido".',
          },
          {
            key: 'B',
            text: 'O técnico substituiu o **cabo** rompido na sala de telecomunicações.',
            explanation:
              'Correta! *Cabo* designa literalmente o fio/condutor físico de telecomunicações, em sentido denotativo e objetivo.',
          },
          {
            key: 'C',
            text: 'Depois da auditoria, a diretoria abriu os olhos e **enxergou** o gargalo do contrato.',
            explanation:
              'Incorreta. Tanto *abriu os olhos* quanto *enxergou* e *gargalo* têm sentido conotativo (compreender um ponto de estrangulamento).',
          },
          {
            key: 'D',
            text: 'O novo módulo deu um **banho** de desempenho na versão anterior.',
            explanation:
              'Incorreta. *Deu um banho* é expressão figurada (conotativa) para "superou com folga".',
          },
          {
            key: 'E',
            text: 'Aquele documento era apenas a **ponta do iceberg** de um problema maior.',
            explanation:
              'Incorreta. *Ponta do iceberg* é metáfora (conotação) que significa "pequena parte visível de um problema amplo".',
          },
        ],
        correct_option: 'B',
        general_commentary:
          'Lembre-se do macete: **D**enotação = **D**icionário (sentido real, físico, literal); **C**onotação = **C**ontexto figurado.',
        legal_or_normative_ref: 'Cunha & Cintra, Nova Gramática — Semântica e estilística.',
        tags: ['denotação', 'conotação', 'sentido próprio'],
      },
      {
        id: 'por-06-q2',
        difficulty: 'medium',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Identifique a figura de linguagem presente, respectivamente, nas três frases abaixo:\n\nI. "O parecerista afirmou que o fornecedor **faltou com a verdade** ao declarar a entrega."\nII. "A **universidade** inteira aplaudiu a conquista dos pesquisadores."\nIII. "A **nuvem** parecia **conspirar** contra a apresentação, recusando-se a abrir o arquivo."\n\nA sequência correta é:',
        options: [
          {
            key: 'A',
            text: 'ironia – metáfora – hipérbole.',
            explanation:
              'Incorreta. Em I há suavização (*eufemismo*), em II há lugar/instituição pelas pessoas (*metonímia*) e em III há humanização (*personificação*).',
          },
          {
            key: 'B',
            text: 'eufemismo – antítese – sinestesia.',
            explanation:
              'Incorreta. Não há oposição em II nem mistura de sentidos em III.',
          },
          {
            key: 'C',
            text: 'paradoxo – metonímia – comparação.',
            explanation:
              'Incorreta. I não apresenta contradição lógica (é suavização para "mentiu"), e III atribui ação humana ("conspirar", "recusar-se") a um sistema.',
          },
          {
            key: 'D',
            text: 'eufemismo – metonímia – personificação.',
            explanation:
              'Correta! I suaviza "mentiu" (**eufemismo**); II substitui a comunidade acadêmica pela instituição (**metonímia**); III atribui intenção/ação humana (*conspirar, recusar-se*) à nuvem (**personificação / prosopopeia**).',
          },
          {
            key: 'E',
            text: 'hipérbole – catacrese – gradação.',
            explanation:
              'Incorreta. Embora "inteira" em II possa sugerir certa ênfase hiperbólica secundária, I não é hipérbole (é eufemismo), II não é catacrese e III não é gradação.',
          },
        ],
        correct_option: 'D',
        general_commentary:
          'No discurso administrativo e jurídico, o **eufemismo** (*faltar com a verdade, desligamento, ajuste tarifário*) e a **metonímia** (*a Reitoria decidiu, o Planalto anunciou*) são figuras cotidianas.',
        legal_or_normative_ref: 'Bechara, Moderna Gramática Portuguesa — Figuras de linguagem.',
        tags: ['eufemismo', 'metonímia', 'personificação', 'figuras de linguagem'],
      },
      {
        id: 'por-06-q3',
        difficulty: 'hard',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Considere os dois enunciados a seguir:\n\n1. "Na gestão de projetos, equilibramos **riscos** e **oportunidades**, **custos** e **benefícios**."\n2. "A tela exibiu um **silêncio barulhento**, desses que só existem quando o sistema cai em plena matrícula — **menos** botões tornaram o portal **mais** poderoso."\n\nAcerca das figuras de linguagem empregadas, é **correto** afirmar que:',
        options: [
          {
            key: 'A',
            text: 'em 1 ocorre **antítese** (aproximação de termos opostos logicamente compatíveis), enquanto em 2 destaca-se o **paradoxo** ("silêncio barulhento" e a contradição aparente entre "menos" e "mais").',
            explanation:
              'Correta! *Riscos/oportunidades* e *custos/benefícios* opõem-se sem contradição lógica (**antítese**); já *silêncio barulhento* (oxímoro) funde atributos mutuamente excludentes no mesmo termo (**paradoxo**).',
          },
          {
            key: 'B',
            text: 'em 1 ocorre **paradoxo**, pois custos e benefícios jamais podem coexistir em um mesmo projeto.',
            explanation:
              'Incorreta. Custos e benefícios coexistem perfeitamente em qualquer projeto — logo, trata-se de **antítese**, não de paradoxo.',
          },
          {
            key: 'C',
            text: 'em 2 ocorre **catacrese** em "silêncio barulhento", por não existir na língua portuguesa outra forma de nomear o silêncio.',
            explanation:
              'Incorreta. *Silêncio barulhento* é criação expressiva contraditória (oxímoro/paradoxo), não empréstimo lexical desgastado.',
          },
          {
            key: 'D',
            text: 'em 2 ocorre **sinestesia** em "silêncio barulhento", porque o sintagma combina uma sensação visual e uma sensação olfativa.',
            explanation:
              'Incorreta. Tanto *silêncio* quanto *barulhento* pertencem ao **mesmo** sentido (audição), não havendo cruzamento sensorial.',
          },
          {
            key: 'E',
            text: 'tanto em 1 quanto em 2 predomina a **comparação explícita (símile)**, marcada por conjunções comparativas.',
            explanation:
              'Incorreta. Não há conjunções comparativas (*como, qual, tal qual*) em nenhum dos dois enunciados.',
          },
        ],
        correct_option: 'A',
        general_commentary:
          'Teste decisivo entre antítese e paradoxo: pergunte *"os dois opostos podem coexistir normalmente no mundo literal?"*. Se **sim** → antítese. Se no sentido literal **um anula o outro** no mesmo ser → paradoxo (oxímoro). E cuidado: *silêncio barulhento* envolve só audição (não é sinestesia!).',
        legal_or_normative_ref: 'Fiorin, Figuras de retórica; Pestana, A Gramática para Concursos.',
        tags: ['antítese', 'paradoxo', 'oxímoro', 'sinestesia'],
      },
    ],
  },

  'por-07': {
    itemId: 'por-07',
    readingTimeMinutes: 15,
    keywords: [
      'ortografia oficial',
      'Acordo Ortográfico',
      'emprego do hífen',
      'uso dos porquês',
      'mal e mau',
      's e z',
      'x e ch',
      'maiúsculas e minúsculas',
    ],
    theoryMarkdown: `# Ortografia Oficial (Acordo Ortográfico)

A ortografia oficial brasileira é regida pelo **Acordo Ortográfico da Língua Portuguesa de 1990** (Decreto nº 6.583/2008) e registrada no **VOLP (ABL)**.

## 1. Emprego das Letras (Regras de Ouro)

- **S vs. Z:**
  - **S:** após ditongo (*coisa, pousar, ausência*); sufixos *-ês/-esa* (*português, duquesa*) e *-oso/-osa* (*cuidadoso*); verbos **pôr** e **querer** e derivados (*pôs, pusera, quis, quisesse*); sufixo **-isar** quando o radical já tem *s* (*análise → analisar, pesquisa → pesquisar, paralisia → paralisar*).
  - **Z:** substantivos abstratos de adjetivos em *-ez/-eza* (*escasso → escassez, rígido → rigidez, limpo → limpeza*); sufixo **-izar** quando não há *s* no radical (*atual → atualizar, padronizar*). *Atenção:* **síntese → sintetizar**, **catequese → catequizar** (com *z*!).
- **X vs. CH:** **X** após ditongo (*caixa, peixe, faixa* — exceto *recauchutar, guache*), após *en-* (*enxada, enxugar, enxergar* — exceto *encher/preencher, encharcar, enchiqueirar*) e após *me-* (*mexer, mexerica* — exceto *mecha*). Com **CH**: *pichar, salsicha, mochila, fachada, flecha, pechincha*.
- **G vs. J:** **G** em *-ágio, -égio, -ígio, -ógio, -úgio* (*privilégio, estágio, litígio*) e *-agem, -igem, -ugem* (*viagem* [subst.], *origem, ferrugem* — exceto *pajem, lambujem*). **J** em verbos em *-jar* (*viajem* [verbo!], *despeje*) e em *jiboia, berinjela, gorjeta, majestade, jeito, rejeitar, ojeriza*.
- **SS / Ç / SC / XC / S:** *-ceder → cess* (*concessão, excesso*); *-gredir/-mitir/-cutir/-primir → ss* (*agressão, admissão, discussão, repercussão, impressão*); *-ter → tenção* (*manutenção, retenção*); *-nder/-ndir/-pelir/-verter → s* (*compreensão, extensão, expansão, suspensão, expulsão, inversão*). Grafias campeãs: **exceção**, **obsessão** (sem *c*!), **ascensão**, **rescisão**, **imprescindível**, **suscitar**, **empecilho**, **beneficente**, **reivindicar**, **asterisco**.

## 2. Porquês e Dificuldades Clássicas

| Forma | Emprego | Exemplo |
| :--- | :--- | :--- |
| **por que** | Pergunta (direta/indireta) = *por qual motivo*; ou *por + relativo* (= *pelo qual*) | *"**Por que** falhou?"* / *"A razão **por que** insisto."* |
| **por quê** | Fim de frase ou antes de pausa/pontuação forte | *"O sistema caiu, **por quê**?"* / *"Não disse **por quê**."* |
| **porque** | Conjunção causal ou explicativa (= *pois, visto que*) | *"Atualizamos **porque** havia vulnerabilidade."* |
| **porquê** | Substantivo (= *o motivo*), precedido de determinante | *"Investigamos **o porquê** (os porquês) do erro."* |

- **mal** (adv. ≠ *bem*; conj. = *assim que*) vs. **mau** (adj. ≠ *bom*).
- **mas** (= *porém*) vs. **mais** (soma/intensidade ≠ *menos*).
- **há** (tempo passado = *faz*, ou existência) vs. **a** (futuro ou distância: *"daqui **a** dois dias"*).
- **a fim (de)** (finalidade) vs. **afim** (semelhante: *"áreas afins"*).
- **senão** (*caso contrário; exceto; mas sim; defeito*) vs. **se não** (*caso não*: condicional).
- **acerca de** (*sobre*), **a cerca de** (*a aproximadamente* — distância/futuro), **há cerca de** (*faz aproximadamente* — passado).

## 3. Hífen no Novo Acordo Ortográfico

| Caso / Prefixo | Regra | Exemplos |
| :--- | :--- | :--- |
| **Regra geral** (*anti, auto, contra, extra, infra, inter, micro, mini, semi, super, ultra*) | **Iguais separam**; **diferentes juntam** | *micro-ondas, anti-inflamatório, inter-regional* / *autoescola, infraestrutura, videoaula, extraoficial* |
| **Vogal + R ou S** | **Junta e dobra** (*rr / ss*) | *antissocial, contrassenha, minissaia, microssistema, antirrábico, autorretrato, ultrassom* |
| **Antes de H** | **Sempre hífen** (regra geral) | *anti-higiênico, super-homem, sobre-humano, sub-hepático* |
| **co-** e **re-** | **Juntam** mesmo com vogal igual (*h* cai) | *coordenar, coobrigação, coautor, corresponsável, coabitar, reescrever, reeleger* |
| **sub-** | Hífen antes de **b, h, r** | *sub-base, sub-hepático, sub-reitor, sub-região* (sem hífen: *subitem, subemprego*) |
| **pan-** e **circum-** | Hífen antes de **vogal, h, m, n** | *pan-americano, pan-helenismo, circum-navegação, circum-escolar* (*circumpolar*) |
| **pré-, pró-, pós-** (tônicos) | **Hífen** quando autônomos e acentuados | *pré-requisito, pró-reitor, pós-graduação* (átonos: *prever, preestabelecer, pospor*) |
| **além, aquém, recém, sem, ex, vice** | **Sempre hífen** | *além-mar, aquém-fronteiras, recém-empossado, sem-teto, ex-diretor, vice-reitor* |
| **Compostos c/ elemento de ligação** | **Sem hífen** (salvo exceções e espécies) | *dia a dia, fim de semana, mão de obra, ponto de vista* (exc.: *cor-de-rosa, água-de-colônia, pé-de-meia, bem-te-vi, pimenta-do-reino*) |

## 4. Maiúsculas e Minúsculas (Base XIX)

- **Minúsculas:** meses (*janeiro*), dias da semana (*segunda-feira*), estações do ano (*verão*), pontos cardeais como **direção** (*ao norte*), *fulano, sicrano, beltrano*.
- **Maiúsculas obrigatórias:** nomes próprios, topônimos, instituições (*UFMS*), siglas, festas (*Natal*), pontos cardeais quando designam **regiões** (*Centro-Oeste, Nordeste*).
- **Facultativas:** disciplinas/áreas do saber (*língua portuguesa / Língua Portuguesa*), cargos (*reitor / Reitor*), logradouros (*avenida / Avenida*), formas de tratamento (*senhor / Senhor*).

> **Atenção de Prova (FAPEC):** Compostos com o verbo *parar* perderam o acento agudo, mas **MANTÊM O HÍFEN** na maioria dos casos: **para-brisa, para-choque, para-raios, para-lama**! A exceção famosa sem hífen é **paraquedas** (e derivados *paraquedista, paraquedismo*). E **des-** / **in-** eliminam o *h* sem hífen: *desumano, inábil*.`,
    review: {
      summaryBullets: [
        '**Porquês:** *por que* (pergunta / *pelo qual*); *por quê* (fim de frase/pausa); *porque* (*pois*); *porquê* (substantivo = *o motivo*).',
        '**Hífen (regra-mãe):** letras **iguais separam** (*micro-ondas*); **diferentes juntam** (*infraestrutura*); vogal + *r/s* **dobra** (*antissocial*); **h** separa (*anti-higiênico*).',
        '**Prefixos especiais:** *co-/re-* juntam sempre (*coobrigação, reescrever*); *sub-* separa antes de *b, h, r*; *pan-/circum-* antes de *vogal, h, m, n*; *além/aquém/recém/sem/ex/vice* e *pré/pró/pós* tônicos levam hífen.',
        '**Compostos com ligação:** perderam hífen (*dia a dia, mão de obra, fim de semana*), exceto espécies (*pimenta-do-reino, bem-te-vi*) e consagrados (*cor-de-rosa, água-de-colônia, pé-de-meia*).',
        '**Maiúsculas/minúsculas:** meses, dias, estações, *fulano* e direções cardeais vão em **minúscula**; regiões (*Centro-Oeste*) em **maiúscula**; disciplinas são **facultativas**.',
      ],
      mindMapMarkdown: `- Ortografia Oficial (Acordo 1990)
  - Letras e Grafias
    - S/Z (*analisar* vs. *padronizar/sintetizar*)
    - X/CH (*enxugar* vs. *encher/encharcar*)
    - G/J (*viagem* subst. vs. *viajem* verbo)
    - SS/Ç/SC/XC (*exceção, obsessão, ascensão, rescisão*)
  - Homônimos e Expressões
    - Porquês (*por que / por quê / porque / porquê*)
    - *mal/mau*, *mas/mais*, *há/a*, *a fim/afim*
    - *senão/se não*, *acerca de / a cerca de / há cerca de*
  - Hífen (Bases XV e XVI)
    - Iguais separam / Diferentes juntam
    - Vogal + r/s → dobra (*rr, ss*)
    - *co-/re-* juntam; *sub-* (b,h,r); *pan-/circum-* (vogal,h,m,n)
    - *pré/pró/pós*, *além/aquém/recém/sem/ex/vice* → hífen
  - Maiúsculas e Minúsculas (Base XIX)
    - Minúscula: meses, dias, estações, direções, *fulano*
    - Facultativa: disciplinas, cargos, logradouros`,
      examTraps: [
        'Colocar hífen em **co-** ou **re-** diante de vogal igual (*"co-obrigação"*, *"re-escrever"*) — o correto é **coobrigação, cooperar, coordenar, reescrever, reeleger**.',
        'Escrever *"para-quedas"* (errado → **paraquedas**) ou *"parabrisa"* (errado → **para-brisa**, com hífen!).',
        'Errar **obsessão** (escrevendo *"obcessão"*), **privilégio** (*"previlégio"*), **empecilho** (*"impecilho"*), **beneficente** (*"beneficiente"*) e **reivindicar** (*"reinvindicar"*).',
        'Esquecer que **por que** separado e sem acento também equivale a **pelo qual / pela qual** em frases afirmativas (*"Eis o motivo por que renunciou"*).',
      ],
      checklist: [
        {
          id: 'por-07-c1',
          label: 'Sei empregar corretamente os 4 porquês, inclusive *por que* = *pelo qual*?',
        },
        {
          id: 'por-07-c2',
          label: 'Domino a regra geral do hífen e as exceções de *co-, re-, sub-, pan-, circum-, mal-, além-, recém-, vice-*?',
        },
        {
          id: 'por-07-c3',
          label: 'Grafaria sem hesitar *exceção, obsessão, ascensão, rescisão, sintetizar, analisar, encharcar, viajem, privilégio, empecilho*?',
        },
        {
          id: 'por-07-c4',
          label: 'Sei quando usar minúscula obrigatória, maiúscula obrigatória e forma facultativa segundo a Base XIX?',
        },
      ],
      flashcards: [
        {
          id: 'por-07-f1',
          front: 'Qual é a grafia correta pelo Novo Acordo: *microondas*, *autoescola*, *anti-social*, *sub-reitor*, *co-autor*, *dia-a-dia*?',
          back: '**micro-ondas**, **autoescola**, **antissocial**, **sub-reitor**, **coautor**, **dia a dia**.',
        },
        {
          id: 'por-07-f2',
          front: 'Por que *analisar* se escreve com S, enquanto *sintetizar* e *catequizar* se escrevem com Z?',
          back: '*Analisar* conserva o **s** do radical de *análise* (*analis- + -ar*). Já *sintetizar* e *catequizar* formam-se com o sufixo **-izar** sobre radicais sem *s* (*sintet-*, *catequ-*).',
        },
        {
          id: 'por-07-f3',
          front: 'Complete: "Não sei ___ ele atrasou; acho que foi ___ choveu, mas ninguém explicou o ___ disso. Você sabe ___?"',
          back: '**por que** (interrogativa indireta), **porque** (causal), **porquê** (substantivo), **por quê** (fim de frase antes de interrogação).',
        },
        {
          id: 'por-07-f4',
          front: 'Quando *pan-* e *circum-* exigem hífen?',
          back: 'Antes de **vogal, h, m, n** (*pan-americano, pan-helenismo, circum-navegação, circum-murado, circum-escolar*). Nos demais casos, juntam (*circumpolar*).',
        },
      ],
    },
    questions: [
      {
        id: 'por-07-q1',
        difficulty: 'easy',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Assinale a alternativa em que o emprego dos **porquês** está **correto** em **todas** as ocorrências.',
        options: [
          {
            key: 'A',
            text: 'Não entendemos porque o servidor reiniciou, nem o por que de o alerta não disparar.',
            explanation:
              'Incorreta. Deveria ser "**por que** o servidor reiniciou" (interrogativa indireta = *por qual motivo*) e "o **porquê**" (substantivo precedido de artigo *o*).',
          },
          {
            key: 'B',
            text: 'Os critérios porquê a banca avaliou o recurso foram publicados ontem.',
            explanation:
              'Incorreta. Equivale a "pelos quais" (preposição *por* + pronome relativo *que*), devendo ser grafado **por que** (separado e sem acento).',
          },
          {
            key: 'C',
            text: 'A equipe refatorou o módulo porque encontrou brechas de segurança, e ainda investiga por que elas surgiram.',
            explanation:
              'Correta! *Porque* (conjunção causal = *pois, visto que*) e *por que* (interrogativa indireta = *por qual razão*) estão empregados conforme a norma-padrão.',
          },
          {
            key: 'D',
            text: 'O contrato foi suspenso sem aviso prévio; a diretoria quer saber por que.',
            explanation:
              'Incorreta. Em final de frase, antes do ponto final, o *que* torna-se tônico e recebe acento circunflexo: **por quê**.',
          },
          {
            key: 'E',
            text: 'Por quê os relatórios de auditoria não foram arquivados no sistema?',
            explanation:
              'Incorreta. No início de frase interrogativa (sem pausa imediata), escreve-se **Por que** (separado e sem acento).',
          },
        ],
        correct_option: 'C',
        general_commentary:
          'Lembre o trio de substituição: *por qual motivo / pelo qual* → **por que** (no fim da frase → **por quê**); *pois / já que* → **porque**; *o motivo* → **o porquê**.',
        legal_or_normative_ref: 'Bechara, Moderna Gramática Portuguesa; VOLP (ABL).',
        tags: ['porquês', 'ortografia', 'norma-padrão'],
      },
      {
        id: 'por-07-q2',
        difficulty: 'medium',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'De acordo com o Acordo Ortográfico vigente, assinale a alternativa em que **todas** as palavras estão grafadas **corretamente** quanto ao emprego (ou não) do hífen.',
        options: [
          {
            key: 'A',
            text: 'infra-estrutura, micro-ondas, autoescola, anti-inflamatório.',
            explanation:
              'Incorreta. *Infraestrutura* grafa-se **sem hífen** (vogais diferentes *a + e* juntam). As demais estão corretas.',
          },
          {
            key: 'B',
            text: 'antissocial, contra-senha, super-homem, minissaia.',
            explanation:
              'Incorreta. *Contrassenha* grafa-se **sem hífen e com ss** (vogal *a* + *s* dobra e junta).',
          },
          {
            key: 'C',
            text: 'co-obrigação, reescrever, vice-reitor, pré-requisito.',
            explanation:
              'Incorreta. O prefixo *co-* junta-se mesmo diante de *o*: o correto é **coobrigação** (sem hífen).',
          },
          {
            key: 'D',
            text: 'dia-a-dia, mão de obra, recém-empossado, ex-diretor.',
            explanation:
              'Incorreta. *Dia a dia* (com elemento de ligação *a*) perdeu o hífen no Novo Acordo.',
          },
          {
            key: 'E',
            text: 'sub-reitor, pan-americano, microssistema, cor-de-rosa.',
            explanation:
              'Correta! *Sub-reitor* (*sub-* antes de *r* leva hífen); *pan-americano* (*pan-* antes de vogal leva hífen); *microssistema* (vogal + *s* dobra e junta); *cor-de-rosa* (exceção consagrada mantida com hífen na Base XV).',
          },
        ],
        correct_option: 'E',
        general_commentary:
          'Revise sempre os "campeões" do hífen: *infraestrutura* (junto), *contrassenha / microssistema* (dobra *s*), *coobrigação* (*co-* junta), *dia a dia* (sem hífen), *sub-reitor* (*sub-* + *r* separa), *cor-de-rosa* (exceção mantida).',
        legal_or_normative_ref: 'Acordo Ortográfico de 1990 (Decreto nº 6.583/2008), Bases XV e XVI.',
        tags: ['hífen', 'Acordo Ortográfico', 'ortografia'],
      },
      {
        id: 'por-07-q3',
        difficulty: 'hard',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Analise as frases a seguir quanto à ortografia oficial (emprego das letras, expressões homófonas e letras maiúsculas/minúsculas):\n\nI. "Em outubro, na segunda-feira, a equipe vai **analisar** e **sintetizar** os dados obtidos **há cerca de** dois meses."\nII. "É **imprescindível** que os técnicos **viajem** ao **norte** do estado para evitar qualquer **empecilho** na **rescisão** contratual."\nIII. "Não houve **exceção**: o **privilégio** foi revogado **a fim de** eliminar a **obcessão** por controles paralelos."\nIV. "**Se não** enviarem o parecer até sexta, o contrato ficará em **mau** estado, **senão** cancelado."\n\nEstão **inteiramente corretas** apenas as frases:',
        options: [
          {
            key: 'A',
            text: 'I e III.',
            explanation:
              'Incorreta. A frase III contém o erro *"obcessão"* — a grafia oficial correta é **obsessão** (sem *c*!).',
          },
          {
            key: 'B',
            text: 'I, II e IV.',
            explanation:
              'Correta! I: *outubro* e *segunda-feira* (minúsculas), *analisar* (s), *sintetizar* (z), *há cerca de* (tempo passado). II: *imprescindível, viajem* (verbo *viajar* com *j*), *norte* (direção, minúscula), *empecilho, rescisão*. IV: *Se não* (= *caso não*), *mau* (adj. ≠ *bom*), *senão* (= *quando não / até mesmo / caso contrário*). Só III erra em *"obcessão"* (correto: **obsessão**).',
          },
          {
            key: 'C',
            text: 'II e III.',
            explanation:
              'Incorreta. III contém *"obcessão"* (errado), enquanto I e IV estão perfeitas.',
          },
          {
            key: 'D',
            text: 'I, III e IV.',
            explanation:
              'Incorreta. III está incorreta (*"obcessão"*), e II está inteiramente correta (*viajem* é verbo → *j*).',
          },
          {
            key: 'E',
            text: 'I, II, III e IV.',
            explanation:
              'Incorreta. A frase III traz erro ortográfico clássico em *"obcessão"* (o certo é **obsessão**).',
          },
        ],
        correct_option: 'B',
        general_commentary:
          'Guarde a pegadinha: *exceção* e *excesso* têm **xc**, mas **obsessão** escreve-se com **s** e **ss** (nunca *c*!). Note também: *a viagem* (subst. com **g**) ≠ *que eles viajem* (verbo com **j**).',
        legal_or_normative_ref: 'Acordo Ortográfico de 1990 (Decreto nº 6.583/2008), Base XIX; VOLP (ABL).',
        tags: ['ortografia', 'maiúsculas', 'senão', 'obsessão'],
      },
    ],
  },

  'por-08': {
    itemId: 'por-08',
    readingTimeMinutes: 12,
    keywords: [
      'acentuação gráfica',
      'proparoxítonas',
      'paroxítonas',
      'oxítonas',
      'hiatos',
      'ditongos abertos',
      'acento diferencial',
      'Novo Acordo',
    ],
    theoryMarkdown: `# Acentuação Gráfica

As regras de acentuação gráfica do português baseiam-se na **posição da sílaba tônica** e na **terminação** da palavra, atualizadas pelo **Acordo Ortográfico de 1990**.

## 1. Regras Gerais

| Classificação | Regra de Acentuação | Exemplos | Pegadinha |
| :--- | :--- | :--- | :--- |
| **Proparoxítonas** | **TODAS** são acentuadas | *lógica, código, módulo, análise, déficit, ínterim, álibi* | *Rubrica*, *pudico*, *recorde* e *gratuito* são **paroxítonas** (sem acento!). |
| **Paroxítonas** | Acentuam-se as terminadas em **L, I(S), N, U(S), R, X, PS, Ã(S), ÃO(S), UM/UNS, ON(S)** e **ditongo oral** (seguido ou não de *s*) | *fácil, júri, lápis, hífen, vírus, câmpus, caráter, tórax, látex, bíceps, ímã, órgão, álbum, prótons, história, série, imóveis* | *Hífen* tem acento (*-n*), mas **hifens, itens, jovens, nuvens, polens** **NÃO** têm (*-ens*)! |
| **Oxítonas** | Terminadas em **A(S), E(S), O(S), EM, ENS** | *sofá, você, cafés, avô, também, parabéns, armazéns, amá-lo, fazê-la* | *Aqui, caju, urubu, tabu* (*-i/-u*) **NÃO** levam acento (salvo hiato!). |
| **Monossílabos tônicos** | Terminadas em **A(S), E(S), O(S)** | *pá, gás, pé, mês, pó, nós, dá, vê, pôs* | *Tem, vem, bem, trem, nu, ti* não entram na regra geral. |

*(Nota: paroxítonas terminadas em ditongo crescente — como **história, ciência, água, série** — também são classificadas como **proparoxítonas eventuais/aparentes**.)*

## 2. Regra dos Hiatos (*I* e *U* Tônicos)

Acentuam-se o **i** e o **u** tônicos que formam a **2ª vogal de um hiato**, **sozinhos na sílaba ou seguidos de *s***: *sa-í-da, sa-ú-de, pa-ís, ba-ú, ju-í-zes, fa-ís-ca, ego-ís-mo, ru-í-do, ba-la-ús-tre*.

**NÃO** se acentua o hiato quando:
1. Seguido de **nh**: *ra-i-nha, mo-i-nho, ba-i-nha*.
2. Seguido de **outra consoante** na mesma sílaba (≠ *s*): *ra-iz, ju-iz, ru-im, ca-ir, sa-ir, a-in-da, con-tri-bu-in-te*.
3. Vogais **repetidas** (*ii / uu*): *xi-i-ta, su-cu-u-ba* (atenção: *fri-ís-si-mo* leva acento por ser **proparoxítona**!).
4. **Em paroxítonas, após ditongo decrescente (Novo Acordo):** **feiura, baiuca, bocaiuva** → perderam o acento! **MAS nas oxítonas o acento foi MANTIDO:** **Piauí, tuiuiú, teiú**!

## 3. Principais Mudanças do Novo Acordo

- **Ditongos abertos *éi* e *ói*:** perderam o acento nas **PAROXÍTONAS** (*ideia, assembleia, plateia, estreia, europeia, geleia, heroico, jiboia, paranoia, joia, apoio* [verbo]). **MANTIDOS nas oxítonas e monossílabos tônicos** (*herói, constrói, papéis, anéis, fiéis, troféu, chapéu, céu, réu, dói, sóis*)! *(Nota: **destróier** e **Méier** mantêm o acento por serem paroxítonas em **-r**.)*
- **Grupos *ee* e *oo*:** perderam o circunflexo (*leem, veem, deem, creem, preveem, releem, voo, enjoo, perdoo, abençoo*).
- **Trema (*ü*):** **abolido** em palavras portuguesas e aportuguesadas (*linguiça, tranquilo, cinquenta, frequente, consequência, bilíngue, sequestro, aguentar*). Mantido só em nomes estrangeiros e derivados (*Müller, mülleriano*).
- **Acentos diferenciais ABOLIDOS:** *para* (verbo), *pelo* (subst./verbo), *polo* (subst.), *pera* (fruta), *pela* (verbo/subst.).
- **Acentos diferenciais MANTIDOS (obrigatórios):** **pôde** (passado) ≠ *pode* (presente); **pôr** (verbo) ≠ *por* (prep.); **têm** (3ª pl.) ≠ *tem* (3ª sing.); **vêm** (3ª pl.) ≠ *vem* (3ª sing.). *(Derivados de ter/vir: 3ª sing. = agudo **mantém, intervém**; 3ª pl. = circunflexo **mantêm, intervêm**.)*
- **Acento diferencial FACULTATIVO:** **fôrma / forma** (molde) e **dêmos / demos** (1ª pl. pres. subj. de *dar*).

> **Atenção de Prova (FAPEC):** Quando a banca pedir *"duas palavras acentuadas pela MESMA regra"*, **nunca** junte **saúde** (hiato) com **fácil** (paroxítona em *-l*), nem **país** (hiato) com **sofá** (oxítona em *-a*), nem **herói** (ditongo aberto em oxítona) com **café** (oxítona em *-e*)!`,
    review: {
      summaryBullets: [
        '**Proparoxítonas:** todas são acentuadas (*lógica, déficit, ínterim*); cuidado com *rubrica, gratuito, pudico, recorde* (paroxítonas sem acento).',
        '**Paroxítonas:** acentuam-se em L, I(S), N, U(S), R, X, PS, Ã(S), ÃO(S), UM/UNS, ON(S) e ditongo oral; **hifens, itens, jovens, polens** (`-ens`) NÃO levam acento.',
        '**Hiatos:** `i/u` tônicos sozinhos ou com `s` (*saúde, juízes, país*); sem acento antes de `nh` (*rainha*), com outra consoante (*juiz, raiz, ruim*) ou após ditongo em paroxítona (*feiura, baiuca*), mas mantido em oxítonas (*Piauí, tuiuiú*).',
        '**Ditongos abertos *éi/ói*:** caíram nas **paroxítonas** (*ideia, heroico, assembleia, jiboia*), ficaram nas **oxítonas e monossílabos** (*herói, papéis, céu, dói*).',
        '**Fim do `êem`/`ôo` e trema; diferenciais vivos:** *veem, leem, voo, tranquilo*; obrigatórios = **pôde, pôr, têm, vêm** (e derivados *mantém/mantêm*); facultativo = **fôrma/forma**.',
      ],
      mindMapMarkdown: `- Acentuação Gráfica
  - Regras Gerais
    - Proparoxítonas → todas (*código, ínterim*)
    - Paroxítonas → LINURX + PS + Ã/ÃO + UM/ON + ditongo
    - Oxítonas → A, E, O, EM, ENS (*parabéns, amá-lo*)
    - Monossílabos tônicos → A, E, O (*pé, gás, pó*)
  - Hiatos (I / U tônicos)
    - Sozinho ou + S (*saída, saúde, país, baú*)
    - Exceções s/ acento: *nh* (*rainha*), outra cons. (*juiz*), *ii/uu* (*xiita*), parox. após ditongo (*feiura, baiuca*)
    - Oxítona após ditongo → MANTÉM (*Piauí, tuiuiú*)
  - Novo Acordo Ortográfico
    - Ditongos *éi/ói* caem só em paroxítonas (*ideia, heroico*)
    - Caem *ee/oo* (*veem, voo*) e trema (*frequente*)
    - Diferenciais obrigatórios: *pôde, pôr, têm, vêm*
    - Diferencial facultativo: *fôrma / forma*`,
      examTraps: [
        'Acentuar **hifens**, **itens**, **polens**, **abdomens** ou **jovens** por analogia a *hífen/pólen/abdômen* — no plural terminam em `-ens`, e paroxítona em `-ens` **não** tem acento!',
        'Retirar o acento de **herói**, **papéis**, **anéis** ou **Piauí / tuiuiú** — a queda do Novo Acordo atingiu apenas as **paroxítonas** (*ideia, heroico, feiura, baiuca*).',
        'Achar que **gratuito**, **circuito**, **rubrica**, **pudico** e **recorde** têm acento gráfico (ou pronunciá-las como proparoxítonas).',
        'Classificar **saída** e **lápis** na mesma regra: *saída* segue a regra especial do **hiato**; *lápis* segue a regra da **paroxítona terminada em -is**.',
      ],
      checklist: [
        {
          id: 'por-08-c1',
          label: 'Sei justificar a regra exata de acentuação de qualquer palavra (não apenas saber se tem acento)?',
        },
        {
          id: 'por-08-c2',
          label: 'Domino as 4 exceções dos hiatos (*rainha, juiz/ruim, xiita, feiura/baiuca*) e o contraste com *Piauí/tuiuiú*?',
        },
        {
          id: 'por-08-c3',
          label: 'Diferencio a queda de *éi/ói* em paroxítonas (*ideia, heroico*) da manutenção em oxítonas (*papéis, herói*)?',
        },
        {
          id: 'por-08-c4',
          label: 'Emprego corretamente *tem/têm*, *vem/vêm*, *mantém/mantêm*, *pôde/pode*, *pôr/por* e *fôrma/forma*?',
        },
      ],
      flashcards: [
        {
          id: 'por-08-f1',
          front: 'Por que *feiura* e *baiuca* perderam o acento, enquanto *Piauí* e *tuiuiú* mantiveram?',
          back: 'Porque o Novo Acordo eliminou o acento do `i/u` tônico após ditongo decrescente apenas nas **paroxítonas** (*fei-u-ra, bai-u-ca*). *Piauí* e *tuiuiú* são **oxítonas**, logo mantêm o acento.',
        },
        {
          id: 'por-08-f2',
          front: 'Qual é a diferença de acentuação entre *hífen / hifens* e *próton / prótons*?',
          back: '*Hífen* (`-n`) tem acento, mas *hifens* (`-ens`) **perde** o acento (paroxítona em `-ens` não leva). Já *próton* (`-on`) e *prótons* (`-ons`) **ambos** levam acento!',
        },
        {
          id: 'por-08-f3',
          front: 'Quais são os 4 acentos diferenciais obrigatórios mantidos pelo Acordo Ortográfico?',
          back: '**pôde** (pret. perf. ≠ *pode*), **pôr** (verbo ≠ *por*), **têm** (3ª pl. ≠ *tem*) e **vêm** (3ª pl. ≠ *vem*) — além da oposição agudo/circunflexo nos derivados (*mantém/mantêm, intervém/intervêm*).',
        },
        {
          id: 'por-08-f4',
          front: 'Por que *destróier* e *Méier* ainda têm acento, se *ideia* e *heroico* perderam?',
          back: 'Porque *destróier* e *Méier* são **paroxítonas terminadas em `-r`** (entram na regra geral das paroxítonas, não apenas na dos ditongos abertos).',
        },
      ],
    },
    questions: [
      {
        id: 'por-08-q1',
        difficulty: 'easy',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Assinale a alternativa em que **todas** as palavras estão acentuadas (ou sem acento) **corretamente**, conforme o Acordo Ortográfico vigente.',
        options: [
          {
            key: 'A',
            text: 'ideia, assembleia, herói, voo, tranquilo.',
            explanation:
              'Correta! *Ideia* e *assembleia* (paroxítonas com ditongo aberto perderam o acento); *herói* (oxítona com ditongo aberto mantém); *voo* (hiato *oo* perdeu o circunflexo); *tranquilo* (trema abolido).',
          },
          {
            key: 'B',
            text: 'idéia, heroico, papéis, veem, cinquenta.',
            explanation:
              'Incorreta. *Ideia* perdeu o acento agudo no Novo Acordo Ortográfico (ditongo aberto *ei* em paroxítona).',
          },
          {
            key: 'C',
            text: 'jiboia, platéia, troféu, leem, linguiça.',
            explanation:
              'Incorreta. *Plateia* (paroxítona com ditongo aberto *ei*) não tem mais acento.',
          },
          {
            key: 'D',
            text: 'estreia, paranoia, anéis, dêem, frequente.',
            explanation:
              'Incorreta. A forma verbal *deem* (3ª pl. pres. subj. de *dar*) perdeu o acento circunflexo no hiato *ee*.',
          },
          {
            key: 'E',
            text: 'feiúra, saúde, baú, enjoo, bilíngue.',
            explanation:
              'Incorreta. *Feiura* perdeu o acento agudo por ter `u` tônico em hiato após ditongo decrescente em palavra paroxítona.',
          },
        ],
        correct_option: 'A',
        general_commentary:
          'As 4 quedas do Novo Acordo mais cobradas pela FAPEC: *éi/ói* em paroxítonas (*ideia, plateia*), *ee/oo* (*deem, veem, voo*), *i/u* após ditongo em paroxítonas (*feiura, baiuca*) e o trema (*tranquilo, cinquenta*).',
        legal_or_normative_ref: 'Acordo Ortográfico de 1990 (Decreto nº 6.583/2008), Bases IX, X e XIV.',
        tags: ['acentuação', 'Acordo Ortográfico', 'ditongo aberto'],
      },
      {
        id: 'por-08-q2',
        difficulty: 'medium',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Assinale a alternativa em que **todas** as palavras são acentuadas graficamente pela **mesma regra**.',
        options: [
          {
            key: 'A',
            text: 'saúde – país – lápis.',
            explanation:
              'Incorreta. *Saúde* e *país* são acentuadas pela regra do **hiato** (`u/i` tônicos); *lápis* é **paroxítona terminada em `-is`**.',
          },
          {
            key: 'B',
            text: 'herói – também – café.',
            explanation:
              'Incorreta. *Também* e *café* são oxítonas terminadas em `-em` e `-e` (regra geral das oxítonas); *herói* é acentuada pelo **ditongo aberto `ói` em oxítona**.',
          },
          {
            key: 'C',
            text: 'ciência – relatório – série.',
            explanation:
              'Correta! Todas as três são **paroxítonas terminadas em ditongo crescente** (também chamadas de proparoxítonas eventuais/aparentes: *ci-ên-cia, re-la-tó-rio, sé-rie*).',
          },
          {
            key: 'D',
            text: 'público – ínterim – caráter.',
            explanation:
              'Incorreta. *Público* e *ínterim* são **proparoxítonas**, mas *caráter* (*ca-rá-ter*) é **paroxítona terminada em `-r`**.',
          },
          {
            key: 'E',
            text: 'pôde – nós – pôs.',
            explanation:
              'Incorreta. *Nós* e *pôs* são **monossílabos tônicos terminados em `-os`**; já *pôde* é palavra paroxítona acentuada por **acento diferencial** de tempo verbal (*pôde* ≠ *pode*).',
          },
        ],
        correct_option: 'C',
        general_commentary:
          'Questões de "mesma regra" exigem separar sílabas com cuidado e distinguir regras **gerais** (proparoxítona, paroxítona, oxítona, monossílabo) de regras **especiais** (hiato, ditongo aberto, diferencial).',
        legal_or_normative_ref: 'Acordo Ortográfico de 1990 (Decreto nº 6.583/2008), Bases VIII a XI.',
        tags: ['mesma regra', 'paroxítonas', 'ditongo crescente'],
      },
      {
        id: 'por-08-q3',
        difficulty: 'hard',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Considere as orações a seguir:\n\n1. "Os servidores que **mantêm** o portal atualizado **preveem** concluir a revisão dos **itens** e **hifens** até amanhã."\n2. "Ontem o analista não **pôde** **pôr** o relatório na pasta, mas hoje ele **pode** concluir a **rubrica** **gratuita**."\n3. "O **tuiuiú** do Pantanal sul-mato-grossense e a **baiuca** à beira da estrada figuraram no documentário exibido no **Piauí**."\n4. "A comissão usou uma **fôrma** padrão, mas o processo não **pára** para aguardar o parecer do **juíz**."\n\nEstão **corretamente acentuadas** todas as palavras em:',
        options: [
          {
            key: 'A',
            text: '1 e 2, apenas.',
            explanation:
              'Incorreta. A oração 3 também está inteiramente correta: *tuiuiú* e *Piauí* (oxítonas, mantêm acento no hiato) e *baiuca* (paroxítona após ditongo, sem acento).',
          },
          {
            key: 'B',
            text: '2 e 3, apenas.',
            explanation:
              'Incorreta. A oração 1 também está correta (*mantêm* na 3ª pl. com circunflexo, *preveem* sem acento, *itens* e *hifens* sem acento).',
          },
          {
            key: 'C',
            text: '1, 3 e 4, apenas.',
            explanation:
              'Incorreta. A oração 4 apresenta dois erros: *"pára"* perdeu o acento diferencial (correto: **para**) e *"juíz"* não tem acento porque o `i` está seguido de `z` na mesma sílaba (*ju-iz*, correto: **juiz**); além disso, a 2 está perfeita.',
          },
          {
            key: 'D',
            text: '1, 2 e 3, apenas.',
            explanation:
              'Correta! 1: *mantêm* (3ª pl.), *preveem* (sem acento), *itens/hifens* (parox. em `-ens`, sem acento). 2: *pôde* (passado), *pôr* (verbo), *pode* (presente), *rubrica* e *gratuita* (paroxítonas sem acento). 3: *tuiuiú* e *Piauí* (oxítonas mantêm acento), *baiuca* (paroxítona após ditongo perde acento). Na 4, *fôrma* é facultativo (válido), mas *"pára"* (→ **para**) e *"juíz"* (→ **juiz**) estão errados.',
          },
          {
            key: 'E',
            text: '1, 2, 3 e 4.',
            explanation:
              'Incorreta. A oração 4 apresenta erros de acentuação em *"pára"* (acento diferencial abolido → **para**) e *"juíz"* (hiato seguido de `z` na mesma sílaba → **juiz**).',
          },
        ],
        correct_option: 'D',
        general_commentary:
          'Observe o toque regional sul-mato-grossense típico da FAPEC/UFMS: **tuiuiú** mantém acento agudo por ser **oxítona** terminada em `u` tônico em hiato após ditongo (*tui-ui-ú*), assim como **Piauí** (*Pi-au-í*). Já **baiuca** e **feiura** perderam por serem **paroxítonas**!',
        legal_or_normative_ref: 'Acordo Ortográfico de 1990 (Decreto nº 6.583/2008), Bases IX, X e XI; VOLP (ABL).',
        tags: ['hiatos', 'acento diferencial', 'tuiuiú', 'hifens'],
      },
    ],
  },

  'por-09': {
    itemId: 'por-09',
    readingTimeMinutes: 13,
    keywords: [
      'classes de palavras',
      'morfologia',
      'palavras variáveis',
      'funções do que',
      'funções do se',
      'pronomes relativos',
      'cujo',
      'derivação imprópria',
    ],
    theoryMarkdown: `# Classes de Palavras

A Nomenclatura Gramatical Brasileira (NGB) divide o léxico em **10 classes de palavras**: **6 variáveis** (flexionam-se) e **4 invariáveis** (não se flexionam).

## Visão Geral das 10 Classes

| Grupo | Classe | Função Principal / Flexões |
| :--- | :--- | :--- |
| **Variáveis (6)** | **Substantivo** | Nomeia seres, conceitos e ações (gênero, número, grau) |
| | **Artigo** | Determina/indetermina o substantivo (*o, a, um, uma* — gênero, número) |
| | **Adjetivo** | Caracteriza o substantivo (gênero, número, grau) |
| | **Numeral** | Quantifica ou ordena (cardinal, ordinal, multiplicativo, fracionário) |
| | **Pronome** | Substitui ou acompanha o substantivo (pessoa, gênero, número, caso) |
| | **Verbo** | Exprime ação, estado ou fenômeno (número, pessoa, tempo, modo, voz) |
| **Invariáveis (4)** | **Advérbio** | Modifica verbo, adjetivo ou outro advérbio (*hoje, muito, não, rapidamente*) |
| | **Preposição** | Liga termos subordinando-os (*a, ante, até, após, com, contra, de, desde, em, entre, para, perante, por, sem, sob, sobre, trás*) |
| | **Conjunção** | Liga orações (ou termos de mesma função): coordenativas e subordinativas |
| | **Interjeição** | Exprime emoção/apelo súbito (*Ah!, Bravo!, Atenção!, Ufa!*) |

*(Atenção: uma palavra pode **mudar de classe** pelo contexto — **derivação imprópria**: "O **jantar** esfriou" [verbo → subst.]; "Ela falou **alto**" [adj. → adv.]; "O **não** já temos" [adv. → subst.].)*

## Valores Morfossintáticos de **QUE**

1. **Pronome relativo** (= *o qual / a qual*): *"O código **que** revisamos foi aprovado."*
2. **Conjunção integrante** (introduz oração substantiva = *isso*): *"Sabemos **que** o prazo é curto."*
3. **Conjunção adverbial** (consecutiva: *tanto... que*; comparativa: *mais rápido que*; causal: *Saiu, que estava tarde*).
4. **Conjunção coordenativa** (explicativa: *Corra, **que** vai chover*).
5. **Advérbio de intensidade** (= *quão*): *"**Que** lento está o sistema!"*
6. **Partícula expletiva / de realce** (retirável): *"Quase **que** perdemos o voo."* / *"Nós **é que** decidimos."*
7. **Preposição acidental** (= *de*, em *ter que / haver que*): *"Temos **que** testar o módulo."*
8. **Substantivo** (leva acento!): *"Ele tem um **quê** de perfeccionismo."*

## Valores Morfossintáticos de **SE**

1. **Pronome apassivador (PA):** com **VTD / VTDI**; voz passiva sintética; o verbo **concorda** com o sujeito paciente! *"Corrigiram-**se** as falhas"* (= As falhas foram corrigidas).
2. **Índice de indeterminação do sujeito (IIS):** com **VTI / VI / VL**; o verbo fica **SEMPRE na 3ª do singular**! *"Precisa-**se** de analistas."* / *"Trabalha-**se** muito."* / *"É-**se** justo."*
3. **Pronome reflexivo / recíproco:** *"O usuário cadastrou-**se**"* / *"Os colegas cumprimentaram-**se**."*
4. **Parte integrante do verbo (PIV):** verbos pronominais (*queixar-se, arrepender-se, abster-se, suicidar-se*).
5. **Partícula expletiva:** verbos intransitivos (*ir-se, rir-se*): *"O prazo foi-**se** embora."*
6. **Conjunção condicional** (= *caso*): *"**Se** ocorrer erro, avise."*
7. **Conjunção integrante** (dúvida = *isso*): *"Não sei **se** haverá manutenção."*

## Pronomes Relativos de Alta Incidência

- **cujo(a)(s):** expressa **posse**, fica entre dois substantivos, concorda com o **possuído (termo posterior)** e **NUNCA** aceita artigo depois (*"cujo o"* é erro!). Aceita preposição antes: *"O projeto **de cujos** dados falamos."*
- **onde:** só para **lugar** (= *em que / no qual*).
- **o qual / a qual / os quais / as quais:** desfaz ambiguidade e é obrigatório após preposições com 2+ sílabas (*sobre, contra, entre, durante, mediante*), locuções prepositivas (*através de, acerca de*) e após *sem* e *sob*.
- **quem:** refere-se a **pessoas** e exige preposição antes quando tem antecedente expresso (*"A servidora **a quem** entreguei"*).

> **Atenção de Prova (FAPEC):** Não confunda **meio** advérbio (**invariável** = *um pouco*: *"A porta está **meio** aberta"*) com **meio** numeral/adjetivo (**variável** = *metade*: *"Bebeu **meia** garrafa"*). O mesmo vale para **bastante**: advérbio = invariável (*"Elas estão **bastante** cansadas"*); pronome/adjetivo = variável (*"Há **bastantes** motivos"* = *muitos*).`,
    review: {
      summaryBullets: [
        '**6 variáveis vs. 4 invariáveis:** variam substantivo, artigo, adjetivo, numeral, pronome e verbo; não variam advérbio, preposição, conjunção e interjeição.',
        '**QUE campeão:** *o qual* = pronome relativo; *isso* = conjunção integrante; retirável = expletivo; *quão* = advérbio.',
        '**SE campeão:** VTD + *se* = **pronome apassivador** (verbo concorda); VTI/VI/VL + *se* = **IIS** (3ª sing. sempre); *caso* = conj. condicional; *isso* = conj. integrante.',
        '**CUJO:** indica posse, concorda com o termo **seguinte** e **jamais** admite artigo após si (*cujo o* = proibido!).',
        '**Derivação imprópria:** o contexto muda a classe (*o não* = subst.; *falar alto* = adv.; *meio cansada* = adv. invariável).',
      ],
      mindMapMarkdown: `- Classes de Palavras (NGB)
  - 6 Variáveis
    - Substantivo, Artigo, Adjetivo
    - Numeral, Pronome, Verbo
  - 4 Invariáveis
    - Advérbio, Preposição, Conjunção, Interjeição
  - Palavras Plurifuncionais
    - **QUE** → relativo (*o qual*), integrante (*isso*), expletivo, advérbio (*quão*), prep. (*ter que*), subst. (*quê*)
    - **SE** → PA (VTD), IIS (VTI/VI/VL), reflexivo, PIV, condicional (*caso*), integrante (*isso*)
  - Pronomes Relativos
    - *cujo* (posse, sem artigo depois!)
    - *onde* (lugar)
    - *o qual* (prep. longa / clareza)
    - *quem* (pessoa, c/ prep.)`,
      examTraps: [
        'Colocar artigo após **cujo** (*"o sistema cujo o código foi auditado"* — erro grave; correto: *"o sistema **cujo código** foi auditado"*).',
        'Confundir **que** pronome relativo (retoma substantivo anterior: *"a norma **que** li"*) com **que** conjunção integrante (completa verbo/nome = *isso*: *"disse **que** leu"*).',
        'Confundir **SE apassivador** (*"Alugam-se salas"* — sujeito *salas*, plural!) com **SE índice de indeterminação** (*"Precisa-se de salas"* — VTI, 3ª sing. obrigatória!).',
        'Flexionar advérbio como se fosse adjetivo (*"A servidora estava meia cansada"* → errado! O certo é **meio cansada**).',
      ],
      checklist: [
        {
          id: 'por-09-c1',
          label: 'Distingo as 6 classes variáveis das 4 invariáveis e identifico mudanças de classe no contexto?',
        },
        {
          id: 'por-09-c2',
          label: 'Sei diferenciar *que* pronome relativo, conjunção integrante, adverbial, advérbio e partícula expletiva?',
        },
        {
          id: 'por-09-c3',
          label: 'Separo com facilidade *se* PA, IIS, reflexivo, PIV, condicional e conjunção integrante?',
        },
        {
          id: 'por-09-c4',
          label: 'Aplico corretamente *cujo(a)(s)* (inclusive com preposição antes!), *onde*, *quem* e *o qual*?',
        },
      ],
      flashcards: [
        {
          id: 'por-09-f1',
          front: 'Compare: (1) "O fato de **que** o servidor caiu preocupou todos" e (2) "O servidor **que** caiu era novo". Classifique os dois *que*.',
          back: '(1) **Conjunção integrante** (troca-se a oração por *isso*: "o fato *disso*"). (2) **Pronome relativo** (retoma *servidor* = *o qual*).',
        },
        {
          id: 'por-09-f2',
          front: 'Qual é a classificação do *se* em: (a) "Validaram-se os dados", (b) "Trata-se de dados sigilosos" e (c) "Diga-me se os dados chegaram"?',
          back: '(a) **Pronome apassivador** (VTD, voz passiva); (b) **Índice de indeterminação do sujeito** (VTI, 3ª sing.); (c) **Conjunção subordinativa integrante** (= *isso*).',
        },
        {
          id: 'por-09-f3',
          front: 'Corrija: "A instituição cuja a sede fica em Campo Grande e cujo os diretores confiamos."',
          back: '"A instituição **cuja sede** fica em Campo Grande e **em cujos diretores** confiamos." (Sem artigo depois de *cujo*, e *confiar* rege preposição **em** antes de *cujos*!).',
        },
        {
          id: 'por-09-f4',
          front: 'Em "Ela está **meio** preocupada, pois há **bastantes** tarefas e o prazo correu **rápido**", qual é a classe de cada palavra destacada?',
          back: '*meio* = **advérbio** (= um pouco, invariável); *bastantes* = **pronome indefinido / adjetivo** (= muitas, variável); *rápido* = **advérbio** (= rapidamente, derivação imprópria).',
        },
      ],
    },
    questions: [
      {
        id: 'por-09-q1',
        difficulty: 'easy',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Assinale a alternativa em que a palavra **que** desempenha função de **conjunção subordinativa integrante**.',
        options: [
          {
            key: 'A',
            text: 'O sistema **que** a UFMS desenvolveu recebeu prêmio nacional.',
            explanation:
              'Incorreta. Retoma o substantivo *sistema* (= *o qual*); é **pronome relativo**.',
          },
          {
            key: 'B',
            text: '**Que** eficiente ficou a nova interface do portal!',
            explanation:
              'Incorreta. Modifica o adjetivo *eficiente* (= *quão*); é **advérbio de intensidade**.',
          },
          {
            key: 'C',
            text: 'Fale mais baixo, **que** a banca está reunida na sala ao lado.',
            explanation:
              'Incorreta. Equivale a *pois / porque*, justificando um imperativo; é **conjunção coordenativa explicativa**.',
          },
          {
            key: 'D',
            text: 'Quase **que** esquecemos de anexar o termo de referência.',
            explanation:
              'Incorreta. Pode ser suprimida sem prejuízo gramatical ("Quase esquecemos..."); é **partícula expletiva (de realce)**.',
          },
          {
            key: 'E',
            text: 'A comissão confirmou **que** o resultado preliminar sairá na segunda-feira.',
            explanation:
              'Correta! Introduz oração subordinada substantiva objetiva direta, substituível pelo pronome *isso* ("A comissão confirmou **isso**").',
          },
        ],
        correct_option: 'E',
        general_commentary:
          'Teste infalível: substitua toda a oração iniciada por *que* por **isso**. Se funcionar perfeitamente ("confirmou **isso**"), o *que* é **conjunção integrante**. Se *que* puder ser trocado por **o qual / a qual**, é **pronome relativo**.',
        legal_or_normative_ref: 'Cunha & Cintra, Nova Gramática — Conjunções e pronomes.',
        tags: ['funções do que', 'conjunção integrante', 'morfossintaxe'],
      },
      {
        id: 'por-09-q2',
        difficulty: 'medium',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Assinale a alternativa em que o emprego do pronome relativo está **em conformidade** com a norma-padrão.',
        options: [
          {
            key: 'A',
            text: 'O analista cujo o parecer foi aprovado assumirá a coordenação do projeto.',
            explanation:
              'Incorreta. Nunca se emprega artigo após *cujo*: o correto é "**cujo parecer**".',
          },
          {
            key: 'B',
            text: 'O contrato, de cujas cláusulas tratamos na reunião, será assinado amanhã.',
            explanation:
              'Correta! *Cujas* indica posse (as cláusulas do contrato), concorda com o termo seguinte (*cláusulas*), não traz artigo depois e vem precedido da preposição **de** exigida pelo verbo *tratar* (tratar **de** algo).',
          },
          {
            key: 'C',
            text: 'A normativa sobre que discutimos foi substituída — em vez disso, melhor usar apenas "quem".',
            explanation:
              'Incorreta. *Quem* refere-se apenas a pessoas; além disso, após preposição dissílaba (*sobre*), a norma-padrão exige **a qual** (*"a normativa sobre a qual discutimos"*).',
          },
          {
            key: 'D',
            text: 'A servidora quem entreguei o protocolo trabalha na Pró-Reitoria de Gestão de Pessoas.',
            explanation:
              'Incorreta. Com antecedente expresso, o relativo *quem* exige preposição (*entregar algo **a** alguém*): "A servidora **a quem** entreguei...".',
          },
          {
            key: 'E',
            text: 'O edital, cuja os anexos foram retificados, prevê prova em junho.',
            explanation:
              'Incorreta. Dois erros: *cujo* deve concordar com o termo posterior (*anexos* → **cujos**), e não se admite o artigo *os* depois dele ("**cujos anexos**").',
          },
        ],
        correct_option: 'B',
        general_commentary:
          'Checklist do **cujo**: (1) está entre dois substantivos com ideia de posse? (2) concorda com o da **direita**? (3) está **sem** artigo depois? (4) recebeu antes a preposição exigida pelo verbo/nome da oração? Se todos "sim", está perfeito!',
        legal_or_normative_ref: 'Bechara, Moderna Gramática Portuguesa — Pronomes relativos.',
        tags: ['cujo', 'pronome relativo', 'regência'],
      },
      {
        id: 'por-09-q3',
        difficulty: 'hard',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Classifique corretamente a palavra **se** nas frases abaixo:\n\nI. "Implantaram-**se** novas rotinas de backup automatizado."\nII. "Necessita-**se** de especialistas em segurança da informação."\nIII. "O fornecedor arrependeu-**se** de não cumprir o acordo de nível de serviço."\nIV. "A chefia perguntou **se** os testes integrados já haviam terminado."\n\nA sequência correta, de I a IV, é:',
        options: [
          {
            key: 'A',
            text: 'índice de indeterminação do sujeito – pronome apassivador – pronome reflexivo – conjunção condicional.',
            explanation:
              'Incorreta. Inverte I (PA) e II (IIS); em III, *arrepender-se* é verbo pronominal (PIV); em IV, o *se* é conjunção integrante (= *isso*).',
          },
          {
            key: 'B',
            text: 'pronome apassivador – índice de indeterminação do sujeito – partícula expletiva – conjunção condicional.',
            explanation:
              'Incorreta. Em III não é retirável (é PIV, não expletiva), e em IV não expressa condição (é conjunção integrante).',
          },
          {
            key: 'C',
            text: 'pronome apassivador – índice de indeterminação do sujeito – parte integrante do verbo – conjunção integrante.',
            explanation:
              'Correta! I: VTD (*implantar algo*) → PA ("novas rotinas foram implantadas"). II: VTI (*necessitar de*) → IIS (verbo na 3ª sing.). III: *arrepender-se* é verbo essencialmente pronominal → PIV. IV: "perguntou **isso**" → conjunção subordinativa integrante.',
          },
          {
            key: 'D',
            text: 'pronome reflexivo – índice de indeterminação do sujeito – parte integrante do verbo – conjunção integrante.',
            explanation:
              'Incorreta. Em I as rotinas não implantam a si mesmas; elas são implantadas por alguém (voz passiva sintética → PA).',
          },
          {
            key: 'E',
            text: 'pronome apassivador – pronome apassivador – parte integrante do verbo – pronome relativo.',
            explanation:
              'Incorreta. Em II há preposição *de* (VTI), o que impede voz passiva (*se* é IIS); e *se* nunca é pronome relativo.',
          },
        ],
        correct_option: 'C',
        general_commentary:
          'Diferença fina entre PIV e expletiva: a **partícula expletiva** pode ser retirada sem agramaticalidade (*"Ele foi embora"*), enquanto a **PIV** é obrigatória em verbos essencialmente pronominais (*arrepender-se, queixar-se, abster-se, suicidar-se*).',
        legal_or_normative_ref: 'Pestana, A Gramática para Concursos — Valores da palavra SE.',
        tags: ['funções do se', 'pronome apassivador', 'IIS', 'PIV'],
      },
    ],
  },

  'por-10': {
    itemId: 'por-10',
    readingTimeMinutes: 11,
    keywords: [
      'estrutura de palavras',
      'morfemas',
      'derivação parassintética',
      'derivação regressiva',
      'derivação imprópria',
      'justaposição',
      'aglutinação',
      'hibridismo',
    ],
    theoryMarkdown: `# Estrutura e Formação de Palavras

A morfologia estrutural analisa as menores unidades significativas da palavra (**morfemas**) e os mecanismos pelos quais novas palavras entram na língua (**processos de formação**).

## 1. Morfemas (Elementos Estruturais)

- **Radical:** núcleo de sentido comum à família (*pedr-a, pedr-eiro, em-pedr-ar*; *cant-ar, cant-or*).
- **Vogal temática (VT):** prepara o radical para receber desinências.
  - *Verbal:* indica a conjugação: **-a-** (1ª: *cantar*), **-e-** (2ª: *vender*; e **pôr**, vindo do antigo *poer*), **-i-** (3ª: *partir*).
  - *Nominal:* **-a, -e, -o** átonos finais que **não** indicam oposição de gênero (*mes-a, dent-e, livr-o*). Em *alun-o / alun-a*, **-o** e **-a** são **desinências de gênero**!
- **Tema:** **Radical + Vogal Temática** (*canta-, vende-, parti-, livro-*).
- **Desinências:**
  - *Nominais:* gênero (*gat-**a***) e número (*gato-**s***).
  - *Verbais:* modo-temporal (**DMT**: *cantá-**va**-mos*, *cantá-**sse**-mos*) e número-pessoal (**DNP**: *cantáva-**mos***, *canta-**m***).
- **Afixos:** **prefixos** (*re-fazer, in-feliz*) e **sufixos** (*feliz-mente, anal-ista*).
- **Vogal / Consoante de ligação:** sem valor significativo; servem apenas à eufonia (pronúncia): *café-**t**-eira, chá-**l**-eira, paul-ada, gas-**ô**-metro, inset-**i**-cida, pe-**z**-inho, capin-**z**-al*.

## 2. Processos de Formação de Palavras

| Processo | Subtipo | Regra / Teste | Exemplos |
| :--- | :--- | :--- | :--- |
| **Derivação** (1 radical) | **Prefixal** | Prefixo + radical | *desleal, infeliz, refazer, antissocial* |
| | **Sufixal** | Radical + sufixo | *felizmente, livraria, digitalizar* |
| | **Prefixal e sufixal** | Acréscimo **não simultâneo** (tirando um, o resto **existe**) | *infelizmente* (*infeliz* / *felizmente*), *deslealdade* (*desleal* / *lealdade*), *inutilmente* |
| | **Parassintética** | Acréscimo **simultâneo** (tirando um, **NÃO existe**) | *anoitecer, emudecer, empobrecer, envelhecer, ajoelhar, engavetar, desalmado* |
| | **Regressiva (deverbal)** | Reduz verbo → **substantivo abstrato de ação** | *combater → o combate*; *resgatar → o resgate*; *atacar → o ataque*; *buscar → a busca* |
| | **Imprópria (conversão)** | Muda a **classe** sem alterar a forma | *o jantar, o não, o saber, falar baixo* |
| **Composição** (2+ radicais) | **Justaposição** | **Sem** perda/alteração fonética | *guarda-chuva, passatempo, **girassol**, pontapé, paraquedas, segunda-feira, pé de moleque* |
| | **Aglutinação** | **Com** perda/alteração fonética (1 acento tônico) | *planalto* (plano+alto), *aguardente*, *embora* (em+boa+hora), *vinagre*, *fidalgo*, *boquiaberto*, *hidrelétrica* |

## 3. Outros Processos Relevantes

- **Hibridismo:** elementos de **línguas distintas** (*automóvel* [gr. + lat.], *televisão* [gr. + lat.], *sociologia* [lat. + gr.], *burocracia* [fr. + gr.], *bicicleta* [lat. + gr.], *sambódromo* [afr. + gr.]).
- **Abreviação vocabular (redução):** *foto* (fotografia), *moto* (motocicleta), *pneu* (pneumático), *cine* (cinema), *metrô* (metropolitano).
- **Siglonimização (siglas/acrônimos):** *UFMS, FAPEC, MEC, LGPD, Detran*.
- **Onomatopeia:** imitação de sons (*tique-taque, zumbir, pingue-pongue*).
- **Neologismo:** criação nova ou novo sentido (*deletar, printar, escanear, logar*).

> **Atenção de Prova (FAPEC):** Duas pegadinhas clássicas: (1) **girassol** é **justaposição** (e NÃO aglutinação!) — o *ss* apenas preserva o som /s/, sem perda fonética; (2) na **derivação regressiva**, o substantivo é **abstrato/ação** (*resgatar → resgate*). Se o substantivo é **concreto/objeto** (*âncora, telefone, arquivo, planta*), foi o verbo que derivou dele por **derivação sufixal** (*arquivo → arquivar*, *telefone → telefonar*)!`,
    review: {
      summaryBullets: [
        '**Morfemas verbais:** *cantávamos* = *cant-* (radical) + *-a-* (VT) + *-va-* (DMT) + *-mos* (DNP); **tema** = *canta-*.',
        '**VT nominal vs. desinência de gênero:** em *livro*, `-o` é **VT** (não existe *livra*); em *aluno/aluna*, `-o/-a` são **desinências de gênero**.',
        '**Parassíntese vs. Prefixal e sufixal:** tire o prefixo e depois o sufixo! Se **ambas** as formas sumirem → **parassíntese** (*anoitecer*); se ao menos uma existir → **prefixal e sufixal** (*infelizmente*).',
        '**Regressiva vs. Sufixal:** substantivo **abstrato de ação** (*combate, debate, busca*) → regressiva; substantivo **concreto** (*âncora → ancorar, arquivo → arquivar*) → verbo formado por sufixal!',
        '**Justaposição vs. Aglutinação:** *girassol, passatempo, paraquedas* (sem perda fonética = justaposição); *planalto, embora, vinagre, aguardente* (com perda/fusão = aglutinação).',
      ],
      mindMapMarkdown: `- Estrutura e Formação
  - Morfemas
    - Radical + Vogal Temática = **Tema**
    - Desinências: nominais (gênero/número) e verbais (DMT/DNP)
    - Afixos: prefixo e sufixo
    - Ligação: vogal (*gasômetro*) e consoante (*cafeteira*)
  - Derivação (1 radical)
    - Prefixal / Sufixal
    - Prefixal e sufixal (*infelizmente*)
    - Parassintética (*anoitecer, ajoelhar*)
    - Regressiva (*o combate, o resgate*)
    - Imprópria (*o jantar, o não*)
  - Composição (2+ radicais)
    - Justaposição (*girassol, guarda-chuva*)
    - Aglutinação (*planalto, embora, aguardente*)
  - Outros
    - Hibridismo (*automóvel, burocracia, sociologia*)
    - Abreviação (*foto, moto*), Sigla (*UFMS*), Onomatopeia, Neologismo`,
      examTraps: [
        'Classificar **girassol** ou **pontapé** como aglutinação — ambos são **justaposição** (não há supressão ou alteração de fonemas).',
        'Classificar **infelizmente** ou **deslealdade** como parassíntese — como *infeliz*, *felizmente*, *desleal* e *lealdade* existem, trata-se de **derivação prefixal e sufixal**.',
        'Confundir o sentido da derivação em **planta/plantar** ou **arquivo/arquivar**: o objeto concreto vem primeiro; o verbo nasce por **derivação sufixal** (NÃO regressiva!).',
        'Achar que o `-t-` de *cafeteira* ou o `-z-` de *pezinho* é parte do sufixo ou radical — são **consoantes de ligação** (eufônicas, sem sentido próprio).',
      ],
      checklist: [
        {
          id: 'por-10-c1',
          label: 'Sei segmentar uma forma verbal em radical, vogal temática, DMT e DNP?',
        },
        {
          id: 'por-10-c2',
          label: 'Distingo com 100% de segurança derivação *parassintética* de *prefixal e sufixal*?',
        },
        {
          id: 'por-10-c3',
          label: 'Sei aplicar o critério abstrato vs. concreto na derivação regressiva (deverbal)?',
        },
        {
          id: 'por-10-c4',
          label: 'Diferencio justaposição, aglutinação, hibridismo, abreviação, sigla e derivação imprópria?',
        },
      ],
      flashcards: [
        {
          id: 'por-10-f1',
          front: 'Aplique o teste da parassíntese em *deslealdade* e *emudecer*.',
          back: '*Deslealdade*: existem *desleal* e *lealdade* → **prefixal e sufixal**. *Emudecer*: não existe *emudo* nem *mudecer* → **parassintética**.',
        },
        {
          id: 'por-10-f2',
          front: 'Segmente os morfemas de *estudássemos*.',
          back: '*estud-* (radical) + *-a-* (vogal temática de 1ª conj.) + *-sse-* (DMT — pret. imperf. subj.) + *-mos* (DNP — 1ª pl.). Tema = *estuda-*.',
        },
        {
          id: 'por-10-f3',
          front: 'Por que *automóvel*, *sociologia* e *burocracia* são hibridismos?',
          back: 'Porque reúnem morfemas de **línguas distintas**: *automóvel* (grego + latim), *sociologia* (latim + grego), *burocracia* (francês + grego).',
        },
        {
          id: 'por-10-f4',
          front: 'De qual conjugação é o verbo **pôr** e qual é sua vogal temática histórica?',
          back: '**2ª conjugação**! Sua vogal temática é **-e-**, herdada da forma arcaica *poer* (visível em formas como *pões, põe, põem*).',
        },
      ],
    },
    questions: [
      {
        id: 'por-10-q1',
        difficulty: 'easy',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Assinale a alternativa em que **todas** as palavras são formadas por **derivação parassintética** (parassíntese).',
        options: [
          {
            key: 'A',
            text: 'infelizmente – deslealdade – inutilmente.',
            explanation:
              'Incorreta. Todas são formadas por **derivação prefixal e sufixal**, pois continuam existindo ao se retirar um dos afixos (*infeliz / felizmente*, *desleal / lealdade*, *inútil / utilmente*).',
          },
          {
            key: 'B',
            text: 'refazer – antissocial – desligar.',
            explanation:
              'Incorreta. São formadas apenas por **derivação prefixal**.',
          },
          {
            key: 'C',
            text: 'planalto – aguardente – vinagre.',
            explanation:
              'Incorreta. São formadas por **composição por aglutinação** (união de dois radicais com perda fonética).',
          },
          {
            key: 'D',
            text: 'anoitecer – emudecer – ajoelhar.',
            explanation:
              'Correta! Em todas há acréscimo **simultâneo** de prefixo e sufixo ao radical: não existem *anoite/noitecer*, *emudo/mudecer* nem *ajoelho/joelhar*.',
          },
          {
            key: 'E',
            text: 'combate – resgate – ataque.',
            explanation:
              'Incorreta. São substantivos abstratos de ação formados por **derivação regressiva (deverbal)**.',
          },
        ],
        correct_option: 'D',
        general_commentary:
          'Na parassíntese, prefixo e sufixo entram "de mãos dadas": retire o prefixo → não existe; retire o sufixo → também não existe!',
        legal_or_normative_ref: 'Cunha & Cintra, Nova Gramática — Formação de palavras.',
        tags: ['parassíntese', 'derivação', 'formação de palavras'],
      },
      {
        id: 'por-10-q2',
        difficulty: 'medium',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Assinale a alternativa que apresenta a análise **correta** do processo de formação das palavras indicadas.',
        options: [
          {
            key: 'A',
            text: '*Girassol* e *passatempo* são compostas por **justaposição**; *embora* e *fidalgo*, por **aglutinação**.',
            explanation:
              'Correta! Em *girassol* (gira + sol; `ss` apenas preserva o som /s/) e *passatempo* (passa + tempo) não há perda fonética (justaposição). Em *embora* (em + boa + hora) e *fidalgo* (filho + de + algo) ocorre fusão/perda fonética (aglutinação).',
          },
          {
            key: 'B',
            text: '*Girassol* é formada por **aglutinação**, porque a consoante *s* foi duplicada na junção dos radicais.',
            explanation:
              'Incorreta. A duplicação gráfica de *s* é mero ajuste ortográfico para manter a pronúncia original /s/; não há alteração fonética, logo é **justaposição**.',
          },
          {
            key: 'C',
            text: 'Em "O **saber** transforma a universidade", *saber* resulta de **derivação regressiva**.',
            explanation:
              'Incorreta. A passagem de verbo (*saber*) para substantivo (*o saber*) sem alteração na forma chama-se **derivação imprópria (conversão)**.',
          },
          {
            key: 'D',
            text: 'O substantivo *âncora* origina-se do verbo *ancorar* por **derivação regressiva**.',
            explanation:
              'Incorreta. *Âncora* designa objeto concreto (palavra primitiva); foi o verbo *ancorar* que se formou de *âncora* por **derivação sufixal**.',
          },
          {
            key: 'E',
            text: '*Foto* (de *fotografia*) e *pneu* (de *pneumático*) constituem exemplos de **hibridismo**.',
            explanation:
              'Incorreta. A redução de uma palavra longa para facilitar o uso chama-se **abreviação vocabular (redução)**.',
          },
        ],
        correct_option: 'A',
        general_commentary:
          'Lembre a dupla *girassol* (justaposição) vs. *hidrelétrica / planalto / embora / vinagre / fidalgo* (aglutinação). Aglutinação exige **perda ou alteração sonora**!',
        legal_or_normative_ref: 'Bechara, Moderna Gramática Portuguesa — Composição e derivação.',
        tags: ['justaposição', 'aglutinação', 'girassol', 'derivação imprópria'],
      },
      {
        id: 'por-10-q3',
        difficulty: 'hard',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Acerca da estrutura mórfica (morfemas) e do processo de hibridismo em Língua Portuguesa, analise as afirmativas:\n\nI. Na forma verbal **analisávamos**, *-a-* é vogal temática da 1ª conjugação, *-va-* é desinência modo-temporal e *-mos* é desinência número-pessoal.\nII. Na palavra **livros**, a vogal *-o-* é desinência nominal de gênero masculino, exatamente como em **meninos**.\nIII. Nas palavras **cafeteira** e **gasômetro**, os elementos *-t-* e *-ô-* funcionam, respectivamente, como consoante de ligação e vogal de ligação, sem valor semântico próprio.\nIV. Os vocábulos **automóvel**, **sociologia** e **burocracia** exemplificam **hibridismo**, por combinarem elementos de origens linguísticas diferentes.\n\nEstá **correto** o que se afirma em:',
        options: [
          {
            key: 'A',
            text: 'I e II, apenas.',
            explanation:
              'Incorreta. A II é falsa (em *livro*, `-o` é vogal temática nominal), e III e IV são corretas.',
          },
          {
            key: 'B',
            text: 'II e IV, apenas.',
            explanation:
              'Incorreta. A II está errada, e I e III estão corretas.',
          },
          {
            key: 'C',
            text: 'I, II e III, apenas.',
            explanation:
              'Incorreta. A II é falsa e a IV é verdadeira.',
          },
          {
            key: 'D',
            text: 'III e IV, apenas.',
            explanation:
              'Incorreta. A I também está integralmente correta.',
          },
          {
            key: 'E',
            text: 'I, III e IV, apenas.',
            explanation:
              'Correta! I segmenta exatamente *analis-a-va-mos* (tema *analisa-*, DMT *-va-*, DNP *-mos*). III identifica perfeitamente `-t-` (consoante de ligação) e `-ô-` (vogal de ligação). IV cita três hibridismos clássicos (*auto+móvel* [gr.+lat.], *socio+logia* [lat.+gr.], *buro+cracia* [fr.+gr.]). Já II erra porque em *livro* não há oposição *livro/livra*: `-o-` é **vogal temática nominal**!',
          },
        ],
        correct_option: 'E',
        general_commentary:
          'Para não errar **vogal temática nominal** vs. **desinência de gênero**: teste a flexão! *Menino/menina* (muda o gênero → desinência); *livro, mesa, cadeira, dente* (gênero único → vogal temática).',
        legal_or_normative_ref: 'Bechara, Moderna Gramática Portuguesa — Estrutura das palavras.',
        tags: ['morfemas', 'vogal temática', 'desinências', 'hibridismo'],
      },
    ],
  },

  'por-11': {
    itemId: 'por-11',
    readingTimeMinutes: 14,
    keywords: [
      'tempos e modos verbais',
      'correlação verbal',
      'subjuntivo',
      'verbos abundantes',
      'particípio',
      'verbos defectivos',
      'derivados de ter vir pôr ver',
    ],
    theoryMarkdown: `# Emprego dos Tempos e Modos Verbais

O domínio dos verbos — sobretudo **valores semânticos**, **correlação verbal**, **particípios abundantes** e **derivados de *ter, vir, pôr, ver*** — é tema recorrente em provas de nível superior da FAPEC.

## 1. Modos e Valores dos Principais Tempos

- **Indicativo (certeza/fato):**
  - *Presente:* fato atual, verdade universal (*"A água ferve a 100 °C"*), hábito, **presente histórico** (*"Em 1979, federaliza-se a UFMS"*), futuro próximo (*"Amanhã publico a nota"*).
  - *Pretérito perfeito:* ação pontual e **concluída** no passado (*"Concluiu a migração ontem"*).
  - *Pretérito imperfeito:* ação **habitual/contínua** no passado (*"Antes, a equipe fazia backups manuais"*), simultaneidade (*"Enquanto testava, caiu a rede"*), polidez (*"Eu queria um esclarecimento"*).
  - *Pretérito mais-que-perfeito:* passado **anterior a outro passado** (*"Quando o gestor chegou, o analista já **corrigira** [= tinha/havia corrigido] a falha"*).
  - *Futuro do pretérito:* fato condicionado/hipotético (*"Faria o curso se houvesse vaga"*), polidez (*"Poderia enviar o ofício?"*), incerteza/hipótese jornalística (*"O ataque **teria** partido do exterior"*).
- **Subjuntivo (hipótese, dúvida, desejo, condição):** presente (*que ele faça*), imperfeito (*se ele fizesse*), futuro (*quando ele fizer*).
- **Imperativo (ordem, instrução, pedido):** não possui 1ª pessoa do singular. No afirmativo, *tu/vós* vêm do presente do indicativo **sem *-s***; demais pessoas e **todo** o imperativo negativo vêm do presente do subjuntivo.

## 2. Correlação Verbal (Consecutio Temporum)

| Oração Subordinada / Base | Oração Principal / Correlata | Exemplo Correto |
| :--- | :--- | :--- |
| **Futuro do subjuntivo** | **Futuro do presente (ind.)** | *Se **fizer** o teste, **evitará** falhas.* |
| **Pret. imperfeito do subj.** | **Futuro do pretérito (ind.)** | *Se **fizesse** o teste, **evitaria** falhas.* |
| **Mais-que-perf. comp. subj.** | **Fut. do pretérito comp. (ind.)** | *Se **tivesse feito**, **teria evitado**.* |
| **Presente do indicativo** | **Presente do subjuntivo** | *Espero que ele **mantenha** o prazo.* |
| **Pretérito do indicativo** | **Pret. imperfeito do subj.** | *Esperei que ele **mantivesse** o prazo.* |

## 3. Verbos Irregulares, Defectivos e Derivados Campeões

- **Derivados de TER** (*manter, deter, conter, reter, obter*): *manteve* (NÃO *manteu*), *mantiveram, mantivesse, se **mantiver*** (NÃO *manter*!).
- **Derivados de VIR** (*intervir, convir, provir, advir*): ***interveio*** (NÃO *interviu*!), *intervieram, interviesse, se **intervier*** (NÃO *intervir*!), *intervindo*.
- **Derivados de PÔR** (*propor, compor, repor, dispor, impor*): *propôs, propuseram, propusesse, se **propuser*** (NÃO *propor*!).
- **Derivados de VER** (*rever, prever, antever*): *previu, previram, previsse, quando **revir / previr*** (NÃO *rever / prever*!).
  - **CUIDADO com PROVER (= abastecer/suprir)!** Segue *ver* no presente (*provejo, provê, proveem*), mas é **REGULAR** no pretérito perfeito e derivados: ***proveu*** (≠ *proveio*, de *provir*!), *proveram, provesse, se prover, provido*!
- **REQUERER** (NÃO segue *querer* no passado!): *eu **requeiro*** (pres.), *ele **requereu*** (NÃO *requis*!), *requeresse, quando **requerer***!
- **Defectivos famosos:** *abolir, colorir, falir, explodir, adequar, precaver-se* (*precavemos, precaveis*; pret. perf. *precaveu*) e **reaver** (segue *haver* **SÓ** nas formas com **v**: *reavemos, reaveis, reouve, reouveram, reouvesse, se reouver* — não existe *reavo* nem *reaveja*!).

## 4. Verbos Abundantes (Duplo Particípio)

- Com **ter** e **haver** (voz ativa) → particípio **REGULAR (*-ado / -ido*)**: *tinha **aceitado**, havia **entregado**, tinha **imprimido**, havia **suspendido**, tinha **elegido**, havia **prendido**, tinha **extinguido**, havia **salvado**.*
- Com **ser** e **estar** (voz passiva) → particípio **IRREGULAR (curto)**: *foi **aceito**, estava **entregue**, foi **impresso**, foi **suspenso**, foi **eleito**, foi **preso**, estava **extinto**, estava **salvo**.*
- **Particípio único (não existem formas curtas!):** **chegado** (NÃO *chego*!), **trazido** (NÃO *trago*!), *aberto, coberto, dito, escrito, feito, posto, visto, vindo*.

> **Atenção de Prova (FAPEC):** Para **pagar, gastar e ganhar**, a gramática contemporânea já aceita *pago, gasto, ganho* também com *ter/haver* (*"tinha pago"*). Já **chego** (*"tinha chego"*) e **trago** (*"havia trago"*) continuam **erros graves** — use sempre **chegado** e **trazido**! E jamais confunda **interveio** (de *intervir*, segue *vir*) com *"interviu"* (forma inexistente!).`,
    review: {
      summaryBullets: [
        '**Pretéritos:** perfeito = concluído; imperfeito = habitual/durativo; mais-que-perfeito = passado anterior a outro passado (*corrigira* = *tinha corrigido*).',
        '**Correlação verbal:** *se fizer → fará*; *se fizesse → faria*; *se tivesse feito → teria feito*; *espero que faça*; *esperei que fizesse*.',
        '**Derivados clássicos:** *manteve / mantiver* (ter); *interveio / intervier* (vir); *propôs / propuser* (pôr); *previu / revir* (ver).',
        '**Exceções que derrubam:** **requerer** → *requeiro / requereu / requerer* (não *requis*!); **prover** → *proveu / prover* (≠ *provir → proveio*); **reaver** → só formas com `v` (*reouve, reouver*).',
        '**Abundantes:** *ter/haver* + **regular** (*tinha entregado, havia imprimido*); *ser/estar* + **irregular** (*foi entregue, foi impresso*). Só existem **chegado** e **trazido**.',
      ],
      mindMapMarkdown: `- Tempos e Modos Verbais
  - Modos
    - Indicativo (fato/certeza)
    - Subjuntivo (hipótese/dúvida/condição)
    - Imperativo (ordem/instrução)
  - Correlação Verbal
    - Fut. subj. (*fizer*) ↔ Fut. pres. (*fará*)
    - Imperf. subj. (*fizesse*) ↔ Fut. pret. (*faria*)
    - Pres. ind. (*espero*) ↔ Pres. subj. (*faça*)
    - Pret. ind. (*esperei*) ↔ Imperf. subj. (*fizesse*)
  - Derivados e Especiais
    - *ter* → manteve, mantiver
    - *vir* → interveio, intervier
    - *pôr* → propôs, propuser
    - *ver* → previu, revir (exc. *prover* → proveu!)
    - *requerer* → requeiro, requereu
    - *reaver* → só formas com **v** (*reouve, reouver*)
  - Particípios Abundantes
    - *ter / haver* → regular (*entregado, imprimido, aceitado*)
    - *ser / estar* → irregular (*entregue, impresso, aceito*)
    - Único: *chegado, trazido*`,
      examTraps: [
        'Escrever *"se eu manter"*, *"quando ele rever"*, *"se ele propor"*, *"se ela intervir"* — no futuro do subjuntivo, o certo é **mantiver, revir, propuser, intervier**!',
        'Conjugar **intervir** como *ver* (*"ele interviu"*) — *intervir* deriva de **vir**, logo o certo é **ele interveio** e **eles intervieram**!',
        'Conjugar **requerer** como *querer* (*"ele requis"*, *"se eu requisesse"*) — o correto é **ele requereu**, **se eu requeresse**, **quando eu requerer**.',
        'Misturar correlação verbal (*"Se houvesse verba, compraremos equipamentos"*) — o correto é *Se **houvesse**, **compraríamos*** OU *Se **houver**, **compraremos**.*',
      ],
      checklist: [
        {
          id: 'por-11-c1',
          label: 'Distingo os valores semânticos de presente histórico, pretérito imperfeito, mais-que-perfeito e futuro do pretérito?',
        },
        {
          id: 'por-11-c2',
          label: 'Acerto a correlação verbal entre tempos do indicativo e do subjuntivo?',
        },
        {
          id: 'por-11-c3',
          label: 'Conjugo sem erro os derivados de *ter, vir, pôr, ver*, além de *prover, requerer, reaver* e *precaver-se*?',
        },
        {
          id: 'por-11-c4',
          label: 'Aplico corretamente particípios regulares com *ter/haver* e irregulares com *ser/estar* (e evito *chego/trago*)?',
        },
      ],
      flashcards: [
        {
          id: 'por-11-f1',
          front: 'Corrija no futuro do subjuntivo: "Quando ele *ver* o código, *rever* os testes, *manter* o padrão, *intervir* no bug e *propor* melhorias..."',
          back: '"Quando ele **vir** o código, **revir** os testes, **mantiver** o padrão, **intervier** no bug e **propuser** melhorias..."',
        },
        {
          id: 'por-11-f2',
          front: 'Qual é a diferença no pretérito perfeito (3ª sing.) entre *prover* e *provir*?',
          back: '**Prover** (= abastecer/suprir) → **proveu** (regular!). **Provir** (= originar-se, de *vir*) → **proveio**!',
        },
        {
          id: 'por-11-f3',
          front: 'Por que *reaver* não possui as formas *"reavo"*, *"reave"* nem *"reaveja"*?',
          back: 'Porque *reaver* é verbo **defectivo**: só se conjuga nas formas em que o verbo **haver** possui a letra **`v`** (*reavemos, reaveis, reouve, reouveram, reouvesse, reouver*).',
        },
        {
          id: 'por-11-f4',
          front: 'Complete: "A secretaria havia ___ (imprimir) os diplomas, mas só os que foram ___ (entregar) e estavam ___ (aceitar) constam da ata."',
          back: '**imprimido** (com *haver*), **entregues** (com *ser*) e **aceitos** (com *estar*).',
        },
      ],
    },
    questions: [
      {
        id: 'por-11-q1',
        difficulty: 'easy',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Assinale a alternativa que apresenta **correlação verbal adequada** segundo a norma-padrão.',
        options: [
          {
            key: 'A',
            text: 'Se a equipe concluísse os testes hoje, publicaremos a atualização amanhã.',
            explanation:
              'Incorreta. Mistura pretérito imperfeito do subjuntivo (*concluísse*) com futuro do presente (*publicaremos*). O correto seria *publicaríamos* (ou *Se concluir... publicaremos*).',
          },
          {
            key: 'B',
            text: 'Se o orçamento permitisse, a universidade ampliaria o parque tecnológico ainda este ano.',
            explanation:
              'Correta! Correlaciona perfeitamente o pretérito imperfeito do subjuntivo (**permitisse**) com o futuro do pretérito do indicativo (**ampliaria**).',
          },
          {
            key: 'C',
            text: 'Espero que os servidores mantivessem a qualidade do atendimento durante a migração.',
            explanation:
              'Incorreta. *Espero* (presente do indicativo) correlaciona-se com **presente do subjuntivo** (*mantenham*), não com *mantivessem* (que pediria *Esperei/Esperava*).',
          },
          {
            key: 'D',
            text: 'Quando o sistema entrar em manutenção, os usuários receberiam um aviso prévio.',
            explanation:
              'Incorreta. *Entrar* (futuro do subjuntivo) correlaciona-se com futuro do presente (**receberão**), não *receberiam*.',
          },
          {
            key: 'E',
            text: 'Era fundamental que a diretoria aprova o cronograma antes de março.',
            explanation:
              'Incorreta. *Era fundamental* (pretérito imperfeito do indicativo) exige pretérito imperfeito do subjuntivo (**aprovasse**), e não presente do indicativo (*aprova*).',
          },
        ],
        correct_option: 'B',
        general_commentary:
          'Par de ouro na FAPEC: **-sse → -ria** (*permitisse → ampliaria*); **futuro subjuntivo → -rá** (*permitir → ampliará*). Nunca cruze os pares!',
        legal_or_normative_ref: 'Cunha & Cintra, Nova Gramática — Correlação de tempos e modos.',
        tags: ['correlação verbal', 'subjuntivo', 'futuro do pretérito'],
      },
      {
        id: 'por-11-q2',
        difficulty: 'medium',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Assinale a alternativa em que **todas** as formas verbais flexionadas respeitam a norma-padrão.',
        options: [
          {
            key: 'A',
            text: 'O coordenador **interviu** na reunião e **requis** nova documentação ao fornecedor.',
            explanation:
              'Incorreta. Dois erros clássicos: *intervir* segue *vir* → **interveio**; *requerer* não segue *querer* no passado → **requereu**.',
          },
          {
            key: 'B',
            text: 'Se a banca **manter** o gabarito e o candidato **rever** o cálculo, tudo se esclarecerá.',
            explanation:
              'Incorreta. No futuro do subjuntivo, os corretos são **mantiver** (de *manter*) e **revir** (de *rever*).',
          },
          {
            key: 'C',
            text: 'A técnica tinha **chego** cedo e já havia **trago** os termos **imprimidos** pela gráfica.',
            explanation:
              'Incorreta. Os únicos particípios corretos de *chegar* e *trazer* são **chegado** e **trazido** (além disso, em função adjetiva passiva após *termos*, usa-se **impressos**).',
          },
          {
            key: 'D',
            text: 'A auditoria **manteve** a ressalva, o gestor **interveio** a tempo e o servidor **requereu** a prorrogação do prazo.',
            explanation:
              'Correta! *Manteve* (de *manter*, segue *ter*), *interveio* (de *intervir*, segue *vir*) e *requereu* (de *requerer*) estão perfeitamente conjugados.',
          },
          {
            key: 'E',
            text: 'Eu espero que o departamento **reaveja** os equipamentos e **precaveja** novas falhas.',
            explanation:
              'Incorreta. Tanto *reaver* quanto *precaver* são verbos **defectivos** e **não possuem** presente do subjuntivo (não existem *"reaveja"* nem *"precaveja"*!).',
          },
        ],
        correct_option: 'D',
        general_commentary:
          'Anote os quatro verbos que mais caem juntos: *manter → manteve / mantiver*; *intervir → interveio / intervier*; *requerer → requeiro / requereu*; *rever → reviu / revir*.',
        legal_or_normative_ref: 'Bechara, Moderna Gramática Portuguesa — Conjugação verbal.',
        tags: ['verbos irregulares', 'defectivos', 'derivados', 'particípio'],
      },
      {
        id: 'por-11-q3',
        difficulty: 'hard',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Analise as frases a seguir quanto ao emprego de particípios abundantes, tempos verbais e verbos irregulares/defectivos:\n\nI. "Quando a equipe de plantão acessou o painel, o script automático já **corrigira** a falha" — a forma destacada equivale semanticamente a *tinha/havia corrigido* (passado anterior a outro passado).\nII. "A secretaria **havia entregado** os certificados que **foram impressos** na véspera."\nIII. "A universidade **proveu** os laboratórios com novos computadores, cujos recursos **provieram** de emenda parlamentar."\nIV. "Se o setor **reouver** os arquivos perdidos e **dispuser** de tempo, apresentará o balanço ainda hoje."\n\nEstá **correto** o que se afirma em:',
        options: [
          {
            key: 'A',
            text: 'I e II, apenas.',
            explanation:
              'Incorreta. As frases III e IV também estão integralmente corretas.',
          },
          {
            key: 'B',
            text: 'I, II e III, apenas.',
            explanation:
              'Incorreta. A frase IV também está correta: *reouver* (fut. subj. de *reaver*, tem a letra `v`!) e *dispuser* (fut. subj. de *dispor*, segue *pôr*).',
          },
          {
            key: 'C',
            text: 'II e IV, apenas.',
            explanation:
              'Incorreta. I (valor do pretérito mais-que-perfeito) e III (*proveu* de *prover* ≠ *provieram* de *provir*) também estão corretas.',
          },
          {
            key: 'D',
            text: 'I, III e IV, apenas.',
            explanation:
              'Incorreta. A frase II também respeita a regra clássica dos verbos abundantes: *havia entregado* (regular com *haver*) e *foram impressos* (irregular com *ser*).',
          },
          {
            key: 'E',
            text: 'I, II, III e IV.',
            explanation:
              'Correta! I: mais-que-perfeito simples (*corrigira* = *tinha/havia corrigido*). II: *havia entregado* (part. regular com *haver*) e *foram impressos* (part. irregular com *ser*). III: **prover** (abastecer) → *proveu* (regular); **provir** (originar-se) → *provieram* (segue *vir*). IV: *reouver* (fut. subj. válido de *reaver*) e *dispuser* (fut. subj. de *dispor*) corretamente correlacionados com *apresentará*.',
          },
        ],
        correct_option: 'E',
        general_commentary:
          'Questão de alto nível que sintetiza o capítulo: *corrigira* = mais-que-perfeito; *haver* + regular vs. *ser* + irregular; *prover* (*proveu*) ≠ *provir* (*proveio/provieram*); *reaver* possui **reouve/reouver** (pois têm *v*!).',
        legal_or_normative_ref: 'Bechara, Moderna Gramática; Pestana, A Gramática para Concursos.',
        tags: ['mais-que-perfeito', 'verbos abundantes', 'prover e provir', 'reaver'],
      },
    ],
  },
};
