import type { EditalContentMap } from '../../types/editalContent';

export const LEG_CONTENT: EditalContentMap = {
  'leg-01': {
    itemId: 'leg-01',
    readingTimeMinutes: 14,
    keywords: [
      'Princípios LIMPE',
      'Concurso Público',
      'Acumulação de Cargos',
      'Cargo em Comissão',
      'Responsabilidade Objetiva',
      'Mandato Eletivo',
      'Estabilidade',
    ],
    theoryMarkdown: `# Constituição Federal de 1988: Administração Pública (arts. 37 a 41)

Os **arts. 37 a 41 da CF/1988** estruturam o regime constitucional da Administração Pública direta e indireta de qualquer dos Poderes da União, dos Estados, do DF e dos Municípios — incluindo fundações públicas federais como a **UFMS**.

## 1. Princípios Expressos e Acesso aos Cargos (art. 37)

O *caput* do art. 37 consagra os cinco princípios expressos (**LIMPE**): **L**egalidade, **I**mpessoalidade (vedada promoção pessoal na publicidade oficial — §1º), **M**oralidade, **P**ublicidade e **E**ficiência (incluído pela EC nº 19/1998).

- **Acessibilidade (inc. I):** cargos, empregos e funções são acessíveis aos brasileiros que preencham requisitos legais, e aos estrangeiros na forma da lei.
- **Concurso público (inc. II e III):** exigido para cargos e empregos efetivos (provas ou provas e títulos), com validade de **até 2 anos**, prorrogável **uma vez, por igual período**. Se o edital fixa 1 ano, a prorrogação será de 1 ano (não 2).
- **Reserva para PcD (inc. VIII):** a lei reservará percentual dos cargos e empregos para pessoas com deficiência.
- **Funções de confiança vs. Cargos em comissão (inc. V):** ambos destinam-se **apenas** a **direção, chefia e assessoramento**.

| Aspecto | Função de Confiança | Cargo em Comissão |
| :--- | :--- | :--- |
| **Quem pode ocupar** | **Exclusivamente** servidor efetivo | Livre nomeação/exoneração, com percentual mínimo para servidores de carreira |
| **Atribuições** | Direção, chefia e assessoramento | Direção, chefia e assessoramento |
| **Concurso prévio** | Já exigido para o cargo efetivo de origem | Dispensado (art. 37, II, parte final) |

## 2. Acumulação Remunerada, Teto, Improbidade e Responsabilidade

A regra (art. 37, XVI) **veda** a acumulação remunerada de cargos, empregos e funções (incluindo empresas públicas e sociedades de economia mista — inc. XVII), **salvo compatibilidade de horários** (observado o teto do inc. XI — subsídio dos Ministros do STF na União) para:

1. **Dois** cargos de **professor**;
2. **Um** cargo de **professor** + **um** cargo **técnico ou científico** (ex.: Analista de TI da UFMS + docente federal);
3. **Dois** cargos ou empregos privativos de **profissionais de saúde**, com profissões regulamentadas.

- **Improbidade (art. 37, §4º):** acarreta **suspensão** dos direitos políticos (nunca cassação), perda da função pública, indisponibilidade dos bens e ressarcimento ao erário, sem prejuízo da ação penal.
- **Responsabilidade civil do Estado (art. 37, §6º):** pessoas jurídicas de direito público e de direito privado prestadoras de serviços públicos respondem **objetivamente** (teoria do risco administrativo) por danos causados por seus agentes nessa qualidade. A **ação regressiva** contra o agente exige **dolo ou culpa** (responsabilidade subjetiva).

## 3. Mandato Eletivo, RPPS e Estabilidade (arts. 38 a 41)

- **Mandato eletivo (art. 38):** federal/estadual/distrital → afasta-se; Prefeito → afasta-se, podendo optar pela remuneração; Vereador → se houver compatibilidade de horários, acumula cargos e remunerações; sem compatibilidade, aplica-se a regra do Prefeito. O tempo conta para todos os efeitos, **exceto** promoção por merecimento.
- **Regime de pessoal e RPPS (arts. 39 e 40):** servidores efetivos vinculam-se ao Regime Próprio de Previdência Social, de caráter contributivo e solidário (aposentadoria compulsória aos 75 anos na forma da LC nº 152/2015; voluntária na União aos 62 anos mulher / 65 anos homem, conforme art. 40, §1º, III, EC nº 103/2019).
- **Estabilidade (art. 41):** adquirida após **3 anos de efetivo exercício** em cargo efetivo provido por concurso, sendo obrigatória a **avaliação especial de desempenho** por comissão instituída para esse fim (§4º). O servidor estável só perde o cargo por: sentença judicial transitada em julgado; processo administrativo com ampla defesa; avaliação periódica de desempenho (lei complementar + ampla defesa); ou excesso de despesa com pessoal (art. 169, §4º).
- **Reintegração e disponibilidade (art. 41, §§2º–3º):** invalidada a demissão por sentença judicial, o estável é **reintegrado**; o eventual ocupante da vaga, **se estável**, será **reconduzido** ao cargo de origem **sem direito a indenização**, aproveitado em outro cargo ou posto em **disponibilidade** com remuneração **proporcional** ao tempo de serviço (mesma regra se extinto o cargo).

> **Atenção de Prova (FAPEC):** A banca troca com frequência **função de confiança** (exclusiva de efetivo) por **cargo em comissão** (percentual mínimo para efetivo), afirma que improbidade gera *cassação* de direitos políticos (errado: é *suspensão*) e tenta confundir a remuneração na disponibilidade (sempre **proporcional** ao tempo de serviço, nunca integral).`,
    review: {
      summaryBullets: [
        '**LIMPE (art. 37, caput):** Legalidade, Impessoalidade, Moralidade, Publicidade e Eficiência regem a Administração direta e indireta de todos os Poderes e entes.',
        '**Concurso (art. 37, III):** validade de até 2 anos, prorrogável uma única vez por igual período ao fixado inicialmente no edital.',
        '**Função vs. Comissão (art. 37, V):** função de confiança é exclusiva de servidor efetivo; cargo em comissão admite terceiros, mas ambos restringem-se a direção, chefia e assessoramento.',
        '**Acumulação (art. 37, XVI):** 2 professores, 1 professor + 1 técnico/científico, ou 2 profissionais de saúde regulamentados — sempre com compatibilidade de horários.',
        '**Estabilidade (art. 41):** 3 anos de efetivo exercício + avaliação especial de desempenho; disponibilidade paga remuneração proporcional ao tempo de serviço.',
      ],
      mindMapMarkdown: `- CF/88 — Administração Pública (arts. 37 a 41)
  - Art. 37 — Regras Gerais
    - Princípios expressos: LIMPE (Eficiência via EC 19/98)
    - Concurso: até 2 anos, prorrogável 1x por igual período
    - Direção, chefia e assessoramento
      - Função de confiança: exclusiva de efetivo
      - Cargo em comissão: percentual mínimo para carreira
    - Acumulação remunerada (com compatibilidade de horários)
      - 2 de professor
      - 1 professor + 1 técnico/científico
      - 2 privativos de saúde (profissões regulamentadas)
    - Improbidade (§4º): suspensão direitos políticos, perda função, indisponibilidade, ressarcimento
    - Responsabilidade civil (§6º): Estado = objetiva | Regresso ao agente = subjetiva (dolo/culpa)
  - Art. 38 — Mandato Eletivo
    - Federal/Estadual/Distrital: afasta-se
    - Prefeito: afasta-se + pode optar pela remuneração
    - Vereador: compatível = acumula | incompatível = regra do Prefeito
    - Tempo de serviço: conta tudo, exceto promoção por merecimento
  - Art. 41 — Estabilidade
    - Requisitos: concurso + cargo efetivo + 3 anos + avaliação especial
    - Perda: sentença transitada | PAD | avaliação periódica (LC) | art. 169, §4º
    - Invalidada demissão: reintegração do estável; ocupante estável → recondução sem indenização, aproveitamento ou disponibilidade proporcional`,
      examTraps: [
        'Prorrogação de concurso: se o edital fixou validade de 1 ano, só pode ser prorrogado por mais 1 ano ("por igual período"), e não por 2 anos.',
        'Dois cargos técnicos ou científicos NÃO são acumuláveis (ex.: dois cargos de Analista de TI); a CF/88 só permite 1 técnico/científico + 1 de professor.',
        'Improbidade administrativa gera SUSPENSÃO dos direitos políticos — jamais "cassação", que é expressamente vedada pelo art. 15 da CF/88.',
        'Na ação regressiva do Estado contra o servidor causador do dano (art. 37, §6º), a responsabilidade é SUBJETIVA (exige dolo ou culpa), não objetiva.',
      ],
      checklist: [
        {
          id: 'leg-01-c1',
          label: 'Sei diferenciar função de confiança de cargo em comissão quanto à ocupação e às atribuições permitidas.',
        },
        {
          id: 'leg-01-c2',
          label: 'Memorizei as três hipóteses constitucionais de acumulação remunerada de cargos e o requisito obrigatório de compatibilidade de horários.',
        },
        {
          id: 'leg-01-c3',
          label: 'Domino as regras de afastamento e remuneração para cada tipo de mandato eletivo (art. 38).',
        },
        {
          id: 'leg-01-c4',
          label: 'Consigo listar as 4 hipóteses de perda do cargo pelo servidor estável e os efeitos da reintegração sobre o ocupante da vaga.',
        },
      ],
      flashcards: [
        {
          id: 'leg-01-f1',
          front: 'Qual o prazo máximo de validade de um concurso público e como funciona sua prorrogação?',
          back: 'Até 2 anos, prorrogável uma única vez, por igual período ao originalmente previsto no edital (art. 37, III, CF/88).',
        },
        {
          id: 'leg-01-f2',
          front: 'Um Analista de TI efetivo da UFMS pode acumular seu cargo com qual outro cargo público remunerado?',
          back: 'Com um cargo de professor, desde que haja compatibilidade de horários e respeito ao teto constitucional (art. 37, XVI, "b", CF/88).',
        },
        {
          id: 'leg-01-f3',
          front: 'Qual a natureza da responsabilidade civil do Estado e a do agente público em ação regressiva?',
          back: 'Estado (e prestadoras privadas de serviço público): objetiva (risco administrativo). Agente público no regresso: subjetiva (depende de dolo ou culpa) — art. 37, §6º.',
        },
        {
          id: 'leg-01-f4',
          front: 'Invalidada a demissão de servidor estável por sentença judicial, o que ocorre com o eventual ocupante estável da vaga?',
          back: 'É reconduzido ao cargo de origem (sem direito a indenização), aproveitado em outro cargo ou posto em disponibilidade com remuneração proporcional ao tempo de serviço (art. 41, §2º).',
        },
      ],
    },
    questions: [
      {
        id: 'leg-01-q1',
        difficulty: 'easy',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Durante a reestruturação da área de Tecnologia da Informação de uma fundação pública federal, a Reitoria pretende designar profissionais para atribuições de chefia e assessoramento. De acordo com o art. 37, inciso V, da Constituição Federal de 1988, assinale a alternativa correta.',
        options: [
          {
            key: 'A',
            text: 'Tanto as funções de confiança quanto os cargos em comissão só podem ser ocupados por servidores titulares de cargo efetivo.',
            explanation:
              'Incorreta. Apenas as funções de confiança são exclusivas de servidores efetivos; os cargos em comissão podem ser ocupados por pessoas sem vínculo efetivo, respeitados os percentuais mínimos destinados a servidores de carreira.',
          },
          {
            key: 'B',
            text: 'As funções de confiança são exercidas exclusivamente por servidores ocupantes de cargo efetivo, e ambos — funções de confiança e cargos em comissão — destinam-se apenas às atribuições de direção, chefia e assessoramento.',
            explanation:
              'Correta! Reproduz fielmente o art. 37, V, da CF/1988: funções de confiança são exclusivas de efetivos; cargos em comissão reservam casos, condições e percentuais mínimos a servidores de carreira; e ambos limitam-se a direção, chefia e assessoramento.',
          },
          {
            key: 'C',
            text: 'Os cargos em comissão são exclusivos de servidores efetivos e podem abranger atividades meramente técnicas e operacionais.',
            explanation:
              'Incorreta. Há duplo erro: os cargos em comissão não são exclusivos de efetivos e não podem ser criados para atividades puramente técnicas ou operacionais, apenas para direção, chefia e assessoramento.',
          },
          {
            key: 'D',
            text: 'As funções de confiança podem ser exercidas por empregados terceirizados de notória especialização, desde que destinadas ao assessoramento estratégico.',
            explanation:
              'Incorreta. A CF/88 proíbe que terceirizados ou pessoas sem cargo efetivo exerçam função de confiança, exigindo expressamente a titularidade de cargo efetivo.',
          },
          {
            key: 'E',
            text: 'A investidura em cargo em comissão exige aprovação prévia em concurso público simplificado de provas e títulos.',
            explanation:
              'Incorreta. O art. 37, II, da CF/88 ressalva expressamente as nomeações para cargo em comissão declarado em lei de livre nomeação e exoneração da exigência de concurso público.',
          },
        ],
        correct_option: 'B',
        general_commentary:
          'Memorize a regra de ouro do art. 37, V: Função de confiança = EXCLUSIVA de efetivo; Cargo em comissão = % mínimo de carreira; Atribuições de AMBOS = apenas Direção, Chefia e Assessoramento (DCA).',
        legal_or_normative_ref: 'CF/1988, art. 37, incisos II e V',
        tags: ['CF/88', 'Função de Confiança', 'Cargo em Comissão', 'Art. 37'],
      },
      {
        id: 'leg-01-q2',
        difficulty: 'medium',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Mariana foi aprovada no concurso público da UFMS para o cargo efetivo de Analista de Tecnologia da Informação (cargo de natureza técnica/científica). Antes da posse, ela consulta a Pró-Reitoria sobre a possibilidade de acumulação remunerada de cargos públicos e sobre o prazo de validade do certame, que foi fixado no edital em 18 meses. À luz do art. 37 da CF/1988, é correto afirmar que:',
        options: [
          {
            key: 'A',
            text: 'Mariana poderá acumular o cargo de Analista de TI da UFMS com outro cargo efetivo de Analista de TI em autarquia estadual, se houver compatibilidade de horários.',
            explanation:
              'Incorreta. A CF/88 não autoriza a acumulação de dois cargos técnicos ou científicos; um cargo técnico/científico só pode ser acumulado com um cargo de professor.',
          },
          {
            key: 'B',
            text: 'O concurso público poderá ser prorrogado uma única vez por até 24 meses, pois esse é o limite constitucional máximo de validade.',
            explanation:
              'Incorreta. A prorrogação dá-se "por igual período" ao inicialmente fixado no edital (art. 37, III). Se a validade inicial é de 18 meses, a prorrogação será de exatamente 18 meses, e não 24.',
          },
          {
            key: 'C',
            text: 'A vedação constitucional à acumulação remunerada não alcança empregos públicos em empresas públicas e sociedades de economia mista federais.',
            explanation:
              'Incorreta. O art. 37, XVII, estende expressamente a proibição de acumular a empregos e funções, abrangendo autarquias, fundações, empresas públicas, sociedades de economia mista e suas subsidiárias.',
          },
          {
            key: 'D',
            text: 'Mariana poderá acumular o cargo de Analista de TI com um cargo de professor em instituição pública, desde que haja compatibilidade de horários e observância do teto constitucional; e o concurso poderá ser prorrogado uma vez por igual período de 18 meses.',
            explanation:
              'Correta! Aplica exatamente o art. 37, XVI, "b" (1 professor + 1 cargo técnico/científico com compatibilidade de horários) e o art. 37, III (prorrogação única por igual período ao previsto no edital: 18 meses).',
          },
          {
            key: 'E',
            text: 'Mariana poderá acumular o cargo de Analista de TI com um cargo de professor mesmo sem compatibilidade de horários, desde que a soma das jornadas não ultrapasse 60 horas semanais.',
            explanation:
              'Incorreta. A compatibilidade de horários é requisito constitucional expresso e indispensável no art. 37, XVI; não existe dispensa desse requisito.',
          },
        ],
        correct_option: 'D',
        general_commentary:
          'Questões combinadas de art. 37 costumam cobrar a regra do "igual período" na prorrogação do concurso junto às exceções taxativas de acumulação (2 professores, 1 professor + 1 técnico/científico, 2 de saúde regulamentada).',
        legal_or_normative_ref: 'CF/1988, art. 37, incisos III, XVI e XVII',
        tags: ['Acumulação de Cargos', 'Concurso Público', 'Analista de TI', 'CF/88'],
      },
      {
        id: 'leg-01-q3',
        difficulty: 'hard',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Considere as seguintes situações hipotéticas envolvendo servidores efetivos estáveis de uma fundação pública federal:\n\nI. Carlos teve sua demissão invalidada por sentença judicial, devendo retornar ao cargo que hoje é ocupado por Beatriz, também servidora estável.\nII. Rafael foi eleito Vereador em Campo Grande/MS, mas não há compatibilidade de horários entre a vereança e seu cargo efetivo.\nIII. Durante manutenção em rede elétrica do câmpus, um servidor causou, por negligência, dano ao veículo de um visitante.\n\nSegundo os arts. 37, §6º, 38 e 41 da CF/1988, assinale a alternativa que apresenta as consequências jurídicas corretas para I, II e III, respectivamente.',
        options: [
          {
            key: 'A',
            text: 'Carlos será reintegrado e Beatriz poderá ser reconduzida ao cargo de origem sem direito a indenização, aproveitada ou posta em disponibilidade proporcional; Rafael será afastado podendo optar pela remuneração; a fundação responde objetivamente, cabendo ação regressiva contra o servidor pela culpa.',
            explanation:
              'Correta! Em I, aplica-se o art. 41, §2º (reintegração do demitido; recondução sem indenização, aproveitamento ou disponibilidade com remuneração proporcional para o ocupante estável). Em II, art. 38, III (vereador sem compatibilidade segue a regra do Prefeito: afasta-se com opção pela remuneração). Em III, art. 37, §6º (responsabilidade objetiva da pessoa jurídica de direito público e regresso por dolo ou culpa — negligência é modalidade de culpa).',
          },
          {
            key: 'B',
            text: 'Carlos será reconduzido e Beatriz terá direito à disponibilidade com remuneração integral; Rafael perderá o cargo efetivo; a fundação e o servidor respondem objetivamente em litisconsórcio obrigatório.',
            explanation:
              'Incorreta. Carlos é reintegrado (não reconduzido); a disponibilidade é proporcional ao tempo de serviço; Rafael apenas se afasta (não perde o cargo); e a responsabilidade do servidor é subjetiva em ação regressiva.',
          },
          {
            key: 'C',
            text: 'Carlos será reintegrado e Beatriz será reconduzida com direito a indenização compensatória; Rafael será afastado sem direito de optar pela remuneração; a fundação só responde se comprovado dolo do servidor.',
            explanation:
              'Incorreta. A recondução do ocupante estável ocorre SEM direito a indenização (art. 41, §2º); o vereador sem compatibilidade PODE optar pela remuneração; e a responsabilidade da fundação é objetiva (independe de dolo ou culpa).',
          },
          {
            key: 'D',
            text: 'Carlos será revertido ao serviço e Beatriz será exonerada; Rafael acumulará as duas remunerações; a fundação responde objetivamente, mas não cabe regresso porque houve mera culpa e não dolo.',
            explanation:
              'Incorreta. Reversão é retorno de aposentado; Beatriz, sendo estável, não é exonerada; sem compatibilidade de horários não há acumulação de remunerações; e cabe regresso tanto por dolo quanto por culpa.',
          },
          {
            key: 'E',
            text: 'Carlos será reintegrado e Beatriz poderá ser aproveitada em outro cargo; Rafael terá o tempo de mandato contado inclusive para promoção por merecimento; o visitante deve acionar apenas o servidor por culpa.',
            explanation:
              'Incorreta. O art. 38, IV, exclui expressamente a promoção por merecimento da contagem do tempo de serviço em mandato eletivo; ademais, pelo art. 37, §6º, o Estado responde objetivamente perante o terceiro.',
          },
        ],
        correct_option: 'A',
        general_commentary:
          'Questão integradora típica de nível difícil: conecte art. 41, §2º (reintegração + destino do ocupante estável sem indenização), art. 38, III (vereador sem compatibilidade = regra do Prefeito) e art. 37, §6º (negligência = culpa → cabe regresso).',
        legal_or_normative_ref: 'CF/1988, art. 37, §6º; art. 38, III e IV; art. 41, §2º',
        tags: ['Estabilidade', 'Reintegração', 'Mandato Eletivo', 'Responsabilidade Civil'],
      },
    ],
  },

  'leg-02': {
    itemId: 'leg-02',
    readingTimeMinutes: 16,
    keywords: [
      'Provimento e Vacância',
      'Posse e Exercício',
      'Estágio Probatório',
      'Remoção vs. Redistribuição',
      'Penalidades Disciplinares',
      'Prescrição',
      'Sindicância e PAD',
    ],
    theoryMarkdown: `# Regime Jurídico dos Servidores Públicos Federais (Lei nº 8.112/1990)

A **Lei nº 8.112/1990** disciplina o regime jurídico dos servidores civis da União, das autarquias e das **fundações públicas federais** (caso dos técnico-administrativos e docentes da UFMS).

## 1. Provimento, Posse, Exercício, Estágio e Vacância

São **7 as formas vigentes de provimento** (art. 8º): **nomeação** (única originária), **promoção**, **readaptação**, **reversão**, **aproveitamento**, **reintegração** e **recondução**. *(Ascensão e transferência foram revogadas).*

- **Posse (art. 13):** prazo de **30 dias** da publicação do provimento; admite procuração específica; ocorre **apenas na nomeação**. Se não tomar posse, o ato é tornado **sem efeito**.
- **Exercício (art. 15):** prazo de **15 dias** da data da posse. Se não entrar em exercício, o servidor é **exonerado**.
- **Estágio probatório (art. 20):** avalia **5 fatores** (**RAPID**): **R**esponsabilidade, **A**ssiduidade, **P**rodutividade, **I**niciativa (capacidade de) e **D**isciplina. Embora o texto literal cite 24 meses, após a EC nº 19/1998 o STF e o STJ pacificaram o prazo de **36 meses (3 anos)**. A homologação ocorre **4 meses antes** do término. Durante o estágio, **não** se concedem licenças para capacitação, interesses particulares ou mandato classista.
- **Vacância (art. 33 — 7 formas):** exoneração, demissão, **promoção**, **readaptação**, aposentadoria, posse em outro cargo inacumulável e falecimento. *(Promoção e readaptação são simultaneamente provimento e vacância!)*

## 2. Remoção vs. Redistribuição, Vantagens e Licenças

| Critério | Remoção (art. 36) | Redistribuição (art. 37) |
| :--- | :--- | :--- |
| **O que se desloca** | O **servidor** | O **cargo efetivo** (ocupado ou vago) |
| **Âmbito** | Mesmo quadro (com ou sem mudança de sede) | Outro órgão ou entidade do **mesmo Poder** |
| **Iniciativa** | De ofício ou a pedido | **Sempre** no interesse da Administração |

- **Vantagens (art. 49):** indenizações (**não** se incorporam: ajuda de custo, diárias, transporte e auxílio-moradia), gratificações e adicionais.
- **Licenças (art. 81):** doença em pessoa da família; afastamento do cônjuge; serviço militar; atividade política; capacitação (após cada 5 anos, até 3 meses, remunerada); interesses particulares (até 3 anos consecutivos, sem remuneração); e mandato classista (sem remuneração).

## 3. Regime Disciplinar, Penalidades, Prescrição e Ritos

O servidor deve cumprir ordens superiores, **exceto quando manifestamente ilegais** (art. 116, IV), e abster-se das proibições do art. 117 (ex.: valer-se do cargo para proveito pessoal, gerir empresa privada — salvo como acionista/cotista —, agir com desídia ou usar recursos da repartição em fins particulares, que geram **demissão**).

| Penalidade (art. 127) | Detalhe-Chave | Prescrição (art. 142) |
| :--- | :--- | :--- |
| **Advertência** | Por escrito; cancelamento após 3 anos | **180 dias** |
| **Suspensão** | Até **90 dias** (conversível em multa de 50%/dia, permanecendo em serviço); cancelamento após 5 anos | **2 anos** |
| **Demissão / Cassação / Destituição** | Demissão (ex.: abandono > 30 dias seguidos; inassiduidade = 60 dias interpolados em 12 meses); cassação de aposentadoria/disponibilidade; destituição de cargo/função em comissão | **5 anos** |

- **Termo inicial da prescrição (art. 142, §1º):** data em que o fato **se tornou conhecido** (não da prática!). Infração também capitulada como **crime** segue o prazo penal (§2º).
- **Ritos apuratórios:**
  - **Sindicância (art. 145):** **30 + 30 dias**; penalidade máxima: suspensão até **30 dias** (além de advertência ou arquivamento).
  - **PAD ordinário (art. 152):** comissão de **3 servidores estáveis**; prazo **60 + 60 dias** (+ 20 dias para julgamento).
  - **Rito sumário (art. 133):** para acumulação ilegal, abandono de cargo e inassiduidade habitual; comissão de **2 servidores estáveis**; prazo **30 + 15 dias**.

> **Atenção de Prova (FAPEC):** Cuidado com as três trocas clássicas: (1) não tomar posse → ato tornado **sem efeito** (não é exoneração); não entrar em exercício → **exoneração**; (2) sindicância só aplica suspensão até **30 dias**, embora o teto geral da suspensão seja **90 dias**; (3) no rito sumário a prorrogação é de **até 15 dias** (30+15), e a comissão tem **2** estáveis.`,
    review: {
      summaryBullets: [
        '**Posse e Exercício:** 30 dias para posse (só na nomeação; perda = ato sem efeito) e 15 dias para exercício (perda = exoneração).',
        '**Provimento e Vacância híbridos:** Promoção e Readaptação constam simultaneamente no art. 8º (provimento) e no art. 33 (vacância).',
        '**Remoção vs. Redistribuição:** remoção desloca o servidor no mesmo quadro; redistribuição desloca o cargo efetivo para outro órgão/entidade do mesmo Poder.',
        '**Prescrição (art. 142):** 5 anos (demissão/cassação/destituição), 2 anos (suspensão) e 180 dias (advertência), contados da ciência do fato.',
        '**Prazos de apuração:** Sindicância = 30+30d (até suspensão 30d); PAD ordinário = 60+60d (3 estáveis); Rito sumário = 30+15d (2 estáveis).',
      ],
      mindMapMarkdown: `- Lei nº 8.112/1990 (RJU Federal)
  - Ingresso e Movimentação
    - 7 Provimentos: Nomeação, Promoção, Readaptação, Reversão, Aproveitamento, Reintegração, Recondução
    - Posse: 30 dias (admite procuração) | Exercício: 15 dias
    - Estágio Probatório: 36 meses (STF/STJ) | Fatores RAPID
    - 7 Vacâncias: Exoneração, Demissão, Promoção, Readaptação, Aposentadoria, Posse inacumulável, Falecimento
    - Remoção (servidor, mesmo quadro) vs. Redistribuição (cargo, outro órgão mesmo Poder)
  - Vantagens e Licenças
    - Indenizações (não incorporam), Gratificações e Adicionais
    - Licenças vedadas no estágio: capacitação, interesse particular, mandato classista
  - Regime Disciplinar
    - Penalidades: Advertência, Suspensão (≤ 90d), Demissão, Cassação, Destituição (cargo/função)
    - Prescrição (da ciência): 180d (adv.) | 2a (susp.) | 5a (dem./cass./dest.) | Crime = lei penal
    - Ritos
      - Sindicância: 30 + 30d (até suspensão 30d)
      - PAD ordinário: 60 + 60d (3 estáveis)
      - Rito sumário: 30 + 15d (2 estáveis) — acumulação, abandono, inassiduidade`,
      examTraps: [
        'Confundir a consequência de perder o prazo da posse (ato tornado SEM EFEITO) com perder o prazo do exercício (EXONERAÇÃO).',
        'Achar que a prescrição do art. 142 corre da data em que a infração foi praticada: ela corre da data em que o fato se tornou CONHECIDO pela Administração.',
        'Atribuir à sindicância poder para aplicar suspensão de até 90 dias: a sindicância limita-se à suspensão de até 30 dias; acima disso exige PAD.',
        'Incluir "transferência" ou "ascensão" como formas vigentes de provimento — ambas foram revogadas e consideradas inconstitucionais.',
      ],
      checklist: [
        {
          id: 'leg-02-c1',
          label: 'Sei listar as 7 formas vigentes de provimento e identificar quais duas também geram vacância.',
        },
        {
          id: 'leg-02-c2',
          label: 'Domino os 5 fatores do estágio probatório (RAPID) e as licenças proibidas durante esse período.',
        },
        {
          id: 'leg-02-c3',
          label: 'Diferencio remoção de redistribuição e exoneração de demissão sem hesitar.',
        },
        {
          id: 'leg-02-c4',
          label: 'Memorizei as 6 penalidades, os 3 prazos prescricionais (180d / 2a / 5a) e os prazos de sindicância, PAD ordinário e rito sumário.',
        },
      ],
      flashcards: [
        {
          id: 'leg-02-f1',
          front: 'Qual é a diferença entre Reversão, Readaptação e Recondução na Lei nº 8.112/1990?',
          back: 'Reversão = retorno do aposentado à atividade; Readaptação = investidura em cargo compatível com limitação física/mental; Recondução = retorno do estável ao cargo anterior (por inabilitação em estágio ou reintegração do antigo ocupante).',
        },
        {
          id: 'leg-02-f2',
          front: 'Quais são os 5 fatores avaliados no estágio probatório (art. 20)?',
          back: 'RAPID: Responsabilidade, Assiduidade, Produtividade, Iniciativa (capacidade de) e Disciplina.',
        },
        {
          id: 'leg-02-f3',
          front: 'Como funciona a conversão da penalidade de suspensão em multa (art. 130, §2º)?',
          back: 'Havendo conveniência para o serviço, a suspensão pode ser convertida em multa na base de 50% por dia de vencimento ou remuneração, ficando o servidor obrigado a permanecer em serviço.',
        },
        {
          id: 'leg-02-f4',
          front: 'Em quais 3 casos se adota o PAD de rito sumário, quantos membros tem a comissão e qual é o seu prazo?',
          back: 'Acumulação ilegal de cargos, abandono de cargo e inassiduidade habitual. Comissão de 2 servidores estáveis. Prazo: 30 dias, prorrogável por até 15 dias.',
        },
      ],
    },
    questions: [
      {
        id: 'leg-02-q1',
        difficulty: 'easy',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Lucas foi nomeado para o cargo efetivo de Analista de TI da UFMS, com ato publicado no Diário Oficial da União. Após tomar posse regularmente dentro do prazo legal, deixou transcorrer o prazo para entrar em exercício sem justificativa. Nos termos da Lei nº 8.112/1990, quais são, respectivamente, os prazos de posse e exercício e a consequência da omissão de Lucas?',
        options: [
          {
            key: 'A',
            text: '15 dias para posse, 30 dias para exercício; o ato de provimento será tornado sem efeito.',
            explanation:
              'Incorreta. Inverte os prazos (posse é 30 dias e exercício é 15 dias) e erra a consequência (após a posse, quem não entra em exercício é exonerado).',
          },
          {
            key: 'B',
            text: '30 dias para posse, 30 dias para exercício; Lucas será demitido por abandono de cargo.',
            explanation:
              'Incorreta. O prazo de exercício é de 15 dias, e não há demissão (que é penalidade disciplinar), mas exoneração de ofício.',
          },
          {
            key: 'C',
            text: '30 dias para posse, 15 dias para exercício; Lucas será exonerado de ofício do cargo.',
            explanation:
              'Correta! Conforme arts. 13, §1º, e 15, §§1º e 2º, da Lei nº 8.112/1990, a posse ocorre em 30 dias da publicação do provimento e o exercício em 15 dias da posse. Tomada a posse, o servidor que não entra em exercício no prazo é exonerado do cargo.',
          },
          {
            key: 'D',
            text: '30 dias para posse, 15 dias para exercício; o ato de nomeação será tornado sem efeito.',
            explanation:
              'Incorreta. Tornar o ato sem efeito ocorre quando o nomeado não toma posse no prazo de 30 dias (art. 13, §6º). Como Lucas já tomou posse, a medida legal é a exoneração.',
          },
          {
            key: 'E',
            text: '45 dias para posse, 15 dias para exercício; Lucas será reconduzido à lista de aprovados.',
            explanation:
              'Incorreta. O prazo de posse é de 30 dias, e não existe recondução à lista de aprovados (recondução é forma de provimento para servidor estável).',
          },
        ],
        correct_option: 'C',
        general_commentary:
          'Guarde a sequência: Nomeação → 30 dias → Posse (se perder: ato SEM EFEITO) → 15 dias → Exercício (se perder: EXONERAÇÃO).',
        legal_or_normative_ref: 'Lei nº 8.112/1990, arts. 13 e 15',
        tags: ['Lei 8.112/90', 'Posse', 'Exercício', 'Exoneração'],
      },
      {
        id: 'leg-02-q2',
        difficulty: 'medium',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Na gestão de pessoas de uma universidade federal, o setor competente precisa distinguir corretamente os institutos de provimento, vacância e movimentação da Lei nº 8.112/1990. Assinale a alternativa correta.',
        options: [
          {
            key: 'A',
            text: 'A redistribuição é o deslocamento do servidor, a pedido ou de ofício, no âmbito do mesmo quadro, com ou sem mudança de sede.',
            explanation:
              'Incorreta. Essa é a definição legal de REMOÇÃO (art. 36). A redistribuição desloca o cargo de provimento efetivo para outro órgão ou entidade do mesmo Poder (art. 37).',
          },
          {
            key: 'B',
            text: 'A transferência e a ascensão permanecem como formas derivadas de provimento previstas no art. 8º da Lei nº 8.112/1990.',
            explanation:
              'Incorreta. Ambas foram revogadas pela Lei nº 9.527/1997 e declaradas inconstitucionais pelo STF por violarem a exigência de concurso público.',
          },
          {
            key: 'C',
            text: 'A ajuda de custo e as diárias incorporam-se ao vencimento do servidor após cinco anos de percepção habitual.',
            explanation:
              'Incorreta. Pelo art. 49, §1º, da Lei nº 8.112/1990, as indenizações (ajuda de custo, diárias, transporte e auxílio-moradia) não se incorporam ao vencimento ou provento para qualquer efeito.',
          },
          {
            key: 'D',
            text: 'A licença para capacitação e a licença para tratar de interesses particulares podem ser concedidas normalmente ao servidor em estágio probatório.',
            explanation:
              'Incorreta. O art. 20, §4º, da Lei nº 8.112/1990 veda a concessão dessas licenças (bem como a de mandato classista) durante o estágio probatório.',
          },
          {
            key: 'E',
            text: 'A promoção e a readaptação são, simultaneamente, formas de provimento e formas de vacância de cargo público previstas na Lei nº 8.112/1990.',
            explanation:
              'Correta! Tanto a promoção quanto a readaptação constam no art. 8º (provimento) e no art. 33 (vacância), pois, ao investir o servidor no novo cargo/classe, deixam vago o anterior.',
          },
        ],
        correct_option: 'E',
        general_commentary:
          'Promoção e readaptação são os dois institutos "dupla face" da Lei 8.112: preenchem um cargo (provimento) e vagam o outro (vacância) no mesmo ato.',
        legal_or_normative_ref: 'Lei nº 8.112/1990, arts. 8º, 20, §4º, 33, 36, 37 e 49',
        tags: ['Provimento', 'Vacância', 'Remoção', 'Redistribuição'],
      },
      {
        id: 'leg-02-q3',
        difficulty: 'hard',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Em março de 2023, um servidor efetivo da UFMS praticou infração disciplinar sujeita à penalidade de suspensão (não capitulada como crime). A Administração tomou ciência oficial do fato apenas em agosto de 2024. Instaurada sindicância para apuração, a comissão concluiu que a conduta demandaria suspensão de 45 dias. À luz do regime disciplinar da Lei nº 8.112/1990, assinale a alternativa correta.',
        options: [
          {
            key: 'A',
            text: 'A pretensão punitiva prescreverá em março de 2025, e a própria sindicância poderá aplicar a suspensão de 45 dias.',
            explanation:
              'Incorreta. O prazo prescricional não corre da data do fato (março/2023), mas da ciência (agosto/2024); além disso, sindicância só aplica suspensão de até 30 dias.',
          },
          {
            key: 'B',
            text: 'O prazo prescricional é de 2 anos, contado de agosto de 2024 (data do conhecimento do fato), e deverá ser instaurado Processo Administrativo Disciplinar (PAD), pois a sindicância só admite suspensão de até 30 dias.',
            explanation:
              'Correta! Pelo art. 142, II e §1º, a suspensão prescreve em 2 anos a contar da data em que o fato se tornou conhecido (agosto/2024), interrompendo-se com a instauração do procedimento (§3º). Pelo art. 145, II e art. 146, penalidade superior a 30 dias de suspensão exige obrigatoriamente a instauração de PAD.',
          },
          {
            key: 'C',
            text: 'O prazo prescricional é de 5 anos, contado de março de 2023, devendo o caso seguir o rito sumário com comissão de dois servidores estáveis e prazo de 30 + 15 dias.',
            explanation:
              'Incorreta. Cinco anos é o prazo para demissão/cassação/destituição; o marco inicial é a ciência; e o rito sumário aplica-se apenas a acumulação ilegal, abandono de cargo e inassiduidade habitual.',
          },
          {
            key: 'D',
            text: 'A sindicância pode aplicar suspensão de até 60 dias, prorrogando-se seu prazo por 60 dias se necessário.',
            explanation:
              'Incorreta. A sindicância tem prazo de 30 + 30 dias e limita-se à aplicação de advertência ou suspensão de até 30 dias (art. 145, II e parágrafo único).',
          },
          {
            key: 'E',
            text: 'Caso a suspensão seja aplicada ao final do PAD, ela não poderá ser convertida em multa, e seu registro será cancelado após 3 anos de efetivo exercício sem nova infração.',
            explanation:
              'Incorreta. A suspensão pode ser convertida em multa de 50% por dia (permanecendo o servidor em serviço — art. 130, §2º), e seu cancelamento ocorre após 5 anos (3 anos é para advertência — art. 131).',
          },
        ],
        correct_option: 'B',
        general_commentary:
          'Regra dos arts. 142, 145 e 146 da Lei 8.112: termo inicial = ciência do fato; suspensão prescreve em 2 anos; penalidade > 30 dias de suspensão exige PAD (jamais só sindicância).',
        legal_or_normative_ref: 'Lei nº 8.112/1990, arts. 130, 131, 142, 145 e 146',
        tags: ['PAD', 'Sindicância', 'Prescrição', 'Suspensão'],
      },
    ],
  },

  'leg-03': {
    itemId: 'leg-03',
    readingTimeMinutes: 13,
    keywords: [
      'Princípios do art. 2º',
      'Delegação e Avocação',
      'Impedimento vs. Suspeição',
      'Motivação',
      'Decadência 5 anos',
      'Recurso Administrativo',
      'Reformatio in Pejus',
    ],
    theoryMarkdown: `# Processo Administrativo Federal (Lei nº 9.784/1999)

A **Lei nº 9.784/1999** estabelece normas básicas sobre o processo administrativo no âmbito da Administração Pública Federal direta e indireta (e nos Poderes Legislativo e Judiciário da União em função administrativa), com dupla finalidade: proteger os direitos dos administrados e assegurar o melhor cumprimento dos fins da Administração (art. 1º).

## 1. Princípios, Direitos e Competência

- **Princípios expressos (art. 2º, caput):** legalidade, finalidade, motivação, razoabilidade, proporcionalidade, moralidade, ampla defesa, contraditório, segurança jurídica, interesse público e eficiência.
- **Direitos e deveres (arts. 3º e 4º):** o administrado tem direito a vista dos autos, ciência da tramitação, formular alegações antes da decisão e assistência **facultativa** por advogado (salvo previsão legal obrigatória). Deve expor os fatos conforme a verdade e proceder com lealdade e boa-fé.
- **Competência (arts. 11 a 15):** é **irrenunciável**. Admite **delegação** (mesmo sem subordinação hierárquica, publicando-se o ato; decisões imputam-se ao *delegado*) e **avocação** (excepcional, temporária, motivada e **somente** de órgão **hierarquicamente inferior**).
- **O que NÃO pode ser delegado (art. 13 — mnemônico CENORA):**
  1. **C**ompetência **E**xclusiva do órgão ou autoridade;
  2. Edição de atos de caráter **NO**rmativo;
  3. Decisão de **R**ecursos **A**dministrativos.

## 2. Impedimento vs. Suspeição e Prazos

| Aspecto | Impedimento (art. 18) | Suspeição (art. 20) |
| :--- | :--- | :--- |
| **Natureza** | **Objetivo** (presunção absoluta) | **Subjetivo** |
| **Hipóteses** | Interesse direto/indireto; atuou como perito/testemunha/representante (ou cônjuge/parente até **3º grau**); litígio judicial/adm. com interessado | **Amizade íntima** ou **inimizade notória** com interessado ou cônjuge/parente até **3º grau** |
| **Omissão / Recurso** | Omissão de comunicar = **falta grave** (art. 19) | Indeferimento admite recurso **sem efeito suspensivo** (art. 21) |

- **Prazos (arts. 24 e 66):** na falta de disposição específica, os atos são praticados em **5 dias** (dilatáveis até o dobro justificadamente). A contagem **exclui** o dia do começo e **inclui** o do vencimento, em **dias contínuos (corridos)** — atenção: não são dias úteis!

## 3. Motivação, Autotutela, Decadência e Recursos

- **Motivação (art. 50):** obrigatória com fatos e fundamentos jurídicos quando negar/limitar direitos, impor sanções, decidir concursos ou recursos, dispensar/inexigir licitação, discrepar de pareceres oficiais, ou anular/revogar/suspender/convalidar atos. Admite motivação *aliunde* (§1º — remissão a pareceres anteriores).
- **Anulação, revogação e convalidação (arts. 53 e 55):** a Administração **deve** anular atos com vício de **legalidade**; **pode** revogar por **conveniência ou oportunidade** (respeitados direitos adquiridos); e pode **convalidar** defeitos sanáveis sem lesão ao interesse público nem prejuízo a terceiros.
- **Decadência (art. 54):** o direito de anular atos de que decorram **efeitos favoráveis** aos destinatários decai em **5 anos** da prática do ato, **salvo comprovada má-fé**.
- **Recurso administrativo (arts. 56 a 65):**
  - **Prazo:** **10 dias** (reconsideração pela autoridade recorrida em **5 dias**; decisão em 30 dias, prorrogável por igual período).
  - **Instâncias:** no máximo **3 instâncias** administrativas, salvo lei diversa (art. 57).
  - **Efeito:** em regra **apenas devolutivo** (**sem** efeito suspensivo, salvo previsão legal ou justo receio de prejuízo de difícil reparação — art. 61).
  - **Agravamento (*reformatio in pejus*):** **permitido no recurso** (art. 64, parágrafo único), desde que o recorrente seja **previamente cientificado** para formular alegações! *(Atenção: na **revisão** do art. 65, parágrafo único, o agravamento da sanção é **proibido**!)*

> **Atenção de Prova (FAPEC):** As três pegadinhas campeãs da Lei nº 9.784/1999 são: (1) o mnemônico **CENORA** (art. 13 — o que não se delega); (2) amizade íntima/inimizade notória é **suspeição**, não impedimento; e (3) no **recurso** cabe *reformatio in pejus* (com ciência prévia), mas na **revisão** nunca pode agravar a sanção.`,
    review: {
      summaryBullets: [
        '**Não delegáveis (art. 13 — CENORA):** Competência Exclusiva, atos Normativos e decisão de Recursos Administrativos.',
        '**Avocação vs. Delegação:** delegação dispensa hierarquia; avocação exige hierarquia, é excepcional, temporária e motivada.',
        '**Impedimento (art. 18) vs. Suspeição (art. 20):** impedimento é objetivo (omissão = falta grave); suspeição é amizade íntima ou inimizade notória (parentes até 3º grau em ambos).',
        '**Decadência (art. 54):** 5 anos para anular atos favoráveis ao administrado, salvo comprovada má-fé.',
        '**Recurso (arts. 56–64):** prazo de 10 dias, até 3 instâncias, sem efeito suspensivo em regra, e admite agravamento mediante ciência prévia para alegações.',
      ],
      mindMapMarkdown: `- Lei nº 9.784/1999 (Processo Administrativo)
  - Competência (irrenunciável)
    - Delegação: sem exigir hierarquia; vedada para CENORA (Exclusiva, Normativo, Recurso)
    - Avocação: exige hierarquia; excepcional, temporária e motivada
  - Imparcialidade (até 3º grau)
    - Impedimento (art. 18): objetivo | omissão = falta grave
    - Suspeição (art. 20): amizade íntima / inimizade notória | recurso sem efeito suspensivo
  - Prazos (arts. 24 e 66)
    - Regra geral: 5 dias (dilatável ao dobro)
    - Contagem: exclui começo, inclui vencimento (dias contínuos)
  - Controle dos Atos
    - Anulação (ilegalidade — dever) | Decadência: 5 anos (salvo má-fé)
    - Revogação (mérito — faculdade, respeita direito adquirido)
    - Convalidação (defeito sanável, sem lesão/prejuízo)
  - Recurso vs. Revisão
    - Recurso: 10 dias | máx. 3 instâncias | sem efeito suspensivo | cabe agravamento (com ciência prévia)
    - Revisão: fatos novos/circunstâncias relevantes | VEDADO agravar a sanção`,
      examTraps: [
        'Contagem de prazos: diferente do CPC, os prazos em dias na Lei nº 9.784/1999 contam-se de modo CONTÍNUO (dias corridos), não em dias úteis.',
        'Confundir a possibilidade de agravamento: no RECURSO (art. 64) pode agravar com ciência prévia; na REVISÃO (art. 65) não pode resultar agravamento da sanção.',
        'Exigir hierarquia para delegação: o art. 12 permite delegar mesmo a órgãos não subordinados hierarquicamente; a hierarquia é obrigatória apenas na AVOCAÇÃO (art. 15).',
        'Achar que o recurso administrativo tem efeito suspensivo automático: a regra do art. 61 é NÃO ter efeito suspensivo.',
      ],
      checklist: [
        {
          id: 'leg-03-c1',
          label: 'Sei de cor os 3 atos indelegáveis do art. 13 (CENORA) e a diferença entre delegação e avocação.',
        },
        {
          id: 'leg-03-c2',
          label: 'Distingo todas as hipóteses de impedimento (art. 18) e suspeição (art. 20), lembrando o limite de parentesco até 3º grau.',
        },
        {
          id: 'leg-03-c3',
          label: 'Sei aplicar os prazos de 5 dias (regra geral / reconsideração), 10 dias (recurso) e 5 anos (decadência).',
        },
        {
          id: 'leg-03-c4',
          label: 'Sei contrastar recurso administrativo (art. 64) e revisão (art. 65) quanto à reformatio in pejus.',
        },
      ],
      flashcards: [
        {
          id: 'leg-03-f1',
          front: 'Quais matérias NÃO podem ser objeto de delegação segundo o art. 13 da Lei nº 9.784/1999?',
          back: 'CENORA: I) edição de atos de caráter normativo; II) decisão de recursos administrativos; III) matérias de competência exclusiva do órgão ou autoridade.',
        },
        {
          id: 'leg-03-f2',
          front: 'Qual o prazo decadencial para a Administração anular ato favorável ao administrado, e qual sua exceção?',
          back: '5 anos, contados da data em que foi praticado (ou do 1º pagamento, se efeito patrimonial contínuo), salvo comprovada má-fé (art. 54).',
        },
        {
          id: 'leg-03-f3',
          front: 'Qual a consequência se um servidor impedido deixar de comunicar seu impedimento à autoridade competente?',
          back: 'A omissão do dever de comunicar o impedimento constitui falta grave para efeitos disciplinares (art. 19, parágrafo único).',
        },
        {
          id: 'leg-03-f4',
          front: 'A autoridade julgadora de um recurso administrativo pode agravar a situação do recorrente?',
          back: 'Sim (art. 64, parágrafo único), desde que o recorrente seja cientificado antes da decisão para formular suas alegações. Já na revisão (art. 65), o agravamento é vedado.',
        },
      ],
    },
    questions: [
      {
        id: 'leg-03-q1',
        difficulty: 'easy',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Um Pró-Reitor de uma universidade federal pretende delegar parte de suas atribuições administrativas a um diretor de departamento. Conforme o art. 13 da Lei nº 9.784/1999, é expressamente VEDADA a delegação de:',
        options: [
          {
            key: 'A',
            text: 'Atos de mero expediente e despachos de encaminhamento de processos eletrônicos.',
            explanation:
              'Incorreta. Atos de expediente e rotina administrativa podem ser perfeitamente delegados nos termos do art. 12.',
          },
          {
            key: 'B',
            text: 'Homologação de férias e controle de frequência de servidores lotados na unidade.',
            explanation:
              'Incorreta. Não se enquadram nas três vedações taxativas do art. 13, sendo delegáveis salvo previsão legal de exclusividade.',
          },
          {
            key: 'C',
            text: 'Atribuições técnicas a órgão que não lhe seja hierarquicamente subordinado.',
            explanation:
              'Incorreta. O art. 12 autoriza expressamente a delegação a outros órgãos ou titulares, ainda que não lhe sejam hierarquicamente subordinados.',
          },
          {
            key: 'D',
            text: 'Edição de atos de caráter normativo, decisão de recursos administrativos e matérias de competência exclusiva do órgão ou autoridade.',
            explanation:
              'Correta! Reproduz exatamente os incisos I, II e III do art. 13 da Lei nº 9.784/1999 (mnemônico CENORA).',
          },
          {
            key: 'E',
            text: 'Concessão de vista dos autos e deferimento de cópias de processos administrativos.',
            explanation:
              'Incorreta. Atos instrutórios e de garantia de acesso aos autos não constam entre as vedações do art. 13.',
          },
        ],
        correct_option: 'D',
        general_commentary:
          'O art. 13 da Lei nº 9.784/1999 é o dispositivo mais cobrado em provas da FAPEC nessa lei: nunca se delegam Competência Exclusiva, atos Normativos e Recursos Administrativos (CENORA).',
        legal_or_normative_ref: 'Lei nº 9.784/1999, arts. 12 e 13',
        tags: ['Lei 9.784/99', 'Delegação', 'Competência', 'CENORA'],
      },
      {
        id: 'leg-03-q2',
        difficulty: 'medium',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Durante um processo administrativo de contratação de software na UFMS, constatou-se que: (1) o servidor André é amigo íntimo do sócio da empresa interessada; e (2) a servidora Paula atuou anteriormente como testemunha em questão ligada ao mesmo processo, omitindo essa informação. Segundo os arts. 18 a 21 da Lei nº 9.784/1999, assinale a alternativa correta.',
        options: [
          {
            key: 'A',
            text: 'André encontra-se em hipótese de suspeição (cujo indeferimento admite recurso sem efeito suspensivo), e Paula está impedida, constituindo sua omissão falta grave para efeitos disciplinares.',
            explanation:
              'Correta! Amizade íntima configura suspeição (art. 20), e o indeferimento da arguição admite recurso sem efeito suspensivo (art. 21). Ter atuado como testemunha configura impedimento (art. 18, II), e omitir o dever de comunicá-lo é falta grave (art. 19, parágrafo único).',
          },
          {
            key: 'B',
            text: 'André está impedido e Paula é suspeita; em ambos os casos, eventual recurso terá efeito suspensivo automático.',
            explanation:
              'Incorreta. Inverte impedimento e suspeição e erra quanto ao efeito do recurso (que é sem efeito suspensivo — art. 21).',
          },
          {
            key: 'C',
            text: 'Ambos estão em situação de suspeição subjetiva, não havendo consequência disciplinar pela omissão de Paula.',
            explanation:
              'Incorreta. A atuação como testemunha é caso objetivo de impedimento (art. 18, II), e a omissão gera falta grave disciplinar.',
          },
          {
            key: 'D',
            text: 'Apenas parentes até o segundo grau são alcançados pelas regras de impedimento e suspeição da Lei nº 9.784/1999.',
            explanation:
              'Incorreta. Os arts. 18, II, e 20 estendem as hipóteses a parentes e afins até o TERCEIRO grau.',
          },
          {
            key: 'E',
            text: 'O indeferimento de alegação de suspeição de André é irrecorrível na esfera administrativa.',
            explanation:
              'Incorreta. O art. 21 prevê expressamente que o indeferimento de alegação de suspeição poderá ser objeto de recurso, sem efeito suspensivo.',
          },
        ],
        correct_option: 'A',
        general_commentary:
          'Suspeição (art. 20) = amizade íntima ou inimizade notória. Todo o restante (interesse direto/indireto, perito/testemunha/representante, litígio) = impedimento (art. 18), cuja omissão é falta grave.',
        legal_or_normative_ref: 'Lei nº 9.784/1999, arts. 18 a 21',
        tags: ['Impedimento', 'Suspeição', 'Falta Grave', 'Lei 9.784/99'],
      },
      {
        id: 'leg-03-q3',
        difficulty: 'hard',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Em janeiro de 2020, uma autarquia federal concedeu vantagem financeira a um servidor de boa-fé por ato administrativo eivado de vício de legalidade. Em paralelo, outro servidor, punido em processo administrativo distinto, interpôs recurso administrativo tempestivo no 8º dia corrido após a ciência oficial. Considerando a Lei nº 9.784/1999, assinale a alternativa correta.',
        options: [
          {
            key: 'A',
            text: 'A autarquia poderá anular a vantagem do primeiro servidor em março de 2026, pois atos ilegais nunca geram decadência para a Administração.',
            explanation:
              'Incorreta. Pelo art. 54, o direito de anular atos favoráveis ao destinatário de boa-fé decai em 5 anos (no caso, janeiro de 2025). Apenas a comprovada má-fé afasta a decadência.',
          },
          {
            key: 'B',
            text: 'O recurso do segundo servidor é intempestivo, pois o prazo recursal geral da Lei nº 9.784/1999 é de 5 dias úteis.',
            explanation:
              'Incorreta. O prazo recursal geral é de 10 dias (art. 59), contados de modo contínuo (art. 66, §2º). Cinco dias é o prazo de reconsideração da autoridade (art. 56, §1º) e o prazo subsidiário geral (art. 24).',
          },
          {
            key: 'C',
            text: 'Em março de 2026 já terá ocorrido a decadência de 5 anos quanto ao primeiro servidor (por estar de boa-fé); o recurso do segundo é tempestivo (prazo de 10 dias), em regra sem efeito suspensivo, e eventual agravamento exige prévia ciência ao recorrente para alegações.',
            explanation:
              'Correta! Reúne com precisão os arts. 54 (decadência quinquenal para atos favoráveis, salvo má-fé), 59 (prazo recursal de 10 dias), 61 (regra sem efeito suspensivo) e 64, parágrafo único (reformatio in pejus condicionada à ciência prévia do recorrente).',
          },
          {
            key: 'D',
            text: 'O recurso do segundo servidor tramitará no máximo por duas instâncias administrativas, terá efeito suspensivo automático e jamais poderá agravar sua situação.',
            explanation:
              'Incorreta. O limite são 3 instâncias (art. 57), a regra é sem efeito suspensivo (art. 61), e o recurso admite agravamento com prévia ciência (art. 64, parágrafo único).',
          },
          {
            key: 'E',
            text: 'Caso o segundo servidor apresentasse pedido de revisão com fatos novos após o encerramento do processo, a Administração poderia agravar a sanção desde que o cientificasse previamente.',
            explanation:
              'Incorreta. Na REVISÃO (art. 65, parágrafo único), não pode resultar agravamento da sanção em nenhuma hipótese.',
          },
        ],
        correct_option: 'C',
        general_commentary:
          'Contraste essencial: Decadência = 5 anos (salvo má-fé); Recurso = 10 dias corridos, até 3 instâncias, sem efeito suspensivo, admite agravamento com ciência prévia; Revisão = veda agravamento.',
        legal_or_normative_ref: 'Lei nº 9.784/1999, arts. 54, 57, 59, 61, 64 e 65',
        tags: ['Decadência', 'Recurso Administrativo', 'Reformatio in Pejus', 'Revisão'],
      },
    ],
  },

  'leg-04': {
    itemId: 'leg-04',
    readingTimeMinutes: 12,
    keywords: [
      'ICT e NIT',
      'Ambientes de Inovação',
      'Encomenda Tecnológica',
      'Bônus Tecnológico',
      'Subvenção Econômica',
      'Transferência de Tecnologia',
      'Ganhos Econômicos',
    ],
    theoryMarkdown: `# Marco Legal de Ciência, Tecnologia e Inovação (Decreto nº 9.283/2018)

O **Decreto nº 9.283/2018** regulamenta a Lei nº 10.973/2004 (Lei de Inovação, alterada pela **Lei nº 13.243/2016** — Marco Legal de CT&I) e leis correlatas, estabelecendo medidas de incentivo à inovação e à pesquisa científica e tecnológica no ambiente produtivo. Para o Analista de TI da UFMS (uma **ICT pública**), o tema conecta gestão de projetos de PD&I, parcerias e contratação de soluções inovadoras.

## 1. Atores e Ambientes Promotores de Inovação

- **ICT (Instituição Científica, Tecnológica e de Inovação):** órgão/entidade pública ou pessoa jurídica de direito privado **sem fins lucrativos** (sede e foro no Brasil) cuja missão institucional inclua pesquisa básica ou aplicada ou desenvolvimento de novos produtos, serviços ou processos (ex.: UFMS).
- **NIT (Núcleo de Inovação Tecnológica):** estrutura instituída por uma ou mais ICTs, com ou sem personalidade jurídica própria, voltada à gestão da política institucional de inovação.
- **Fundação de Apoio:** fundação sem fins lucrativos credenciada no MEC/MCTI (Lei nº 8.958/1994) para apoiar projetos de ensino, pesquisa, extensão, desenvolvimento institucional e inovação das ICTs.
- **Agência de Fomento:** órgão ou instituição pública ou privada que financia ações de estímulo à CT&I (ex.: CNPq, FINEP, FUNDECT).
- **Ambientes promotores de inovação:** dividem-se em **ecossistemas de inovação** (ex.: parques e polos tecnológicos, cidades inteligentes) e **mecanismos de geração de empreendimentos** (ex.: **incubadoras**, **aceleradoras**, *coworkings* e laboratórios abertos de prototipagem).

## 2. Parcerias, Infraestrutura e Transferência de Tecnologia

- **Alianças estratégicas e cooperação:** a Administração e as ICTs podem celebrar acordos de parceria para PD&I com empresas e entidades sem fins lucrativos para gerar produtos, processos e serviços inovadores (incluindo redes internacionais).
- **Compartilhamento e permissão de uso:** a ICT pública pode compartilhar ou permitir o uso de laboratórios, equipamentos e instalações por prazo determinado, mediante **contrapartida financeira ou não financeira**, sem interferir na atividade-fim nem com ela conflitar.
- **Transferência de tecnologia e licenciamento:**
  - **Com exclusividade:** em regra, exige prévia **publicação de extrato da oferta tecnológica** no sítio eletrônico oficial da ICT *(dispensada quando a tecnologia resulta de parceria/desenvolvimento conjunto com a empresa)*.
  - **Sem exclusividade:** **dispensa** oferta tecnológica pública (contratação direta conforme a política de inovação).

## 3. Instrumentos de Fomento e Prestação de Contas

| Instrumento | Finalidade Principal | Destaque de Prova |
| :--- | :--- | :--- |
| **Encomenda Tecnológica (ETEC)** | Contratação de PD&I com **risco tecnológico** para problema técnico específico ou solução inovadora | **Dispensa de licitação**; permite fornecimento em escala posterior se bem-sucedida |
| **Bônus Tecnológico** | Subvenção para **micro, pequenas e médias empresas** pagarem uso de infraestrutura/serviços tecnológicos em ICTs | Transferência de tecnologia apenas se complementar aos serviços |
| **Subvenção Econômica** | Recursos públicos **não reembolsáveis** a empresas brasileiras para projetos de PD&I | Exige aprovação de projeto e **contrapartida** da empresa beneficiária |

- **Prestação de contas simplificada:** adota foco no **controle por resultados** (alinhado aos objetivos e metas técnicas alcançadas), priorizando relatórios simplificados; análise financeira detalhada ocorre quando há indícios de irregularidade ou não atingimento injustificado das metas.
- **Participação nos ganhos econômicos do criador:** assegurada ao pesquisador/servidor inventor, obtentor ou autor participação **mínima de 5%** e **máxima de 1/3 (um terço)** dos ganhos econômicos auferidos pela ICT em contratos de transferência de tecnologia ou licenciamento *(não se incorpora aos vencimentos)*.

> **Atenção de Prova (FAPEC):** As bancas adoram testar três números e dois conceitos: (1) participação do criador nos ganhos = **mínimo 5% e máximo 1/3**; (2) **ETEC** pressupõe **risco tecnológico** e admite **dispensa de licitação**; (3) **ICT privada** só existe se for **sem fins lucrativos** — empresa com fins lucrativos nunca é ICT!`,
    review: {
      summaryBullets: [
        '**ICT:** órgão/entidade pública ou pessoa jurídica privada SEM fins lucrativos, com sede/foro no País, voltada à pesquisa ou desenvolvimento inovador.',
        '**Ambientes promotores:** englobam ecossistemas de inovação (parques tecnológicos) e mecanismos de geração de empreendimentos (incubadoras e aceleradoras).',
        '**Licenciamento:** com exclusividade exige publicação de extrato de oferta tecnológica (salvo desenvolvimento em parceria); sem exclusividade dispensa oferta pública.',
        '**ETEC:** contratação direta (dispensa de licitação) para PD&I com risco tecnológico; admite fornecimento em escala posterior caso o desenvolvimento tenha êxito.',
        '**Ganhos do criador e contas:** participação do criador entre 5% e 1/3 dos ganhos da ICT; prestação de contas simplificada prioriza controle por resultados.',
      ],
      mindMapMarkdown: `- Marco Legal de CT&I (Dec. nº 9.283/2018)
  - Regulamenta Lei nº 10.973/2004 (alt. Lei nº 13.243/2016)
  - Atores e Ambientes
    - ICT (pública ou privada SEM fins lucrativos)
    - NIT (gestão da política de inovação; com ou sem PJ própria)
    - Fundação de Apoio (Lei 8.958/94) e Agência de Fomento
    - Ambientes promotores
      - Ecossistemas (parques/polos tecnológicos)
      - Mecanismos (incubadoras, aceleradoras, coworking)
  - Parcerias e Tecnologia
    - Acordos de Parceria para PD&I e alianças estratégicas
    - Compartilhamento de laboratórios (contrapartida financeira ou não)
    - Licenciamento: exclusivo (extrato oferta) vs. não exclusivo (direto)
  - Fomento e Estímulo
    - ETEC (risco tecnológico + dispensa de licitação + escala posterior)
    - Bônus Tecnológico (MPE e médias empresas → uso de infraestrutura)
    - Subvenção Econômica (não reembolsável + contrapartida)
    - Prestação de contas: simplificada, foco em resultados
    - Criador: ganhos econômicos de mín. 5% a máx. 1/3`,
      examTraps: [
        'Afirmar que qualquer empresa privada de tecnologia pode ser enquadrada como ICT: pessoa jurídica de direito privado só é ICT se NÃO tiver fins lucrativos.',
        'Dizer que o NIT obrigatoriamente possui personalidade jurídica própria: ele pode ser instituído COM ou SEM personalidade jurídica própria.',
        'Confundir a faixa de participação do criador nos ganhos econômicos: é mínimo de 5% e máximo de 1/3 (não 10% a 50%, nem se incorpora ao vencimento).',
        'Achar que o compartilhamento de laboratórios exige sempre pagamento em dinheiro: a contrapartida pode ser financeira OU não financeira.',
      ],
      checklist: [
        {
          id: 'leg-04-c1',
          label: 'Sei diferenciar ICT, NIT, Fundação de Apoio e Agência de Fomento.',
        },
        {
          id: 'leg-04-c2',
          label: 'Sei classificar incubadoras/aceleradoras (mecanismos) vs. parques tecnológicos (ecossistemas).',
        },
        {
          id: 'leg-04-c3',
          label: 'Domino as regras de ETEC (risco tecnológico), Bônus Tecnológico e Subvenção Econômica.',
        },
        {
          id: 'leg-04-c4',
          label: 'Memorizei a regra do licenciamento exclusivo vs. não exclusivo e a faixa de participação do criador (5% a 1/3).',
        },
      ],
      flashcards: [
        {
          id: 'leg-04-f1',
          front: 'Uma startup privada com fins lucrativos voltada à inteligência artificial pode ser qualificada como ICT?',
          back: 'Não. Pessoas jurídicas de direito privado só se enquadram como ICT se forem SEM fins lucrativos, constituídas sob as leis brasileiras, com sede e foro no País.',
        },
        {
          id: 'leg-04-f2',
          front: 'O que caracteriza a Encomenda Tecnológica (ETEC) e qual a forma de contratação?',
          back: 'Contratação direta (com dispensa de licitação) de atividades de PD&I que envolvam risco tecnológico, para solucionar problema técnico específico ou obter produto, serviço ou processo inovador.',
        },
        {
          id: 'leg-04-f3',
          front: 'Qual o percentual mínimo e máximo de participação do criador nos ganhos econômicos da ICT?',
          back: 'Mínimo de 5% e máximo de 1/3 (um terço) dos ganhos econômicos auferidos pela ICT em contratos de transferência de tecnologia e licenciamento (não se incorpora aos vencimentos).',
        },
        {
          id: 'leg-04-f4',
          front: 'Quando a transferência de tecnologia com cláusula de exclusividade exige publicação prévia de extrato da oferta tecnológica?',
          back: 'Em regra, sempre que houver exclusividade — exceto quando a tecnologia for desenvolvida em conjunto/parceria com a empresa contratante (licenciamento não exclusivo dispensa oferta pública).',
        },
      ],
    },
    questions: [
      {
        id: 'leg-04-q1',
        difficulty: 'easy',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'No contexto do Marco Legal de Ciência, Tecnologia e Inovação (Decreto nº 9.283/2018 e Lei nº 10.973/2004), assinale a alternativa que define corretamente o conceito de Instituição Científica, Tecnológica e de Inovação (ICT) e de Núcleo de Inovação Tecnológica (NIT).',
        options: [
          {
            key: 'A',
            text: 'A ICT é órgão ou entidade da Administração Pública ou pessoa jurídica de direito privado sem fins lucrativos constituída sob as leis brasileiras voltada à pesquisa ou desenvolvimento inovador; o NIT é a estrutura instituída por uma ou mais ICTs, com ou sem personalidade jurídica própria, para gerir a política institucional de inovação.',
            explanation:
              'Correta! Reflete exatamente as definições legais do Marco Legal de CT&I: ICT privada deve ser sem fins lucrativos, e o NIT pode ter ou não personalidade jurídica própria.',
          },
          {
            key: 'B',
            text: 'A ICT engloba apenas universidades públicas federais, e o NIT deve obrigatoriamente ser constituído como fundação de direito privado autônoma.',
            explanation:
              'Incorreta. ICT abrange órgãos/entidades públicas de qualquer ente e entidades privadas sem fins lucrativos; o NIT não precisa ter personalidade jurídica própria.',
          },
          {
            key: 'C',
            text: 'Qualquer empresa privada de software com fins lucrativos pode ser classificada como ICT, desde que contrate pesquisadores com doutorado.',
            explanation:
              'Incorreta. Entidades privadas com fins lucrativos não podem ser qualificadas como ICT.',
          },
          {
            key: 'D',
            text: 'O NIT substitui as agências de fomento federais, sendo sua função exclusiva conceder subvenção econômica reembolsável a grandes indústrias.',
            explanation:
              'Incorreta. O NIT gere a política institucional de inovação da ICT; ademais, a subvenção econômica é não reembolsável.',
          },
          {
            key: 'E',
            text: 'A ICT estrangeira sem sede no Brasil equipara-se automaticamente à ICT pública federal para fins de compartilhamento gratuito de laboratórios.',
            explanation:
              'Incorreta. A definição legal exige constituição sob as leis brasileiras, com sede e foro no País.',
          },
        ],
        correct_option: 'A',
        general_commentary:
          'Lembre-se dos dois filtros do conceito de ICT privada: (1) sem fins lucrativos e (2) constituída sob leis brasileiras com sede e foro no País. Já o NIT pode atender uma ou mais ICTs, com ou sem PJ própria.',
        legal_or_normative_ref: 'Lei nº 10.973/2004, art. 2º; Decreto nº 9.283/2018',
        tags: ['Marco Legal CT&I', 'ICT', 'NIT', 'Decreto 9.283/2018'],
      },
      {
        id: 'leg-04-q2',
        difficulty: 'medium',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Uma universidade federal (ICT pública) deseja desenvolver uma solução inédita de monitoramento preditivo de infraestrutura de TI cujo resultado é incerto diante do estado atual do conhecimento técnico-científico. Paralelamente, pretende apoiar startups de pequeno porte para que utilizem seus laboratórios especializados. À luz do Decreto nº 9.283/2018, os instrumentos adequados são:',
        options: [
          {
            key: 'A',
            text: 'Pregão eletrônico comum para a solução inédita, pois o risco tecnológico veda a dispensa de licitação, e cessão definitiva dos laboratórios às startups.',
            explanation:
              'Incorreta. O pregão é destinado a bens e serviços comuns, não a PD&I com risco tecnológico; e o uso de laboratórios dá-se por compartilhamento/permissão por prazo determinado, não cessão definitiva.',
          },
          {
            key: 'B',
            text: 'Subvenção econômica sem contrapartida para o órgão público e leilão de patentes para as startups.',
            explanation:
              'Incorreta. Subvenção econômica destina-se a empresas brasileiras (com contrapartida), e o apoio ao pagamento de uso de infraestrutura por MPEs/médias empresas é o bônus tecnológico.',
          },
          {
            key: 'C',
            text: 'Encomenda Tecnológica (ETEC), mediante dispensa de licitação por envolver risco tecnológico, e Bônus Tecnológico, voltado a micro, pequenas e médias empresas para custear compartilhamento e serviços tecnológicos.',
            explanation:
              'Correta! A ETEC destina-se exatamente à contratação direta (dispensa de licitação) de atividades de PD&I com risco tecnológico; o Bônus Tecnológico é a subvenção destinada a micro, pequenas e médias empresas para pagamento de compartilhamento/uso de infraestrutura e serviços tecnológicos especializados.',
          },
          {
            key: 'D',
            text: 'Bônus Tecnológico para grandes multinacionais e Encomenda Tecnológica exclusivamente via concorrência pública internacional.',
            explanation:
              'Incorreta. O Bônus Tecnológico beneficia micro, pequenas e médias empresas (não grandes multinacionais), e a ETEC ocorre por dispensa de licitação.',
          },
          {
            key: 'E',
            text: 'Acordo de parceria sem risco tecnológico e prestação de contas focada exclusivamente no controle formal de notas fiscais, vedada a avaliação por resultados.',
            explanation:
              'Incorreta. O cenário envolve risco tecnológico (ETEC), e o Decreto nº 9.283/2018 adota justamente a prestação de contas simplificada com foco no controle por resultados.',
          },
        ],
        correct_option: 'C',
        general_commentary:
          'Distinga: ETEC = risco tecnológico + dispensa de licitação (admite posterior fornecimento em escala); Bônus Tecnológico = micro, pequenas e médias empresas usarem infraestrutura/serviços de PD&I.',
        legal_or_normative_ref: 'Decreto nº 9.283/2018 (ETEC e Bônus Tecnológico); Lei nº 10.973/2004, arts. 19 e 20',
        tags: ['ETEC', 'Bônus Tecnológico', 'Risco Tecnológico', 'Inovação'],
      },
      {
        id: 'leg-04-q3',
        difficulty: 'hard',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Um Analista de TI e uma professora da UFMS desenvolveram, no âmbito de projeto institucional (sem empresa parceira no desenvolvimento), um algoritmo protegido que será licenciado a uma empresa privada para exploração comercial. Considerando a Lei nº 10.973/2004 e o Decreto nº 9.283/2018, assinale a alternativa correta.',
        options: [
          {
            key: 'A',
            text: 'O licenciamento sem cláusula de exclusividade exige obrigatoriamente prévia licitação na modalidade concorrência.',
            explanation:
              'Incorreta. O licenciamento sem exclusividade pode ser contratado diretamente, dispensando até mesmo a publicação de oferta tecnológica pública.',
          },
          {
            key: 'B',
            text: 'Os criadores não têm direito à participação nos ganhos econômicos, pois desenvolveram o algoritmo durante o exercício regular de cargos públicos.',
            explanation:
              'Incorreta. O art. 13 da Lei nº 10.973/2004 assegura expressamente aos criadores participação nos ganhos econômicos auferidos pela ICT.',
          },
          {
            key: 'C',
            text: 'A participação nos ganhos econômicos será de no mínimo 20% e no máximo 50%, incorporando-se definitivamente ao vencimento dos servidores para fins de aposentadoria.',
            explanation:
              'Incorreta. A faixa legal é de 5% (mínimo) a 1/3 (máximo), e tais valores não se incorporam aos vencimentos dos servidores.',
          },
          {
            key: 'D',
            text: 'O compartilhamento eventual do laboratório da UFMS com a empresa exige exclusivamente contrapartida financeira em espécie, sendo vedada contrapartida não financeira.',
            explanation:
              'Incorreta. A legislação admite expressamente contrapartida financeira OU não financeira para o compartilhamento/permissão de uso de laboratórios.',
          },
          {
            key: 'E',
            text: 'Se o licenciamento for outorgado com cláusula de exclusividade, deverá ser precedido de publicação de extrato da oferta tecnológica em sítio eletrônico oficial da ICT; aos criadores é assegurada participação mínima de 5% e máxima de 1/3 nos ganhos econômicos auferidos pela ICT.',
            explanation:
              'Correta! Como não houve desenvolvimento conjunto em parceria com a empresa, o licenciamento com exclusividade exige publicação de extrato da oferta tecnológica em sítio oficial da ICT (Decreto nº 9.283/2018). Além disso, os criadores fazem jus à participação de 5% a 1/3 nos ganhos econômicos (art. 13 da Lei nº 10.973/2004).',
          },
        ],
        correct_option: 'E',
        general_commentary:
          'Guarde a dupla regra do licenciamento: exclusivo (sem parceria prévia) = publica extrato de oferta tecnológica; não exclusivo = direto. E a participação do criador fica sempre entre 5% e 1/3 (sem incorporação salarial).',
        legal_or_normative_ref: 'Lei nº 10.973/2004, arts. 4º, 6º e 13; Decreto nº 9.283/2018',
        tags: ['Transferência de Tecnologia', 'Licenciamento', 'Criador', 'Ganhos Econômicos'],
      },
    ],
  },

  'leg-05': {
    itemId: 'leg-05',
    readingTimeMinutes: 10,
    keywords: [
      'Estatuto UFMS',
      'Resolução 93-COUN/2021',
      'COUN',
      'Órgãos Colegiados Superiores',
      'Reitor',
      'Ad Referendum',
      'Autonomia Universitária',
    ],
    theoryMarkdown: `# Estatuto da UFMS (Resolução nº 93-COUN/UFMS, de 28/05/2021)

O **Estatuto da UFMS**, aprovado pela **Resolução nº 93-COUN/UFMS, de 28 de maio de 2021** (com vigência a partir de **1º de julho de 2021**, revogando o Estatuto anterior da Res. nº 35/2011), é a norma jurídica básica de organização da **Fundação Universidade Federal de Mato Grosso do Sul (UFMS)**.

> **Dica de Estudo:** Consulte sempre o texto integral atualizado do normativo pelo **link oficial da UFMS exibido no cabeçalho** deste tópico para acompanhar eventuais alterações pontuais posteriores.

## 1. Natureza Jurídica e Autonomia

- **Natureza:** fundação pública federal, vinculada ao Ministério da Educação (MEC), com **sede e foro em Campo Grande/MS**.
- **Autonomia (art. 207, CF/1988):** goza de autonomia **didático-científica**, **administrativa** e de **gestão financeira e patrimonial**, obedecendo ao princípio da indissociabilidade entre ensino, pesquisa e extensão.

## 2. Administração Superior: Reitoria e Colegiados

A Administração Superior compreende a autoridade executiva máxima (**Reitor**) e os **seis Órgãos Colegiados Superiores**.

- **Reitor:** autoridade executiva máxima da UFMS, auxiliado pelo **Vice-Reitor** e pelos **Pró-Reitores**. Em caso de ausência ou impedimento **conjunto** do Reitor e do Vice-Reitor, a substituição recai sobre **Pró-Reitor integrante da Carreira do Magistério Superior**, indicado pelo Reitor. O Reitor detém competência de nomeação e exoneração *ad nutum* dos cargos de direção, **ressalvados os diretores das Unidades da Administração Setorial (UAS)** (que possuem mandato).

| Sigla | Órgão Colegiado Superior | Função / Foco Principal |
| :--- | :--- | :--- |
| **COUN** | Conselho Universitário | Órgão **máximo** deliberativo, normativo, consultivo e de recursos; presidido pelo Reitor (voto comum + voto de qualidade) |
| **CD** | Conselho Diretor | Planejamento, administração e gestão econômico-financeira e patrimonial |
| **COGRAD** | Conselho de Graduação | Deliberação/normatização referente ao ensino de graduação |
| **COPP** | Conselho de Pesquisa e Pós-Graduação | Deliberação/normatização referente à pesquisa e pós-graduação |
| **COEX** | Conselho de Extensão, Cultura e Esporte | Deliberação/normatização referente à extensão, cultura e esporte |
| **COPLAN** | Conselho de Planejamento e Orçamento | Deliberação/normatização referente ao planejamento e orçamento institucional |

## 3. Regras Comuns dos Colegiados Superiores

- **Decisões *ad referendum*:** em situações de **urgência e interesse da UFMS**, o presidente pode decidir *ad referendum* do colegiado. O ato **deve ser submetido à primeira sessão ordinária subsequente**; a **não ratificação implica nulidade** da decisão.
- **Poder de veto:** o presidente do colegiado possui poder de veto sobre deliberações aprovadas por **maioria simples**.
- **Publicidade oficial:** as resoluções são publicadas no **Boletim Oficial da UFMS** e, quando cabível, no **Diário Oficial da União (DOU)**.

> **Atenção de Prova (FAPEC):** Não confunda o papel do **COUN** (órgão máximo deliberativo, normativo, consultivo e de recursos) com o do **CD** (gestão econômico-financeira e patrimonial). E memorize: a não ratificação de decisão *ad referendum* na primeira sessão ordinária subsequente acarreta **nulidade**!`,
    review: {
      summaryBullets: [
        '**Base normativa:** Res. nº 93-COUN/UFMS, de 28/05/2021 (vigência em 1º/07/2021; revogou a Res. nº 35/2011).',
        '**Natureza da UFMS:** fundação pública federal vinculada ao MEC, sede e foro em Campo Grande/MS, com tríplice autonomia (art. 207, CF/88).',
        '**Reitor:** autoridade executiva máxima; na ausência conjunta com o Vice-Reitor, substitui Pró-Reitor da Carreira do Magistério Superior indicado pelo Reitor.',
        '**6 Colegiados Superiores:** COUN (órgão máximo), CD (econômico-financeiro/patrimonial), COGRAD, COPP, COEX e COPLAN.',
        '**Ad referendum e veto:** ato urgente vai à 1ª sessão ordinária subsequente (não ratificação = nulidade); presidente tem poder de veto sobre deliberações por maioria simples.',
      ],
      mindMapMarkdown: `- Estatuto da UFMS (Res. nº 93-COUN/2021)
  - Identidade Institucional
    - Fundação pública federal (vinculada ao MEC)
    - Sede e foro: Campo Grande/MS
    - Autonomia: didático-científica, administrativa, gestão financeira e patrimonial
  - Administração Superior
    - Executiva: Reitor (+ Vice-Reitor e Pró-Reitores)
      - Substituição conjunta: Pró-Reitor do Magistério Superior indicado pelo Reitor
      - Cargos de direção ad nutum (ressalvados diretores de UAS)
    - 6 Órgãos Colegiados Superiores
      - COUN (máximo; Reitor com voto comum + voto de qualidade)
      - CD (administração e gestão econômico-financeira e patrimonial)
      - COGRAD (graduação)
      - COPP (pesquisa e pós-graduação)
      - COEX (extensão, cultura e esporte)
      - COPLAN (planejamento e orçamento)
  - Regras Comuns dos Colegiados
    - Ad referendum (urgência + interesse) → 1ª sessão ordinária subsequente → não ratificação = nulidade
    - Veto do presidente: deliberações por maioria simples
    - Publicidade: Boletim Oficial da UFMS (+ DOU quando cabível)`,
      examTraps: [
        'Trocar a natureza jurídica da UFMS: ela é FUNDAÇÃO pública federal (e não autarquia simples ou empresa pública), com sede e foro em Campo Grande/MS.',
        'Afirmar que o Reitor só tem voto de qualidade no COUN: ele possui voto comum E voto de qualidade (desempate).',
        'Dizer que o Reitor pode exonerar ad nutum os diretores das UAS: o Estatuto ressalva expressamente os diretores de UAS dessa livre exoneração.',
        'Indicar que, na falta simultânea do Reitor e do Vice-Reitor, qualquer Pró-Reitor (inclusive técnico-administrativo) os substitui: o substituto indicado deve integrar a Carreira do Magistério Superior.',
      ],
      checklist: [
        {
          id: 'leg-05-c1',
          label: 'Sei identificar a Resolução nº 93-COUN/2021, sua data de vigência (1º/07/2021) e a natureza jurídica da UFMS.',
        },
        {
          id: 'leg-05-c2',
          label: 'Memorizei as siglas e competências centrais dos 6 Órgãos Colegiados Superiores (COUN, CD, COGRAD, COPP, COEX e COPLAN).',
        },
        {
          id: 'leg-05-c3',
          label: 'Domino a regra de substituição conjunta do Reitor e do Vice-Reitor e a exceção à exoneração ad nutum.',
        },
        {
          id: 'leg-05-c4',
          label: 'Sei como funcionam a decisão ad referendum (prazo de submissão e efeito da não ratificação) e o poder de veto.',
        },
      ],
      flashcards: [
        {
          id: 'leg-05-f1',
          front: 'Quais são os 6 Órgãos Colegiados Superiores previstos no Estatuto da UFMS (Res. nº 93-COUN/2021)?',
          back: 'COUN (Universitário), CD (Diretor), COGRAD (Graduação), COPP (Pesquisa e Pós-Graduação), COEX (Extensão, Cultura e Esporte) e COPLAN (Planejamento e Orçamento).',
        },
        {
          id: 'leg-05-f2',
          front: 'Quem substitui o Reitor na ausência ou impedimento conjunto dele e do Vice-Reitor?',
          back: 'Um Pró-Reitor integrante da Carreira do Magistério Superior, indicado pelo Reitor.',
        },
        {
          id: 'leg-05-f3',
          front: 'O que acontece se uma decisão ad referendum não for ratificada pelo colegiado na primeira sessão ordinária subsequente?',
          back: 'A não ratificação implica a NULIDADE da decisão.',
        },
        {
          id: 'leg-05-f4',
          front: 'Sobre quais deliberações recai o poder de veto do presidente nos colegiados superiores da UFMS?',
          back: 'Sobre as deliberações aprovadas por maioria simples.',
        },
      ],
    },
    questions: [
      {
        id: 'leg-05-q1',
        difficulty: 'easy',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'De acordo com o Estatuto da UFMS (Resolução nº 93-COUN/UFMS, de 28 de maio de 2021), qual é o órgão colegiado superior máximo deliberativo, normativo, consultivo e de recursos da Universidade?',
        options: [
          {
            key: 'A',
            text: 'Conselho Diretor (CD).',
            explanation:
              'Incorreta. O CD é o colegiado superior voltado ao planejamento, administração e gestão econômico-financeira e patrimonial, não o órgão máximo geral.',
          },
          {
            key: 'B',
            text: 'Conselho de Planejamento e Orçamento (COPLAN).',
            explanation:
              'Incorreta. O COPLAN trata especificamente das matérias de planejamento e orçamento.',
          },
          {
            key: 'C',
            text: 'Conselho de Graduação (COGRAD).',
            explanation:
              'Incorreta. O COGRAD possui competência específica voltada ao ensino de graduação.',
          },
          {
            key: 'D',
            text: 'Conselho de Pesquisa e Pós-Graduação (COPP).',
            explanation:
              'Incorreta. O COPP atua nas áreas de pesquisa e pós-graduação.',
          },
          {
            key: 'E',
            text: 'Conselho Universitário (COUN).',
            explanation:
              'Correta! O COUN é o órgão máximo deliberativo, normativo, consultivo e de recursos da UFMS, presidido pelo Reitor (com voto comum e voto de qualidade).',
          },
        ],
        correct_option: 'E',
        general_commentary:
          'Hierarquia clara: COUN é o órgão colegiado máximo da UFMS (inclusive aprova o Estatuto, o Regimento Geral e o Código de Conduta Ética).',
        legal_or_normative_ref: 'Resolução nº 93-COUN/UFMS, de 28/05/2021 (Estatuto da UFMS)',
        tags: ['Estatuto UFMS', 'COUN', 'Órgãos Colegiados', 'Res. 93/2021'],
      },
      {
        id: 'leg-05-q2',
        difficulty: 'medium',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Durante uma viagem institucional simultânea do Reitor e do Vice-Reitor da UFMS, surgiu a necessidade de designar substituto para responder pela Reitoria e, adicionalmente, questionou-se a natureza do cargo de direção de uma Unidade da Administração Setorial (UAS). Conforme a Resolução nº 93-COUN/UFMS, de 28/05/2021, assinale a alternativa correta.',
        options: [
          {
            key: 'A',
            text: 'Na ausência conjunta do Reitor e do Vice-Reitor, a substituição recai obrigatoriamente sobre o servidor técnico-administrativo mais antigo da instituição.',
            explanation:
              'Incorreta. A substituição conjunta recai sobre Pró-Reitor integrante da Carreira do Magistério Superior indicado pelo Reitor.',
          },
          {
            key: 'B',
            text: 'A substituição conjunta caberá a Pró-Reitor integrante da Carreira do Magistério Superior indicado pelo Reitor; ademais, os diretores de UAS são ressalvados da regra geral de exoneração ad nutum aplicável aos demais cargos de direção.',
            explanation:
              'Correta! Reproduz fielmente as regras estatutárias da Administração Superior da UFMS: substituição conjunta por Pró-Reitor docente indicado pelo Reitor e ressalva dos diretores de UAS quanto à livre nomeação/exoneração (ad nutum).',
          },
          {
            key: 'C',
            text: 'O Reitor pode exonerar livremente (ad nutum) qualquer diretor de UAS a qualquer momento, sem necessidade de ressalva normativa.',
            explanation:
              'Incorreta. O Estatuto ressalva expressamente os diretores de UAS da regra de nomeação e exoneração ad nutum.',
          },
          {
            key: 'D',
            text: 'A UFMS tem natureza jurídica de autarquia estadual vinculada ao Governo de Mato Grosso do Sul, com foro em Dourados/MS.',
            explanation:
              'Incorreta. A UFMS é fundação pública federal, vinculada ao MEC, com sede e foro em Campo Grande/MS.',
          },
          {
            key: 'E',
            text: 'O Reitor, ao presidir o COUN, possui apenas o voto de qualidade em caso de empate, sendo-lhe vedado o voto comum.',
            explanation:
              'Incorreta. Na presidência do COUN, o Reitor dispõe tanto do voto comum quanto do voto de qualidade (desempate).',
          },
        ],
        correct_option: 'B',
        general_commentary:
          'Atenção aos detalhes sobre a Reitoria no Estatuto: (1) substituição conjunta = Pró-Reitor do Magistério Superior indicado pelo Reitor; (2) exoneração ad nutum ressalva diretores de UAS; (3) Reitor no COUN tem voto comum + voto de qualidade.',
        legal_or_normative_ref: 'Resolução nº 93-COUN/UFMS, de 28/05/2021 (Estatuto da UFMS)',
        tags: ['Reitoria', 'Substituição', 'Estatuto UFMS', 'UAS'],
      },
      {
        id: 'leg-05-q3',
        difficulty: 'hard',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Diante de situação de urgência e relevante interesse da UFMS relativa à aprovação de um convênio estratégico de infraestrutura digital, o presidente de um Órgão Colegiado Superior proferiu decisão ad referendum. Em sessão posterior, analisou-se também a possibilidade de veto presidencial a outra deliberação do colegiado. Segundo o Estatuto da UFMS (Resolução nº 93-COUN/UFMS, de 28/05/2021), é correto afirmar que:',
        options: [
          {
            key: 'A',
            text: 'A decisão ad referendum pode ser submetida em qualquer sessão ordinária do mesmo ano civil, e sua não ratificação gera apenas revogação com efeitos futuros.',
            explanation:
              'Incorreta. Deve ser submetida à PRIMEIRA sessão ordinária subsequente, e a não ratificação implica NULIDADE da decisão.',
          },
          {
            key: 'B',
            text: 'O Estatuto veda decisões ad referendum nos colegiados superiores, exigindo sempre convocação de sessão extraordinária presencial.',
            explanation:
              'Incorreta. O Estatuto admite expressamente decisões ad referendum em situações de urgência e interesse da UFMS.',
          },
          {
            key: 'C',
            text: 'As resoluções dos colegiados superiores produzem efeitos independentemente de divulgação no Boletim Oficial da UFMS.',
            explanation:
              'Incorreta. O princípio da publicidade exige divulgação das resoluções no Boletim Oficial da UFMS (e no DOU quando cabível).',
          },
          {
            key: 'D',
            text: 'A decisão ad referendum deve ser submetida à primeira sessão ordinária subsequente, implicando nulidade a sua não ratificação; quanto ao veto, o presidente pode exercê-lo sobre deliberações aprovadas por maioria simples.',
            explanation:
              'Correta! Reúne exatamente as duas regras comuns dos colegiados superiores previstas na Res. nº 93-COUN/UFMS: submissão da decisão ad referendum à 1ª sessão ordinária subsequente (sob pena de nulidade se não ratificada) e poder de veto do presidente sobre deliberações tomadas por maioria simples.',
          },
          {
            key: 'E',
            text: 'O poder de veto do presidente incide exclusivamente sobre deliberações unânimes do Conselho Diretor (CD), não existindo no COUN.',
            explanation:
              'Incorreta. O poder de veto integra as regras comuns dos colegiados superiores e recai sobre deliberações aprovadas por maioria simples.',
          },
        ],
        correct_option: 'D',
        general_commentary:
          'Guarde a dupla regra de funcionamento dos colegiados superiores: ad referendum → 1ª sessão ordinária subsequente (não ratificou = NULIDADE); veto do presidente → deliberações por MAIORIA SIMPLES.',
        legal_or_normative_ref: 'Resolução nº 93-COUN/UFMS, de 28/05/2021 (Estatuto da UFMS)',
        tags: ['Ad Referendum', 'Poder de Veto', 'Publicidade', 'Estatuto UFMS'],
      },
    ],
  },

  'leg-06': {
    itemId: 'leg-06',
    readingTimeMinutes: 9,
    keywords: [
      'Regimento Geral UFMS',
      'Resolução 137-COUN/2021',
      'UAS',
      'Diretor de UAS',
      'Mandato e Recondução',
      'Quórum de Instalação',
      'Maioria Absoluta vs. Simples',
    ],
    theoryMarkdown: `# Regimento Geral da UFMS (Resolução nº 137-COUN/UFMS, de 29/10/2021)

O **Regimento Geral da UFMS**, aprovado pela **Resolução nº 137-COUN/UFMS, de 29 de outubro de 2021**, regulamenta a organização, a estrutura administrativa e o funcionamento geral da Universidade, servindo de base para os regimentos internos dos órgãos e colegiados. Ele foi editado em alinhamento ao Estatuto (Res. nº 93-COUN/2021) e ao Decreto federal nº 10.139/2019 (revisão e consolidação de atos normativos), revogando normas regimentais antigas (como a Res. nº 78/2011).

> **Dica de Estudo:** Acesse o texto completo e eventuais atualizações pelo **link oficial da UFMS exibido no cabeçalho** deste tópico para revisão literal antes da prova.

## 1. Unidades da Administração Setorial (UAS)

As **Unidades da Administração Setorial (UAS)** — compreendendo **faculdades, institutos, escolas e câmpus** — são as unidades executoras das atividades de **ensino, pesquisa, extensão, empreendedorismo, inovação e sustentabilidade**.

Cada UAS possui **dois níveis de gestão**:

| Nível de Gestão | Órgão | Natureza da Atuação |
| :--- | :--- | :--- |
| **Colegiado** | **Conselho da UAS** | Órgão **deliberativo, normativo e consultivo** |
| **Executivo** | **Diretoria** | Órgão **executivo** |

## 2. Regras para Diretor de UAS

A FAPEC cobra com recorrência os requisitos, o mandato e a limitação de recondução dos dirigentes setoriais:

- **Requisito funcional:** deve ser **docente integrante da Carreira do Magistério Superior** da UFMS.
- **Duração do mandato:** **4 anos**, contados a partir da **publicação da nomeação no Diário Oficial da União (DOU)**.
- **Recondução:** permitida **uma única recondução** para o mesmo cargo.
- **Impedimento após o 2º mandato consecutivo:** o diretor reeleito para o segundo mandato consecutivo fica **impedido de concorrer ao mandato subsequente em qualquer outra UAS** da Universidade (evitando perpetuação por "migração" entre unidades).

## 3. Quórum de Instalação e Deliberação nos Colegiados

A distinção entre **instalar** a sessão e **deliberar** (aprovar matéria) é um clássico em provas de universidades federais:

- **Quórum de instalação:** a sessão só pode ser instalada com a presença da **maioria absoluta** dos membros (mais da metade do total de membros do colegiado).
- **Quórum de deliberação (regra geral):** decisões são tomadas por **maioria simples** dos membros presentes (mais votos a favor do que contra entre os presentes).
- **Exceções (quórum qualificado/especial):** matérias expressamente indicadas no Estatuto ou no Regimento Geral exigem quórum especial/qualificado — por exemplo, **alteração estatutária ou regimental**.
- **Ajuste de quórum:** o cômputo do quórum sofre ajuste nas hipóteses de **impedimento, suspeição ou vacância** de membros, garantindo que cadeiras vagas ou membros legalmente impedidos não inviabilizem o funcionamento do colegiado.

> **Atenção de Prova (FAPEC):** Não inverta os quóruns! **Instalação = maioria absoluta** dos membros; **Deliberação (regra) = maioria simples** dos presentes. E lembre-se: o diretor de UAS no 2º mandato consecutivo não pode "trocar" de unidade para concorrer ao mandato imediatamente seguinte — o impedimento vale para **qualquer outra UAS**!`,
    review: {
      summaryBullets: [
        '**Base normativa:** Res. nº 137-COUN/UFMS, de 29/10/2021 (alinhada ao Estatuto Res. 93/2021 e ao Dec. nº 10.139/2019; revogou Res. 78/2011).',
        '**UAS:** faculdades, institutos, escolas e câmpus; executam ensino, pesquisa, extensão, empreendedorismo, inovação e sustentabilidade.',
        '**2 níveis de gestão da UAS:** Conselho da UAS (deliberativo, normativo e consultivo) e Diretoria (executivo).',
        '**Diretor de UAS:** docente do Magistério Superior da UFMS; mandato de 4 anos da publicação no DOU; 1 recondução; após 2º mandato seguido, impedido de concorrer em qualquer outra UAS.',
        '**Quórum nos colegiados:** instalação com maioria absoluta; deliberação por maioria simples dos presentes (salvo quórum qualificado); ajuste por impedimento, suspeição ou vacância.',
      ],
      mindMapMarkdown: `- Regimento Geral da UFMS (Res. nº 137-COUN/2021)
  - Função e Alinhamento
    - Regulamenta organização, estrutura e funcionamento geral
    - Base para regimentos internos de órgãos e colegiados
    - Alinhado à Res. 93-COUN/2021 e ao Dec. 10.139/2019
  - Unidades da Administração Setorial (UAS)
    - Tipos: faculdades, institutos, escolas e câmpus
    - 2 níveis: Conselho da UAS (delib./norm./consult.) + Diretoria (executivo)
    - Diretor de UAS
      - Docente do Magistério Superior da UFMS
      - Mandato: 4 anos (a partir da publicação no DOU)
      - Recondução: 1 única vez para o mesmo cargo
      - Após 2º mandato consecutivo: impedido em QUALQUER outra UAS
  - Quórum dos Colegiados
    - Instalação: maioria absoluta dos membros
    - Deliberação: maioria simples dos presentes (regra)
    - Exceções: quórum qualificado/especial (ex.: alteração estatutária/regimental)
    - Ajuste: impedimento, suspeição ou vacância`,
      examTraps: [
        'Inverter instalação e deliberação: instalação exige MAIORIA ABSOLUTA (total de membros); deliberação comum exige MAIORIA SIMPLES (presentes).',
        'Achar que o diretor de UAS pode concorrer em outro câmpus/faculdade logo após o 2º mandato consecutivo: o Regimento proíbe concorrer em QUALQUER outra UAS no mandato subsequente.',
        'Trocar o termo inicial do mandato do diretor de UAS: conta-se da publicação da nomeação no DOU (não da data da eleição/consulta à comunidade).',
        'Dizer que servidor técnico-administrativo pode ser Diretor de UAS: o cargo é privativo de docente da Carreira do Magistério Superior da UFMS.',
      ],
      checklist: [
        {
          id: 'leg-06-c1',
          label: 'Sei o papel do Regimento Geral (Res. 137/2021) em relação ao Estatuto (Res. 93/2021) e aos regimentos internos.',
        },
        {
          id: 'leg-06-c2',
          label: 'Conheço os tipos de UAS e seus dois níveis de gestão (Conselho da UAS e Diretoria).',
        },
        {
          id: 'leg-06-c3',
          label: 'Memorizei os requisitos, o mandato (4 anos do DOU), a recondução única e o impedimento pós-2º mandato do Diretor de UAS.',
        },
        {
          id: 'leg-06-c4',
          label: 'Sei diferenciar quórum de instalação, quórum de deliberação e as 3 causas de ajuste de quórum.',
        },
      ],
      flashcards: [
        {
          id: 'leg-06-f1',
          front: 'Quais são os dois níveis de gestão de uma Unidade da Administração Setorial (UAS) da UFMS?',
          back: 'Conselho da UAS (nível deliberativo, normativo e consultivo) e Diretoria (nível executivo).',
        },
        {
          id: 'leg-06-f2',
          front: 'Qual o mandato do Diretor de UAS, a partir de quando se conta e quantas reconduções são permitidas?',
          back: 'Mandato de 4 anos, contado a partir da publicação da nomeação no DOU, permitida uma única recondução para o mesmo cargo.',
        },
        {
          id: 'leg-06-f3',
          front: 'Um Diretor de Faculdade reeleito para o 2º mandato consecutivo pode candidatar-se ao mandato seguinte na Diretoria de um Instituto da UFMS?',
          back: 'Não. Reeleito para o 2º mandato consecutivo, fica impedido de concorrer ao mandato subsequente em qualquer outra UAS.',
        },
        {
          id: 'leg-06-f4',
          front: 'Em quais situações ocorre o ajuste de quórum nos colegiados da UFMS?',
          back: 'Em casos de impedimento, suspeição ou vacância de membros.',
        },
      ],
    },
    questions: [
      {
        id: 'leg-06-q1',
        difficulty: 'easy',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'De acordo com o Regimento Geral da UFMS (Resolução nº 137-COUN/UFMS, de 29 de outubro de 2021), as Unidades da Administração Setorial (UAS), como faculdades, institutos, escolas e câmpus, estruturam-se em dois níveis de gestão, que são:',
        options: [
          {
            key: 'A',
            text: 'Conselho Universitário e Reitoria.',
            explanation:
              'Incorreta. COUN e Reitoria pertencem à Administração Superior da UFMS, e não ao nível setorial das UAS.',
          },
          {
            key: 'B',
            text: 'Assembleia Geral de Discentes e Pró-Reitoria de Graduação.',
            explanation:
              'Incorreta. A Pró-Reitoria integra a Administração Superior, e os dois níveis da UAS são Conselho da UAS e Diretoria.',
          },
          {
            key: 'C',
            text: 'Conselho da UAS (deliberativo, normativo e consultivo) e Diretoria (executivo).',
            explanation:
              'Correta! Conforme o Regimento Geral da UFMS, cada UAS possui exatamente dois níveis de gestão: o Conselho da UAS (deliberativo, normativo e consultivo) e a Diretoria (executivo).',
          },
          {
            key: 'D',
            text: 'Comissão de Ética Setorial e Superintendência de Tecnologia da Informação.',
            explanation:
              'Incorreta. Não correspondem aos dois níveis de gestão das UAS previstos no Regimento Geral.',
          },
          {
            key: 'E',
            text: 'Conselho Diretor (executivo) e Câmara de Mediação (normativo).',
            explanation:
              'Incorreta. O Conselho Diretor (CD) é órgão colegiado superior, e a Câmara de Mediação não é nível de gestão da UAS.',
          },
        ],
        correct_option: 'C',
        general_commentary:
          'Assim como a Administração Superior se divide em Colegiados Superiores + Reitoria, cada UAS replica essa lógica com Conselho da UAS (colegiado) + Diretoria (executivo).',
        legal_or_normative_ref: 'Resolução nº 137-COUN/UFMS, de 29/10/2021 (Regimento Geral da UFMS)',
        tags: ['Regimento Geral UFMS', 'UAS', 'Gestão Setorial', 'Res. 137/2021'],
      },
      {
        id: 'leg-06-q2',
        difficulty: 'medium',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'O Prof. Dr. Henrique, docente da Carreira do Magistério Superior da UFMS, cumpriu mandato de 4 anos como Diretor da Faculdade de Computação e foi reconduzido para um segundo mandato consecutivo no mesmo cargo. Ao término desse segundo mandato, pretende concorrer à Diretoria de um Câmpus da UFMS para o período imediatamente subsequente. À luz do Regimento Geral da UFMS (Resolução nº 137-COUN/UFMS/2021), assinale a alternativa correta.',
        options: [
          {
            key: 'A',
            text: 'Henrique poderá concorrer normalmente, pois a vedação aplica-se apenas à própria Faculdade de Computação.',
            explanation:
              'Incorreta. O impedimento após o 2º mandato consecutivo estende-se a qualquer outra UAS da UFMS.',
          },
          {
            key: 'B',
            text: 'Henrique não poderia sequer ter sido reconduzido uma vez, pois o Regimento proíbe qualquer recondução de Diretor de UAS.',
            explanation:
              'Incorreta. O Regimento Geral permite uma única recondução para o mesmo cargo.',
          },
          {
            key: 'C',
            text: 'O mandato de Diretor de UAS é de 3 anos, contado da data da consulta prévia à comunidade acadêmica.',
            explanation:
              'Incorreta. O mandato é de 4 anos, contado a partir da publicação da nomeação no Diário Oficial da União (DOU).',
          },
          {
            key: 'D',
            text: 'Henrique está impedido de concorrer ao mandato subsequente na Diretoria do Câmpus, pois o diretor reeleito para o 2º mandato consecutivo não pode concorrer em qualquer outra UAS no período seguinte.',
            explanation:
              'Correta! A Res. nº 137-COUN/2021 estabelece que o Diretor de UAS (docente do Magistério Superior) tem mandato de 4 anos a partir da publicação no DOU, permitida uma única recondução, ficando impedido, se reeleito para o 2º mandato consecutivo, de concorrer ao mandato subsequente em qualquer outra UAS.',
          },
          {
            key: 'E',
            text: 'Caso não haja docentes interessados, um servidor técnico-administrativo de nível superior poderá assumir como Diretor eleito da UAS.',
            explanation:
              'Incorreta. O cargo de Diretor de UAS deve ser ocupado por docente da Carreira do Magistério Superior da UFMS.',
          },
        ],
        correct_option: 'D',
        general_commentary:
          'Guarde a regra completa do Diretor de UAS: Docente do Magistério Superior + 4 anos (da publicação no DOU) + 1 recondução + impedimento em QUALQUER outra UAS após o 2º mandato consecutivo.',
        legal_or_normative_ref: 'Resolução nº 137-COUN/UFMS, de 29/10/2021 (Regimento Geral da UFMS)',
        tags: ['Diretor de UAS', 'Mandato', 'Recondução', 'Regimento Geral UFMS'],
      },
      {
        id: 'leg-06-q3',
        difficulty: 'hard',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Um colegiado da UFMS possui previsão regimental de 16 cadeiras. Na data da sessão ordinária, 2 cadeiras encontram-se vagas (vacância) e 2 membros efetivos declararam-se impedidos em relação a um item específico da pauta ordinária (não sujeito a quórum qualificado). Considerando as regras de quórum do Regimento Geral da UFMS (Resolução nº 137-COUN/UFMS/2021), assinale a alternativa correta.',
        options: [
          {
            key: 'A',
            text: 'A instalação exige maioria absoluta dos membros e a deliberação ordinária ocorre por maioria simples dos presentes, sendo cabível o ajuste de quórum em razão de impedimento, suspeição ou vacância.',
            explanation:
              'Correta! Segundo a Res. nº 137-COUN/2021, as sessões instalam-se apenas com maioria absoluta dos membros, deliberam em regra por maioria simples dos presentes (ressalvados casos de quórum qualificado/especial, como alteração estatutária/regimental), e o quórum é ajustado em caso de impedimento, suspeição ou vacância.',
          },
          {
            key: 'B',
            text: 'A instalação ocorre com maioria simples em primeira chamada e com qualquer número em segunda chamada, vedado qualquer ajuste de quórum por vacância.',
            explanation:
              'Incorreta. A instalação exige maioria absoluta dos membros, e há previsão expressa de ajuste de quórum em caso de vacância, impedimento ou suspeição.',
          },
          {
            key: 'C',
            text: 'Tanto a instalação quanto toda e qualquer deliberação — inclusive matérias rotineiras — exigem maioria absoluta dos membros.',
            explanation:
              'Incorreta. A regra geral de deliberação é a maioria simples dos presentes, salvo quando o Estatuto ou o Regimento Geral exigir quórum qualificado/especial.',
          },
          {
            key: 'D',
            text: 'O ajuste de quórum aplica-se exclusivamente à suspeição, não alcançando casos de impedimento nem de vacância.',
            explanation:
              'Incorreta. O ajuste de quórum abrange as três situações: impedimento, suspeição e vacância.',
          },
          {
            key: 'E',
            text: 'Propostas de alteração estatutária ou regimental são aprovadas por maioria simples dos membros presentes, sem previsão de quórum qualificado.',
            explanation:
              'Incorreta. O Regimento Geral ressalva expressamente os casos de quórum qualificado/especial, tais como alteração estatutária ou regimental.',
          },
        ],
        correct_option: 'A',
        general_commentary:
          'No exemplo numérico: com 2 vacâncias, a base de membros ativos passa de 16 para 14 (maioria absoluta = 8); no item com 2 impedidos, ajusta-se para 12. Regra central: instala = maioria absoluta; delibera = maioria simples (salvo quórum especial).',
        legal_or_normative_ref: 'Resolução nº 137-COUN/UFMS, de 29/10/2021 (Regimento Geral da UFMS)',
        tags: ['Quórum', 'Maioria Absoluta', 'Maioria Simples', 'Colegiados UFMS'],
      },
    ],
  },

  'leg-07': {
    itemId: 'leg-07',
    readingTimeMinutes: 11,
    keywords: [
      'Resolução 496-COUN/2026',
      'Código de Ética UFMS',
      'Conceito Amplo de Servidor',
      'Comissão de Ética',
      'Censura Ética',
      'ACPP',
      'Conflito de Interesses',
    ],
    theoryMarkdown: `# Código de Conduta Ética dos Servidores da UFMS (Resolução nº 496-COUN/UFMS, de 1º/04/2026)

Aprovado pela **Resolução nº 496-COUN/UFMS, de 1º de abril de 2026**, este Código foi incluído no Edital UFMS 2026 por **retificação** (substituindo a referência anterior à Res. nº 426) e revogou a norma ética de 2021 (Res. nº 123/2021). Ele integra o **pacote de normas de integridade da UFMS de 2026**:

- **Res. 494-COUN/UFMS:** Regimento Interno da Comissão de Ética;
- **Res. 495-COUN/UFMS:** Câmara de Mediação de Conflitos;
- **Res. 496-COUN/UFMS:** **Código de Conduta Ética dos Servidores** *(foco deste tópico)*;
- **Res. 497-COUN/UFMS:** Conduta Estudantil;
- **Res. 498-COUN/UFMS:** Processos correcionais.

> **Dica de Estudo:** Por se tratar de norma recentíssima (abril/2026) inserida via retificação do edital, leia o texto integral pelo **link oficial da UFMS exibido no cabeçalho** deste tópico — é aposta fortíssima para a prova!

## 1. Abrangência e Objetivos

- **Conceito amplo de servidor para fins éticos:** não se restringe a servidores efetivos ou comissionados; alcança **todo aquele que, por força de lei, contrato ou qualquer ato jurídico, preste serviços à UFMS** de natureza **permanente, temporária, excepcional ou eventual**, **com ou sem remuneração** (incluindo **estagiários, terceirizados e prestadores**, no que couber).
- **Objetivos:** explicitar condutas esperadas; orientar diante de dilemas e conflitos éticos; **proteger agentes públicos** contra exposições ou acusações indevidas; e fortalecer a integridade e a transparência institucional.

## 2. Princípios, Valores, Deveres e Vedações

Além dos princípios constitucionais (**LIMPE**), o Código consagra valores como **respeito ao cidadão, integridade, profissionalismo, transparência, lealdade institucional e responsabilidade funcional**.

| Categoria | Principais Comandos do Código |
| :--- | :--- |
| **Deveres** | Desempenho com rapidez, perfeição e rendimento voltado ao interesse público; urbanidade, respeito e cortesia; facilitar fiscalização e controle social; zelar pelo uso correto e econômico do patrimônio público e **recursos de TI**; observar políticas de prevenção e combate a assédios e discriminação |
| **Vedações** | Uso do cargo, função ou influência para obter vantagens ou privilégios; preconceito ou discriminação; **assédio moral ou sexual** e violência física/psicológica; uso indevido de bens e **sistemas de TI** para fins particulares incompatíveis; **nepotismo** e **conflito de interesses** (Lei nº 12.813/2013) |

## 3. Comissão de Ética, Penalidade Ética e ACPP

A **Comissão de Ética da UFMS** atua em duas frentes complementares:
1. **Preventiva, consultiva e educativa:** orientação, capacitação e solução de dúvidas éticas;
2. **Apuratória:** recebimento de denúncias, investigação preliminar e instauração/condução de processo ético.

- **Penalidade ética (Sistema de Gestão da Ética — Dec. nº 1.171/1994):** a sanção aplicável pela Comissão de Ética é exclusivamente a **Censura Ética**, com registro no assentamento funcional. **NÃO** aplica advertência, suspensão ou demissão (que são sanções disciplinares da Lei nº 8.112/1990).
- **ACPP (Acordo de Conduta Pessoal e Profissional):** cabível para infrações de **menor potencial ofensivo**, visando à adequação consensual de conduta e à prevenção de reincidência.

> **Atenção de Prova (FAPEC):** Pegadinha clássica e infalível: a banca afirma que a Comissão de Ética da UFMS pode aplicar *suspensão* ou *demissão* (errado: apenas **censura ética**!) ou restringe o Código a *servidores efetivos remunerados* (errado: abrange até colaboradores eventuais e **sem remuneração**!).`,
    review: {
      summaryBullets: [
        '**Atualização do Edital:** Res. nº 496-COUN/UFMS, de 1º/04/2026 (substituiu a Res. 426 por retificação; revogou a Res. nº 123/2021).',
        '**Pacote de integridade 2026:** Res. 494 (Comissão de Ética), 495 (Mediação), 496 (Conduta dos Servidores), 497 (Estudantil) e 498 (Correcional).',
        '**Conceito amplo de servidor:** abrange vínculos permanentes, temporários, excepcionais ou eventuais, com ou sem remuneração (inclui estagiários e terceirizados no que couber).',
        '**Deveres e vedações em TI:** uso econômico e correto dos recursos/sistemas de TI; vedação ao uso particular incompatível, assédios, discriminação, nepotismo e conflito de interesses (Lei 12.813/2013).',
        '**Sanção e solução consensual:** penalidade ética = Censura Ética (com registro funcional; não é demissão/suspensão); infrações de menor potencial ofensivo admitem ACPP.',
      ],
      mindMapMarkdown: `- Código de Conduta Ética UFMS (Res. nº 496-COUN/2026)
  - Contexto Normativo (1º/04/2026)
    - Inserida por retificação (substituiu Res. 426)
    - Revogou Res. nº 123/2021
    - Pacote: 494 (Comissão) | 495 (Mediação) | 496 (Servidores) | 497 (Estudantil) | 498 (Correcional)
  - Abrangência (Conceito Amplo)
    - Lei, contrato ou qualquer ato jurídico
    - Permanente, temporário, excepcional ou eventual
    - COM ou SEM remuneração (estagiários, terceirizados, prestadores)
  - Conduta
    - Princípios (LIMPE) + valores (integridade, urbanidade, transparência, lealdade)
    - Deveres: rapidez/perfeição/rendimento, controle social, zelo por bens e TI
    - Vedações: vantagens/privilégios, assédio moral/sexual, discriminação, nepotismo, conflito de interesses, uso indevido de TI
  - Comissão de Ética e Consequências
    - Papel: preventivo/consultivo/educativo + apuratório
    - Penalidade única: Censura Ética (registro no assentamento)
    - ACPP: infrações de menor potencial ofensivo`,
      examTraps: [
        'Restringir a aplicação do Código a servidores estatutários efetivos e remunerados: o conceito ético de servidor abrange vínculos eventuais, temporários e SEM remuneração.',
        'Atribuir à Comissão de Ética competência para aplicar advertência escrita, suspensão ou demissão: essas sanções são do regime disciplinar (Lei 8.112); a sanção ética é a CENSURA ÉTICA.',
        'Ignorar o papel preventivo e de proteção: o Código também protege os agentes públicos contra exposições ou acusações indevidas, não sendo apenas punitivo.',
        'Confundir a Resolução 496 (Servidores) com a 497 (Conduta Estudantil) ou a 494 (Regimento Interno da Comissão de Ética).',
      ],
      checklist: [
        {
          id: 'leg-07-c1',
          label: 'Sei identificar a Res. nº 496-COUN/UFMS (1º/04/2026) e diferenciá-la das demais resoluções do pacote de integridade (494, 495, 497 e 498).',
        },
        {
          id: 'leg-07-c2',
          label: 'Domino o conceito amplo de servidor público para fins éticos (incluindo sem remuneração, estagiários e terceirizados).',
        },
        {
          id: 'leg-07-c3',
          label: 'Sei apontar os principais deveres e vedações, especialmente ligados ao uso de sistemas de TI, assédio e conflito de interesses.',
        },
        {
          id: 'leg-07-c4',
          label: 'Diferencio Censura Ética e ACPP das penalidades disciplinares da Lei nº 8.112/1990.',
        },
      ],
      flashcards: [
        {
          id: 'leg-07-f1',
          front: 'Um voluntário sem remuneração ou um estagiário da UFMS está sujeito ao Código de Conduta Ética (Res. nº 496-COUN/2026)?',
          back: 'Sim (no que couber). Para fins éticos, o conceito de servidor abrange todo aquele que preste serviço permanente, temporário, excepcional ou eventual, com ou sem remuneração.',
        },
        {
          id: 'leg-07-f2',
          front: 'Qual penalidade ética pode ser aplicada pela Comissão de Ética no Sistema de Gestão da Ética do Executivo Federal?',
          back: 'Apenas a Censura Ética, com registro no assentamento funcional. A Comissão de Ética não aplica suspensão nem demissão.',
        },
        {
          id: 'leg-07-f3',
          front: 'O que é o ACPP e quando ele é cabível?',
          back: 'Acordo de Conduta Pessoal e Profissional — instrumento consensual cabível para infrações éticas de menor potencial ofensivo.',
        },
        {
          id: 'leg-07-f4',
          front: 'Quais são os 4 objetivos principais do Código de Conduta Ética dos Servidores da UFMS?',
          back: 'Explicitar condutas esperadas; orientar em dilemas/conflitos éticos; proteger agentes públicos contra exposições/acusações indevidas; fortalecer integridade e transparência institucional.',
        },
      ],
    },
    questions: [
      {
        id: 'leg-07-q1',
        difficulty: 'easy',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'No que se refere à abrangência do Código de Conduta Ética dos Servidores da Fundação UFMS (Resolução nº 496-COUN/UFMS, de 1º/04/2026), assinale a alternativa correta.',
        options: [
          {
            key: 'A',
            text: 'Aplica-se exclusivamente aos servidores técnico-administrativos e docentes efetivos já aprovados no estágio probatório.',
            explanation:
              'Incorreta. Não há restrição a efetivos nem exigência de término de estágio probatório.',
          },
          {
            key: 'B',
            text: 'Alcança apenas ocupantes de cargos efetivos ou em comissão que recebam remuneração direta pelos cofres da UFMS.',
            explanation:
              'Incorreta. A norma ética abrange expressamente quem presta serviços com OU sem remuneração.',
          },
          {
            key: 'C',
            text: 'Exclui estagiários e trabalhadores terceirizados, por não possuírem vínculo estatutário regido pela Lei nº 8.112/1990.',
            explanation:
              'Incorreta. O conceito ético de servidor é amplo e abrange, no que couber, estagiários, terceirizados e prestadores de serviços.',
          },
          {
            key: 'D',
            text: 'Destina-se prioritariamente aos estudantes de graduação e pós-graduação, substituindo o código de conduta estudantil.',
            explanation:
              'Incorreta. A conduta estudantil é disciplinada em norma própria do pacote de integridade (Res. nº 497-COUN/UFMS).',
          },
          {
            key: 'E',
            text: 'Adota conceito amplo de servidor, abrangendo todo aquele que, por força de lei, contrato ou qualquer ato jurídico, preste serviços à UFMS de natureza permanente, temporária, excepcional ou eventual, com ou sem remuneração, incluindo estagiários e terceirizados no que couber.',
            explanation:
              'Correta! Expressa com precisão a abrangência subjetiva do Código de Conduta Ética dos Servidores da UFMS (alinhado ao Sistema de Gestão da Ética do Executivo Federal).',
          },
        ],
        correct_option: 'E',
        general_commentary:
          'Para fins éticos, "servidor" tem sentido amplíssimo: basta prestar serviço à UFMS (permanente, temporário, excepcional ou eventual), com ou sem remuneração.',
        legal_or_normative_ref: 'Resolução nº 496-COUN/UFMS, de 1º/04/2026 (Código de Conduta Ética dos Servidores da UFMS)',
        tags: ['Ética UFMS', 'Res. 496/2026', 'Abrangência', 'Conceito Amplo'],
      },
      {
        id: 'leg-07-q2',
        difficulty: 'medium',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Um Analista de TI da UFMS recebeu denúncia interna por supostamente ter utilizado servidores de processamento da Universidade para hospedar projeto comercial particular e por ter orientado um colega com grosseria durante atendimento. Considerando a Resolução nº 496-COUN/UFMS, de 1º/04/2026, e o Sistema de Gestão da Ética do Executivo Federal, assinale a alternativa correta.',
        options: [
          {
            key: 'A',
            text: 'A utilização de sistemas de TI para fins comerciais particulares é permitida fora do horário de expediente, desde que não gere queda na rede.',
            explanation:
              'Incorreta. O Código veda o uso indevido de bens e sistemas de TI da instituição para fins particulares incompatíveis e impõe o dever de zelo econômico pelo patrimônio público.',
          },
          {
            key: 'B',
            text: 'A conduta viola deveres de urbanidade, respeito, cortesia e zelo pelos recursos de TI, além da vedação ao uso indevido de sistemas institucionais; caso configurada infração ética, a penalidade aplicável pela Comissão de Ética é a censura ética, com registro no assentamento funcional.',
            explanation:
              'Correta! Destaca exatamente os deveres e vedações pertinentes (urbanidade + zelo e vedação de uso particular incompatível de recursos de TI) e a penalidade própria da esfera ética: censura ética, registrada no assentamento funcional (sem prejuízo de eventual encaminhamento correcional se houver ilícito disciplinar).',
          },
          {
            key: 'C',
            text: 'Se comprovada a falta, a Comissão de Ética da UFMS deverá aplicar diretamente a penalidade de suspensão de 60 dias ou demissão do servidor.',
            explanation:
              'Incorreta. A Comissão de Ética não possui competência para aplicar suspensão ou demissão — essas sanções pertencem à esfera disciplinar (Lei nº 8.112/1990).',
          },
          {
            key: 'D',
            text: 'A falta de cortesia no trato com colegas é questão estritamente privada, fora do alcance dos deveres éticos institucionais.',
            explanation:
              'Incorreta. Urbanidade, respeito e cortesia são deveres éticos expressos aplicáveis no ambiente institucional e no atendimento ao cidadão.',
          },
          {
            key: 'E',
            text: 'A Comissão de Ética exerce função exclusivamente punitiva, sendo-lhe vedado atuar de modo preventivo, consultivo ou educativo.',
            explanation:
              'Incorreta. A Comissão de Ética possui dupla atuação: preventiva/consultiva/educativa E apuratória.',
          },
        ],
        correct_option: 'B',
        general_commentary:
          'Na esfera ética, a única penalidade é a Censura Ética (Dec. 1.171/1994 e normas da UFMS). Se o fato também configurar infração da Lei 8.112/1990 (como uso de recursos materiais em serviço particular — art. 117, XVI), a apuração disciplinar corre na instância correcional própria.',
        legal_or_normative_ref: 'Resolução nº 496-COUN/UFMS, de 1º/04/2026; Decreto nº 1.171/1994',
        tags: ['Censura Ética', 'Recursos de TI', 'Deveres e Vedações', 'Comissão de Ética'],
      },
      {
        id: 'leg-07-q3',
        difficulty: 'hard',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Em relação à arquitetura normativa de integridade aprovada pela UFMS em 2026 e aos instrumentos da Comissão de Ética aplicáveis aos servidores (Resolução nº 496-COUN/UFMS, de 1º/04/2026, e normas correlatas), assinale a alternativa correta.',
        options: [
          {
            key: 'A',
            text: 'O Código de Conduta Ética tem como único objetivo punir desvios, não contemplando a proteção de agentes públicos contra exposições ou acusações indevidas.',
            explanation:
              'Incorreta. Um dos objetivos expressos do Código é justamente proteger agentes públicos contra exposições ou acusações indevidas, além de orientar em dilemas éticos.',
          },
          {
            key: 'B',
            text: 'O Acordo de Conduta Pessoal e Profissional (ACPP) é obrigatório para todos os casos de assédio sexual grave e nepotismo comprovado, impedindo o envio do caso à instância correcional.',
            explanation:
              'Incorreta. O ACPP destina-se a infrações éticas de MENOR potencial ofensivo, e não a condutas graves ou ilícitos disciplinares/legais que demandem responsabilização própria.',
          },
          {
            key: 'C',
            text: 'A Resolução nº 496-COUN/UFMS revogou a norma anterior de 2021 (Res. nº 123/2021), integra o conjunto de normativos de integridade (ao lado da Res. 494, sobre o Regimento Interno da Comissão de Ética), veda nepotismo e conflito de interesses (Lei nº 12.813/2013) e convive com a possibilidade de ACPP para infrações de menor potencial ofensivo.',
            explanation:
              'Correta! Consolida com exatidão o histórico normativo (revogação da Res. nº 123/2021 e integração com a Res. 494-COUN/UFMS), as vedações ligadas à integridade (nepotismo e conflito de interesses da Lei nº 12.813/2013) e o cabimento do ACPP para infrações de menor potencial ofensivo.',
          },
          {
            key: 'D',
            text: 'A Resolução nº 496-COUN/UFMS disciplina os processos correcionais da Lei nº 8.112/1990, enquanto a conduta ética dos servidores permanece regida pela Resolução nº 123/2021.',
            explanation:
              'Incorreta. A Res. nº 496/2026 é o próprio Código de Conduta Ética dos Servidores e revogou a Res. nº 123/2021; processos correcionais constam na Res. nº 498-COUN/UFMS.',
          },
          {
            key: 'E',
            text: 'Em razão da autonomia universitária, as regras sobre conflito de interesses da Lei nº 12.813/2013 e os princípios constitucionais da Administração Pública não se aplicam ao Código de Conduta Ética da UFMS.',
            explanation:
              'Incorreta. O Código adota expressamente os princípios constitucionais da Administração Pública (LIMPE) e veda o conflito de interesses nos termos da Lei nº 12.813/2013.',
          },
        ],
        correct_option: 'C',
        general_commentary:
          'Lembre-se do mapa do pacote de integridade 2026 da UFMS: 494 = Regimento da Comissão de Ética; 495 = Câmara de Mediação; 496 = Ética dos Servidores (revogou 123/2021); 497 = Conduta Estudantil; 498 = Correcional. E ACPP = menor potencial ofensivo.',
        legal_or_normative_ref:
          'Resolução nº 496-COUN/UFMS, de 1º/04/2026; Resolução nº 494-COUN/UFMS; Lei nº 12.813/2013',
        tags: ['Pacote Integridade 2026', 'ACPP', 'Conflito de Interesses', 'Res. 496/2026'],
      },
    ],
  },
};
