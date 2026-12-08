import type { EditalContentMap } from '../../types/editalContent';

export const POR_PART2_CONTENT: EditalContentMap = {
  'por-12': {
    itemId: 'por-12',
    readingTimeMinutes: 14,
    keywords: [
      'Sujeito',
      'Predicado',
      'Transitividade Verbal',
      'Complemento Nominal',
      'Adjunto Adnominal',
      'Aposto e Vocativo',
      'Agente da Passiva',
    ],
    theoryMarkdown: `# Sintaxe da Oração: Termos Essenciais, Integrantes e Acessórios

A análise sintática examina a função que cada termo desempenha dentro da oração. Pela **Nomenclatura Gramatical Brasileira (NGB)**, os termos dividem-se em **essenciais**, **integrantes** e **acessórios**, além do **vocativo**, que é termo independente.

## 1. Termos Essenciais: Sujeito e Predicado
- **Sujeito simples:** um único núcleo (*A **equipe** concluiu o módulo*).
- **Sujeito composto:** dois ou mais núcleos (*O **gestor** e a **analista** assinaram o termo*).
- **Sujeito oculto (desinencial/elíptico):** não expresso, mas identificável pela desinência verbal ou contexto (*Validamos o código ontem* → nós).
- **Sujeito indeterminado:** existe um agente, mas não se quer ou não se pode identificá-lo. Ocorre com: (a) verbo na **3ª pessoa do plural** sem referente (*Publicaram o aviso*); (b) **VTI, VI ou VL na 3ª pessoa do singular + \`se\`** (Índice de Indeterminação do Sujeito — IIS: *Precisa-se de técnicos*; *Vive-se bem aqui*; *Era-se feliz*); ou (c) infinitivo impessoal (*É prudente revisar os logs*).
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
| **Com substantivo abstrato + preposição \`de\`** | Sentido **ativo / agente** ou posse (*a análise do servidor* → o servidor analisa) | Sentido **passivo / alvo** (*a análise do código* → o código é analisado) |
| **Com substantivo abstrato + outra preposição** | Em regra não ocorre | **Sempre CN** (*respeito às normas*; *acesso ao portal*) |

> **Atenção de Prova (FAPEC):** Não confunda **VTD + \`se\`** (partícula apassivadora, com **sujeito paciente**: *Alugam-se salas* = *Salas são alugadas*) com **VTI/VI/VL + \`se\`** (índice de indeterminação, **sujeito indeterminado**: *Confia-se em backups*). Observe também o teste do **predicativo do objeto**: ao trocar o OD por pronome oblíquo, o predicativo fica fora (*A banca julgou-a adequada*), enquanto o AA é absorvido.`,
    review: {
      summaryBullets: [
        '**Sujeito indeterminado vs. inexistente:** *Precisa-se de apoio* (indeterminado, VTI + IIS) ≠ *Há pendências* (inexistente, *haver* impessoal).',
        '**Predicado verbo-nominal:** reúne verbo significativo (ação) + predicativo (estado/qualidade) do sujeito ou do objeto.',
        '**Vocativo é termo independente:** não pertence ao sujeito nem ao predicado e nunca deve ser confundido com aposto.',
        '**AA × CN com substantivo abstrato:** agente/posse = Adjunto Adnominal; paciente/alvo = Complemento Nominal.',
        '**Termo ligado a adjetivo ou advérbio:** se vier preposicionado completando sentido, é **sempre** Complemento Nominal.',
      ],
      mindMapMarkdown: `- Sintaxe da Oração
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
    - Vocativo: chamamento/interpelação (sempre pontuado)`,
      examTraps: [
        'Classificar sujeito paciente com `se` apassivador (*Implantaram-se novos módulos*) como sujeito indeterminado.',
        'Confundir vocativo com sujeito ou aposto quando o chamamento aparece no início da frase (*Servidores, entreguem os relatórios*).',
        'Tratar qualquer expressão com `de` após substantivo abstrato como complemento nominal, ignorando se o termo é agente (AA) ou paciente (CN).',
        'Classificar predicativo do objeto (*considerou o prazo curto*) como adjunto adnominal — aplique o teste do pronome (*considerou-o curto*).',
      ],
      checklist: [
        { id: 'por-12-c1', label: 'Sei diferenciar sujeito indeterminado (VTI/VI/VL + se) de voz passiva sintética (VTD + se) e oração sem sujeito.' },
        { id: 'por-12-c2', label: 'Consigo identificar os três tipos de predicado e localizar predicativo do sujeito e do objeto.' },
        { id: 'por-12-c3', label: 'Domino a distinção entre Adjunto Adnominal (agente/concreto) e Complemento Nominal (paciente/adjetivo/advérbio).' },
        { id: 'por-12-c4', label: 'Sei separar corretamente vocativo (termo independente) de aposto (termo acessório).' },
      ],
      flashcards: [
        {
          id: 'por-12-f1',
          front: 'Qual a diferença sintática entre "Vendem-se licenças" e "Precisa-se de licenças"?',
          back: 'Em "Vendem-se licenças", "vender" é VTD + "se" (partícula apassivadora) e "licenças" é sujeito paciente. Em "Precisa-se de licenças", "precisar" é VTI + "se" (IIS), o sujeito é indeterminado e "de licenças" é objeto indireto.',
        },
        {
          id: 'por-12-f2',
          front: 'Em "a crítica do auditor" vs. "a crítica ao sistema", qual é AA e qual é CN?',
          back: '"do auditor" é Adjunto Adnominal (agente que critica, ligado a substantivo abstrato). "ao sistema" é Complemento Nominal (alvo/paciente da crítica, preposição "a").',
        },
        {
          id: 'por-12-f3',
          front: 'O vocativo é classificado como termo essencial, integrante ou acessório?',
          back: 'Nenhum dos três: pela NGB, o vocativo é termo independente (ou à parte), pois não pertence ao sujeito nem ao predicado.',
        },
        {
          id: 'por-12-f4',
          front: 'Como testar se um adjetivo é predicativo do objeto ou adjunto adnominal do OD?',
          back: 'Substitua o núcleo do OD por pronome oblíquo (o/a/os/as). Se o adjetivo permanecer fora do pronome ("julgou-a excelente"), é predicativo do objeto; se for absorvido ("leu o livro extenso" → "leu-o"), é adjunto adnominal.',
        },
      ],
    },
    questions: [
      {
        id: 'por-12-q1',
        difficulty: 'easy',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement: 'Assinale a alternativa em que a oração apresenta **sujeito indeterminado**.',
        options: [
          {
            key: 'A',
            text: 'Havia três pendências críticas no backlog da sprint.',
            explanation: 'Incorreta. O verbo "haver", no sentido de existir, é impessoal; trata-se de oração sem sujeito (sujeito inexistente). "Três pendências críticas" é objeto direto.',
          },
          {
            key: 'B',
            text: 'Implantaram-se novos protocolos de autenticação no portal da UFMS.',
            explanation: 'Incorreta. "Implantar" é VTD acompanhado de "se" (partícula apassivadora). Há sujeito simples paciente: "novos protocolos de autenticação" (= foram implantados).',
          },
          {
            key: 'C',
            text: 'Necessita-se de analistas experientes em arquitetura de nuvem.',
            explanation: 'Correta! O verbo "necessitar" é transitivo indireto (rege "de"), está na 3ª pessoa do singular e vem acompanhado de "se" como índice de indeterminação do sujeito (IIS).',
          },
          {
            key: 'D',
            text: 'Choveu intensamente durante a manutenção preventiva dos servidores.',
            explanation: 'Incorreta. Verbo indicativo de fenômeno natural em sentido próprio configura oração sem sujeito (sujeito inexistente).',
          },
          {
            key: 'E',
            text: 'Concluímos a homologação do módulo financeiro antes do prazo.',
            explanation: 'Incorreta. O sujeito é oculto (desinencial/elíptico): "nós", perfeitamente identificável pela desinência "-mos".',
          },
        ],
        correct_option: 'C',
        general_commentary: 'Na classificação do sujeito com "se", verifique sempre a transitividade verbal: VTD/VTDI + "se" forma voz passiva sintética (com sujeito paciente); VTI/VI/VL + "se" (na 3ª pessoa do singular) indica sujeito indeterminado.',
        legal_or_normative_ref: 'NGB (Portaria MEC nº 36/1959); Cunha & Cintra, Nova Gramática do Português Contemporâneo.',
        tags: ['sintaxe', 'sujeito-indeterminado', 'indice-de-indeterminacao'],
      },
      {
        id: 'por-12-q2',
        difficulty: 'medium',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement: 'Classifique os termos destacados em cada oração como **adjunto adnominal (AA)** ou **complemento nominal (CN)**:\n\nI. A validação **do código** ocorreu no ambiente de testes.\nII. A validação **do arquiteto** agilizou a entrega do projeto.\nIII. O sistema permanece compatível **com dispositivos móveis**.\nIV. O cabo **de rede** foi substituído pelo setor de suporte.\n\nA sequência correta, de I a IV, é:',
        options: [
          {
            key: 'A',
            text: 'CN – AA – CN – AA.',
            explanation: 'Correta! Em I, "do código" sofre a validação (paciente de substantivo abstrato → CN). Em II, "do arquiteto" pratica a validação (agente → AA). Em III, completa o adjetivo "compatível" (→ CN). Em IV, especifica o substantivo concreto "cabo" (→ AA).',
          },
          {
            key: 'B',
            text: 'AA – CN – CN – AA.',
            explanation: 'Incorreta. Inverte I e II: o código é validado (paciente = CN), enquanto o arquiteto valida (agente = AA).',
          },
          {
            key: 'C',
            text: 'CN – CN – AA – AA.',
            explanation: 'Incorreta. Em II, o termo tem valor ativo (AA); em III, termo preposicionado ligado a adjetivo nunca é adjunto adnominal, mas sempre complemento nominal.',
          },
          {
            key: 'D',
            text: 'CN – AA – CN – CN.',
            explanation: 'Incorreta. Em IV, "cabo" é substantivo concreto; substantivos concretos não admitem complemento nominal, apenas adjunto adnominal.',
          },
          {
            key: 'E',
            text: 'AA – AA – CN – CN.',
            explanation: 'Incorreta. Erra em I (alvo da ação = CN) e em IV (substantivo concreto = AA).',
          },
        ],
        correct_option: 'A',
        general_commentary: 'Regra de ouro AA × CN: (1) adjetivo/advérbio → sempre CN; (2) substantivo concreto → sempre AA; (3) substantivo abstrato + "de" → agente é AA, paciente é CN.',
        legal_or_normative_ref: 'NGB (Portaria MEC nº 36/1959); Rocha Lima, Gramática Normativa da Língua Portuguesa.',
        tags: ['adjunto-adnominal', 'complemento-nominal', 'sintaxe'],
      },
      {
        id: 'por-12-q3',
        difficulty: 'hard',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement: 'Analise sintaticamente o período: *"Colegas, a comissão técnica considerou satisfatória a proposta do consórcio."* Assinale a alternativa **correta**.',
        options: [
          {
            key: 'A',
            text: '"Colegas" exerce função de aposto explicativo, e o predicado é verbal.',
            explanation: 'Incorreta. "Colegas" não explica termo anterior, mas interpela os interlocutores (vocativo). Além disso, há predicativo do objeto, tornando o predicado verbo-nominal.',
          },
          {
            key: 'B',
            text: '"satisfatória" é adjunto adnominal do objeto direto, e o predicado possui núcleo único.',
            explanation: 'Incorreta. Ao substituir o OD por pronome oblíquo ("considerou-a satisfatória"), "satisfatória" permanece fora do pronome, comprovando que é predicativo do objeto, não adjunto adnominal.',
          },
          {
            key: 'C',
            text: '"considerou" atua como verbo de ligação, e "satisfatória" é predicativo do sujeito.',
            explanation: 'Incorreta. "Considerar" é verbo transitivo direto (verbo significativo transobjetivo), e "satisfatória" qualifica "a proposta" (objeto direto), não "a comissão técnica".',
          },
          {
            key: 'D',
            text: '"Colegas" é vocativo (termo independente), "satisfatória" é predicativo do objeto direto e o predicado é verbo-nominal.',
            explanation: 'Correta! "Colegas" é chamamento isolado por vírgula (termo independente); "considerou" (VTD) + "satisfatória" (predicativo do OD "a proposta do consórcio") formam predicado verbo-nominal com dois núcleos.',
          },
          {
            key: 'E',
            text: '"a proposta do consórcio" é sujeito posposto, e "a comissão técnica" é agente da passiva.',
            explanation: 'Incorreta. A oração está na voz ativa: "a comissão técnica" é sujeito simples agente e "a proposta do consórcio" é objeto direto.',
          },
        ],
        correct_option: 'D',
        general_commentary: 'Verbos de julgamento ou atribuição (*considerar, julgar, achar, eleger, nomear, declarar*) na voz ativa costumam construir predicado verbo-nominal com OD + predicativo do objeto.',
        legal_or_normative_ref: 'NGB (Portaria MEC nº 36/1959); Bechara, Moderna Gramática Portuguesa.',
        tags: ['predicado-verbo-nominal', 'predicativo-do-objeto', 'vocativo'],
      },
    ],
  },

  'por-13': {
    itemId: 'por-13',
    readingTimeMinutes: 15,
    keywords: [
      'Coordenação',
      'Subordinação',
      'Orações Substantivas',
      'Orações Adjetivas',
      'Orações Adverbiais',
      'Conjunções',
      'Pronome Relativo',
    ],
    theoryMarkdown: `# Período Composto por Coordenação e Subordinação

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
Exercem funções típicas de substantivo e vêm introduzidas, em regra, por **conjunção integrante** (\`que\` / \`se\`). **Teste rápido:** substitua a oração inteira por **ISSO**.
- **Subjetiva:** sujeito da principal (*Convém **que atualizem o sistema*** = Convém ISSO).
- **Objetiva direta (OD):** *A equipe confirmou **que o backup funcionou***.
- **Objetiva indireta (OI):** *Necessitamos **de que aprovem a verba***.
- **Completiva nominal (CN):** *Temos certeza **de que venceremos o prazo***.
- **Predicativa:** após verbo de ligação com sujeito expresso (*O objetivo é **que todos participem***).
- **Apositiva:** explica termo anterior, geralmente após dois-pontos (*Só peço uma coisa: **que revisem o edital***).

## 3. Orações Subordinadas Adjetivas
Introduzidas por **pronome relativo** (\`que, o qual, quem, cujo, onde\`), funcionam como adjetivo/adjunto adnominal de um antecedente:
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

> **Atenção de Prova (FAPEC):** Cuidado com o trio parônimo de conjunções: **conquanto** = concessiva (*embora*); **contanto que** = condicional (*desde que*); **porquanto** = explicativa/causal (*porque*). E atenção ao **\`pois\`**: **anteposto** ao verbo = explicativa; **posposto** ao verbo (entre vírgulas) = conclusiva (*= portanto*).`,
    review: {
      summaryBullets: [
        '**Substantivas = ISSO:** introduzidas por conjunção integrante (`que`/`se`), assumem 6 funções (subjetiva, OD, OI, CN, predicativa, apositiva).',
        '**Adjetivas = pronome relativo:** sem vírgula **restringem** (parte); com vírgula **explicam** (totalidade).',
        '**Adverbiais = 6C + FTP:** causal, comparativa, concessiva, condicional, conformativa, consecutiva, final, temporal, proporcional.',
        '**Conjunção `pois`:** antes do verbo → **explicativa**; depois do verbo (entre vírgulas) → **conclusiva** (`= portanto`).',
        '**Trio clássico de pegadinha:** `conquanto` (concessiva) ≠ `contanto que` (condicional) ≠ `porquanto` (explicativa/causal).',
      ],
      mindMapMarkdown: `- Período Composto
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
      - FTP: final, temporal, proporcional`,
      examTraps: [
        'Confundir `conquanto` (concessiva = *embora*) com `porquanto` (explicativa/causal) ou `contanto que` (condicional).',
        'Classificar `se` integrante (*Não sei **se** haverá reunião* = Não sei ISSO, subst. OD) como conjunção condicional.',
        'Confundir subordinada substantiva objetiva indireta (completa verbo) com completiva nominal (completa nome: substantivo, adjetivo ou advérbio).',
        'Achar que existe "subordinada adverbial conclusiva" ou "coordenada concessiva": conclusiva é coordenada; concessiva é subordinada adverbial.',
      ],
      checklist: [
        { id: 'por-13-c1', label: 'Sei distinguir as 5 coordenadas sindéticas e o duplo valor da conjunção "pois".' },
        { id: 'por-13-c2', label: 'Aplico o teste do "ISSO" para diferenciar conjunção integrante (substantiva) de pronome relativo (adjetiva).' },
        { id: 'por-13-c3', label: 'Sei explicar a mudança de sentido entre adjetiva restritiva (sem vírgula) e explicativa (com vírgula).' },
        { id: 'por-13-c4', label: 'Memorizei as 9 subordinadas adverbiais (6C + FTP) e o trio conquanto / contanto que / porquanto.' },
      ],
      flashcards: [
        {
          id: 'por-13-f1',
          front: 'Qual a classificação de "conquanto", "contanto que" e "porquanto"?',
          back: 'Conquanto = concessiva (= embora); contanto que = condicional (= desde que); porquanto = explicativa/causal (= porque).',
        },
        {
          id: 'por-13-f2',
          front: 'Como diferenciar oração subordinada substantiva objetiva indireta de completiva nominal?',
          back: 'A objetiva indireta completa um verbo transitivo indireto ("Necessito de que venha"). A completiva nominal completa um nome — substantivo abstrato, adjetivo ou advérbio ("Tenho necessidade de que venha").',
        },
        {
          id: 'por-13-f3',
          front: 'Quando a conjunção "pois" tem valor conclusivo?',
          back: 'Quando aparece posposta ao verbo (ou ao auxiliar), isolada por vírgulas, podendo ser substituída por "portanto" ("Os testes falharam; o lançamento será, pois, adiado").',
        },
        {
          id: 'por-13-f4',
          front: 'Diferencie "posto que" e "visto que" em concursos públicos.',
          back: 'Na norma gramatical tradicional, "posto que" é concessiva (= embora, exige subjuntivo) e "visto que" é causal (= porque/já que).',
        },
      ],
    },
    questions: [
      {
        id: 'por-13-q1',
        difficulty: 'easy',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement: 'No período *"Conquanto o orçamento tenha sido reduzido, a equipe da UFMS entregou o módulo de matrícula no prazo"*, a oração subordinada destacada (*"Conquanto o orçamento tenha sido reduzido"*) classifica-se como:',
        options: [
          {
            key: 'A',
            text: 'adverbial causal.',
            explanation: 'Incorreta. A redução orçamentária não causou a entrega no prazo; pelo contrário, é um obstáculo superado. Não confunda "conquanto" com "porquanto" (causal/explicativa).',
          },
          {
            key: 'B',
            text: 'adverbial concessiva.',
            explanation: 'Correta! A conjunção "conquanto" equivale a "embora / ainda que / mesmo que", introduzindo uma concessão com verbo no subjuntivo ("tenha sido").',
          },
          {
            key: 'C',
            text: 'adverbial condicional.',
            explanation: 'Incorreta. Não expressa hipótese ou requisito. Não confunda "conquanto" com "contanto que" (condicional).',
          },
          {
            key: 'D',
            text: 'adverbial conclusiva.',
            explanation: 'Incorreta. Na NGB não existe oração subordinada adverbial conclusiva; a relação de conclusão pertence às orações coordenadas sindéticas.',
          },
          {
            key: 'E',
            text: 'adverbial conformativa.',
            explanation: 'Incorreta. Não indica conformidade ou acordo, como ocorreria com "conforme", "segundo" ou "consoante".',
          },
        ],
        correct_option: 'B',
        general_commentary: '"Conquanto" é uma das conjunções concessivas mais cobradas em concursos justamente por parecer visualmente com "contanto que" (condicional) e "porquanto" (causal/explicativa).',
        legal_or_normative_ref: 'NGB (Portaria MEC nº 36/1959); Cunha & Cintra, Nova Gramática do Português Contemporâneo.',
        tags: ['periodo-composto', 'conjuncoes', 'oracao-concessiva'],
      },
      {
        id: 'por-13-q2',
        difficulty: 'medium',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement: 'Classifique as orações subordinadas substantivas destacadas:\n\n1. Convém **que os logs sejam auditados semanalmente**.\n2. A diretoria tinha certeza **de que o cronograma seria cumprido**.\n3. O grande desafio do projeto é **que todos os campi adotem o padrão**.\n\nRespectivamente, as orações 1, 2 e 3 são:',
        options: [
          {
            key: 'A',
            text: 'objetiva direta, objetiva indireta e subjetiva.',
            explanation: 'Incorreta. "Convém" é verbo unipessoal (pede sujeito, não OD); "certeza" é nome (pede CN, não OI); e na 3 o sujeito já está expresso ("O grande desafio do projeto").',
          },
          {
            key: 'B',
            text: 'subjetiva, objetiva indireta e predicativa.',
            explanation: 'Incorreta. Na frase 2, a oração completa o substantivo abstrato "certeza" (ter certeza de algo), logo é completiva nominal, não objetiva indireta.',
          },
          {
            key: 'C',
            text: 'objetiva direta, completiva nominal e apositiva.',
            explanation: 'Incorreta. Na 1, o sujeito é a própria oração ("ISSO convém"); na 3, o verbo de ligação "é" conecta sujeito e predicativo.',
          },
          {
            key: 'D',
            text: 'subjetiva, completiva nominal e subjetiva.',
            explanation: 'Incorreta. Na 3, como o sujeito "O grande desafio do projeto" antecede o verbo de ligação "é", a oração posterior é predicativa, não subjetiva.',
          },
          {
            key: 'E',
            text: 'subjetiva, completiva nominal e predicativa.',
            explanation: 'Correta! Em 1: "ISSO convém" → subjetiva. Em 2: completa o substantivo abstrato "certeza" → completiva nominal. Em 3: liga-se ao sujeito expresso via verbo de ligação "é" → predicativa.',
          },
        ],
        correct_option: 'E',
        general_commentary: 'Verbos unipessoais como *convir, importar, urgir, parecer, acontecer* (3ª p. sing.) introduzem oração subjetiva. Já VL após sujeito explícito introduz oração predicativa.',
        legal_or_normative_ref: 'NGB (Portaria MEC nº 36/1959); Rocha Lima, Gramática Normativa da Língua Portuguesa.',
        tags: ['oracoes-substantivas', 'subordinacao', 'sintaxe-do-periodo'],
      },
      {
        id: 'por-13-q3',
        difficulty: 'hard',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement: 'Assinale a alternativa em que a classificação da oração destacada e a justificativa sintático-semântica estão **integralmente corretas**.',
        options: [
          {
            key: 'A',
            text: '"Os testes falharam repetidamente; **a publicação do sistema foi, pois, adiada**." — coordenada sindética explicativa, pois justifica a falha dos testes.',
            explanation: 'Incorreta. A conjunção "pois" posposta ao verbo e isolada por vírgulas equivale a "portanto", formando oração coordenada sindética **conclusiva**.',
          },
          {
            key: 'B',
            text: '"Os módulos, **que apresentaram vulnerabilidades**, foram bloqueados pela segurança." — subordinada adjetiva restritiva, pois indica que apenas parte dos módulos foi bloqueada.',
            explanation: 'Incorreta. Isolada por vírgulas, a oração é subordinada adjetiva **explicativa**, informando que *todos* os módulos mencionados apresentaram vulnerabilidades e foram bloqueados.',
          },
          {
            key: 'C',
            text: '"A carga de acessos foi tamanha **que o balanceador ativou instâncias extras**." — subordinada adverbial consecutiva, pois exprime a consequência da intensidade anunciada por "tamanha".',
            explanation: 'Correta! A correlação "tamanha... que" (assim como *tão/tal/tanto... que*) introduz oração subordinada adverbial consecutiva, indicando o efeito da causa expressa na principal.',
          },
          {
            key: 'D',
            text: '"Não sei **se o contrato prevê suporte presencial**." — subordinada adverbial condicional, pois o conectivo "se" introduz uma hipótese.',
            explanation: 'Incorreta. Aqui, "se" é conjunção integrante ("Não sei ISSO"), introduzindo oração subordinada substantiva **objetiva direta** (interrogativa indireta).',
          },
          {
            key: 'E',
            text: '"Desligue o nobreak com cautela, **que os bancos de dados ainda sincronizam**." — coordenada sindética conclusiva, por encerrar a instrução.',
            explanation: 'Incorreta. Após verbo no imperativo ("Desligue"), a oração introduzida por "que" (= porque/pois anteposto) justifica a ordem e classifica-se como coordenada sindética **explicativa**.',
          },
        ],
        correct_option: 'C',
        general_commentary: 'Fique atento às correlações de intensidade (*tão/tal/tanto/tamanho... que* → consecutiva), à posição do *pois* e às vírgulas nas adjetivas: são os três pontos de maior incidência em período composto.',
        legal_or_normative_ref: 'NGB (Portaria MEC nº 36/1959); Bechara, Moderna Gramática Portuguesa.',
        tags: ['oracoes-adverbiais', 'oracoes-coordenadas', 'oracoes-adjetivas'],
      },
    ],
  },

  'por-14': {
    itemId: 'por-14',
    readingTimeMinutes: 10,
    keywords: [
      'Orações Reduzidas',
      'Infinitivo',
      'Gerúndio',
      'Particípio',
      'Desdobramento Oracional',
      'Formas Nominais',
    ],
    theoryMarkdown: `# Orações Reduzidas

As **orações reduzidas** são orações subordinadas cujo verbo aparece em uma das **três formas nominais** — **infinitivo** (\`-r\`), **gerúndio** (\`-ndo\`) ou **particípio** (\`-do\`) — e que, em regra, **não** são introduzidas por conjunção nem pronome relativo.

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

> **Atenção de Prova (FAPEC):** Para distinguir gerúndio **condicional** de **causal/temporal**, olhe o verbo da oração principal! Futuro do presente/pretérito (*evitaremos, evitaria*) sinaliza **condição**; pretérito perfeito (*ampliamos, ocorreu*) costuma indicar **causa** ou **tempo**. Evite também o **gerundismo** (*"vamos estar analisando"* → *"analisaremos"*).`,
    review: {
      summaryBullets: [
        '**Marca estrutural:** verbo no infinitivo, gerúndio ou particípio, sem conjunção nem pronome relativo (pode haver preposição).',
        '**Técnica de classificação:** desdobre a oração com conectivo + verbo flexionado, mantendo o sentido original.',
        '**Abrangência:** infinitivo gera substantivas, adjetivas e adverbiais; gerúndio e particípio geram, em regra, adjetivas e adverbiais.',
        '**Pontuação obrigatória:** vírgula após oração subordinada adverbial reduzida anteposta ou intercalada.',
        '**Gerúndio camaleão:** verifique o tempo do verbo principal para distinguir condição (futuro) de causa/tempo (passado).',
      ],
      mindMapMarkdown: `- Orações Reduzidas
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
    - Gerúndio polissêmico (tempo verbal da principal decide)`,
      examTraps: [
        'Achar que a presença de preposição (*para, por, ao, sem*) descaracteriza a oração como reduzida — apenas conjunções e relativos formam orações desenvolvidas.',
        'Separar por vírgula uma oração reduzida substantiva subjetiva ou objetiva direta (*O gestor pediu, revisar os termos* — errado!).',
        'Classificar toda oração de gerúndio como temporal, ignorando valores condicionais, concessivos ou causais.',
        'Confundir locução verbal (*está analisando*) com período composto por oração reduzida (*vi o técnico analisando* = 2 sujeitos/ações distintas).',
      ],
      checklist: [
        { id: 'por-14-c1', label: 'Reconheço as três formas nominais e sei quando formam oração reduzida (e não simples locução verbal).' },
        { id: 'por-14-c2', label: 'Consigo desdobrar qualquer oração reduzida em desenvolvida mantendo modo, tempo e sentido.' },
        { id: 'por-14-c3', label: 'Distingo gerúndio com valor condicional, concessivo, causal e temporal pelo contexto.' },
        { id: 'por-14-c4', label: 'Aplico a vírgula corretamente em reduzidas adverbiais antepostas e evito vírgula nas substantivas.' },
      ],
      flashcards: [
        {
          id: 'por-14-f1',
          front: 'Em "Sem testar o código, não publique a versão", qual a classificação da oração reduzida?',
          back: 'Oração subordinada adverbial condicional reduzida de infinitivo ("Se não testar o código / Caso não teste o código...").',
        },
        {
          id: 'por-14-f2',
          front: 'A presença de preposição ("para", "ao", "por") impede que uma oração seja reduzida?',
          back: 'Não! Orações reduzidas não têm conjunção nem pronome relativo, mas podem ser encabeçadas por preposição (comum nas de infinitivo e em "em + gerúndio").',
        },
        {
          id: 'por-14-f3',
          front: 'Desdobre e classifique: "Vencido o prazo, o edital será arquivado."',
          back: '"Quando/Assim que for vencido o prazo, o edital será arquivado" → subordinada adverbial temporal reduzida de particípio.',
        },
        {
          id: 'por-14-f4',
          front: 'Qual o valor de "Apesar de possuir pouca memória, o servidor respondeu rápido"?',
          back: 'Oração subordinada adverbial concessiva reduzida de infinitivo ("Embora possuísse pouca memória...").',
        },
      ],
    },
    questions: [
      {
        id: 'por-14-q1',
        difficulty: 'easy',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement: 'No período *"Homologado o sistema pela pró-reitoria, a equipe liberou o acesso aos discentes"*, a oração destacada (*"Homologado o sistema pela pró-reitoria"*) classifica-se como:',
        options: [
          {
            key: 'A',
            text: 'subordinada adverbial temporal reduzida de particípio.',
            explanation: 'Correta! O verbo está no particípio ("homologado") e a oração desdobra-se em "Assim que / Quando o sistema foi homologado pela pró-reitoria...", indicando anterioridade temporal.',
          },
          {
            key: 'B',
            text: 'subordinada adverbial final reduzida de infinitivo.',
            explanation: 'Incorreta. "Homologado" é particípio (não infinitivo) e expressa tempo, não finalidade.',
          },
          {
            key: 'C',
            text: 'subordinada substantiva subjetiva reduzida de particípio.',
            explanation: 'Incorreta. A oração principal já possui sujeito simples explícito ("a equipe"), e orações substantivas não se reduzem em particípio.',
          },
          {
            key: 'D',
            text: 'subordinada adjetiva restritiva reduzida de particípio.',
            explanation: 'Incorreta. A oração não restringe um substantivo antecedente; ela modifica o verbo da principal ("liberou") e vem anteposta com vírgula obrigatória.',
          },
          {
            key: 'E',
            text: 'coordenada sindética conclusiva reduzida de gerúndio.',
            explanation: 'Incorreta. Não há conjunção coordenativa nem verbo no gerúndio.',
          },
        ],
        correct_option: 'A',
        general_commentary: 'Orações reduzidas de particípio antepostas (*Homologado o sistema, Encerrada a sessão, Feito o acordo*) trazem frequentemente valor temporal (ou causal) e exigem vírgula obrigatória.',
        legal_or_normative_ref: 'NGB (Portaria MEC nº 36/1959); Cunha & Cintra, Nova Gramática do Português Contemporâneo.',
        tags: ['oracoes-reduzidas', 'participio', 'adverbial-temporal'],
      },
      {
        id: 'por-14-q2',
        difficulty: 'medium',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement: 'Assinale a alternativa em que a oração reduzida de gerúndio expressa valor **condicional**.',
        options: [
          {
            key: 'A',
            text: 'Mesmo operando com equipe reduzida, a divisão cumpriu todas as metas.',
            explanation: 'Incorreta. Expressa valor **concessivo** ("Embora / Ainda que operasse com equipe reduzida...").',
          },
          {
            key: 'B',
            text: 'Percebendo a lentidão no banco de dados, o analista otimizou a consulta.',
            explanation: 'Incorreta. Como a ação principal já ocorreu ("otimizou"), o gerúndio expressa valor **causal** ou **temporal** ("Como/Quando percebeu a lentidão...").',
          },
          {
            key: 'C',
            text: 'Encontramos os estagiários revisando a documentação técnica.',
            explanation: 'Incorreta. Trata-se de reduzida de gerúndio com valor adjetivo ("que revisavam a documentação"), sem ideia de hipótese.',
          },
          {
            key: 'D',
            text: 'Automatizando os testes de regressão, reduziremos as falhas em produção.',
            explanation: 'Correta! O verbo principal no futuro do presente ("reduziremos") evidencia a relação hipotética: "Se automatizarmos os testes de regressão, reduziremos as falhas em produção."',
          },
          {
            key: 'E',
            text: 'Faltando energia no campus, o gerador entrou em operação imediata.',
            explanation: 'Incorreta. Trata-se de fato passado concluído ("entrou"), com sentido **temporal/causal** ("Quando/Porque faltou energia...").',
          },
        ],
        correct_option: 'D',
        general_commentary: 'Em questões de gerúndio, teste a substituição por *se* (condição), *embora* (concessão), *porque/como* (causa) e *quando* (tempo), observando sempre o tempo verbal da oração principal.',
        legal_or_normative_ref: 'Bechara, Moderna Gramática Portuguesa; Rocha Lima, Gramática Normativa da Língua Portuguesa.',
        tags: ['oracoes-reduzidas', 'gerundio', 'valor-condicional'],
      },
      {
        id: 'por-14-q3',
        difficulty: 'hard',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement: 'Considere o período: *"O edital recomenda **manter os registros de acesso atualizados**, **para evitar sanções administrativas**."* Quanto às duas orações reduzidas de infinitivo destacadas, assinale a análise **correta**.',
        options: [
          {
            key: 'A',
            text: 'Ambas classificam-se como subordinadas adverbiais finais reduzidas de infinitivo.',
            explanation: 'Incorreta. Apenas a segunda exprime finalidade; a primeira é complemento verbal direto de "recomenda".',
          },
          {
            key: 'B',
            text: 'A primeira é substantiva objetiva direta reduzida de infinitivo ("que se mantenham..."); a segunda é adverbial final reduzida de infinitivo ("a fim de que se evitem...").',
            explanation: 'Correta! "O edital recomenda ISSO" (OD oracional reduzida de infinitivo), com o objetivo de evitar sanções ("para que / a fim de que se evitem" — adverbial final reduzida de infinitivo).',
          },
          {
            key: 'C',
            text: 'A primeira é substantiva subjetiva reduzida de infinitivo; a segunda é substantiva completiva nominal reduzida de infinitivo.',
            explanation: 'Incorreta. O sujeito de "recomenda" já está expresso ("O edital"); e "para evitar sanções" indica finalidade, não complemento de nome.',
          },
          {
            key: 'D',
            text: 'A primeira deveria ser precedida de vírgula por ser reduzida; a segunda é adverbial consecutiva.',
            explanation: 'Incorreta. Nunca se separa por vírgula o verbo transitivo direto de seu objeto direto oracional; e "para + infinitivo" indica finalidade, não consequência.',
          },
          {
            key: 'E',
            text: 'A primeira é adjetiva restritiva reduzida de infinitivo; a segunda é adverbial causal reduzida de infinitivo.',
            explanation: 'Incorreta. A primeira não qualifica um substantivo antecedente, e a segunda não expressa causa, mas objetivo.',
          },
        ],
        correct_option: 'B',
        general_commentary: 'Na combinação *verbo transitivo direto + infinitivo* (*recomenda manter, decidiu cancelar, espera aprovar*), tem-se oração substantiva objetiva direta reduzida de infinitivo — nunca separada por vírgula.',
        legal_or_normative_ref: 'NGB (Portaria MEC nº 36/1959); Cegalla, Novíssima Gramática da Língua Portuguesa.',
        tags: ['oracoes-reduzidas', 'infinitivo', 'desdobramento'],
      },
    ],
  },

  'por-15': {
    itemId: 'por-15',
    readingTimeMinutes: 16,
    keywords: [
      'Concordância Verbal',
      'Concordância Nominal',
      'Verbos Impessoais',
      'Partícula Apassivadora',
      'Expressões Partitivas',
      'Anexo e Bastante',
    ],
    theoryMarkdown: `# Concordância Verbal e Nominal

A concordância é a harmonia de flexão entre termos da oração: **verbal** (verbo concorda em número e pessoa com o sujeito) e **nominal** (artigos, adjetivos, pronomes e numerais concordam em gênero e número com o substantivo).

## 1. Concordância Verbal — Regras de Alta Incidência
- **Sujeito posposto simples:** o verbo concorda normalmente (*Faltaram dois relatórios*).
- **Sujeito composto anteposto:** verbo no **plural** (*O diretor e o técnico viajaram*).
- **Sujeito composto posposto:** vai ao **plural** ou concorda com o **núcleo mais próximo** (*Compareceu / Compareceram o diretor e o técnico*).
- **Expressões partitivas** (*a maioria de, grande parte de, metade de*) + plural: **singular ou plural** (*A maioria dos alunos aprovou / aprovaram*).
- **Porcentagens:** concorda com o numeral (*1% votou; 25% votaram*) ou com o especificador (*25% da turma aprovou/aprovaram*). Se houver **artigo/pronome determinante** antes, concorda com ele (*Os 25% da verba **foram** usados*).
- **\`Mais de um\`:** **singular** em regra (*Mais de um técnico compareceu*); **plural** se houver **reciprocidade** (*Mais de um colega se cumprimentaram*) ou repetição (*Mais de um aluno, mais de um docente reclamaram*).
- **Pronome relativo \`que\` × \`quem\`:** com **\`que\`**, concorda com o antecedente (*Fui eu **que fiz***); com **\`quem\`**, fica na **3ª pessoa do singular** (preferencial) ou concorda com o antecedente (*Fui eu **quem fez / fiz***).
- **Verbos impessoais \`haver\` e \`fazer\`:** **sempre na 3ª p. do singular** (*haver* = existir/acontecer/tempo decorrido; *fazer* = tempo decorrido/clima). Em locuções, **contaminam o auxiliar** (*Deve haver soluções*; *Vai fazer dois anos*). Já **\`existir, ocorrer, acontecer\`** são **pessoais** (*Devem existir soluções*).
- **Voz passiva sintética × IIS:** \`VTD/VTDI + se\` → concorda com o sujeito paciente (*Alugam-se casas*). \`VTI/VI/VL + se\` → **sempre 3ª p. do singular** (*Precisa-se de técnicos*; *Trata-se de normas*).
- **Verbo \`ser\` (horas, datas, distâncias):** concorda com o numeral (*É uma hora; São duas horas; Hoje são 10 de maio / é dia 10; São cinco quilômetros*). Os verbos *dar, bater, soar* concordam com as horas quando *relógio/sino* vem preposicionado (*Bateram três horas no relógio*).

## 2. Concordância Nominal — Tabela de Bolso

| Termo / Construção | Regra na Norma-Padrão | Exemplo Correto |
| :--- | :--- | :--- |
| **Adjetivo posposto** a 2+ substantivos | Concorda com o mais próximo **ou** plural (masc. se gêneros diferentes) | *Computador e impressora **nova / novos*** |
| **Adjetivo anteposto** (AA) | Concorda com o **mais próximo** | *Escolheu **boa** estratégia e prazo* |
| **anexo, incluso, obrigado, mesmo, próprio, quite** | **Variáveis** (obs.: *em anexo* é invariável!) | *Seguem **anexas** as notas; estamos **quites*** |
| **bastante, meio, caro, barato, só** | **Variáveis** como adjetivo/pronome; **invariáveis** como advérbio | ***Bastantes** dados; porta **meio** aberta* (não *"meia"*) |
| **é proibido, é necessário, é bom, é permitido** | **Sem determinante** → invariável; **com determinante** → concorda | *É **proibido** entrada / É **proibida a** entrada* |
| **menos, alerta, pseudo** | **Sempre invariáveis** (*alerta* como advérbio) | ***Menos** vagas; fiquem **alerta**; **pseudo**-regras* |

> **Atenção de Prova (FAPEC):** Troque **bastante** por **muito**: se admitir plural (*muitos*), escreva **bastantes** (*Havia **bastantes** motivos*). Troque **meio** por **um pouco** (invariável: *Ela está **meio** cansada*) ou **metade** (variável: *Comprou **meia** dúzia*). E **jamais** escreva *"menas"* ou *"devem haver"*!`,
    review: {
      summaryBullets: [
        '**`Haver` (= existir) e `fazer` (tempo):** impessoais (3ª p. sing.) e transmitem impessoalidade ao auxiliar (*Deve haver erros*).',
        '**`Existir, ocorrer, acontecer`:** são verbos pessoais e concordam normalmente com o sujeito (*Devem existir erros*).',
        '**`Se` PA × IIS:** *Revisam-se contratos* (VTD + PA, plural) ≠ *Trata-se de contratos* (VTI + IIS, singular obrigatório).',
        '**Concordância nominal campeã:** *anexas, inclusas, quites, obrigadas, mesmas* variam; *menos* e *em anexo* são invariáveis.',
        '**`É proibido / necessário / bom`:** só flexionam quando o substantivo vem precedido de determinante (*É necessária **a** assinatura*).',
      ],
      mindMapMarkdown: `- Concordância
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
    - Invariáveis: menos, alerta (adv.), pseudo, em anexo`,
      examTraps: [
        'Flexionar o verbo auxiliar junto a `haver` impessoal (*Devem haver*, *Podem haver*, *Vão haver* — todos errados!).',
        'Flexionar `tratar-se de` no plural (*Tratam-se de regras* — errado! Correto: *Trata-se de regras*).',
        'Flexionar `meio` quando equivale a "um pouco" (*Ela ficou meia nervosa* — errado! Correto: *meio nervosa*).',
        'Esquecer que `bastantes` existe e é obrigatório como pronome indefinido plural (*bastantes evidências* = *muitas evidências*).',
      ],
      checklist: [
        { id: 'por-15-c1', label: 'Sei distinguir locuções com haver/fazer impessoais (singular) de locuções com existir/ocorrer (concordam).' },
        { id: 'por-15-c2', label: 'Aplico corretamente a concordância com "se" apassivador, "se" IIS, porcentagens e "mais de um".' },
        { id: 'por-15-c3', label: 'Flexiono corretamente anexo, incluso, quite, obrigado, mesmo e próprio, mantendo invariáveis menos e em anexo.' },
        { id: 'por-15-c4', label: 'Uso os testes de substituição para bastante (= muito/muitos), meio (= um pouco/metade) e só (= somente/sozinho).' },
      ],
      flashcards: [
        {
          id: 'por-15-f1',
          front: 'Corrija: "Podem haver divergências, pois fazem dois meses que não revisam o plano."',
          back: '"Pode haver divergências, pois faz dois meses que não revisam o plano." (Haver impessoal contamina o auxiliar; fazer de tempo decorrido é impessoal.)',
        },
        {
          id: 'por-15-f2',
          front: 'Quando "mais de um" leva o verbo para o plural?',
          back: 'Em dois casos: quando indica reciprocidade ("Mais de um colega se abraçaram") ou quando a expressão é repetida ("Mais de um aluno, mais de um professor protestaram").',
        },
        {
          id: 'por-15-f3',
          front: 'Por que "É proibido entrada" e "É proibida a entrada" estão ambas corretas?',
          back: 'Na primeira não há determinante antes de "entrada" (expressão fica no masculino singular invariável). Na segunda, o artigo "a" determina o substantivo, exigindo concordância no feminino.',
        },
        {
          id: 'por-15-f4',
          front: 'Qual a diferença entre "elas estão sós", "só elas vieram" e "ficaram a sós"?',
          back: '"sós" = sozinhas (adjetivo variável); "só" = somente (advérbio invariável); "a sós" = locução adverbial invariável.',
        },
      ],
    },
    questions: [
      {
        id: 'por-15-q1',
        difficulty: 'easy',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement: 'Assinale a alternativa em que a **concordância verbal** está **inteiramente correta** segundo a norma-padrão.',
        options: [
          {
            key: 'A',
            text: 'Devem haver novas atualizações de segurança até o fim do mês.',
            explanation: 'Incorreta. O verbo "haver" (= existir) é impessoal e transmite a impessoalidade ao auxiliar "dever": correto é "Deve haver novas atualizações".',
          },
          {
            key: 'B',
            text: 'Fazem três anos que a universidade migrou para o processo eletrônico.',
            explanation: 'Incorreta. O verbo "fazer" indicando tempo decorrido é impessoal e fica na 3ª pessoa do singular: "Faz três anos".',
          },
          {
            key: 'C',
            text: 'Precisam-se de desenvolvedores qualificados em bancos de dados.',
            explanation: 'Incorreta. "Precisar" é VTI com "se" (IIS); o verbo deve permanecer na 3ª pessoa do singular: "Precisa-se de desenvolvedores".',
          },
          {
            key: 'D',
            text: 'Aprovou-se, na sessão do conselho, todas as diretrizes do plano diretor.',
            explanation: 'Incorreta. "Aprovar" é VTD + "se" (partícula apassivadora); o verbo deve concordar com o sujeito paciente plural: "Aprovaram-se... todas as diretrizes".',
          },
          {
            key: 'E',
            text: 'Deve haver falhas pontuais, mas já existem soluções previstas pela equipe.',
            explanation: 'Correta! "Deve haver" fica no singular (verbo impessoal contamina o auxiliar), e "existem" vai ao plural concordando com o sujeito "soluções" (verbo pessoal).',
          },
        ],
        correct_option: 'E',
        general_commentary: 'Resumo rápido: *haver* (= existir) não tem sujeito → singular (*Deve haver*); *existir* tem sujeito → concorda (*Devem existir / existem*).',
        legal_or_normative_ref: 'Bechara, Moderna Gramática Portuguesa; Cunha & Cintra, Nova Gramática do Português Contemporâneo.',
        tags: ['concordancia-verbal', 'verbos-impessoais', 'haver-e-existir'],
      },
      {
        id: 'por-15-q2',
        difficulty: 'medium',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement: 'Assinale a alternativa em que **todas** as concordâncias nominais respeitam a norma-padrão.',
        options: [
          {
            key: 'A',
            text: 'Seguem anexo as atas da reunião, pois as servidoras estavam meia ocupadas.',
            explanation: 'Incorreta. "Anexo" é adjetivo variável ("anexas as atas"), e "meio" (= um pouco) é advérbio invariável ("meio ocupadas").',
          },
          {
            key: 'B',
            text: 'É proibida entrada de visitantes sem crachá, e há menas vagas disponíveis.',
            explanation: 'Incorreta. Sem artigo antes de "entrada", a forma correta é "É proibido entrada"; além disso, "menos" é sempre invariável (não existe "menas").',
          },
          {
            key: 'C',
            text: 'Enviamos anexas as planilhas revisadas; os analistas apresentaram bastantes argumentos técnicos e estão quites com a auditoria.',
            explanation: 'Correta! "Anexas" concorda com "as planilhas"; "bastantes" (= muitos) concorda com "argumentos"; e "quites" concorda no plural com "os analistas".',
          },
          {
            key: 'D',
            text: 'As coordenadoras mesmo agradeceram e disseram: muito obrigado pelo apoio.',
            explanation: 'Incorreta. "Mesmo" (= próprio) e "obrigado" concordam com o referente feminino plural: "As coordenadoras mesmas... muito obrigadas".',
          },
          {
            key: 'E',
            text: 'É necessário a apresentação do termo assinado, porque as licenças custaram caras.',
            explanation: 'Incorreta. Com o artigo "a", exige-se "É necessária a apresentação"; junto ao verbo "custar" (valor adverbial de preço), "caro" fica invariável: "custaram caro".',
          },
        ],
        correct_option: 'C',
        general_commentary: 'Em concordância nominal, memorize que *anexo, incluso, quite, obrigado, mesmo* e *próprio* são variáveis, enquanto *em anexo* e *menos* são invariáveis.',
        legal_or_normative_ref: 'Rocha Lima, Gramática Normativa da Língua Portuguesa; Cegalla, Novíssima Gramática da Língua Portuguesa.',
        tags: ['concordancia-nominal', 'anexo-bastante-quite', 'norma-padrao'],
      },
      {
        id: 'por-15-q3',
        difficulty: 'hard',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement: 'Analise as frases a seguir quanto à **concordância verbal** na norma-padrão:\n\nI. Os 15% do orçamento destinados à TI foram executados integralmente.\nII. Tratam-se de requisitos não funcionais indispensáveis ao edital.\nIII. Mais de um analista se criticaram mutuamente após a falha.\nIV. Já bateu quatro horas no relógio da sala de reuniões.\n\nEstão **corretas**:',
        options: [
          {
            key: 'A',
            text: 'apenas I e III.',
            explanation: 'Correta! Em I, o artigo plural "Os" antes da porcentagem impõe o plural ("foram executados"). Em III, a reciprocidade ("se criticaram mutuamente") leva o verbo ao plural com "mais de um". Em II, "tratar de" é VTI + IIS ("Trata-se"). Em IV, o sujeito é "quatro horas" ("bateram quatro horas").',
          },
          {
            key: 'B',
            text: 'apenas I e II.',
            explanation: 'Incorreta. A frase II erra ao pluralizar "tratar-se de" (o "se" é IIS, obrigando 3ª pessoa do singular: "Trata-se de requisitos").',
          },
          {
            key: 'C',
            text: 'apenas II e IV.',
            explanation: 'Incorreta. Tanto II ("Trata-se") quanto IV ("bateram quatro horas") violam a norma-padrão.',
          },
          {
            key: 'D',
            text: 'apenas I, III e IV.',
            explanation: 'Incorreta. Em IV, "no relógio" é adjunto adverbial de lugar; logo, o sujeito de "bater" é "quatro horas", exigindo "Já bateram quatro horas".',
          },
          {
            key: 'E',
            text: 'I, II, III e IV.',
            explanation: 'Incorreta. As frases II e IV apresentam desvios de concordância verbal.',
          },
        ],
        correct_option: 'A',
        general_commentary: 'Com *dar, bater e soar* indicando horas, procure se *relógio/sino* tem preposição: *O relógio bateu quatro horas* (sujeito = o relógio) ≠ *Bateram quatro horas no relógio* (sujeito = quatro horas).',
        legal_or_normative_ref: 'Bechara, Moderna Gramática Portuguesa; Cunha & Cintra, Nova Gramática do Português Contemporâneo.',
        tags: ['concordancia-verbal', 'porcentagem', 'mais-de-um', 'horas'],
      },
    ],
  },

  'por-16': {
    itemId: 'por-16',
    readingTimeMinutes: 15,
    keywords: [
      'Regência Verbal',
      'Regência Nominal',
      'Preposições',
      'Pronome Relativo',
      'Assistir e Visar',
      'Preferir e Implicar',
    ],
    theoryMarkdown: `# Regência Verbal e Nominal

A **regência** estuda a relação de dependência entre um termo **regente** (verbo ou nome) e seu termo **regido** (complemento), definindo a necessidade — e a escolha correta — da **preposição**.

## 1. Regência Verbal — Verbos Clássicos de Concurso

| Verbo | Sentido | Transitividade / Preposição | Exemplo Correto |
| :--- | :--- | :--- | :--- |
| **Assistir** | Ver, presenciar / Caber (direito) | **VTI (\`a\`)** (*ver* não aceita \`lhe\` → *a ele*) | *Assisti **ao** debate; assiste-lhe o direito.* |
| **Assistir** | Ajudar, prestar assistência | **VTD** (ou VTI \`a\`) | *O médico assistiu **o** paciente.* |
| **Aspirar** | Desejar, almejar | **VTI (\`a\`)** (não aceita \`lhe\` → *a ele*) | *Aspirava **ao** cargo público.* |
| **Aspirar** | Cheirar, inalar | **VTD** | *Aspirou **o** ar puro.* |
| **Visar** | Almejar, ter por objetivo | **VTI (\`a\`)** (norma rigorosa) | *A medida visa **ao** equilíbrio.* |
| **Visar** | Mirar / Dar visto (rubricar) | **VTD** | *O chefe visou **o** cheque.* |
| **Preferir** | Escolher antes | **VTDI** (algo **a** outro) | *Prefiro chá **a** café.* (nunca *"do que"* / *"mais"*) |
| **Implicar** | Acarretar, resultar em | **VTD** (sem \`em\`!) | *A falta implica **sanções**.* |
| **Obedecer / Desobedecer** | Cumprir / descumprir | **VTI (\`a\`)** (aceita \`lhe\`) | *Obedeça **às** normas.* |
| **Pagar / Perdoar** | Coisa = **OD**; Pessoa = **OI (\`a\`)** | **VTD / VTI / VTDI** | *Pagou **o boleto ao** banco.* |
| **Chegar / Ir** | Destino / movimento | **VI** + prep. **\`a\`** (não \`em\`!) | *Chegamos **ao** campus.* |
| **Esquecer / Lembrar** | Sem pronome = **VTD**; Pronominal = **VTI (\`de\`)** | Simetria obrigatória | *Esqueci **a** senha / Esqueci-**me da** senha.* |
| **Informar / Avisar / Cientificar** | Comunicar | **VTDI**: alguém **de** algo **OU** algo **a** alguém | *Informou-**o do** prazo / Informou-**lhe o** prazo.* |
| **Namorar** | Ter relacionamento | **VTD** (sem \`com\`!) | *Ela namora **o** colega.* |
| **Simpatizar / Antipatizar** | Ter afinidade / aversão | **VTI (\`com\`)** — **não pronominal!** | *Simpatizei **com** a equipe.* |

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

> **Atenção de Prova (FAPEC):** Com **informar, avisar, cientificar e notificar**, nunca combine dois objetos diretos nem dois objetos indiretos! *"Informou-**lhe de que**..."* está **errado** (dois OIs); o correto é *"Informou-**lhe que**..."* ou *"Informou-**o de que**..."*.`,
    review: {
      summaryBullets: [
        '**Trio do VTI `a` (sem `lhe`):** *assistir* (ver), *aspirar* (desejar) e *visar* (almejar) exigem `a` e formas tônicas (*a ele/a ela*).',
        '**`Preferir` e `implicar`:** prefere-se algo **a** outro (sem *"mais"* nem *"do que"*); *implicar* (= acarretar) é VTD (sem *"em"*).',
        '**`Esquecer / lembrar`:** ou tem pronome **e** `de` (*lembrei-me do prazo*), ou não tem nenhum dos dois (*lembrei o prazo*).',
        '**Pronome relativo:** a preposição exigida pelo verbo/nome vem **antes** de `que`, `o qual`, `quem`, `cujo` (*a que assisti*, *de cujo texto*).',
        '**Regência nominal fixa:** *passível **de***, *alheio **a***, *compatível **com***, *análogo **a***, *residente/sito **em***.',
      ],
      mindMapMarkdown: `- Regência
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
    - Prep. EM: residente, domiciliado, sito`,
      examTraps: [
        'Usar `implicar em` com sentido de acarretar (*A falha implica em multa* — errado! Correto: *implica multa*).',
        'Duplicar objeto indireto com `informar/avisar` (*Avisei-lhe de que...* — errado! Correto: *Avisei-lhe que...* ou *Avisei-o de que...*).',
        'Usar `lhe` com `assistir` (ver) ou `aspirar` (desejar): *Assisti-lhe* (errado!) → *Assisti a ele*.',
        'Omitir a preposição antes do pronome relativo (*O filme que assisti* — errado! Correto: *O filme **a que** assisti*).',
      ],
      checklist: [
        { id: 'por-16-c1', label: 'Sei diferenciar as regências e sentidos de assistir, aspirar, visar, pagar, perdoar e implicar.' },
        { id: 'por-16-c2', label: 'Aplico corretamente a dupla regência de informar/avisar/cientificar e a simetria de esquecer/lembrar.' },
        { id: 'por-16-c3', label: 'Posiciono a preposição antes dos pronomes relativos (a que, de que, em que, a cujo) sem artigo após cujo.' },
        { id: 'por-16-c4', label: 'Memorizei as preposições de acessível, adepto, alheio, análogo, apto, compatível, passível, residente e sito.' },
      ],
      flashcards: [
        {
          id: 'por-16-f1',
          front: 'Por que "Prefiro mais trabalhar de manhã do que à tarde" tem dois erros?',
          back: 'Porque "preferir" já contém ideia de comparação/primazia (dispensa "mais") e rege preposição "a" (não "do que"). Correto: "Prefiro trabalhar de manhã a trabalhar à tarde."',
        },
        {
          id: 'por-16-f2',
          front: 'Corrija: "O projeto cujo o autor me simpatizei visa o sucesso."',
          back: '"O projeto com cujo autor simpatizei visa ao sucesso." (Sem artigo após "cujo"; "simpatizar" não é pronominal e rege "com"; "visar" = almejar rege "a".)',
        },
        {
          id: 'por-16-f3',
          front: 'Qual preposição é exigida por "residente", "domiciliado" e "sito"?',
          back: 'Preposição "em" ("residente na Rua...", "sito na Avenida..."), e não "a/à".',
        },
        {
          id: 'por-16-f4',
          front: 'Qual a regra de regência de "pagar" e "perdoar"?',
          back: 'Objeto direto para coisa ("pagou a dívida", "perdoou o erro") e objeto indireto com "a" para pessoa ou instituição ("pagou ao fornecedor", "perdoou ao colega").',
        },
      ],
    },
    questions: [
      {
        id: 'por-16-q1',
        difficulty: 'easy',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement: 'Assinale a alternativa em que a **regência verbal** está em total conformidade com a norma-padrão.',
        options: [
          {
            key: 'A',
            text: 'A equipe prefere muito mais metodologias ágeis do que modelos em cascata.',
            explanation: 'Incorreta. O verbo "preferir" rejeita intensificador ("muito mais") e a locução "do que". Correto: "prefere metodologias ágeis a modelos em cascata".',
          },
          {
            key: 'B',
            text: 'A mudança de escopo implicará em atrasos no cronograma final.',
            explanation: 'Incorreta. No sentido de acarretar/resultar em, "implicar" é transitivo direto (sem preposição "em"): "implicará atrasos".',
          },
          {
            key: 'C',
            text: 'Os novos servidores chegaram cedo no auditório para assistir o treinamento.',
            explanation: 'Incorreta. "Chegar" exige preposição "a" ("ao auditório"), e "assistir" (= ver/presenciar) é VTI com "a" ("assistir ao treinamento").',
          },
          {
            key: 'D',
            text: 'O analista obedeceu às normas da LGPD e pagou ao fornecedor o valor acordado.',
            explanation: 'Correta! "Obedecer" é VTI com preposição "a" (a + as = às); "pagar" é VTDI, com OI para pessoa ("ao fornecedor") e OD para coisa ("o valor acordado").',
          },
          {
            key: 'E',
            text: 'Simpatizei-me imediatamente com o novo gestor, embora tenha esquecido do seu sobrenome.',
            explanation: 'Incorreta. "Simpatizar" não é verbo pronominal ("Simpatizei com..."); "esquecer" sem pronome é VTD ("tenha esquecido o seu sobrenome" ou "me tenha esquecido do seu sobrenome").',
          },
        ],
        correct_option: 'D',
        general_commentary: 'As trocas mais comuns da fala cotidiana cobradas pela FAPEC são *chegar em* (→ *a*), *implicar em* (→ sem prep.), *preferir mais... do que* (→ *a*), *assistir o* (→ *ao*) e *simpatizar-se* (→ sem *se*).',
        legal_or_normative_ref: 'Cunha & Cintra, Nova Gramática do Português Contemporâneo; Luft, Dicionário Prático de Regência Verbal.',
        tags: ['regencia-verbal', 'obedecer-pagar', 'norma-padrao'],
      },
      {
        id: 'por-16-q2',
        difficulty: 'medium',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement: 'Assinale a alternativa que emprega **corretamente** a preposição exigida pela regência antes do pronome relativo.',
        options: [
          {
            key: 'A',
            text: 'O cargo que o candidato aspira exige formação superior em Computação.',
            explanation: 'Incorreta. "Aspirar" (= desejar/almejar) é VTI com preposição "a": "O cargo a que o candidato aspira".',
          },
          {
            key: 'B',
            text: 'A resolução a que os técnicos obedecem foi publicada no boletim oficial.',
            explanation: 'Correta! Quem obedece, obedece *a* algo ("obedecem à resolução"). A preposição "a" desloca-se corretamente para antes do pronome relativo "que".',
          },
          {
            key: 'C',
            text: 'O servidor cujo o parecer discordei solicitou revisão técnica.',
            explanation: 'Incorreta. Há dois erros: não se usa artigo após "cujo", e "discordar" exige preposição "de" antes do relativo ("de cujo parecer discordei").',
          },
          {
            key: 'D',
            text: 'A plataforma que nos simpatizamos apresentou excelente usabilidade.',
            explanation: 'Incorreta. "Simpatizar" não é pronominal e exige preposição "com": "A plataforma com que simpatizamos".',
          },
          {
            key: 'E',
            text: 'A reunião onde assistimos durou cerca de duas horas.',
            explanation: 'Incorreta. "Onde" refere-se apenas a lugar físico estático, e "assistir" (= presenciar) exige "a": "A reunião a que assistimos".',
          },
        ],
        correct_option: 'B',
        general_commentary: 'Para não errar regência com pronome relativo, reorganize a oração adjetiva na ordem direta: *os técnicos obedecem **a** uma resolução* → *a resolução **a que** os técnicos obedecem*.',
        legal_or_normative_ref: 'Bechara, Moderna Gramática Portuguesa; Rocha Lima, Gramática Normativa da Língua Portuguesa.',
        tags: ['regencia-verbal', 'pronome-relativo', 'cujo'],
      },
      {
        id: 'por-16-q3',
        difficulty: 'hard',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement: 'Analise as sentenças quanto à **regência verbal e nominal** na norma-padrão e assinale a única **inteiramente correta**.',
        options: [
          {
            key: 'A',
            text: 'O gestor informou-lhe de que a homologação fora adiada.',
            explanation: 'Incorreta. "Informar" é VTDI e não admite dois objetos indiretos simultâneos ("lhe" e "de que..."). Correto: "informou-lhe que..." ou "informou-o de que...".',
          },
          {
            key: 'B',
            text: 'A carreira de analista é promissora; muitos graduandos aspiram-lhe.',
            explanation: 'Incorreta. No sentido de desejar, "aspirar" não admite substituição do complemento por "lhe"; exige a forma tônica preposicionada: "aspiram a ela".',
          },
          {
            key: 'C',
            text: 'O fornecedor, residente à Rua Principal, apresentou proposta incompatível dos requisitos.',
            explanation: 'Incorreta. "Residente" rege preposição "em" ("residente na Rua Principal"), e "incompatível" rege preposição "com" ("incompatível com os requisitos").',
          },
          {
            key: 'D',
            text: 'O coordenador assistiu o debate e visou o sucesso da iniciativa.',
            explanation: 'Incorreta. "Assistir" (= ver) e "visar" (= almejar, na norma culta rigorosa) são VTI e exigem preposição "a": "assistiu ao debate e visou ao sucesso".',
          },
          {
            key: 'E',
            text: 'A conduta relatada é passível de sanção, embora o servidor estivesse alheio aos fatos e residente em Campo Grande.',
            explanation: 'Correta! Todas as regências nominais seguem a norma-padrão: "passível de", "alheio a" (a + os = aos) e "residente em".',
          },
        ],
        correct_option: 'E',
        general_commentary: 'Na regência nominal, destaque *passível de*, *alheio a*, *compatível/incompatível com* e *residente/sito em*. Na verbal, vigie pronomes oblíquos (*lhe* não substitui o OI de *assistir* [ver], *aspirar* [desejar] e *visar* [almejar], que exigem *a ele/a ela*).',
        legal_or_normative_ref: 'Rocha Lima, Gramática Normativa da Língua Portuguesa; Luft, Dicionário Prático de Regência Nominal.',
        tags: ['regencia-nominal', 'regencia-verbal', 'pronomes-obliquos'],
      },
    ],
  },

  'por-17': {
    itemId: 'por-17',
    readingTimeMinutes: 14,
    keywords: [
      'Crase',
      'Acento Grave',
      'Casos Obrigatórios',
      'Casos Proibidos',
      'Casos Facultativos',
      'Topônimos',
      'Paralelismo',
    ],
    theoryMarkdown: `# Emprego do Sinal Indicativo de Crase

**Crase** é a fusão de dois \`as\` idênticos, indicada pelo **acento grave** (como em **à, às, àquele**):
- preposição **\`a\`** + artigo definido feminino **\`a(s)\`** (*Fui **à** reitoria*);
- preposição **\`a\`** + **\`a\`** inicial de **\`aquele(s), aquela(s), aquilo\`** (*Refiro-me **àquele** edital*);
- preposição **\`a\`** + **\`a\`** de **\`a qual / as quais\`** (*A norma **à qual** obedecemos*);
- preposição **\`a\`** + pronome demonstrativo **\`a(s)\`** (= *aquela(s)*: *Nota igual **à** que tirei*).

> **Teste rápido:** troque o substantivo feminino por um masculino equivalente. Se surgir **\`ao(s)\`**, há crase (*Refiro-me à diretora* → *ao diretor*).

## 1. Quadro-Resumo: Obrigatória, Proibida e Facultativa

| Categoria | Casos Principais | Exemplos |
| :--- | :--- | :--- |
| **Obrigatória** | Substantivo feminino determinado após termo que exige \`a\` | *Obedecer **à** resolução.* |
| **Obrigatória** | **Locuções adverbiais, prepositivas e conjuntivas femininas** | ***às vezes, à noite, à toa, à frente de, à medida que, à proporção que*** |
| **Obrigatória** | **Horas exatas** (sem outra preposição antes) | *Início **às** 14h; **à** meia-noite; das 8h **às** 12h.* |
| **Obrigatória** | **\`à moda de\`** implícita (mesmo antes de masculino) | *Bife **à** milanesa; texto **à** Machado de Assis.* |
| **Proibida** | Antes de **masculino**, **verbo** e **artigo indefinido** | ***a** prazo, **a** pé, **a** partir de, **a** uma colega* |
| **Proibida** | Antes de **pronomes** pessoais, indefinidos, *esta/essa*, *que/quem/cujo* e **tratamento** (*exceto senhora, senhorita, dona*) | ***a** ela, **a** qualquer, **a** esta regra, **a** Vossa Excelência* (mas ***à** senhora*) |
| **Proibida** | Entre **palavras repetidas** | *face **a** face, dia **a** dia, frente **a** frente* |
| **Proibida** | **\`a\` no singular + palavra no plural** | *Refiro-me **a** normas antigas.* (ou ***às** normas*) |
| **Proibida** | **\`casa\`** (próprio lar), **\`terra\`** (chão firme) e **\`distância\`** **não especificadas** | *Voltei **a** casa; foi **a** terra; curso **a** distância.* |
| **Facultativa** | **Po-No-Até:** **Po**ssessivo fem. sing. (adjetivo), **No**me próprio fem. e após **Até** | ***a / à** minha chefe; **a / à** Maria; até **a / à** sala.* |

## 2. Especificação e Topônimos
- **\`casa\`, \`terra\` e \`distância\` especificadas** → **crase obrigatória** (*Voltei **à** casa de meus pais*; *Fui **à** terra natal*; ***à** distância de 20 metros*).
- **Topônimos (lugares):** aplique a rima clássica — ***"Vou a, volto DA → crase há! Vou a, volto DE → crase pra quê?"***
  - *Vou **à** Bahia* (volto **da** Bahia).
  - *Vou **a** Campo Grande / Corumbá / Curitiba* (volto **de**).
  - Se o topônimo vier **especificado**, ocorre crase: *Vou **à** bela Curitiba*.
- **Outras preposições + horas:** com *para, desde, após, entre*, **não** há crase (*após **as** 14h*, *desde **as** 8h*). Mantenha o **paralelismo**: *das 8h **às** 12h* **OU** *de 8h **a** 12h*.

> **Atenção de Prova (FAPEC):** Cuidado com o **possessivo feminino plural**: antes de *minhas/suas*, o \`a\` singular **proíbe** crase (*a suas colegas*), enquanto o \`às\` plural **exige** (*às suas colegas*). E se o possessivo vier **sem** substantivo expresso (pronome substantivo), a crase é obrigatória (*Refiro-me **à** minha*).`,
    review: {
      summaryBullets: [
        '**Natureza da crase:** fusão da preposição `a` + artigo `a(s)` ou demonstrativo `a/aquele(s)/aquela(s)/aquilo` ou `a qual`.',
        '**Obrigatória:** locuções femininas (*às vezes, à medida que*), horas exatas (*às 9h*), *à moda de* implícita e *aquele* após termo que exige `a`.',
        '**Proibida:** masculino, verbo, *Vossa Senhoria/Excelência*, palavras repetidas, `a` singular + plural, *casa/terra/distância* sem especificador.',
        '**Facultativa (Po-No-Até):** possessivo fem. sing. + substantivo, nome próprio feminino e depois da preposição *até*.',
        '**Topônimos e paralelismo:** *volto da → à* / *volto de → a* (com especificador → *à*); *das 8h às 12h* ou *de 8h a 12h*.',
      ],
      mindMapMarkdown: `- Crase (Acento Grave)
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
    - Volto DA → crase há / Volto DE → sem crase (especificado → com crase)`,
      examTraps: [
        'Usar crase em `a partir de` (*à partir* — erro gravíssimo, pois *partir* é verbo!) e `a prazo` (masculino).',
        'Quebrar o paralelismo em intervalos de horas: *de 8h às 12h* (errado! Use *das 8h às 12h* ou *de 8h a 12h*).',
        'Colocar crase após outra preposição diante de horas (*após às 14h*, *desde às 8h* — errado! Correto: *após as*, *desde as*).',
        'Usar crase em `a` no singular antes de plural (*refiro-me à pessoas* — errado! Use *a pessoas* ou *às pessoas*).',
      ],
      checklist: [
        { id: 'por-17-c1', label: 'Aplico o teste do masculino ("ao") e verifico a fusão com aquele/aquela/aquilo e a qual.' },
        { id: 'por-17-c2', label: 'Reconheço todas as proibições (verbo, masculino, tratamento, repetidas, singular + plural, após preposições).' },
        { id: 'por-17-c3', label: 'Domino a diferença de crase em casa, terra e distância (sem especificador vs. especificadas).' },
        { id: 'por-17-c4', label: 'Sei os 3 casos facultativos (Po-No-Até) e a regra prática dos topônimos.' },
      ],
      flashcards: [
        {
          id: 'por-17-f1',
          front: 'Quais são os 3 casos clássicos de crase facultativa (Po-No-Até)?',
          back: '1) Antes de pronome possessivo feminino singular adjetivo (a/à minha chefe); 2) Antes de nome próprio feminino de pessoa (a/à Ana); 3) Depois da preposição "até" antes de feminino com artigo (até a/à porta).',
        },
        {
          id: 'por-17-f2',
          front: 'Quais pronomes de tratamento admitem crase?',
          back: 'Apenas senhora, senhorita e dona (além de madame), pois aceitam artigo definido feminino ("à senhora", "à dona Maria"). Vossa Excelência, Vossa Senhoria e Você NÃO admitem crase.',
        },
        {
          id: 'por-17-f3',
          front: 'Quando ocorre crase antes da palavra "distância"?',
          back: 'Sem especificação, não há crase ("ensino a distância", "observar a distância"). Quando a distância é determinada/especificada, a crase é obrigatória ("à distância de 10 metros").',
        },
        {
          id: 'por-17-f4',
          front: 'Por que "Fui à Brasília de Juscelino" tem crase, mas "Fui a Brasília" não tem?',
          back: 'Quem vai a Brasília volta DE Brasília (sem artigo → sem crase). Quando o topônimo é especificado ("de Juscelino"), passa a admitir/exigir artigo ("volto DA Brasília de Juscelino" → crase obrigatória).',
        },
      ],
    },
    questions: [
      {
        id: 'por-17-q1',
        difficulty: 'easy',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement: 'Assinale a alternativa que preenche, **correta e respectivamente**, as lacunas do período:\n\n*"A reunião começará ____ 9 horas, destina-se ____ todos os servidores e discutirá o envio de documentos ____ pró-reitoria ____ partir de segunda-feira."*',
        options: [
          {
            key: 'A',
            text: 'as – à – a – à',
            explanation: 'Incorreta. Hora exata exige crase ("às 9 horas"); antes de "todos" e de verbo ("partir") a crase é proibida; e "pró-reitoria" exige crase.',
          },
          {
            key: 'B',
            text: 'às – à – à – a',
            explanation: 'Incorreta. Na segunda lacuna, é proibida a crase antes do pronome indefinido masculino plural "todos" ("a todos").',
          },
          {
            key: 'C',
            text: 'às – a – à – a',
            explanation: 'Correta! 1ª: hora exata ("às 9 horas"); 2ª: antes de masculino plural/indefinido ("a todos"); 3ª: "envio a" + "a pró-reitoria" ("à pró-reitoria"); 4ª: antes de verbo no infinitivo ("a partir").',
          },
          {
            key: 'D',
            text: 'às – a – à – à',
            explanation: 'Incorreta. Nunca ocorre crase antes de verbo ("a partir").',
          },
          {
            key: 'E',
            text: 'as – a – à – a',
            explanation: 'Incorreta. Antes de indicação de hora exata sem outra preposição, a crase é obrigatória ("às 9 horas").',
          },
        ],
        correct_option: 'C',
        general_commentary: 'Em questões de lacunas, elimine primeiro as proibições absolutas (antes de verbo e masculino: *a partir*, *a todos*) — isso costuma descartar metade das alternativas.',
        legal_or_normative_ref: 'Bechara, Moderna Gramática Portuguesa; Cunha & Cintra, Nova Gramática do Português Contemporâneo.',
        tags: ['crase', 'horas-exatas', 'casos-proibidos'],
      },
      {
        id: 'por-17-q2',
        difficulty: 'medium',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement: 'Assinale a alternativa em que o emprego do sinal indicativo de crase é **facultativo**.',
        options: [
          {
            key: 'A',
            text: 'O coordenador encaminhou a minuta à sua assessora jurídica.',
            explanation: 'Correta! Antes de pronome possessivo feminino singular acompanhando substantivo ("sua assessora"), o artigo definido é opcional, tornando a crase facultativa ("a sua" ou "à sua").',
          },
          {
            key: 'B',
            text: 'A banca submeteu os candidatos às provas práticas no sábado.',
            explanation: 'Incorreta. A crase é **obrigatória** ("submeter a" + artigo definido plural "as").',
          },
          {
            key: 'C',
            text: 'O edital refere-se àquela resolução publicada em janeiro.',
            explanation: 'Incorreta. A crase é **obrigatória**: fusão da preposição "a" (exigida por "referir-se") com o "a" inicial do demonstrativo "aquela".',
          },
          {
            key: 'D',
            text: 'Os técnicos retornaram à casa dos familiares após o congresso.',
            explanation: 'Incorreta. Como "casa" está especificada ("dos familiares"), o artigo é exigido e a crase é **obrigatória**.',
          },
          {
            key: 'E',
            text: 'A comissão responderá à Vossa Senhoria dentro do prazo legal.',
            explanation: 'Incorreta. A crase é **proibida** antes de "Vossa Senhoria", pois esse pronome de tratamento não admite artigo definido.',
          },
        ],
        correct_option: 'A',
        general_commentary: 'Memorize o mnemônico **Po-No-Até** para casos facultativos: **Po**ssessivo feminino singular adjetivo, **No**me próprio feminino e após a preposição **Até**.',
        legal_or_normative_ref: 'Rocha Lima, Gramática Normativa da Língua Portuguesa; Cegalla, Novíssima Gramática da Língua Portuguesa.',
        tags: ['crase', 'crase-facultativa', 'pronome-possessivo'],
      },
      {
        id: 'por-17-q3',
        difficulty: 'hard',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement: 'Assinale a alternativa em que **todas** as ocorrências de **a / à / às** estão **corretas** conforme a norma-padrão.',
        options: [
          {
            key: 'A',
            text: 'O atendimento ocorrerá de 8h às 12h, e a palestra seguirá após às 14h.',
            explanation: 'Incorreta. Há quebra de paralelismo (correto: "das 8h às 12h" ou "de 8h a 12h") e crase indevida após a preposição "após" ("após as 14h").',
          },
          {
            key: 'B',
            text: 'Visitamos a cidade de Bonito e, depois, fomos à Corumbá conhecer o campus.',
            explanation: 'Incorreta. Quem vai a Corumbá volta *de* Corumbá (topônimo sem artigo); não estando especificado, não ocorre crase ("fomos a Corumbá").',
          },
          {
            key: 'C',
            text: 'A equipe ficou frente à frente com o problema e ofereceu cursos à distância.',
            explanation: 'Incorreta. Não há crase entre palavras repetidas ("frente a frente") nem em "distância" não especificada ("cursos a distância").',
          },
          {
            key: 'D',
            text: 'A norma à qual obedecemos aplica-se à bela Curitiba e às unidades localizadas à distância de até cinco quilômetros da sede.',
            explanation: 'Correta! "à qual" (obedecer a + a qual); "à bela Curitiba" (topônimo especificado admite artigo → volto *da* bela Curitiba); "às unidades" (aplicar-se a + as); e "à distância de até cinco quilômetros" (distância determinada → crase obrigatória).',
          },
          {
            key: 'E',
            text: 'Esta versão é análoga a que homologamos ontem, mas refere-se à servidores recém-empossados.',
            explanation: 'Incorreta. Em "análoga à que homologamos", há fusão de preposição "a" + pronome demonstrativo "a" (= aquela); e antes de masculino plural a crase é proibida ("a servidores").',
          },
        ],
        correct_option: 'D',
        general_commentary: 'Note como a especificação muda a regra: *a Curitiba* → *à bela Curitiba*; *a distância* → *à distância de 5 km*; *a casa* → *à casa dos pais*.',
        legal_or_normative_ref: 'Bechara, Moderna Gramática Portuguesa; Cunha & Cintra, Nova Gramática do Português Contemporâneo.',
        tags: ['crase', 'toponimos', 'paralelismo', 'a-qual'],
      },
    ],
  },

  'por-18': {
    itemId: 'por-18',
    readingTimeMinutes: 13,
    keywords: [
      'Colocação Pronominal',
      'Próclise',
      'Mesóclise',
      'Ênclise',
      'Palavras Atrativas',
      'Locuções Verbais',
    ],
    theoryMarkdown: `# Colocação Pronominal

A colocação pronominal define a posição dos **pronomes oblíquos átonos** (\`me, te, se, o, a, os, as, lhe, lhes, nos, vos\`) em relação ao verbo:
- **Próclise:** antes do verbo (*Não **me** avisaram*).
- **Mesóclise:** no meio do verbo (*Avisar-**me**-ão*).
- **Ênclise:** depois do verbo (*Avisaram-**me***).

> **Ordem de prioridade na norma-padrão:** 1º verifique se há **fator de próclise** (soberana!) → 2º sem fator de próclise, se o verbo estiver no **futuro do presente ou do pretérito**, use **mesóclise** → 3º nos demais casos (especialmente início de oração ou após pausa), use **ênclise**.

## 1. Fatores Atrativos de Próclise
- **Palavras negativas:** *não, nunca, jamais, nada, ninguém, nem, tampouco* (*Jamais **se** omitiu*).
- **Advérbios sem vírgula:** *já, sempre, hoje, aqui, ainda, talvez, só, bem* (*Sempre **nos** auxiliou*). **Atenção:** havendo **vírgula** após o advérbio, a pausa anula a atração e impõe **ênclise** (*Hoje, enviaram-**me** o termo*).
- **Pronomes:** relativos (*que, quem, onde, o qual, cujo*), indefinidos (*tudo, todos, alguém, vários*), interrogativos (*quem, qual, quanto*) e demonstrativos (*isso, isto, aquilo*).
- **Conjunções subordinativas:** *que, se, quando, embora, porque, caso, conforme* (*Embora **se** dedique...*).
- **\`em\` + gerúndio:** ***Em se tratando*** *de licitação...*.
- **Frases exclamativas, interrogativas e optativas (desejo):** *Deus **te** proteja!*

## 2. Proibições Absolutas da Norma Culta
1. **Não iniciar período** (ou oração após pausa) com pronome oblíquo átono (*~~Me envie~~* → ***Envie-me***).
2. **Nunca usar ênclise em futuros** do indicativo (*~~entregarei-lhe~~* → ***entregar-lhe-ei***; *~~faria-se~~* → ***far-se-ia***).
3. **Nunca usar ênclise em particípio** (*~~tinha avisado-me~~* → ***tinha-me avisado***).

## 3. Adaptação Gráfica de \`o, a, os, as\`
- Após verbos terminados em **\`r, s, z\`** → suprime-se a consoante e usa-se **\`lo, la, los, las\`** (*analisar + o = **analisá-lo***; *fez + a = **fê-la***; *submeter + o + ia = **submetê-lo-ia***).
- Após som nasal (**\`-m, -ão, -õe\`**) → usa-se **\`no, na, nos, nas\`** (*enviaram + o = **enviaram-no***; *põe + a = **põe-na***).

## 4. Colocação em Locuções Verbais

| Estrutura | Sem Fator Atrativo | Com Fator Atrativo (ex.: \`não\`) |
| :--- | :--- | :--- |
| **Auxiliar + Infinitivo / Gerúndio** | *Quero-**lhe** dizer* / *Quero **lhe** dizer* (PB) / *Quero dizer-**lhe*** | *Não **lhe** quero dizer* **OU** *Não quero dizer-**lhe*** |
| **Auxiliar + Particípio** | *Tinha-**me** avisado* (ou *Ele **me** tinha avisado*) | *Não **me** tinham avisado* (**nunca** após o particípio!) |

> **Atenção de Prova (FAPEC):** Com sujeito explícito substantivo ou pronome reto (sem fator atrativo), tanto a próclise quanto a ênclise são aceitas no português culto (*O analista **se** retirou* / *O analista retirou-**se***). Mas se o verbo estiver no futuro **com palavra atrativa**, a **próclise vence a mesóclise**: *Não **se** farão cortes* (nunca *~~Não far-se-ão~~*!).`,
    review: {
      summaryBullets: [
        '**Hierarquia:** 1º próclise (palavra atrativa); 2º mesóclise (futuro sem atrativo); 3º ênclise (início de frase ou após pausa).',
        '**3 proibições absolutas:** iniciar frase com átono; ênclise em futuro do presente/pretérito; ênclise em particípio.',
        '**Vírgula após advérbio:** anula a atração proclítica e exige ênclise (*Ontem, entregaram-me o relatório*).',
        '**Locuções com infinitivo/gerúndio:** mesmo com palavra atrativa, a ênclise ao verbo principal continua válida (*Não pôde analisá-lo*).',
        '**Formas `lo/no`:** após `r, s, z` → `lo(s)/la(s)` (atente à acentuação de oxítonas!); após nasal → `no(s)/na(s)`.',
      ],
      mindMapMarkdown: `- Colocação Pronominal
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
    - Aux + particípio: atrativo → próclise ao aux. (jamais após particípio!)`,
      examTraps: [
        'Usar mesóclise mesmo havendo palavra atrativa antes (*Nunca entregar-se-ão* — errado! Correto: *Nunca se entregarão*).',
        'Ignorar a vírgula após advérbio deslocado: *Hoje me disseram* (certo) × *Hoje, disseram-me* (certo) × *Hoje, me disseram* (errado!).',
        'Colocar ênclise hifenizada ao verbo auxiliar com palavra atrativa (*Não devem-se atrasar* — errado! Use *Não se devem atrasar* ou *Não devem atrasar-se*).',
        'Usar `o/a` após verbo terminado em `-m` (*fizeram-o* — errado! Correto: *fizeram-no*).',
      ],
      checklist: [
        { id: 'por-18-c1', label: 'Memorizei todas as classes de palavras atrativas de próclise, inclusive "em + gerúndio".' },
        { id: 'por-18-c2', label: 'Sei quando a vírgula bloqueia a atração do advérbio e impõe a ênclise.' },
        { id: 'por-18-c3', label: 'Identifico de imediato ênclise proibida em futuros e em particípios, além de início de frase.' },
        { id: 'por-18-c4', label: 'Domino a colocação em locuções verbais (com e sem fator atrativo) e as formas lo/la/no/na.' },
      ],
      flashcards: [
        {
          id: 'por-18-f1',
          front: 'Qual a diferença entre "Ontem me ligaram" e "Ontem, ligaram-me"?',
          back: 'Ambas estão corretas! Sem vírgula, o advérbio "ontem" atrai a próclise. Com vírgula, a pausa anula a atração, exigindo a ênclise.',
        },
        {
          id: 'por-18-f2',
          front: 'Como fica "enviar + os + ei" na mesóclise?',
          back: '"Enviá-los-ei." Suprime-se o "-r" de "enviar"; a forma "envia" comporta-se como oxítona terminada em "a" e recebe acento agudo antes de "-los-ei".',
        },
        {
          id: 'por-18-f3',
          front: 'Por que "Não tinham informado-me" está errado e qual a forma correta?',
          back: 'Porque nunca se usa ênclise após particípio. Com o atrativo "não", a única forma padrão clássica é a próclise ao auxiliar: "Não me tinham informado".',
        },
        {
          id: 'por-18-f4',
          front: 'Com palavra atrativa, quais são as duas posições válidas em "não + poder + analisar + o"?',
          back: 'Próclise ao auxiliar ("não o pôde analisar") OU ênclise ao infinitivo ("não pôde analisá-lo"). Nunca use ênclise hifenizada ao auxiliar ("não pôde-o").',
        },
      ],
    },
    questions: [
      {
        id: 'por-18-q1',
        difficulty: 'easy',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement: 'Assinale a alternativa em que a **colocação pronominal** respeita integralmente a norma-padrão.',
        options: [
          {
            key: 'A',
            text: 'Me encaminharam o protocolo da solicitação ontem à tarde.',
            explanation: 'Incorreta. Na norma-padrão, não se inicia período com pronome oblíquo átono. Correto: "Encaminharam-me o protocolo...".',
          },
          {
            key: 'B',
            text: 'Ninguém se manifestou contra a nova política de senhas.',
            explanation: 'Correta! "Ninguém" é pronome indefinido de valor negativo, atuando como fator obrigatório de próclise ("se manifestou").',
          },
          {
            key: 'C',
            text: 'Entregaremos-lhe o relatório final após a auditoria interna.',
            explanation: 'Incorreta. É proibida a ênclise em verbo no futuro do presente do indicativo. Sem fator atrativo, emprega-se mesóclise: "Entregar-lhe-emos".',
          },
          {
            key: 'D',
            text: 'A equipe tinha informado-nos sobre a janela de manutenção.',
            explanation: 'Incorreta. É vedada a ênclise após verbo no particípio. Correto: "tinha-nos informado" ou "nos tinha informado".',
          },
          {
            key: 'E',
            text: 'Embora dedicasse-se ao projeto, não concluiu o protótipo a tempo.',
            explanation: 'Incorreta. "Embora" é conjunção subordinativa concessiva, palavra atrativa que obriga a próclise: "Embora se dedicasse".',
          },
        ],
        correct_option: 'B',
        general_commentary: 'As quatro distrações reúnem os 4 erros clássicos de colocação pronominal: início de frase, ênclise em futuro, ênclise em particípio e desrespeito a conjunção subordinativa.',
        legal_or_normative_ref: 'Bechara, Moderna Gramática Portuguesa; Cunha & Cintra, Nova Gramática do Português Contemporâneo.',
        tags: ['colocacao-pronominal', 'proclise', 'norma-padrao'],
      },
      {
        id: 'por-18-q2',
        difficulty: 'medium',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement: 'Analise as sentenças quanto às regras de **colocação pronominal** na norma-padrão:\n\nI. Em se tratando de dados sensíveis, a LGPD impõe controles rigorosos.\nII. Ontem, disponibilizaram-se os novos editais no portal.\nIII. Nunca entregar-se-ão senhas administrativas por e-mail.\nIV. Farão-se os ajustes necessários antes da migração.\n\nEstão **corretas**:',
        options: [
          {
            key: 'A',
            text: 'apenas I e III.',
            explanation: 'Incorreta. Em III, o advérbio negativo "Nunca" atrai a próclise, que prevalece sobre a mesóclise ("Nunca se entregarão").',
          },
          {
            key: 'B',
            text: 'apenas II e IV.',
            explanation: 'Incorreta. Em IV, é proibida a ênclise no futuro do presente; sem fator atrativo, usa-se mesóclise ("Far-se-ão").',
          },
          {
            key: 'C',
            text: 'apenas I, II e III.',
            explanation: 'Incorreta. A frase III viola a prevalência da próclise sobre a mesóclise.',
          },
          {
            key: 'D',
            text: 'apenas I e II.',
            explanation: 'Correta! Em I, "em + gerúndio" exige próclise ("Em se tratando"). Em II, a vírgula após o advérbio "Ontem" bloqueia a atração e impõe a ênclise ("disponibilizaram-se"). Já III ("Nunca se entregarão") e IV ("Far-se-ão") estão incorretas.',
          },
          {
            key: 'E',
            text: 'I, II, III e IV.',
            explanation: 'Incorreta. As sentenças III e IV contrariam a norma-padrão.',
          },
        ],
        correct_option: 'D',
        general_commentary: 'Regra de desempate infalível: havendo fator de próclise antes de verbo no futuro (*nunca, não, sempre, que*), esqueça a mesóclise — a próclise sempre prevalece.',
        legal_or_normative_ref: 'Rocha Lima, Gramática Normativa da Língua Portuguesa; Cegalla, Novíssima Gramática da Língua Portuguesa.',
        tags: ['colocacao-pronominal', 'mesoclise', 'enclise', 'gerundio'],
      },
      {
        id: 'por-18-q3',
        difficulty: 'hard',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement: 'Assinale a alternativa em que a **colocação** e a **forma** do pronome oblíquo átono estão **corretas** segundo a norma-padrão.',
        options: [
          {
            key: 'A',
            text: 'A comissão não pôde analisá-lo ontem, mas submetê-lo-ia à aprovação ainda hoje.',
            explanation: 'Correta! Em "não pôde analisá-lo", com atrativo + auxiliar + infinitivo, a ênclise ao infinitivo é plenamente aceita (cai o "-r" e acentua-se a oxítona em "-a"). Em "mas submetê-lo-ia", a conjunção coordenativa "mas" não obriga próclise, legitimando a mesóclise no futuro do pretérito (oxítona em "-e" fechado recebe circunflexo).',
          },
          {
            key: 'B',
            text: 'Não tinham avisado-me de que os técnicos fariam-no à noite.',
            explanation: 'Incorreta. Há ênclise proibida em particípio ("Não me tinham avisado") e em futuro do pretérito com conjunção atrativa "que" ("que os técnicos o fariam").',
          },
          {
            key: 'C',
            text: 'Os analistas não devem-se ausentar durante a implantação do sistema.',
            explanation: 'Incorreta. Com palavra atrativa ("não"), não se emprega ênclise hifenizada ao auxiliar; o correto é "não se devem ausentar" ou "não devem ausentar-se".',
          },
          {
            key: 'D',
            text: 'Quando informarem-os da mudança, os gestores darão-lhes retorno.',
            explanation: 'Incorreta. "Quando" exige próclise ("Quando os informarem"; ademais, em ênclise após "-m" seria "-nos"), e "darão-lhes" traz ênclise proibida no futuro ("dar-lhes-ão").',
          },
          {
            key: 'E',
            text: 'Se o contrato fosse renovado, não teríamos-lhe cobrado a taxa extra.',
            explanation: 'Incorreta. Em locução com particípio precedida de fator negativo ("não"), o pronome deve vir antes do auxiliar: "não lhe teríamos cobrado".',
          },
        ],
        correct_option: 'A',
        general_commentary: 'Na acentuação das formas com *-lo/-la*, trate o verbo sem o *-r* como palavra autônoma: *analisá-lo* (oxítona em *a*), *submetê-lo* (oxítona em *e*), *compô-lo* (oxítona em *o*), *abri-lo* (oxítona em *i*, sem acento).',
        legal_or_normative_ref: 'Bechara, Moderna Gramática Portuguesa; Decreto nº 6.583/2008 (Acordo Ortográfico da Língua Portuguesa).',
        tags: ['locucao-verbal', 'mesoclise', 'formas-pronominais'],
      },
    ],
  },

  'por-19': {
    itemId: 'por-19',
    readingTimeMinutes: 14,
    keywords: [
      'Pontuação',
      'Vírgula',
      'Ponto e Vírgula',
      'Dois-Pontos',
      'Travessão',
      'Zeugma',
      'Oração Adjetiva',
    ],
    theoryMarkdown: `# Pontuação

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
- **Conjunções adversativas e conclusivas deslocadas** (*O orçamento, **porém**, foi mantido*). *(Lembrete: **\`mas\`** não se desloca!)*

## 3. Vírgula Antes da Conjunção \`e\`
Em regra, **não** se usa. **É legítima/recomendada** em três casos:
1. **Sujeitos diferentes** nas orações coordenadas (*A banca publicou o edital, e os candidatos iniciaram os estudos*).
2. **Polissíndeto** (repetição enfática: *Analisa, e testa, e corrige, e entrega*).
3. **Valor adversativo** (= *mas*: *Prometeu agilidade, e atrasou a entrega*).

## 4. Demais Sinais de Pontuação

| Sinal | Funções Principais |
| :--- | :--- |
| **Ponto e vírgula (\`;\`)** | Separa orações coordenadas extensas ou que **já contêm vírgulas internas**; separa itens de enumerações verticais; antecede conjunções adversativas/conclusivas deslocadas. |
| **Dois-pontos (\`:\`)** | Anunciam **citação/fala**, **enumeração**, **aposto explicativo/enumerativo** ou **esclarecimento/consequência**. |
| **Travessão (\`—\`)** | Em **par**, isola aposto explicativo ou intercalação (mais ênfase que vírgulas); simples, marca fala ou destaca aposto final. |
| **Parênteses (\`( )\`)** | Inserem explicações acessórias, siglas, datas, referências ou digressões. |
| **Aspas (\`" "\`)** | Marcam citações literais, estrangeirismos não aportuguesados, neologismos, gírias, **ironia** ou uso metalinguístico. |

> **Atenção de Prova (FAPEC):** Quando um termo intercalado está entre vírgulas, é **erro grave** omitir apenas uma delas! Se a questão propuser trocar o **par de vírgulas** de um aposto explicativo por **par de travessões** ou **parênteses**, a correção sintática se mantém (altera-se apenas o grau de ênfase).`,
    review: {
      summaryBullets: [
        '**Regra de ouro:** jamais separe sujeito–verbo, verbo–complemento ou nome–complemento por vírgula isolada (mesmo se o sujeito for longo!).',
        '**Par de vírgulas:** termos ou orações intercaladas exigem **abertura e fechamento** (nunca deixe apenas uma vírgula).',
        '**Adverbial deslocado:** oração adverbial anteposta exige vírgula; adjunto adverbial longo deslocado exige vírgula (curto = facultativa).',
        '**Vírgula antes de `e`:** admitida com sujeitos distintos, polissíndeto ou `e` com valor adversativo (`= mas`).',
        '**Zeugma e ponto e vírgula:** vírgula marca a omissão de verbo anterior; `;` organiza orações coordenadas que já têm vírgulas internas.',
      ],
      mindMapMarkdown: `- Pontuação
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
    - Aspas (" "): citação, ironia, estrangeirismo, metalinguagem`,
      examTraps: [
        'Achar que sujeito muito extenso pede vírgula antes do verbo para "respirar" — erro clássico de pontuação!',
        'Esquecer a segunda vírgula de um adjunto adverbial ou aposto intercalado entre sujeito e verbo.',
        'Afirmar que "nunca" se usa vírgula antes da conjunção `e`, ignorando sujeitos diferentes, polissíndeto e valor adversativo.',
        'Substituir `porém/todavia` deslocado por `mas` na mesma posição — `mas` só pode iniciar a oração adversativa.',
      ],
      checklist: [
        { id: 'por-19-c1', label: 'Identifico imediatamente vírgula proibida entre sujeito-verbo e verbo-complemento.' },
        { id: 'por-19-c2', label: 'Confiro sempre se termos intercalados têm o par completo de vírgulas, travessões ou parênteses.' },
        { id: 'por-19-c3', label: 'Reconheço vírgula de zeugma (elipse verbal) e os 3 casos legítimos de vírgula antes de "e".' },
        { id: 'por-19-c4', label: 'Sei a função de ponto e vírgula, dois-pontos, travessão, parênteses e aspas, e o efeito de sentido nas adjetivas.' },
      ],
      flashcards: [
        {
          id: 'por-19-f1',
          front: 'Em "A equipe de TI revisou os servidores; a de compras, os contratos", qual a função da vírgula?',
          back: 'Indicar a elipse (zeugma) do verbo "revisou", já mencionado na oração anterior.',
        },
        {
          id: 'por-19-f2',
          front: 'Em quais 3 situações a vírgula antes da conjunção "e" é admitida na norma-padrão?',
          back: '1) Orações com sujeitos diferentes; 2) Polissíndeto (repetição enfática do "e"); 3) Quando "e" assume valor adversativo (= mas).',
        },
        {
          id: 'por-19-f3',
          front: 'Qual a diferença entre "Os alunos que estudaram passaram" e "Os alunos, que estudaram, passaram"?',
          back: 'Sem vírgulas (restritiva): apenas os alunos que estudaram passaram. Com vírgulas (explicativa): todos os alunos mencionados estudaram e todos passaram.',
        },
        {
          id: 'por-19-f4',
          front: 'Podemos escrever "O projeto, mas, atrasou"? Por quê?',
          back: 'Não! Diferentemente de porém, contudo, todavia, entretanto e no entanto, a conjunção "mas" tem posição fixa no início da oração adversativa e não pode ser deslocada.',
        },
      ],
    },
    questions: [
      {
        id: 'por-19-q1',
        difficulty: 'easy',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement: 'Assinale a alternativa **corretamente pontuada** conforme a norma-padrão.',
        options: [
          {
            key: 'A',
            text: 'Os analistas responsáveis pela segurança da informação, atualizaram o firewall.',
            explanation: 'Incorreta. Há vírgula isolada separando o sujeito ("Os analistas responsáveis pela segurança da informação") do verbo ("atualizaram"), o que é proibido mesmo em sujeitos longos.',
          },
          {
            key: 'B',
            text: 'A pró-reitoria determinou, que todos os processos tramitem em meio digital.',
            explanation: 'Incorreta. Não se separa por vírgula o verbo transitivo direto ("determinou") de seu objeto direto oracional ("que todos os processos tramitem...").',
          },
          {
            key: 'C',
            text: 'O diretor explicou, na reunião de terça-feira os novos critérios de avaliação.',
            explanation: 'Incorreta. Faltou a segunda vírgula após "terça-feira" para fechar o adjunto adverbial intercalado entre verbo e objeto direto.',
          },
          {
            key: 'D',
            text: 'A entrega de equipamentos de laboratório, ao campus de Três Lagoas atrasou.',
            explanation: 'Incorreta. A vírgula isolada rompe indevidamente a ligação interna do sujeito, separando "entrega" de seu complemento nominal.',
          },
          {
            key: 'E',
            text: 'Os analistas, durante a madrugada de domingo, concluíram a atualização do banco de dados.',
            explanation: 'Correta! O par de vírgulas isola corretamente o adjunto adverbial de tempo de longa extensão intercalado entre o sujeito e o verbo.',
          },
        ],
        correct_option: 'E',
        general_commentary: 'Na dúvida, leia a frase pulando o trecho entre as duas vírgulas: se *sujeito + verbo + complemento* fluírem intactos (*Os analistas concluíram a atualização*), a intercalação foi bem fechada.',
        legal_or_normative_ref: 'Bechara, Moderna Gramática Portuguesa; Cunha & Cintra, Nova Gramática do Português Contemporâneo.',
        tags: ['pontuacao', 'virgula', 'termo-intercalado'],
      },
      {
        id: 'por-19-q2',
        difficulty: 'medium',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement: 'Analise o período: *"A equipe de infraestrutura monitorou os servidores físicos; a de desenvolvimento, os microsserviços em nuvem."* Sobre os sinais de pontuação empregados, é **correto** afirmar que:',
        options: [
          {
            key: 'A',
            text: 'o ponto e vírgula está incorreto e deveria ser substituído obrigatoriamente por dois-pontos.',
            explanation: 'Incorreta. A segunda oração não explica nem enumera a primeira; trata-se de duas orações coordenadas paralelas, cenário clássico para o ponto e vírgula.',
          },
          {
            key: 'B',
            text: 'a vírgula após "desenvolvimento" isola um vocativo.',
            explanation: 'Incorreta. Não há chamamento ou interpelação no período; "a [equipe] de desenvolvimento" é o sujeito da segunda oração.',
          },
          {
            key: 'C',
            text: 'a vírgula após "desenvolvimento" assinala a elipse (zeugma) do verbo "monitorou", e o ponto e vírgula separa adequadamente orações coordenadas em que já ocorre vírgula interna.',
            explanation: 'Correta! O verbo "monitorou" foi omitido na segunda oração (zeugma), sendo marcado pela vírgula; e o ponto e vírgula confere clareza hierárquica à separação das duas orações coordenadas.',
          },
          {
            key: 'D',
            text: 'a vírgula após "desenvolvimento" separa sujeito e predicativo do sujeito.',
            explanation: 'Incorreta. Não se separa sujeito de predicativo por vírgula, e "os microsserviços em nuvem" é objeto direto do verbo elíptico "monitorou".',
          },
          {
            key: 'E',
            text: 'o ponto e vírgula separa a oração principal de uma subordinada adverbial consecutiva.',
            explanation: 'Incorreta. O período é composto por coordenação (duas orações sintaticamente independentes), sem relação de consequência.',
          },
        ],
        correct_option: 'C',
        general_commentary: 'A dupla **ponto e vírgula + vírgula de zeugma** é uma construção elegante e frequente em provas de concurso e redação oficial para evitar repetição do mesmo verbo.',
        legal_or_normative_ref: 'Rocha Lima, Gramática Normativa da Língua Portuguesa; Cegalla, Novíssima Gramática da Língua Portuguesa.',
        tags: ['pontuacao', 'zeugma', 'ponto-e-virgula'],
      },
      {
        id: 'por-19-q3',
        difficulty: 'hard',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement: 'Considere as frases a seguir:\n\n1. *Os servidores que concluíram a capacitação receberam o certificado.*\n2. *Os servidores, que concluíram a capacitação, receberam o certificado.*\n3. *A pró-reitoria homologou o edital, e a banca publicou o cronograma.*\n4. *O sistema atendeu aos requisitos; a interface, todavia, precisará de ajustes.*\n\nAssinale a alternativa **correta**.',
        options: [
          {
            key: 'A',
            text: 'As frases 1 e 2 possuem exatamente o mesmo sentido, diferindo apenas na ênfase de leitura.',
            explanation: 'Incorreta. A frase 1 (adjetiva restritiva) indica que *apenas* os servidores que concluíram a capacitação receberam o certificado; a frase 2 (explicativa) afirma que *todos* concluíram e receberam.',
          },
          {
            key: 'B',
            text: 'Na frase 3, a vírgula antes de "e" é legítima porque as orações coordenadas possuem sujeitos distintos; na frase 4, as vírgulas que isolam "todavia" são obrigatórias por se tratar de conjunção adversativa deslocada.',
            explanation: 'Correta! Na frase 3, os sujeitos são diferentes ("A pró-reitoria" e "a banca"), o que autoriza a vírgula antes de "e". Na frase 4, "todavia" deslocada para o interior da oração exige isolamento entre vírgulas.',
          },
          {
            key: 'C',
            text: 'Na frase 3, a vírgula antes de "e" constitui erro gramatical, pois a conjunção "e" jamais pode ser precedida de vírgula.',
            explanation: 'Incorreta. A norma-padrão admite vírgula antes de "e" quando há sujeitos distintos, polissíndeto ou valor adversativo (= mas).',
          },
          {
            key: 'D',
            text: 'Na frase 4, "todavia" poderia ser substituída por "mas" na mesma posição, mantendo-se a correção gramatical.',
            explanation: 'Incorreta. A conjunção adversativa "mas" só pode figurar no início da oração adversativa; não admite deslocamento entre vírgulas como "porém", "contudo", "todavia" e "entretanto".',
          },
          {
            key: 'E',
            text: 'Na frase 2, as vírgulas podem ser substituídas por apenas um travessão após "servidores", preservando a correção e o sentido.',
            explanation: 'Incorreta. Para isolar oração explicativa intercalada no meio do período, o travessão deve ser usado em **par** (antes de "que" e após "capacitação").',
          },
        ],
        correct_option: 'B',
        general_commentary: 'Verifique sempre três pontos em reescrita/pontuação: (1) adjetiva com/sem vírgula muda o sentido; (2) `mas` não pode ser deslocado; (3) travessão e parênteses em intercalação exigem abertura e fechamento.',
        legal_or_normative_ref: 'Bechara, Moderna Gramática Portuguesa; Cunha & Cintra, Nova Gramática do Português Contemporâneo.',
        tags: ['pontuacao', 'virgula-antes-de-e', 'conjuncoes-adversativas', 'oracoes-adjetivas'],
      },
    ],
  },
};
