import type { EditalContentMap } from '../../types/editalContent';

export const ESP_PART4_CONTENT: EditalContentMap = {
  'esp-06-1': {
    itemId: 'esp-06-1',
    readingTimeMinutes: 14,
    keywords: [
      'BPMN 2.0',
      'Objetos de Fluxo',
      'Gateways',
      'Fluxo de Sequência',
      'Fluxo de Mensagem',
      'Swimlanes',
      'Artefatos',
    ],
    theoryMarkdown: `# Conceitos de BPMN (OMG BPMN 2.0)

A **BPMN** (*Business Process Model and Notation*), mantida pelo **OMG** (*Object Management Group*) e padronizada internacionalmente pela **ISO/IEC 19510**, é a notação padrão para modelagem de processos de negócio. Na versão **2.0**, passou a oferecer não apenas representação gráfica intuitiva, mas também **semântica formal de execução** e formato XML de intercâmbio, consolidando a **ponte entre áreas de negócio e TI**.

## As 5 Categorias Básicas de Elementos (BPMN 2.0)

Na transição da BPMN 1.x para a 2.0, **Dados** deixou de ser um subtipo de Artefato e passou a compor uma categoria própria, totalizando **cinco categorias**:

| Categoria | Elementos Principais | Representação Visual / Função |
| --- | --- | --- |
| **Objetos de Fluxo** | Eventos, Atividades e Gateways | Núcleo que define o comportamento do processo |
| **Dados** | *Data Object*, *Data Input*, *Data Output*, *Data Store* | Informações manipuladas durante ou além da instância |
| **Objetos de Conexão** | Fluxo de Sequência, Fluxo de Mensagem e Associação | Interligam elementos de fluxo, participantes e artefatos |
| **Raias (*Swimlanes*)** | *Pool* (Piscina) e *Lane* (Raia) | Organizam participantes e papéis/responsabilidades |
| **Artefatos** | Grupo e Anotação de Texto | Informações complementares sem impacto na execução |

## Detalhamento dos Objetos de Fluxo

- **Eventos (círculos):** algo que acontece durante o processo.
  - **Início** (borda fina simples), **Intermediário** (borda dupla) e **Fim** (borda grossa).
  - Ícone **vazado** indica captura (*catching*); ícone **preenchido** indica lançamento (*throwing*).
  - Eventos de borda (*boundary*) anexados a atividades com linha **contínua** são **interruptores**; com linha **tracejada**, são **não interruptores**.
- **Atividades (retângulos de cantos arredondados):** trabalho executado.
  - **Tarefa** (atômica: usuário, serviço, script, regra de negócio, envio, recebimento, manual).
  - **Subprocesso** (composto: recolhido com marcador **[+]** ou expandido; pode ser embarcado, de evento, transacional ou *ad-hoc*).
  - **Atividade de Chamada (*Call Activity*):** borda **grossa**, reutiliza processo global ou tarefa global definida externamente.
- **Gateways (losangos):** controlam divergência (*split*) e convergência (*join*) de fluxos (não representam trabalho!).
  - **Exclusivo (XOR — vazio ou X):** seleciona **exatamente 1** caminho conforme condição.
  - **Inclusivo (OR — círculo O):** ativa **1 ou mais** caminhos verdadeiros; na convergência, sincroniza os *tokens* ativos gerados.
  - **Paralelo (AND — sinal +):** dispara **todos** os caminhos simultaneamente, **sem avaliar condições**; na convergência, aguarda todos.
  - **Baseado em Eventos (pentágono em círculo duplo):** o caminho é escolhido pelo **primeiro evento que ocorrer** (ex.: mensagem recebida × temporizador expirado).
  - **Complexo (asterisco *):** modela condições sofisticadas de ramificação ou sincronização.

## Objetos de Conexão e Regras de Ouro

- **Fluxo de Sequência** (linha contínua, seta preenchida): define ordem das atividades **dentro de uma mesma Pool**. Pode ser normal, condicional (losango na origem) ou padrão/*default* (barra oblíqua **/** na origem).
- **Fluxo de Mensagem** (linha tracejada, círculo aberto na origem, seta aberta no destino): representa comunicação **entre Pools distintas** (ex.: Pool *Servidor UFMS* ↔ Pool *PROGEP*).
- **Associação** (linha pontilhada): vincula Artefatos ou Dados (*Associação de Dados*, com seta aberta) a elementos do fluxo.
- **Pool × Lane:** a *Pool* representa um **participante** (organização, entidade externa ou sistema); a *Lane* subdivide a *Pool* por setor, cargo ou papel.

> **Atenção de Prova (FAPEC):** Duas regras de ouro derrubam candidatos: **(1)** Fluxo de **Sequência NÃO cruza fronteira de Pool** (mas **pode** cruzar fronteira de *Lanes* da mesma *Pool*); **(2)** Fluxo de **Mensagem NÃO conecta elementos dentro da mesma Pool**, nem mesmo entre *Lanes* diferentes, e não se conecta diretamente a *Gateways*.`,
    review: {
      summaryBullets: [
        '**5 categorias na BPMN 2.0:** Objetos de Fluxo, Dados, Objetos de Conexão, Raias (*Swimlanes*) e Artefatos.',
        '**Eventos (bordas):** Início (fina), Intermediário (dupla) e Fim (grossa); vazado = captura, preenchido = lançamento.',
        '**Gateways:** XOR (1 caminho), OR (1 ou mais), AND (todos em paralelo, sem condição), Baseado em Eventos (o que ocorrer primeiro) e Complexo.',
        '**Regra de Sequência:** Linha contínua **nunca** atravessa *Pool*, mas **pode** atravessar *Lanes* da mesma *Pool*.',
        '**Regra de Mensagem:** Linha tracejada **sempre** liga *Pools* distintas e **nunca** liga elementos dentro da mesma *Pool*.',
      ],
      mindMapMarkdown: `- BPMN 2.0 (OMG / ISO 19510)
  - Objetivo
    - Ponte entre negócio e TI
    - Semântica de execução + XML
  - 5 Categorias de Elementos
    - Objetos de Fluxo
      - Eventos (Início / Intermediário / Fim)
      - Atividades (Tarefa / Subprocesso / Call Activity)
      - Gateways (XOR / OR / AND / Baseado em Eventos / Complexo)
    - Dados
      - Data Object (instância)
      - Data Store (persistente)
      - Data Input / Output
    - Objetos de Conexão
      - Fluxo de Sequência (contínua, mesma Pool)
      - Fluxo de Mensagem (tracejada, entre Pools)
      - Associação (pontilhada, artefatos/dados)
    - Raias (Swimlanes)
      - Pool (participante / processo)
      - Lane (papel / setor interno)
    - Artefatos
      - Grupo (visual, não altera fluxo)
      - Anotação de Texto (comentário)`,
      examTraps: [
        'Afirmar que existem apenas 4 categorias na BPMN 2.0: na versão 1.x eram 4, mas na **BPMN 2.0** *Dados* passou a ser a **5ª categoria** independente de Artefatos.',
        'Ligar *Lanes* diferentes da mesma *Pool* com **Fluxo de Mensagem**: dentro da mesma *Pool* usa-se **Fluxo de Sequência**, pois *Lanes* pertencem ao mesmo processo.',
        'Confundir *Data Object* com *Data Store*: o *Data Object* existe apenas durante a instância do processo; o *Data Store* (cilindro) **persiste** após o término da instância.',
        'Dizer que o Gateway **Paralelo (AND)** avalia condições de negócio ou que um **Gateway** executa trabalho/decisão por si só (a tarefa anterior gera os dados; o gateway apenas direciona o fluxo).',
      ],
      checklist: [
        {
          id: 'esp-06-1-c1',
          label: 'Sei listar as 5 categorias da BPMN 2.0 e diferenciar Dados de Artefatos.',
        },
        {
          id: 'esp-06-1-c2',
          label: 'Diferencio visual e semanticamente os eventos de início, intermediário (captura/lançamento, interruptor/não interruptor) e fim.',
        },
        {
          id: 'esp-06-1-c3',
          label: 'Domino o comportamento de divergência e convergência dos gateways XOR, OR, AND e Baseado em Eventos.',
        },
        {
          id: 'esp-06-1-c4',
          label: 'Aplico sem erro as restrições de Fluxo de Sequência e Fluxo de Mensagem entre Pools e Lanes.',
        },
      ],
      flashcards: [
        {
          id: 'esp-06-1-f1',
          front: 'Qual é a diferença visual e semântica entre um Subprocesso embarcado e uma Call Activity (Atividade de Chamada) na BPMN 2.0?',
          back: 'O Subprocesso embarcado possui borda **fina** (cantos arredondados, com [+] quando recolhido) e é local ao processo pai. A *Call Activity* possui borda **grossa** e reutiliza um processo global ou tarefa global compartilhada por múltiplos processos.',
        },
        {
          id: 'esp-06-1-f2',
          front: 'Em um evento de borda (boundary event) anexado a uma tarefa, como distinguir interruptor de não interruptor?',
          back: 'Evento de borda com **linha dupla contínua** é **interruptor** (cancela a tarefa ao ser disparado). Com **linha dupla tracejada**, é **não interruptor** (dispara o fluxo de exceção mantendo a tarefa em execução).',
        },
        {
          id: 'esp-06-1-f3',
          front: 'Como funciona a convergência (join) do Gateway Inclusivo (OR) na BPMN 2.0?',
          back: 'Ele aguarda e sincroniza **todos os tokens ativos** provenientes dos caminhos que foram efetivamente disparados a montante, ignorando os caminhos não ativados.',
        },
        {
          id: 'esp-06-1-f4',
          front: 'O elemento Grupo (Group) altera a ordem de execução ou encapsula transações em um motor BPMS?',
          back: 'Não. O Grupo é um **Artefato** meramente visual (retângulo tracejado-pontilhado) usado para documentação e categorização, sem qualquer efeito sobre a semântica de execução do fluxo.',
        },
      ],
    },
    questions: [
      {
        id: 'esp-06-1-q1',
        difficulty: 'easy',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Durante a modelagem em BPMN 2.0 do processo de solicitação de afastamento para capacitação na UFMS, um analista de TI criou uma única Pool intitulada "UFMS", dividida em três Lanes: "Servidor", "Chefia Imediata" e "PROGEP". Além disso, incluiu uma segunda Pool denominada "Instituição de Ensino Externa". De acordo com as regras da especificação OMG BPMN 2.0, como devem ser conectados, respectivamente, uma tarefa da Lane "Servidor" à tarefa seguinte na Lane "Chefia Imediata" e o envio da carta de aceite da Pool "Instituição de Ensino Externa" para uma tarefa da Pool "UFMS"?',
        options: [
          {
            key: 'A',
            text: 'Fluxo de Mensagem e Fluxo de Sequência.',
            explanation:
              'Incorreta. A ordem está invertida: entre Lanes da mesma Pool não se utiliza Fluxo de Mensagem, e entre Pools distintas é proibido utilizar Fluxo de Sequência.',
          },
          {
            key: 'B',
            text: 'Fluxo de Sequência e Fluxo de Mensagem.',
            explanation:
              'Correta! Na BPMN 2.0, o Fluxo de Sequência (linha contínua) conecta elementos dentro da mesma Pool, podendo cruzar fronteiras de Lanes. Já a comunicação entre Pools distintas exige Fluxo de Mensagem (linha tracejada).',
          },
          {
            key: 'C',
            text: 'Fluxo de Mensagem e Fluxo de Mensagem.',
            explanation:
              'Incorreta. O Fluxo de Mensagem nunca pode conectar elementos dentro da mesma Pool, ainda que situados em Lanes diferentes.',
          },
          {
            key: 'D',
            text: 'Fluxo de Sequência e Associação de Dados.',
            explanation:
              'Incorreta. A Associação de Dados (linha pontilhada) liga objetos/depósitos de dados a atividades ou eventos, não substituindo o Fluxo de Mensagem entre participantes distintos.',
          },
          {
            key: 'E',
            text: 'Associação e Fluxo de Sequência.',
            explanation:
              'Incorreta. Associação não define ordem de execução entre tarefas de Lanes, e Fluxo de Sequência não pode atravessar a fronteira de uma Pool.',
          },
        ],
        correct_option: 'B',
        general_commentary:
          'Regra de ouro da BPMN 2.0: mesma Pool (inclusive cruzando Lanes) = Fluxo de Sequência (linha contínua); Pools diferentes = Fluxo de Mensagem (linha tracejada).',
        legal_or_normative_ref: 'OMG BPMN 2.0.2 (ISO/IEC 19510) — Seção 7 (Overview: Connecting Objects e Swimlanes)',
        tags: ['BPMN 2.0', 'Fluxo de Sequência', 'Fluxo de Mensagem', 'Swimlanes'],
      },
      {
        id: 'esp-06-1-q2',
        difficulty: 'medium',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'No sistema de protocolo acadêmico modelado em BPMN 2.0 pela AGETIC/UFMS, após o envio de uma notificação de pendência documental ao discente, o fluxo deve aguardar o que ocorrer primeiro: o recebimento dos documentos corrigidos (evento de mensagem) ou o transcurso de 15 dias corridos sem resposta (evento de temporizador), encerrando o pedido neste último caso. Qual gateway é o mais adequado para modelar essa ramificação?',
        options: [
          {
            key: 'A',
            text: 'Gateway Paralelo (AND), pois monitora dois caminhos ao mesmo tempo e prossegue por ambos.',
            explanation:
              'Incorreta. O gateway paralelo (AND) dispara ambos os caminhos e exige que os dois sejam executados, e não apenas o primeiro que ocorrer.',
          },
          {
            key: 'B',
            text: 'Gateway Inclusivo (OR), pois permite que um ou ambos os eventos sejam ativados simultaneamente.',
            explanation:
              'Incorreta. O gateway inclusivo avalia expressões condicionais baseadas em dados internos do processo, podendo seguir mais de um caminho, o que não corresponde à corrida entre eventos.',
          },
          {
            key: 'C',
            text: 'Gateway Exclusivo baseado em dados (XOR), pois avalia uma variável booleana interna antes de escolher o caminho.',
            explanation:
              'Incorreta. No XOR baseado em dados, a decisão é tomada imediatamente com base em dados já disponíveis no processo, e não pela ocorrência futura de eventos externos ou temporais.',
          },
          {
            key: 'D',
            text: 'Gateway Complexo (*), pois é o único capaz de lidar com temporizadores na BPMN 2.0.',
            explanation:
              'Incorreta. O gateway complexo destina-se a regras avançadas de ramificação/sincronização que não podem ser expressas pelos demais; temporizadores são nativamente tratados pelo gateway baseado em eventos ou eventos de borda.',
          },
          {
            key: 'E',
            text: 'Gateway Baseado em Eventos (Event-Based Gateway), pois direciona o fluxo conforme o primeiro evento intermediário capturado.',
            explanation:
              'Correta! O Gateway Baseado em Eventos (losango com pentágono em círculo duplo) aguarda múltiplos eventos subsequentes (como Mensagem e Timer) e encaminha o token exclusivamente pelo caminho do primeiro evento que ocorrer, descartando os demais.',
          },
        ],
        correct_option: 'E',
        general_commentary:
          'Sempre que a escolha de um único caminho depender de "o que acontecer primeiro" (corrida entre mensagem, timer, sinal ou condição), use o Gateway Baseado em Eventos.',
        legal_or_normative_ref: 'OMG BPMN 2.0.2 (ISO/IEC 19510) — Seção 10.5 (Gateways: Event-Based Gateway)',
        tags: ['Gateways', 'Event-Based Gateway', 'Eventos', 'BPMN 2.0'],
      },
      {
        id: 'esp-06-1-q3',
        difficulty: 'hard',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Considere as seguintes afirmativas sobre a especificação OMG BPMN 2.0:\n\nI. Na BPMN 2.0, os elementos de Dados (Data Object, Data Input, Data Output e Data Store) constituem uma categoria própria, distinta da categoria Artefatos.\nII. Enquanto um Data Object possui ciclo de vida vinculado à instância do processo, um Data Store representa um repositório cujos dados persistem além do encerramento da instância.\nIII. Uma tarefa de usuário que precisa ser cancelada caso um prazo de 48 horas expire deve receber um evento intermediário de temporizador anexado à sua borda com linha dupla tracejada.\nIV. Em um Gateway Inclusivo (OR) divergente, é possível definir um fluxo padrão (default), marcado com uma barra oblíqua próxima à origem, acionado caso nenhuma condição dos demais fluxos seja verdadeira.\n\nEstão corretas apenas as afirmativas:',
        options: [
          {
            key: 'A',
            text: 'I e III.',
            explanation:
              'Incorreta. A afirmativa III está errada (linha tracejada indica evento não interruptor), e II e IV estão corretas.',
          },
          {
            key: 'B',
            text: 'II e IV.',
            explanation:
              'Incorreta. Embora II e IV estejam corretas, a afirmativa I também é verdadeira na BPMN 2.0.',
          },
          {
            key: 'C',
            text: 'I, II e IV.',
            explanation:
              'Correta! I está certa (Dados é a 5ª categoria na BPMN 2.0); II está certa (Data Object = escopo de instância, Data Store = persistente); IV está certa (XOR, OR e Complexo admitem fluxo default com barra oblíqua). Apenas III é falsa: para cancelar (interromper) a tarefa, o evento de borda deve ter linha dupla **contínua** (tracejada é não interruptor).',
          },
          {
            key: 'D',
            text: 'I, III e IV.',
            explanation:
              'Incorreta. A afirmativa III inverte a convenção visual de eventos de borda: linha tracejada mantém a atividade em execução (não interruptor), enquanto linha contínua interrompe a atividade.',
          },
          {
            key: 'E',
            text: 'I, II, III e IV.',
            explanation:
              'Incorreta. A afirmativa III está incorreta porque o cancelamento da atividade requer evento de borda interruptor (linha dupla contínua).',
          },
        ],
        correct_option: 'C',
        general_commentary:
          'Dica mnemônica para eventos de borda: linha **contínua** = **corta/cancela** (interruptor); linha **tracejada** = **tolera** a tarefa continuar rodando (não interruptor).',
        legal_or_normative_ref: 'OMG BPMN 2.0.2 (ISO/IEC 19510) — Seções 7, 10.3 (Data) e 10.4 (Events)',
        tags: ['BPMN 2.0', 'Dados', 'Eventos de Borda', 'Gateway Inclusivo'],
      },
    ],
  },

  'esp-06-2': {
    itemId: 'esp-06-2',
    readingTimeMinutes: 13,
    keywords: [
      'Processos Primários',
      'Modelagem AS-IS',
      'Níveis de Modelagem',
      'Orquestração',
      'Colaboração',
      'Coreografia',
      'EPC',
    ],
    theoryMarkdown: `# Modelagem de Processos

Segundo o **ABPMP BPM CBOK**, modelar um processo consiste em criar uma representação completa e precisa de seu funcionamento, permitindo entendê-lo, comunicá-lo, analisá-lo e, quando desejado, automatizá-lo. Um bom modelo equilibra fidelidade e clareza conforme o **público-alvo** e o **propósito**.

## Classificação dos Processos (BPM CBOK)

| Tipo de Processo | Foco / Valor Entregue | Exemplo na UFMS |
| --- | --- | --- |
| **Primários (Finalísticos / Essenciais)** | Ponta a ponta (*end-to-end*), interfuncionais; entregam valor **direto** ao cliente/cidadão | Ensino de graduação, pesquisa, extensão, assistência estudantil |
| **De Suporte (Apoio)** | Dão suporte aos processos primários e a outros processos; valor a **clientes internos** | Gestão de pessoas, licitações/compras, suporte de TI (AGETIC) |
| **De Gerenciamento (Gerenciais)** | Medem, monitoram, controlam e alinham estratégia e operações | Planejamento estratégico (PDI), auditoria interna, gestão de riscos |

## Níveis de Modelagem BPMN

Conforme a classificação consolidada (Bruce Silver / BPM CBOK), modelos BPMN evoluem em três níveis de detalhamento:

- **Descritivo (Nível 1):** alto nível, voltado a executivos e gestores. Usa paleta restrita (*pools*, *lanes*, tarefas, eventos simples, XOR/AND) para documentar o fluxo principal (*happy path*).
- **Analítico (Nível 2):** voltado a analistas de processos/negócio. Incorpora exceções, eventos intermediários (*timer*, mensagem, erro, eventos de borda), subprocessos, gateways OR e baseado em eventos.
- **Executável (Nível 3):** voltado à TI/implantação em **BPMS**. Contém rigor técnico completo em XML: tipos de tarefa (serviço, script, usuário), variáveis de dados, expressões formais e integração via APIs.

## Modelagem AS-IS e Diagramas da BPMN 2.0

A modelagem **AS-IS** retrata fielmente o **estado atual** — *como o processo realmente ocorre na prática*, incluindo gargalos, exceções e controles informais, e não como está idealizado em manuais antigos.

A BPMN 2.0 suporta diferentes visões diagramáticas:
- **Orquestração (Processo privado):** visão interna e detalhada de **um único participante** (uma *Pool*).
- **Colaboração:** interação entre **duas ou mais Pools** por meio de **fluxos de mensagem** (as *Pools* podem ser caixa-branca ou caixa-preta).
- **Coreografia:** foca **exclusivamente na sequência de trocas de mensagens** entre participantes, sem exibir suas atividades internas (usa tarefas de coreografia com faixas de participante iniciador e receptor).
- **Conversação:** visão resumida de alto nível que agrupa trocas lógicas de mensagens (hexágono).

## Levantamento, Validação e Comparação de Notações

Para levantar o AS-IS, utilizam-se **entrevistas**, **observação direta (*shadowing*)**, **workshops facilitados (JAD)**, **análise documental** e **questionários**. Todo modelo precisa ser validado por *walkthrough* com executores e aprovado pelo **Dono do Processo (*Process Owner*)**.

- **Fluxograma simples (ANSI):** fácil aprendizado, porém limitado para exceções, papéis e execução automatizada.
- **EPC (*Event-driven Process Chain* — ARIS):** alterna obrigatoriamente **Eventos** e **Funções** ligados por conectores lógicos (AND, OR, XOR).
- **Diagrama de Atividades UML:** oriundo da engenharia de software orientada a objetos; ótimo para lógica de sistemas, menos voltado a executivos e sem padrão nativo de troca de mensagens entre *pools* como a BPMN.
- **BPMN 2.0:** notação mais rica para unir negócio e execução em BPMS.

> **Atenção de Prova (FAPEC):** Processos de **suporte** são *essenciais* à continuidade da instituição, mas **não** são chamados de primários porque seu cliente imediato é **interno** (e não o cidadão/usuário final). Além disso, nunca confunda **Colaboração** (detalha *pools* e mensagens) com **Coreografia** (só mostra o protocolo de interação entre participantes, sem *pools* internas).`,
    review: {
      summaryBullets: [
        '**Três tipos (CBOK):** Primários (valor direto ao cliente externo), Suporte (apoio/cliente interno) e Gerenciamento (medir/monitorar/controlar).',
        '**Três níveis BPMN:** Descritivo (visão executiva), Analítico (exceções e regras) e Executável (pronto para motor BPMS).',
        '**AS-IS:** retrata a realidade atual (com falhas e gargalos), não o processo idealizado no regimento.',
        '**Orquestração × Colaboração × Coreografia:** 1 *Pool* interna | ≥ 2 *Pools* trocando mensagens | apenas a sequência de interações entre participantes.',
        '**EPC × BPMN:** EPC alterna estritamente Eventos e Funções; BPMN é o padrão OMG/ISO voltado a negócio e execução.',
      ],
      mindMapMarkdown: `- Modelagem de Processos
  - Tipos de Processos (BPM CBOK)
    - Primários (valor direto ao cliente)
    - De Suporte (apoio interno)
    - De Gerenciamento (medição e controle)
  - Níveis de Modelagem
    - Descritivo (alto nível / gestores)
    - Analítico (exceções / analistas)
    - Executável (XML / BPMS / TI)
  - Diagramas BPMN 2.0
    - Orquestração (1 participante)
    - Colaboração (≥ 2 Pools + mensagens)
    - Coreografia (protocolo de trocas)
    - Conversação (visão agrupada)
  - Técnicas e Notações
    - Levantamento: entrevistas, workshops, shadowing, documentos
    - Validação: walkthrough + Process Owner
    - Outras notações: Fluxograma, EPC, UML Activity`,
      examTraps: [
        'Classificar um processo de **TI ou Compras** em uma universidade como processo **primário**: na UFMS, TI e compras são processos de **suporte** (apoio), pois a finalidade externa é ensino, pesquisa e extensão.',
        'Confundir **AS-IS** com **TO-BE** ou achar que o AS-IS deve "esconder" gambiarras e retrabalhos para ficar bonito: ocultar problemas impede o diagnóstico correto na fase de Análise.',
        'Trocar **Coreografia** por **Orquestração**: na orquestração há um coordenador central (uma *Pool* interna); na coreografia não há controlador central, modelando-se apenas os acordos de troca de mensagens.',
        'Achar que o nível **Descritivo** já é diretamente executável em um BPMS sem enriquecimento técnico de dados, interfaces e tratamento de exceções.',
      ],
      checklist: [
        {
          id: 'esp-06-2-c1',
          label: 'Classifico corretamente exemplos de processos em primários, de suporte e de gerenciamento.',
        },
        {
          id: 'esp-06-2-c2',
          label: 'Distingo os níveis descritivo, analítico e executável quanto ao público e aos elementos usados.',
        },
        {
          id: 'esp-06-2-c3',
          label: 'Sei diferenciar diagramas de orquestração, colaboração, coreografia e conversação na BPMN 2.0.',
        },
        {
          id: 'esp-06-2-c4',
          label: 'Conheço os pontos fortes e limitações de Fluxograma, EPC, UML Activity e BPMN.',
        },
      ],
      flashcards: [
        {
          id: 'esp-06-2-f1',
          front: 'Qual é o critério principal do BPM CBOK para diferenciar um processo primário de um processo de suporte?',
          back: 'O **destinatário direto do valor**: processos primários entregam valor **diretamente ao cliente/cidadão externo**; processos de suporte entregam valor a **clientes internos**, viabilizando outros processos.',
        },
        {
          id: 'esp-06-2-f2',
          front: 'O que é uma Pool caixa-preta (black-box) em um diagrama de colaboração BPMN?',
          back: 'É uma *Pool* fechada/vazia que oculta o detalhamento interno de um participante (geralmente entidade externa), exibindo apenas as **mensagens enviadas e recebidas** em suas bordas.',
        },
        {
          id: 'esp-06-2-f3',
          front: 'Qual é a regra estrutural característica da notação EPC (Event-driven Process Chain)?',
          back: 'Alternância estrita entre **Eventos** (estados passivos, hexágonos) e **Funções** (atividades, retângulos arredondados), interligados por conectores lógicos (AND, OR, XOR).',
        },
        {
          id: 'esp-06-2-f4',
          front: 'Para que serve a técnica de observação direta (shadowing) no levantamento AS-IS?',
          back: 'Permite acompanhar o executor em seu ambiente real de trabalho, revelando **etapas tácitas, planilhas paralelas, interrupções e exceções** que frequentemente são omitidas em entrevistas ou manuais.',
        },
      ],
    },
    questions: [
      {
        id: 'esp-06-2-q1',
        difficulty: 'easy',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'No mapeamento da cadeia de valor de uma Instituição Federal de Ensino Superior (IFES), conforme a taxonomia do ABPMP BPM CBOK, os processos de "Realizar matrícula e oferta de disciplinas de graduação", "Prestar suporte técnico à rede e sistemas institucionais" e "Monitorar indicadores estratégicos do Plano de Desenvolvimento Institucional (PDI)" classificam-se, respectivamente, como:',
        options: [
          {
            key: 'A',
            text: 'Primário, de suporte e de gerenciamento.',
            explanation:
              'Correta! A oferta de ensino entrega valor direto à sociedade/discente (primário); o suporte de TI atende demandas internas que viabilizam a operação (suporte); e o monitoramento do PDI mede e controla o alinhamento estratégico (gerenciamento).',
          },
          {
            key: 'B',
            text: 'De suporte, primário e de gerenciamento.',
            explanation:
              'Incorreta. Em uma universidade, o ensino é processo finalístico (primário), enquanto o suporte de TI é processo de apoio (suporte).',
          },
          {
            key: 'C',
            text: 'Primário, de gerenciamento e de suporte.',
            explanation:
              'Incorreta. Inverte suporte com gerenciamento: TI operacional é suporte, e monitoramento estratégico do PDI é gerenciamento.',
          },
          {
            key: 'D',
            text: 'De gerenciamento, de suporte e primário.',
            explanation:
              'Incorreta. Inverte primário e gerenciamento: monitorar o PDI não entrega valor final diretamente ao estudante sem passar pelos processos de ensino, pesquisa e extensão.',
          },
          {
            key: 'E',
            text: 'Primário, primário e de suporte.',
            explanation:
              'Incorreta. Embora indispensável, o suporte de TI não é a atividade-fim da IFES, e o monitoramento do PDI é típico processo gerencial.',
          },
        ],
        correct_option: 'A',
        general_commentary:
          'Classifique sempre conforme a **missão da organização**: TI é processo primário em uma fábrica de software, mas processo de **suporte** em uma universidade pública.',
        legal_or_normative_ref: 'ABPMP BPM CBOK v3.0 / v4.0 — Conceitos de BPM e Tipos de Processos',
        tags: ['BPM CBOK', 'Tipos de Processos', 'Cadeia de Valor', 'Modelagem'],
      },
      {
        id: 'esp-06-2-q2',
        difficulty: 'medium',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Um arquiteto de processos precisa representar formalmente o protocolo de troca de mensagens entre a UFMS, o Ministério da Educação (MEC) e uma fundação de apoio em um convênio interinstitucional, dando ênfase exclusiva à ordem das interações entre os participantes, sem detalhar os fluxos internos nem as responsabilidades das áreas de cada instituição. Na BPMN 2.0, o tipo de diagrama concebido especificamente para esse fim é o diagrama de:',
        options: [
          {
            key: 'A',
            text: 'Orquestração.',
            explanation:
              'Incorreta. A orquestração detalha o fluxo interno de atividades executadas sob coordenação de **um único** participante (uma Pool).',
          },
          {
            key: 'B',
            text: 'Fluxo de dados (DFD).',
            explanation:
              'Incorreta. O DFD pertence à análise estruturada clássica, não sendo um diagrama da especificação OMG BPMN 2.0.',
          },
          {
            key: 'C',
            text: 'Atividades UML.',
            explanation:
              'Incorreta. Embora útil em modelagem de software, pertence à notação UML, e não aos tipos de diagrama da BPMN 2.0.',
          },
          {
            key: 'D',
            text: 'Coreografia.',
            explanation:
              'Correta! O diagrama de Coreografia da BPMN 2.0 concentra-se estritamente na sequência ordenada de trocas de mensagens (interações) entre participantes autônomos, sem detalhar os processos internos de cada organização.',
          },
          {
            key: 'E',
            text: 'Subprocesso ad-hoc.',
            explanation:
              'Incorreta. Subprocesso ad-hoc é um tipo de atividade composta cujas tarefas não possuem sequência rígida predefinida dentro de uma Pool.',
          },
        ],
        correct_option: 'D',
        general_commentary:
          'Pense na metáfora musical: **Orquestração** tem maestro único (1 Pool); **Coreografia** são dançarinos coordenados entre si pela sequência de interações, sem maestro central.',
        legal_or_normative_ref: 'OMG BPMN 2.0.2 (ISO/IEC 19510) — Seção 11 (Choreography)',
        tags: ['Coreografia', 'Colaboração', 'Orquestração', 'BPMN 2.0'],
      },
      {
        id: 'esp-06-2-q3',
        difficulty: 'hard',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'A respeito dos níveis de modelagem BPMN, da modelagem AS-IS e da comparação entre notações de processos, assinale a alternativa correta.',
        options: [
          {
            key: 'A',
            text: 'Na modelagem AS-IS, o analista deve omitir planilhas paralelas e retrabalhos informais, documentando apenas o fluxo previsto nas normas oficiais para evitar ruído na validação.',
            explanation:
              'Incorreta. O AS-IS deve refletir fielmente a **realidade operacional** (inclusive atalhos, planilhas paralelas e retrabalhos); omitir desvios compromete toda a análise posterior.',
          },
          {
            key: 'B',
            text: 'O nível analítico expande o modelo descritivo ao incorporar tratamento de exceções, eventos de borda e regras de decisão, porém ainda requer enriquecimento técnico de dados, interfaces e expressões formais para atingir o nível executável em um BPMS.',
            explanation:
              'Correta! A progressão Descritivo → Analítico → Executável adiciona camadas sucessivas: primeiro a visão de alto nível (fluxo feliz), depois exceções e lógica de negócio (analítico) e, por fim, especificações de execução/integração XML para o motor BPMS.',
          },
          {
            key: 'C',
            text: 'A notação EPC permite encadear diretamente diversas funções consecutivas sem eventos intermediários, pois eventos são opcionais nessa técnica.',
            explanation:
              'Incorreta. Na notação EPC (*Event-driven Process Chain*), uma função não pode disparar diretamente outra função: deve haver alternância estrita entre eventos e funções.',
          },
          {
            key: 'D',
            text: 'O fluxograma simples (ANSI) supera a BPMN 2.0 na capacidade de expressar eventos de compensação, transações distribuídas e serialização executável.',
            explanation:
              'Incorreta. O fluxograma ANSI é mais simples e intuitivo, porém carece de semântica formal para eventos avançados, transações e execução automatizada.',
          },
          {
            key: 'E',
            text: 'A validação do modelo AS-IS é prerrogativa exclusiva da equipe de desenvolvimento de TI, dispensando a participação do dono do processo e dos executores.',
            explanation:
              'Incorreta. A validação deve ser feita obrigatoriamente em conjunto com os executores e formalmente aprovada pelo Dono do Processo (*Process Owner*), que detém o conhecimento de negócio.',
          },
        ],
        correct_option: 'B',
        general_commentary:
          'Guarde a escada de Bruce Silver (BPMN Method & Style): **Descritivo** (comunicação executiva) → **Analítico** (análise de negócio e exceções) → **Executável** (implantação técnica no BPMS).',
        legal_or_normative_ref: 'ABPMP BPM CBOK v3.0 / v4.0 — Área de Conhecimento Modelagem de Processos',
        tags: ['Níveis de Modelagem', 'AS-IS', 'EPC', 'BPMN 2.0'],
      },
    ],
  },

  'esp-06-3': {
    itemId: 'esp-06-3',
    readingTimeMinutes: 14,
    keywords: [
      'Análise AS-IS',
      'Gargalos',
      'Handoffs',
      'Desperdícios Lean',
      '5 Porquês',
      'Ishikawa',
      'Valor Agregado',
      'Pareto 80/20',
    ],
    theoryMarkdown: `# Análise de Processos

No **ABPMP BPM CBOK**, a área de **Análise de Processos** gera compreensão profunda do desempenho atual (**AS-IS**) em relação às metas organizacionais e às expectativas dos clientes/cidadãos. Seu objetivo é diagnosticar **causas raiz** de problemas e oportunidades de melhoria **antes** de propor qualquer mudança no desenho (**TO-BE**).

## Disfunções Clássicas e os 8 Desperdícios Lean

- **Gargalo (*Bottleneck*):** etapa com **menor capacidade (vazão)**, que limita o desempenho global do processo e acumula filas à sua frente.
- ***Handoffs* excessivos:** transferências de responsabilidade ou informação entre pessoas, setores ou sistemas; constituem a principal fonte de atrasos, perda de contexto e erros.
- **Retrabalho (*Rework*):** repetição de atividades por defeitos, dados incompletos ou falta de padrão.
- **8 Desperdícios Lean (*DOWNTIME*):** **D**efeitos, **O**verproduction (superprodução), **W**aiting (espera), **N**ão utilização de talentos, **T**ransporte, **I**nventário/estoque (processos parados em fila), **M**ovimentação e **E**xcesso de processamento (superprocessamento).

## Análise de Valor Agregado (VA × NVA)

Uma atividade só agrega valor (**VA**) quando atende **simultaneamente** a três critérios: (1) o cliente/cidadão reconhece importância (disposto a pagar); (2) transforma o produto/serviço; e (3) é feita corretamente na primeira vez.

| Classificação | Definição | Exemplo na UFMS | Ação Recomendada |
| --- | --- | --- | --- |
| **VA** (*Value-Added*) | Transforma o serviço diretamente para o usuário final | Análise de mérito e registro do diploma | Preservar e potencializar |
| **NVA Necessário (BVA)** | Não agrega valor direto ao cliente, mas é exigido por lei, auditoria ou gestão | Conferência de conformidade legal (Lei nº 14.133/2021) | **Minimizar / otimizar** |
| **NVA Puro (Desperdício)** | Não gera valor ao usuário nem é exigido por norma | Fila de espera, redigitação, carimbo redundante, retrabalho | **Eliminar** |

A **Eficiência do Ciclo do Processo (PCE)** mede o percentual de tempo que realmente agrega valor: **PCE = (Tempo VA ÷ Lead Time total) × 100%**.

## Análise de Causa Raiz e Priorização

- **5 Porquês:** técnica iterativa de perguntar "por quê?" sucessivamente até ultrapassar o sintoma aparente e atingir a causa fundamental (não exige exatamente cinco rodadas).
- **Diagrama de Ishikawa (Espinha de Peixe / Causa e Efeito):** organiza causas potenciais em famílias — tradicionalmente os **6Ms** (Método, Mão de obra, Máquina, Material, Medição e Meio ambiente).
- **Princípio de Pareto (80/20):** cerca de **80%** dos efeitos (atrasos, reclamações, defeitos) decorrem de **20%** das causas vitais, orientando a priorização de esforços.
- **Matriz de Análise de Problemas / GUT:** prioriza problemas por **G**ravidade × **U**rgência × **T**endência, complementada por análises de **regras de negócio**, **riscos**, **custos** (ex.: custeio ABC) e **tempos** (*touch time* vs *wait time*).

> **Atenção de Prova (FAPEC):** Não marque que toda atividade **NVA** deve ser eliminada! Atividades **NVA necessárias (BVA)** — como auditoria, controles de segurança da informação ou obrigações da LGPD — **não podem ser eliminadas sem mudar a norma**; devem ser **simplificadas/automatizadas** para reduzir custo e tempo.`,
    review: {
      summaryBullets: [
        '**Propósito da Análise:** diagnosticar o AS-IS (gargalos, filas, retrabalho, *handoffs*) e causas raiz antes de desenhar o TO-BE.',
        '**VA × BVA × NVA puro:** VA = preservar; NVA necessário (BVA/legal) = **minimizar/otimizar**; NVA puro = **eliminar**.',
        '**Fórmula da PCE:** PCE = (Tempo VA ÷ Lead Time total) × 100% — filas e esperas derrubam a eficiência do ciclo.',
        '**Causa raiz:** **5 Porquês** aprofunda linearmente; **Ishikawa (6Ms)** mapeia múltiplas categorias de causas potenciais.',
        '**Priorização:** **Pareto (80/20)** separa as "poucas causas vitais" das "muitas triviais"; **GUT** pondera Gravidade × Urgência × Tendência.',
      ],
      mindMapMarkdown: `- Análise de Processos (AS-IS)
  - Disfunções e Desperdícios
    - Gargalos e filas
    - Handoffs excessivos
    - Retrabalho (loops)
    - 8 Desperdícios Lean (DOWNTIME)
  - Análise de Valor Agregado
    - VA (transforma + cliente valoriza + 1ª vez)
    - NVA Necessário / BVA (legal/controle → otimizar)
    - NVA Puro (desperdício → eliminar)
    - PCE = Tempo VA ÷ Lead Time
  - Ferramentas de Diagnóstico
    - 5 Porquês (aprofundamento)
    - Ishikawa / Espinha de Peixe (6Ms)
    - Diagrama de Pareto (80/20)
    - Matriz de Problemas / GUT
  - Análises Complementares
    - Regras de negócio
    - Riscos e controles
    - Custos (ABC) e Tempos (ciclo vs espera)`,
      examTraps: [
        'Afirmar que atividades **NVA necessárias (BVA)** devem ser **eliminadas imediatamente**: no setor público, controles exigidos por lei são BVA e devem ser **otimizados/simplificados**, não suprimidos ilegalmente.',
        'Confundir **sintoma** com **causa raiz**: "alta fila de processos no protocolo" é sintoma; "formulário sem validação obrigatória gerando 40% de devoluções" aproxima-se da causa raiz.',
        'Achar que o **Diagrama de Pareto** substitui o **Ishikawa** na descoberta de causas: Pareto **prioriza** por frequência/impacto (80/20), enquanto Ishikawa **estrutura e levanta** causas potenciais.',
        'Na conta da **PCE**, somar tempo de atividades BVA (NVA necessárias) no numerador: o numerador contém **somente o tempo VA** (que agrega valor real ao cliente).',
      ],
      checklist: [
        {
          id: 'esp-06-3-c1',
          label: 'Distingo com segurança atividades VA, NVA necessárias (BVA) e NVA puras, sabendo a ação adequada para cada uma.',
        },
        {
          id: 'esp-06-3-c2',
          label: 'Sei calcular a Eficiência do Ciclo do Processo (PCE) usando Tempo VA e Lead Time total.',
        },
        {
          id: 'esp-06-3-c3',
          label: 'Reconheço os 8 desperdícios do Lean e sei dar exemplos aplicados a processos digitais/TI.',
        },
        {
          id: 'esp-06-3-c4',
          label: 'Diferencio a finalidade de 5 Porquês, Ishikawa (6Ms), Pareto (80/20) e Matriz GUT.',
        },
      ],
      flashcards: [
        {
          id: 'esp-06-3-f1',
          front: 'Quais são os 3 critérios simultâneos para uma atividade ser classificada como agregadora de valor (VA)?',
          back: '1) O cliente/cidadão valoriza (estaria disposto a pagar); 2) Transforma fisicamente ou informacionalmente o produto/serviço; 3) É executada corretamente na **primeira vez** (retrabalho nunca é VA).',
        },
        {
          id: 'esp-06-3-f2',
          front: 'Por que handoffs excessivos degradam tanto o desempenho de um processo?',
          back: 'Cada passagem de bastão entre setores, papéis ou sistemas cria **filas de espera**, risco de **perda de contexto/erros**, duplicidade de conferência e diluição de responsabilidade.',
        },
        {
          id: 'esp-06-3-f3',
          front: 'Quais são os 6Ms clássicos do Diagrama de Ishikawa?',
          back: '**M**étodo, **M**ão de obra, **M**áquina, **M**aterial, **M**edição e **M**eio ambiente.',
        },
        {
          id: 'esp-06-3-f4',
          front: 'Qual foi o 8º desperdício adicionado aos 7 desperdícios originais do Sistema Toyota de Produção (Lean)?',
          back: 'A **subutilização do talento/conhecimento humano** (desperdiçar ideias, habilidades e criatividade dos colaboradores).',
        },
      ],
    },
    questions: [
      {
        id: 'esp-06-3-q1',
        difficulty: 'easy',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Durante a análise de um processo de contratação de software na UFMS, a equipe identificou diversas falhas recorrentes e deseja organizá-las visualmente em categorias de causas potenciais (como Método, Mão de obra, Máquina, Medição, Material e Meio ambiente) para facilitar o brainstorming de causa raiz. A ferramenta de qualidade mais indicada para essa estruturação é:',
        options: [
          {
            key: 'A',
            text: 'Diagrama de Coreografia BPMN.',
            explanation:
              'Incorreta. Coreografia modela a sequência de troca de mensagens entre participantes, não servindo para categorizar causas de um problema.',
          },
          {
            key: 'B',
            text: 'Gráfico de Gantt.',
            explanation:
              'Incorreta. O Gráfico de Gantt é uma ferramenta de cronograma de projetos (atividades × tempo), e não de análise de causa raiz.',
          },
          {
            key: 'C',
            text: 'Diagrama de Ishikawa (Espinha de Peixe).',
            explanation:
              'Correta! O Diagrama de Ishikawa (ou de Causa e Efeito / Espinha de Peixe) organiza causas potenciais de um efeito indesejado em eixos categóricos (classicamente os 6Ms).',
          },
          {
            key: 'D',
            text: 'Diagrama de Pareto.',
            explanation:
              'Incorreta. O Diagrama de Pareto ordena ocorrências por frequência/impacto acumulado (regra 80/20) para priorização, mas não estrutura famílias de causas como os 6Ms.',
          },
          {
            key: 'E',
            text: 'Matriz RACI.',
            explanation:
              'Incorreta. A Matriz RACI define papéis e responsabilidades (*Responsible, Accountable, Consulted, Informed*), não sendo ferramenta de causa raiz.',
          },
        ],
        correct_option: 'C',
        general_commentary:
          'Na prova: categorizar causas em 6Ms = **Ishikawa**; aprofundar causa em cadeia = **5 Porquês**; priorizar causas mais frequentes (80/20) = **Pareto**.',
        legal_or_normative_ref: 'ABPMP BPM CBOK v3.0 / v4.0 — Área de Conhecimento Análise de Processos',
        tags: ['Ishikawa', 'Causa Raiz', 'Análise de Processos', '6Ms'],
      },
      {
        id: 'esp-06-3-q2',
        difficulty: 'medium',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Em uma oficina de análise AS-IS do processo de pagamento a fornecedores da universidade, um analista avaliou três atividades: (1) checagem obrigatória de regularidade fiscal exigida pela legislação de licitações; (2) redigitação manual de dados da nota fiscal eletrônica em três planilhas distintas por falta de integração; e (3) transferência financeira efetiva ao fornecedor dentro do prazo. Conforme a análise de valor agregado e os princípios Lean, essas atividades e seus respectivos tratamentos são:',
        options: [
          {
            key: 'A',
            text: '(1) NVA necessária (minimizar/otimizar); (2) NVA pura (eliminar); (3) VA (preservar).',
            explanation:
              'Correta! A conferência fiscal legal não agrega valor direto ao fornecedor, mas é obrigação normativa — logo, é NVA necessária (BVA), devendo ser otimizada/automatizada. A redigitação manual é desperdício puro (NVA pura) e deve ser eliminada. O pagamento efetivo cumpre o propósito final (VA).',
          },
          {
            key: 'B',
            text: '(1) NVA pura (eliminar); (2) NVA necessária (minimizar); (3) VA (preservar).',
            explanation:
              'Incorreta. Eliminar a conferência fiscal violaria exigência legal; e redigitação em planilhas paralelas não é necessária ao negócio, sendo desperdício puro.',
          },
          {
            key: 'C',
            text: '(1) VA (preservar); (2) NVA pura (eliminar); (3) NVA necessária (minimizar).',
            explanation:
              'Incorreta. Inspeções e checagens de conformidade não transformam o produto/serviço para o cliente (são BVA, não VA), enquanto a liquidação/pagamento final é a entrega principal (VA).',
          },
          {
            key: 'D',
            text: '(1) VA (preservar); (2) VA (otimizar); (3) VA (preservar).',
            explanation:
              'Incorreta. Redigitação manual nunca agrega valor — representa desperdício clássico de superprocessamento e risco de defeitos.',
          },
          {
            key: 'E',
            text: '(1) NVA necessária (eliminar); (2) NVA pura (preservar); (3) NVA necessária (otimizar).',
            explanation:
              'Incorreta. Inverte as ações corretas: NVA necessária se otimiza/minimiza (não se elimina contra a lei), e NVA pura se elimina (nunca se preserva).',
          },
        ],
        correct_option: 'A',
        general_commentary:
          'Lembre-se: inspeções, auditorias e verificações legais são **NVA necessárias (BVA)** — reduza o esforço com automação/integração, mas mantenha a conformidade.',
        legal_or_normative_ref: 'ABPMP BPM CBOK v3.0 / v4.0 — Análise de Valor Agregado e Conceitos Lean',
        tags: ['Valor Agregado', 'Lean', 'BVA', 'Desperdícios'],
      },
      {
        id: 'esp-06-3-q3',
        difficulty: 'hard',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'A cronometragem média de um processo de registro de diploma digital na UFMS apontou os seguintes tempos por instância:\n• Triagem e protocolo normativo (NVA necessário): 15 min\n• Espera na fila de conferência (NVA puro): 120 min\n• Conferência documental obrigatória por portaria (NVA necessário): 25 min\n• Retrabalho por dado incompleto no cadastro (NVA puro): 40 min\n• Espera por assinatura eletrônica (NVA puro): 140 min\n• Análise de mérito e geração/registro efetivo do diploma (VA): 60 min\n\nCom base nesses dados, o Lead Time total, o percentual de desperdício puro (NVA puro) e a Eficiência do Ciclo do Processo (PCE) são, respectivamente:',
        options: [
          {
            key: 'A',
            text: '140 min; 28,6%; e 42,9%.',
            explanation:
              'Incorreta. Esse cálculo excluiu erroneamente os tempos de espera (120 + 140 = 260 min), que obrigatoriamente integram o Lead Time total.',
          },
          {
            key: 'B',
            text: '400 min; 65,0%; e 25,0%.',
            explanation:
              'Incorreta. Somou indevidamente o tempo BVA (40 min) ao VA (60 min) para obter 25%, e deixou de contar o retrabalho (40 min) no NVA puro (que seria 300 min = 75%, não 260 min = 65%).',
          },
          {
            key: 'C',
            text: '400 min; 75,0%; e 25,0%.',
            explanation:
              'Incorreta. O Lead Time (400 min) e o NVA puro (75%) estão corretos, mas a PCE usa **apenas** o tempo VA (60 ÷ 400 = 15%), sem somar os 40 min de NVA necessário.',
          },
          {
            key: 'D',
            text: '360 min; 72,2%; e 16,7%.',
            explanation:
              'Incorreta. Desconsiderou os 40 min de retrabalho no Lead Time total; retrabalho consome tempo real do processo e integra o NVA puro.',
          },
          {
            key: 'E',
            text: '400 min; 75,0%; e 15,0%.',
            explanation:
              'Correta! Lead Time total = 15 + 120 + 25 + 40 + 140 + 60 = 400 min. NVA puro = 120 + 40 + 140 = 300 min (300 ÷ 400 = 75,0%). NVA necessário = 15 + 25 = 40 min (10,0%). Tempo VA = 60 min → PCE = (60 ÷ 400) × 100% = 15,0%.',
          },
        ],
        correct_option: 'E',
        general_commentary:
          'Confira sempre a soma das frações: VA (15%) + NVA necessário (10%) + NVA puro (75%) = 100%. Tanto **esperas** quanto **retrabalho** compõem o NVA puro e o Lead Time.',
        legal_or_normative_ref: 'ABPMP BPM CBOK v3.0 / v4.0 — Análise de Tempos, Valor Agregado e Eficiência de Ciclo (Lean)',
        tags: ['PCE', 'Lead Time', 'Valor Agregado', 'Cálculo'],
      },
    ],
  },

  'esp-06-4': {
    itemId: 'esp-06-4',
    readingTimeMinutes: 12,
    keywords: [
      'Desenho TO-BE',
      'Heurísticas de Desenho',
      'Paralelismo',
      'Regras Desacopladas',
      'Melhoria Incremental',
      'Redesenho',
      'Reengenharia',
      'Simulação',
    ],
    theoryMarkdown: `# Desenho de Processos (TO-BE)

No **ABPMP BPM CBOK**, o **Desenho de Processos** cria as especificações formais do **estado futuro (TO-BE)**, definindo *o quê, quando, onde, por quem, como e com quais regras e tecnologias* o trabalho será realizado para entregar valor alinhado à estratégia organizacional.

## Princípios e Heurísticas de Desenho

- **Foco no cliente/cidadão (*outside-in*):** desenhar a partir da jornada e da necessidade externa do usuário, evitando replicar a estrutura departamental interna (*inside-out*).
- **Simplificação antes da automação:** jamais automatizar desperdícios; primeiro elimina-se o desnecessário, depois automatiza-se onde realmente agrega valor.
- **Redução de *handoffs*:** consolidar tarefas fragmentadas em um único responsável (*case worker* / ponto único de contato) e empoderar quem executa na ponta.
- **Paralelismo de tarefas:** atividades **independentes** devem ocorrer simultaneamente (gateway **AND**), encurtando o *lead time* sem reduzir a qualidade.
- **Captura única de dados na fonte (*Once-Only*):** coletar o dado uma única vez, com validação automática, e reutilizá-lo por integração entre sistemas.
- **Triagem (*fast track*):** separar casos simples/padronizados (fluxo rápido ou automatizado) de casos complexos/excepcionais.
- **Regras de negócio desacopladas:** externalizar critérios voláteis (ex.: alçadas de aprovação, faixas de bolsa) em tabelas de decisão (**DMN/BRMS**), evitando alterar o diagrama BPMN a cada mudança normativa.

## Comparação: Melhoria Incremental × Redesenho × Reengenharia

| Dimensão | Melhoria Incremental (*Kaizen*) | Redesenho de Processos | Reengenharia / Inovação (BPR) |
| --- | --- | --- | --- |
| **Amplitude da mudança** | Pequena / localizada | Moderada a profunda (*end-to-end*) | **Radical** ("folha em branco" / *clean slate*) |
| **Ponto de partida** | Processo atual (AS-IS) | Processo atual questionado | Propósito/estratégia (ignora premissas antigas) |
| **Ganho esperado** | Gradual e contínuo | Significativo | **Dramático / disruptivo** |
| **Risco, custo e resistência** | Baixos | Moderados a altos | **Muito altos** |
| **Frequência** | Contínua | Periódica | Pontual / episódica |

## Simulação de Cenários e Validação do TO-BE

Antes de colocar o TO-BE em produção, o BPM CBOK recomenda **simular e validar** o desenho:
- **Simulação *what-if* (eventos discretos):** aplica parâmetros probabilísticos (taxa de chegada, tempo de processamento, disponibilidade de servidores, custos e probabilidades em gateways) para antecipar **gargalos, filas e ociosidade** em ambiente seguro e de baixo custo.
- **Prototipação e testes-piloto:** valida usabilidade de formulários e regras com amostra real de usuários antes do *rollout* institucional.
- **Aprovação formal:** revisão conjunta com *Process Owner*, patrocinador, jurídico/auditoria (conformidade) e TI (viabilidade de integração).

> **Atenção de Prova (FAPEC):** A **Reengenharia (BPR — Hammer & Champy)** é marcada por palavras-chave clássicas: **repensar fundamental, redesenho radical, folha em branco e melhorias dramáticas**. Não a confunda com **melhoria incremental (Kaizen)**, que é contínua, gradual e de baixo risco.`,
    review: {
      summaryBullets: [
        '**Desenho TO-BE:** especifica o estado futuro alinhado à estratégia e centrado no cliente/cidadão (*outside-in*).',
        '**Regra de ouro da automação:** **simplifique antes de automatizar** — automatizar processo ruim apenas acelera erros.',
        '**Heurísticas-chave:** eliminar *handoffs*, paralelizar tarefas independentes, triagem (*fast track*), captura única na fonte e **regras desacopladas**.',
        '**Escala de mudança:** Incremental (gradual/baixo risco) < Redesenho (ponta a ponta) < **Reengenharia/BPR** (radical, folha em branco, alto risco).',
        '**Simulação *what-if*:** testa gargalos, recursos e custos do TO-BE **antes** da implantação real.',
      ],
      mindMapMarkdown: `- Desenho de Processos (TO-BE)
  - Princípios e Heurísticas
    - Perspectiva outside-in (cliente/cidadão)
    - Simplificar antes de automatizar
    - Reduzir handoffs / empoderar ponta
    - Paralelismo (gateway AND)
    - Captura única na fonte (Once-Only)
    - Triagem / Fast track
    - Regras de negócio desacopladas (DMN)
  - Graus de Mudança
    - Melhoria Incremental (Kaizen)
    - Redesenho (end-to-end)
    - Reengenharia / BPR (radical / clean slate)
  - Validação Pré-Implantação
    - Simulação de cenários (what-if)
    - Protótipos e piloto controlado
    - Sign-off (Process Owner, TI, Jurídico)`,
      examTraps: [
        'Propor **paralelismo** entre tarefas com **dependência de dados/precedência**: só é possível paralelizar atividades **independentes** entre si.',
        'Embutir alçadas e regras voláteis diretamente em múltiplos gateways *hardcoded* no diagrama BPMN: a boa prática é **desacoplar regras de negócio** em motor/tabelas de decisão.',
        'Confundir **simulação de processos** com **execução em produção**: a simulação usa dados sintéticos/probabilísticos (*what-if*) para validar cenários **antes** da implantação.',
        'Dizer que a abordagem **outside-in** parte do organograma dos departamentos: *outside-in* parte do **cliente/cidadão** para dentro; partir do organograma é *inside-out*.',
      ],
      checklist: [
        {
          id: 'esp-06-4-c1',
          label: 'Sei aplicar heurísticas de desenho (paralelismo, redução de handoffs, triagem, captura única) a casos práticos.',
        },
        {
          id: 'esp-06-4-c2',
          label: 'Explico por que se deve simplificar e otimizar o processo antes de automatizá-lo.',
        },
        {
          id: 'esp-06-4-c3',
          label: 'Diferencio melhoria incremental, redesenho e reengenharia em amplitude, risco, custo e ponto de partida.',
        },
        {
          id: 'esp-06-4-c4',
          label: 'Entendo quais parâmetros alimentam uma simulação what-if do TO-BE e o que ela permite prever.',
        },
      ],
      flashcards: [
        {
          id: 'esp-06-4-f1',
          front: 'Qual é a diferença entre desenho de processos inside-out e outside-in?',
          back: '*Inside-out* parte das estruturas, silos e conveniências internas da organização. *Outside-in* parte das **necessidades, expectativas e jornada do cliente/cidadão**, organizando o trabalho interno para gerar valor externo.',
        },
        {
          id: 'esp-06-4-f2',
          front: 'Qual é a vantagem de desacoplar as regras de negócio do fluxo BPMN durante o desenho TO-BE?',
          back: 'Permite atualizar critérios de decisão (ex.: faixas de renda, prazos, alçadas) de forma rápida e centralizada sem redesenhar, retestar ou reimplantar toda a estrutura do fluxo do processo.',
        },
        {
          id: 'esp-06-4-f3',
          front: 'Quais são as 4 palavras-chave clássicas que definem a Reengenharia de Processos (BPR)?',
          back: 'Repensar **fundamental**, redesenho **radical**, melhorias **dramáticas** e foco em **processos** (partindo da "folha em branco").',
        },
        {
          id: 'esp-06-4-f4',
          front: 'O que uma simulação de eventos discretos avalia no modelo TO-BE antes da implantação?',
          back: 'Avalia tempos de ciclo e espera, formação de filas, surgimento de novos gargalos, taxa de utilização de recursos (sobrecarga ou ociosidade) e custos estimados sob diferentes volumes de demanda.',
        },
      ],
    },
    questions: [
      {
        id: 'esp-06-4-q1',
        difficulty: 'easy',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Ao desenhar o estado futuro (TO-BE) do processo de concessão de bolsas estudantis na UFMS, a equipe verificou que a análise socioeconômica (feita pela assistência estudantil) e a verificação de vínculo e desempenho acadêmico (feita via consulta automática ao sistema acadêmico) não dependem uma da outra. Para reduzir o tempo total de ciclo sem sacrificar o controle, qual princípio de desenho deve ser aplicado?',
        options: [
          {
            key: 'A',
            text: 'Reengenharia contínua de silos funcionais.',
            explanation:
              'Incorreta. Reengenharia não é um processo contínuo nem reforça silos; além disso, a situação pede uma heurística específica de ordenação de atividades.',
          },
          {
            key: 'B',
            text: 'Adição de handoffs intermediários de supervisão.',
            explanation:
              'Incorreta. Adicionar handoffs aumenta filas, esperas e risco de erro, indo no sentido oposto à redução do tempo de ciclo.',
          },
          {
            key: 'C',
            text: 'Serialização estrita das conferências.',
            explanation:
              'Incorreta. Executar em série atividades independentes soma seus tempos de ciclo e aumenta desnecessariamente o lead time.',
          },
          {
            key: 'D',
            text: 'Paralelismo de tarefas independentes.',
            explanation:
              'Correta! Quando duas ou mais atividades não possuem dependência lógica ou de dados entre si, executá-las em paralelo (gateway AND) reduz o lead time do processo, pois o prazo passa a ser regido pelo caminho mais longo em vez da soma de ambos.',
          },
          {
            key: 'E',
            text: 'Eliminação das validações de conformidade legal.',
            explanation:
              'Incorreta. O enunciado determina explicitamente reduzir o tempo "sem sacrificar o controle"; validações normativas são BVA e não devem ser suprimidas.',
          },
        ],
        correct_option: 'D',
        general_commentary:
          'Em atividades em série: tempo = T₁ + T₂. Em paralelo (independentes): tempo = máx(T₁, T₂). O paralelismo é uma das heurísticas de desenho mais eficazes para reduzir o *lead time*.',
        legal_or_normative_ref: 'ABPMP BPM CBOK v3.0 / v4.0 — Área de Conhecimento Desenho de Processos',
        tags: ['Desenho TO-BE', 'Paralelismo', 'Heurísticas', 'Lead Time'],
      },
      {
        id: 'esp-06-4-q2',
        difficulty: 'medium',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Um órgão público decidiu descartar completamente as premissas do seu processo tradicional de emissão de certidões em papel e reconstruí-lo a partir de uma "folha em branco", apoiado por identidade digital, interoperabilidade governamental e assinatura eletrônica automatizada, buscando reduzir o prazo médio de 30 dias para poucos minutos — assumindo, para isso, alto custo inicial, elevado risco e forte necessidade de gestão da mudança. Essa iniciativa caracteriza:',
        options: [
          {
            key: 'A',
            text: 'Melhoria incremental (Kaizen).',
            explanation:
              'Incorreta. O Kaizen promove ajustes pequenos, graduais e contínuos sobre o processo existente, com baixo custo e baixo risco.',
          },
          {
            key: 'B',
            text: 'Reengenharia / Inovação de processos (BPR).',
            explanation:
              'Correta! A reengenharia (ou inovação radical) parte da "folha em branco" (*clean slate*), questiona premissas fundamentais e busca saltos dramáticos de desempenho, geralmente viabilizados por TI, com alto risco e impacto cultural.',
          },
          {
            key: 'C',
            text: 'Manutenção corretiva de padrão (SDCA).',
            explanation:
              'Incorreta. O ciclo SDCA (*Standardize-Do-Check-Act*) visa estabilizar e manter o padrão atual do processo, não reinventá-lo radicalmente.',
          },
          {
            key: 'D',
            text: 'Modelagem descritiva AS-IS.',
            explanation:
              'Incorreta. O AS-IS apenas documenta o estado atual sem promover transformação radical.',
          },
          {
            key: 'E',
            text: 'Ajuste fino paramétrico.',
            explanation:
              'Incorreta. Ajustes paramétricos são pequenas calibrações operacionais, opostas à reconstrução radical a partir do zero.',
          },
        ],
        correct_option: 'B',
        general_commentary:
          'Viu no enunciado "folha em branco", "radical", "repensar fundamental", "ganhos dramáticos" e "alto risco"? Marque **Reengenharia (BPR)**.',
        legal_or_normative_ref: 'ABPMP BPM CBOK v3.0 / v4.0 — Desenho e Abordagens de Mudança de Processos',
        tags: ['Reengenharia', 'BPR', 'Melhoria Incremental', 'Desenho TO-BE'],
      },
      {
        id: 'esp-06-4-q3',
        difficulty: 'hard',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Na fase de Desenho de Processos (TO-BE) segundo o BPM CBOK, avalie as recomendações técnicas propostas por uma equipe de Analistas de TI da UFMS:\n\nI. Antes de automatizar o processo em um BPMS, deve-se simplificar o fluxo e eliminar etapas que não agregam valor, pois automatizar ineficiências apenas acelera a produção de erros e custos.\nII. Regras de negócio sujeitas a frequentes alterações em resoluções internas devem ser desacopladas do fluxo BPMN (ex.: em tabelas de decisão/BRMS), evitando remodelagens constantes do processo.\nIII. A simulação de cenários (análise what-if) dispensa a definição de taxas de chegada, tempos de execução e capacidade de recursos, pois valida apenas a sintaxe gráfica das setas BPMN.\nIV. O desenho outside-in prioriza a perspectiva do usuário/cidadão e o valor entregue, em vez de espelhar rigidamente os departamentos do organograma.\n\nEstá correto o que se afirma em:',
        options: [
          {
            key: 'A',
            text: 'I, II e IV, apenas.',
            explanation:
              'Correta! I, II e IV refletem princípios basilares do BPM CBOK (simplificar antes de automatizar, desacoplar regras e desenhar *outside-in*). A afirmativa III é falsa porque a simulação *what-if* depende justamente de parâmetros quantitativos (chegadas, tempos, custos, recursos e probabilidades) para prever filas e gargalos.',
          },
          {
            key: 'B',
            text: 'I e III, apenas.',
            explanation:
              'Incorreta. III está errada (confunde validação sintática do diagrama com simulação quantitativa de cenários), e II e IV também estão corretas.',
          },
          {
            key: 'C',
            text: 'II, III e IV, apenas.',
            explanation:
              'Incorreta. A afirmativa I é verdadeira e a III é falsa.',
          },
          {
            key: 'D',
            text: 'I, II e III, apenas.',
            explanation:
              'Incorreta. A afirmativa III é falsa e a IV é verdadeira.',
          },
          {
            key: 'E',
            text: 'I, II, III e IV.',
            explanation:
              'Incorreta. A simulação de cenários *what-if* exige dados quantitativos/probabilísticos (taxa de chegada, duração das tarefas, recursos), não se restringindo à verificação sintática.',
          },
        ],
        correct_option: 'A',
        general_commentary:
          'Diferencie **validação sintática** (regras de desenho BPMN), **validação semântica** (lógica de negócio via *walkthrough*) e **simulação quantitativa** (*what-if* com chegadas, tempos, custos e recursos).',
        legal_or_normative_ref: 'ABPMP BPM CBOK v3.0 / v4.0 — Princípios de Desenho e Simulação de Processos',
        tags: ['Simulação', 'Regras de Negócio', 'Outside-in', 'Automação'],
      },
    ],
  },

  'esp-06-5': {
    itemId: 'esp-06-5',
    readingTimeMinutes: 14,
    keywords: [
      'Dimensões de Medição',
      'KPI',
      'KRI',
      'SLA e OLA',
      'Eficiência e Eficácia',
      'Efetividade',
      'BSC',
      'BAM',
    ],
    theoryMarkdown: `# Gerenciamento de Desempenho de Processos

Gerenciar o desempenho significa **medir, monitorar e controlar** a execução dos processos para garantir que alcancem metas alinhadas à estratégia organizacional. Conforme o **BPM CBOK**, a medição eficaz sustenta a **tomada de decisão baseada em fatos**, substituindo percepções subjetivas por evidências.

## As 4 Dimensões Fundamentais de Medição (BPM CBOK)

| Dimensão | O que mede | Exemplos de Métricas / Indicadores |
| --- | --- | --- |
| **Tempo** | Duração da execução e das esperas | *Touch time*, *Wait time*, Tempo de Ciclo, *Lead Time*, *Takt Time* |
| **Custo** | Valor monetário dos recursos consumidos | Custo por instância, custo da má qualidade, custeio ABC |
| **Capacidade** | Volume máximo ou taxa de saída em dado período | Vazão (*throughput*), processos/dia, taxa de utilização |
| **Qualidade** | Aderência a requisitos e percepção do usuário | Taxa de defeitos/retrabalho, *First Time Right* (FTR), NPS/CSAT |

- ***Takt Time*:** ritmo necessário para atender a demanda (**Tempo disponível ÷ Demanda**). Se o tempo de ciclo do gargalo for **maior** que o *takt time*, formam-se filas e a demanda não é atendida.

## Indicadores e Acordos de Nível de Serviço

- **KPI (*Key Performance Indicator*):** indicador-chave de desempenho vinculado a objetivos críticos do processo (toda métrica mede algo, mas apenas as críticas são KPIs).
- **KRI:** em governança/riscos, **Key Risk Indicator** (sinal antecedente de exposição a risco); na taxonomia de Parmenter, **Key Result Indicator** (indicador agregado de resultado já ocorrido).
- **SLA (*Service Level Agreement* — ANS):** acordo formal entre o provedor e o **cliente** (externo ou demandante), definindo metas, prazos, disponibilidade e responsabilidades.
- **OLA (*Operational Level Agreement* — ANO):** acordo **interno** entre equipes/setores do próprio provedor para viabilizar o SLA.
- **UC (*Underpinning Contract*):** contrato de apoio com **fornecedor externo** que sustenta o cumprimento do SLA.

## Eficiência × Eficácia × Efetividade (Tríade dos 3Es)

- **Eficiência:** foco nos **meios/recursos** — *fazer certo as coisas* (otimizar tempo, custo e insumos).
- **Eficácia:** foco nos **resultados/metas** — *fazer as coisas certas* (atingir o objetivo planejado).
- **Efetividade:** foco no **impacto/transformação** real e duradoura gerada para o cliente/sociedade (ex.: melhoria concreta na empregabilidade ou evasão reduzida na UFMS).

## BSC e BAM (*Business Activity Monitoring*)

- **BSC (*Balanced Scorecard* — Kaplan & Norton):** conecta a estratégia em 4 perspectivas — Financeira/Orçamentária, Clientes/Cidadãos, **Processos Internos** e Aprendizado & Crescimento — equilibrando indicadores *lagging* (de resultado/passado) e *leading* (de tendência/direcionadores).
- **BAM (*Business Activity Monitoring*):** monitoramento **em tempo real** (ou quase real) de eventos e KPIs dos processos em execução, com painéis (*dashboards*) e alertas automáticos **antes ou no momento** de uma violação de SLA — diferindo do BI tradicional, voltado a análises históricas em lote (*batch*).

> **Atenção de Prova (FAPEC):** As bancas adoram trocar **SLA** por **OLA** e **Eficácia** por **Efetividade**. Memorize: **SLA** = face ao **cliente**; **OLA** = entre equipes **internas**; **Eficiência** = **recurso/meio**; **Eficácia** = **meta atingida**; **Efetividade** = **impacto social/real**.`,
    review: {
      summaryBullets: [
        '**4 dimensões (CBOK):** **Tempo**, **Custo**, **Capacidade** e **Qualidade** (lembre: TCCQ).',
        '**3Es clássicos:** **Eficiência** (meios/recursos), **Eficácia** (metas/resultados) e **Efetividade** (impacto real na sociedade).',
        '**Acordos:** **SLA** (provedor ↔ cliente), **OLA** (equipe interna ↔ equipe interna) e **UC** (provedor ↔ fornecedor externo).',
        '**Takt Time:** Tempo disponível ÷ Demanda; quando Ciclo do gargalo > *Takt Time*, há déficit de capacidade e fila.',
        '**BAM:** monitoramento em **tempo real** com alertas proativos de SLA (diferente do BI histórico tradicional).',
      ],
      mindMapMarkdown: `- Desempenho de Processos
  - 4 Dimensões (BPM CBOK)
    - Tempo (ciclo, lead time, espera, takt)
    - Custo (instância, retrabalho, ABC)
    - Capacidade (throughput / vazão)
    - Qualidade (FTR, defeitos, satisfação)
  - Indicadores e Acordos
    - KPI (desempenho-chave)
    - KRI (risco ou resultado agregado)
    - SLA (cliente) / OLA (interno) / UC (fornecedor)
  - Tríade 3Es
    - Eficiência (meios / menor recurso)
    - Eficácia (fins / cumprir meta)
    - Efetividade (impacto / transformação)
  - Alinhamento e Monitoramento
    - BSC (4 perspectivas; leading vs lagging)
    - BAM (tempo real, alertas, dashboards)`,
      examTraps: [
        'Confundir **Eficiência** com **Eficácia**: um processo pode ser **eficaz** (entregou o diploma no prazo) e **ineficiente** (gastou o triplo de horas extras e papel), ou eficiente e ineficaz.',
        'Dizer que **OLA** é firmado com o cliente externo ou com fornecedor terceirizado: OLA é exclusivamente **interno** (entre áreas da própria organização).',
        'Achar que **toda métrica operacional** deve ser um **KPI**: excesso de indicadores gera paralisia; KPIs são apenas os **indicadores-chave** ligados a objetivos estratégicos.',
        'Confundir indicadores **leading** (direcionadores/antecedentes, ex.: taxa de treinamento) com **lagging** (de resultado/ocorrência passada, ex.: índice anual de evasão).',
      ],
      checklist: [
        {
          id: 'esp-06-5-c1',
          label: 'Sei citar as 4 dimensões fundamentais de medição do BPM CBOK com exemplos de métricas para cada uma.',
        },
        {
          id: 'esp-06-5-c2',
          label: 'Diferencio com precisão eficiência, eficácia e efetividade em cenários da administração pública.',
        },
        {
          id: 'esp-06-5-c3',
          label: 'Distingo KPI, KRI, SLA, OLA e UC.',
        },
        {
          id: 'esp-06-5-c4',
          label: 'Explico o papel do BSC (perspectiva de processos internos) e do BAM (monitoramento em tempo real).',
        },
      ],
      flashcards: [
        {
          id: 'esp-06-5-f1',
          front: 'Qual é a diferença entre Tempo de Processamento (Touch Time) e Lead Time?',
          back: '*Touch Time* é apenas o tempo em que alguém ou um sistema trabalha ativamente na instância. *Lead Time* é o **tempo total** desde a solicitação inicial até a entrega final, somando processamento, **esperas, filas e retrabalhos**.',
        },
        {
          id: 'esp-06-5-f2',
          front: 'Diferencie SLA, OLA e UC em uma frase cada.',
          back: '**SLA:** acordo de serviço com o cliente. **OLA:** acordo operacional entre equipes internas. **UC:** contrato de apoio com fornecedor externo.',
        },
        {
          id: 'esp-06-5-f3',
          front: 'No que o BAM (Business Activity Monitoring) difere do BI tradicional?',
          back: 'O **BAM** monitora eventos e KPIs **em tempo real** (ou quase real) durante a execução dos processos, disparando alertas imediatos; o BI tradicional concentra-se em análise histórica/retroativa de grandes volumes em *Data Warehouses*.',
        },
        {
          id: 'esp-06-5-f4',
          front: 'O que mede o indicador FTR (First Time Right)?',
          back: 'Mede o percentual de instâncias de um processo concluídas **corretamente já na primeira execução**, sem erros, devoluções ou retrabalho (dimensão **Qualidade**).',
        },
      ],
    },
    questions: [
      {
        id: 'esp-06-5-q1',
        difficulty: 'easy',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'A equipe de governança da UFMS implantou um novo sistema de assistência estudantil e passou a avaliar três aspectos distintos: (I) redução do custo operacional e do tempo médio por análise socioeconômica; (II) cumprimento da meta de conceder 100% dos auxílios previstos no edital até março; e (III) queda efetiva da taxa de evasão e aumento da diplomação de estudantes em vulnerabilidade ao longo de três anos. Esses três aspectos correspondem, respectivamente, aos conceitos de:',
        options: [
          {
            key: 'A',
            text: 'Eficácia, eficiência e efetividade.',
            explanation:
              'Incorreta. Inverte I e II: reduzir custo e tempo por análise diz respeito ao uso racional dos recursos (eficiência), não à eficácia.',
          },
          {
            key: 'B',
            text: 'Efetividade, eficácia e eficiência.',
            explanation:
              'Incorreta. Efetividade refere-se ao impacto duradouro (item III), enquanto eficiência trata de recursos/meios (item I).',
          },
          {
            key: 'C',
            text: 'Eficiência, efetividade e eficácia.',
            explanation:
              'Incorreta. Inverte II e III: atingir a meta do edital é eficácia; reduzir a evasão socialmente é efetividade.',
          },
          {
            key: 'D',
            text: 'Eficácia, efetividade e eficiência.',
            explanation:
              'Incorreta. Todas as três posições estão trocadas em relação ao conceito clássico dos 3Es.',
          },
          {
            key: 'E',
            text: 'Eficiência, eficácia e efetividade.',
            explanation:
              'Correta! (I) menor custo/tempo = **eficiência** (foco nos meios); (II) cumprimento da meta do edital = **eficácia** (foco no resultado planejado); (III) redução real da evasão e maior diplomação = **efetividade** (foco no impacto transformador).',
          },
        ],
        correct_option: 'E',
        general_commentary:
          'Mnemônico clássico: **Efici**ência (me**i**os/insumos), **Eficá**cia (met**a**s), **Efetivi**dade (transformação na **vi**da do cidadão).',
        legal_or_normative_ref: 'ABPMP BPM CBOK v3.0 / v4.0 — Gerenciamento de Desempenho de Processos',
        tags: ['Eficiência', 'Eficácia', 'Efetividade', 'Desempenho'],
      },
      {
        id: 'esp-06-5-q2',
        difficulty: 'medium',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'A AGETIC/UFMS firmou um acordo com as pró-reitorias comprometendo-se a resolver incidentes críticos do portal acadêmico em até 4 horas. Para viabilizar esse compromisso, formalizou um acordo interno entre a equipe de Service Desk (1º nível) e a equipe de Banco de Dados/Infraestrutura (2º nível) estabelecendo escalonamento em até 30 minutos. Além disso, instalou um painel que acompanha os chamados abertos em tempo real e emite alertas automáticos quando um chamado atinge 75% do prazo. Os três instrumentos descritos são, respectivamente:',
        options: [
          {
            key: 'A',
            text: 'OLA, SLA e BI histórico.',
            explanation:
              'Incorreta. Inverte SLA com OLA e classifica erroneamente o monitoramento em tempo real como BI histórico.',
          },
          {
            key: 'B',
            text: 'SLA, UC e Data Warehouse.',
            explanation:
              'Incorreta. O acordo entre Service Desk e Banco de Dados é **interno** (OLA), não um contrato com fornecedor externo (UC); e *Data Warehouse* é repositório histórico, não painel de alerta em tempo real.',
          },
          {
            key: 'C',
            text: 'SLA, OLA e BAM.',
            explanation:
              'Correta! O acordo com a área demandante/cliente (pró-reitorias) é o **SLA**; o acordo interno entre equipes de 1º e 2º nível é o **OLA**; e o monitoramento em tempo real com alertas proativos de prazo é o **BAM** (*Business Activity Monitoring*).',
          },
          {
            key: 'D',
            text: 'KPI, KRI e RPA.',
            explanation:
              'Incorreta. Os dois primeiros itens descrevem acordos de nível de serviço (SLA/OLA), e RPA é automação robótica de tarefas, não monitoramento em tempo real.',
          },
          {
            key: 'E',
            text: 'UC, OLA e BSC.',
            explanation:
              'Incorreta. O acordo com as pró-reitorias é SLA (não UC com terceiro), e o BSC é sistema de gestão estratégica, não ferramenta de alerta operacional em tempo real.',
          },
        ],
        correct_option: 'C',
        general_commentary:
          'Distinga o escopo dos acordos: **SLA** (face ao cliente), **OLA** (interno entre equipes) e **UC** (fornecedor externo). Alerta em tempo real sobre processos em execução = **BAM**.',
        legal_or_normative_ref: 'ABPMP BPM CBOK v3.0 / v4.0 — Gerenciamento de Desempenho e BAM',
        tags: ['SLA', 'OLA', 'BAM', 'Monitoramento'],
      },
      {
        id: 'esp-06-5-q3',
        difficulty: 'hard',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Uma central de atendimento de TI opera 8 horas úteis por dia (480 minutos) e recebe uma demanda média de 80 chamados diários. O fluxo de atendimento ocorre em 3 etapas sequenciais e independentes, cada uma com um único atendente dedicado e os seguintes tempos médios de ciclo por chamado: Etapa 1 (triagem) = 4 min; Etapa 2 (análise técnica) = 8 min; Etapa 3 (validação e encerramento) = 5 min. Desconsiderando interrupções, assinale a alternativa que apresenta corretamente o Takt Time, a capacidade efetiva diária (vazão) do processo e a situação frente à demanda.',
        options: [
          {
            key: 'A',
            text: 'Takt Time = 8 min/chamado; vazão = 80 chamados/dia; atende exatamente a demanda.',
            explanation:
              'Incorreta. O Takt Time é obtido dividindo o tempo disponível pela demanda (480 ÷ 80 = 6 min), não pelo tempo da etapa mais lenta.',
          },
          {
            key: 'B',
            text: 'Takt Time = 6 min/chamado; vazão = 120 chamados/dia; sobra capacidade de 40 chamados/dia.',
            explanation:
              'Incorreta. 120 chamados/dia é a capacidade apenas da Etapa 1 (480 ÷ 4), que é a mais rápida; em um fluxo em série, a vazão global é limitada pelo gargalo (Etapa 2).',
          },
          {
            key: 'C',
            text: 'Takt Time = 17 min/chamado; vazão = 28 chamados/dia; déficit de 52 chamados/dia.',
            explanation:
              'Incorreta. 17 min (4 + 8 + 5) é o tempo total de processamento por chamado em série, e não o Takt Time; como há um atendente dedicado por etapa (em linha), a saída acompanha o ritmo do gargalo (8 min).',
          },
          {
            key: 'D',
            text: 'Takt Time = 6 min/chamado; vazão = 60 chamados/dia; déficit de 20 chamados/dia com gargalo na Etapa 2.',
            explanation:
              'Correta! Takt Time = 480 ÷ 80 = **6 min/chamado**. Capacidades individuais: Etapa 1 = 480 ÷ 4 = 120; Etapa 2 = 480 ÷ 8 = **60** (gargalo, pois 8 min > 6 min); Etapa 3 = 480 ÷ 5 = 96. A vazão efetiva do processo é min(120, 60, 96) = **60 chamados/dia**, gerando déficit/fila de 80 − 60 = **20 chamados/dia**.',
          },
          {
            key: 'E',
            text: 'Takt Time = 6 min/chamado; vazão = 96 chamados/dia; sobra capacidade de 16 chamados/dia.',
            explanation:
              'Incorreta. 96 chamados/dia é a capacidade da Etapa 3 (480 ÷ 5), mas ela receberá no máximo 60 chamados/dia vindos da Etapa 2.',
          },
        ],
        correct_option: 'D',
        general_commentary:
          'Guarde duas regras de ouro: **(1)** *Takt Time* = Tempo disponível ÷ Demanda; **(2)** Vazão de um processo em série com postos dedicados = capacidade da etapa **mais lenta** (gargalo).',
        legal_or_normative_ref: 'ABPMP BPM CBOK v3.0 / v4.0 — Dimensões de Tempo e Capacidade',
        tags: ['Takt Time', 'Capacidade', 'Gargalo', 'Cálculo'],
      },
    ],
  },

  'esp-06-6': {
    itemId: 'esp-06-6',
    readingTimeMinutes: 14,
    keywords: [
      'Ciclo de Vida BPM',
      'Gestão da Mudança',
      'PDCA',
      'Kaizen',
      'Lean',
      'Six Sigma DMAIC',
      'Teoria das Restrições',
      'Process Owner',
    ],
    theoryMarkdown: `# Transformação de Processos

No **ABPMP BPM CBOK**, a transformação de processos envolve **colocar o desenho TO-BE em operação**, gerenciar o impacto humano/cultural da mudança e instituir mecanismos permanentes de **melhoria contínua e governança**, assegurando que os ganhos projetados se sustentem no tempo.

## Ciclo de Vida de BPM (BPM CBOK)

O gerenciamento de processos não é um projeto pontual com início e fim, mas um **ciclo contínuo e iterativo** com **6 fases clássicas** (BPM CBOK v3.0, cuja lógica contínua permanece no v4.0):

1. **Planejamento:** alinhamento estratégico, escopo, metas, papéis e priorização de processos.
2. **Análise:** diagnóstico do estado atual (**AS-IS**), gargalos, desperdícios e causas raiz.
3. **Desenho:** concepção, simulação e validação do estado futuro (**TO-BE**).
4. **Implementação:** execução técnica (TI/BPMS, integrações) e organizacional (normas, POPs, capacitação, piloto/*rollout*).
5. **Monitoramento e Controle:** medição contínua de KPIs/SLAs, auditoria de conformidade e alertas.
6. **Refinamento:** ajustes e transformações contínuas com base nos dados coletados, retroalimentando o ciclo.

## Gestão da Mudança Organizacional (OCM)

A maioria das iniciativas de BPM fracassa por **fatores humanos e culturais**, e não por limitações tecnológicas. A gestão da mudança atua em:
- **Patrocínio executivo** ativo e visível;
- **Comunicação transparente** (explicar o *porquê* da mudança e os benefícios);
- **Engajamento** das equipes desde o diagnóstico AS-IS;
- **Capacitação prática** e suporte pós-implantação (*operação assistida*).
- Modelos de apoio: **ADKAR** (*Awareness, Desire, Knowledge, Ability, Reinforcement*) e os **8 Passos de Kotter**.

## Abordagens de Melhoria Contínua

| Abordagem | Foco Principal | Estrutura / Conceito-Chave |
| --- | --- | --- |
| **PDCA** (Deming/Shewhart) | Melhoria iterativa universal | *Plan, Do, Check, Act* (SDCA mantém o padrão) |
| **Kaizen** | Melhoria incremental contínua | Pequenos passos, baixo custo, participação de todos |
| **Lean** | Eliminar desperdícios e acelerar fluxo | Valor, fluxo de valor, fluxo contínuo, produção puxada, perfeição |
| **Six Sigma** | **Reduzir variabilidade e defeitos** | Rigor estatístico (3,4 DPMO); **DMAIC** (*Define, Measure, Analyze, Improve, Control*) |
| **TOC** (Teoria das Restrições) | **Gerenciar o gargalo** do sistema | 5 passos: Identificar → Explorar → Subordinar → Elevar → Evitar inércia |

## Governança de Processos e *Process Owner*

A governança estabelece regras decisórias, papéis, padrões e responsabilidades horizontais:
- **Dono do Processo (*Process Owner*):** responsável **ponta a ponta (*end-to-end*)** pelo desempenho, desenho, conformidade, indicadores e melhoria contínua do processo, **cruzando fronteiras departamentais**. Diferencia-se do gerente funcional (que comanda apenas um setor vertical).
- **Escritório de Processos (BPM CoE):** define metodologia, padrões de modelagem, capacitação, repositório corporativo e apoio técnico aos donos de processo.

> **Atenção de Prova (FAPEC):** Diferencie com nitidez os focos de melhoria: **Lean** = eliminar **desperdícios** (velocidade/fluxo); **Six Sigma** = reduzir **variabilidade/defeitos** (estatística, DMAIC); **TOC** = otimizar a **restrição/gargalo** (Goldratt). Além disso, **DMAIC** é para processos **existentes**; **DMADV** (DFSS) é para criar **novos** processos.`,
    review: {
      summaryBullets: [
        '**6 fases do ciclo BPM:** Planejamento → Análise → Desenho → Implementação → Monitoramento/Controle → Refinamento (ciclo contínuo).',
        '**Implementação dual:** requer frente **técnica** (sistemas/BPMS) e frente **organizacional** (pessoas, normas, POPs e capacitação).',
        '**Gestão da Mudança:** patrocínio executivo, comunicação, engajamento e treinamento reduzem resistência cultural (ex.: ADKAR).',
        '**Lean × Six Sigma × TOC:** Lean elimina **desperdício**; Six Sigma reduz **variabilidade** (DMAIC); TOC atua no **gargalo** (5 passos).',
        '***Process Owner*:** autoridade/responsabilidade **ponta a ponta** sobre desempenho e melhoria, atravessando silos departamentais.',
      ],
      mindMapMarkdown: `- Transformação de Processos
  - Ciclo de Vida BPM (6 fases)
    - 1. Planejamento
    - 2. Análise (AS-IS)
    - 3. Desenho (TO-BE)
    - 4. Implementação
    - 5. Monitoramento e Controle
    - 6. Refinamento
  - Gestão da Mudança (OCM)
    - Patrocínio executivo
    - Cultura e engajamento
    - Comunicação e capacitação
    - ADKAR / Kotter
  - Melhoria Contínua
    - PDCA (e SDCA para padrão)
    - Kaizen (incremental)
    - Lean (desperdícios / fluxo)
    - Six Sigma (variabilidade / DMAIC)
    - TOC (5 passos / gargalo)
  - Governança
    - Process Owner (end-to-end)
    - Escritório de Processos (CoE)
    - Patrocinador e Analistas`,
      examTraps: [
        'Tratar o ciclo de vida BPM como **linear/sequencial encerrado na implementação**: BPM é uma disciplina **contínua**, que monitora e refina processos permanentemente.',
        'Inverter **Lean** (desperdício/fluxo) com **Six Sigma** (variabilidade/defeitos estatísticos) — quando combinados, formam o **Lean Six Sigma**.',
        'Na **Teoria das Restrições (TOC)**, pular direto de "Identificar o gargalo" para "Elevar (investir/comprar mais recursos)": antes de gastar, deve-se **Explorar** (otimizar o que já existe) e **Subordinar** as demais etapas.',
        'Atribuir ao **Escritório de Processos (CoE)** ou à **TI** a propriedade de negócio do processo: a responsabilidade ponta a ponta pelos resultados é do ***Process Owner*** (Dono do Processo).',
      ],
      checklist: [
        {
          id: 'esp-06-6-c1',
          label: 'Memorizei na ordem correta as 6 fases clássicas do ciclo de vida de BPM (BPM CBOK).',
        },
        {
          id: 'esp-06-6-c2',
          label: 'Sei distinguir PDCA, Kaizen, Lean, Six Sigma (DMAIC vs DMADV) e TOC.',
        },
        {
          id: 'esp-06-6-c3',
          label: 'Recito na ordem os 5 passos de focalização da Teoria das Restrições (Goldratt).',
        },
        {
          id: 'esp-06-6-c4',
          label: 'Explico o papel do Process Owner e sua diferença frente ao gerente funcional e ao BPM CoE.',
        },
      ],
      flashcards: [
        {
          id: 'esp-06-6-f1',
          front: 'Qual é a ordem correta dos 5 passos de focalização da Teoria das Restrições (TOC)?',
          back: '1) **Identificar** a restrição; 2) **Explorar** a restrição (aproveitar ao máximo sem grande investimento); 3) **Subordinar** tudo o mais à restrição; 4) **Elevar** a restrição (expandir capacidade); 5) **Evitar a inércia** (voltar ao passo 1 se a restrição mudar).',
        },
        {
          id: 'esp-06-6-f2',
          front: 'O que significa a sigla DMAIC no Six Sigma e quando ela é usada?',
          back: '**D**efine, **M**easure, **A**nalyze, **I**mprove, **C**ontrol. É usada para melhorar e reduzir variabilidade em **processos já existentes** (para criar processos novos, usa-se **DMADV**).',
        },
        {
          id: 'esp-06-6-f3',
          front: 'Qual é a diferença entre o papel do Process Owner e o do Gerente Funcional?',
          back: 'O **Gerente Funcional** comanda pessoas e recursos de um único departamento (**visão vertical**). O **Process Owner** responde pelo desempenho, desenho e resultados de um processo **ponta a ponta** (**visão horizontal**), mesmo atravessando vários departamentos.',
        },
        {
          id: 'esp-06-6-f4',
          front: 'Qual é a diferença entre os ciclos PDCA e SDCA?',
          back: '**PDCA** (*Plan-Do-Check-Act*) busca **melhorar** metas e alterar processos. **SDCA** (*Standardize-Do-Check-Act*) busca **manter e estabilizar** os ganhos já alcançados por meio da padronização.',
        },
      ],
    },
    questions: [
      {
        id: 'esp-06-6-q1',
        difficulty: 'easy',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Na governança de processos preconizada pelo ABPMP BPM CBOK, o papel responsável de forma contínua e ponta a ponta (end-to-end) pelo desenho, conformidade, indicadores de desempenho e melhoria de um processo interfuncional — ainda que suas atividades sejam executadas por diferentes pró-reitorias e unidades da UFMS — denomina-se:',
        options: [
          {
            key: 'A',
            text: 'Dono do Processo (Process Owner).',
            explanation:
              'Correta! O *Process Owner* detém a responsabilidade horizontal (*end-to-end*) pelo desempenho, integridade, metas e evolução contínua do processo através dos diferentes departamentos envolvidos.',
          },
          {
            key: 'B',
            text: 'Desenvolvedor Back-end.',
            explanation:
              'Incorreta. O desenvolvedor implementa componentes técnicos de software, não respondendo pelo desempenho de negócio ponta a ponta do processo.',
          },
          {
            key: 'C',
            text: 'Auditor Externo.',
            explanation:
              'Incorreta. A auditoria avalia independência e conformidade a posteriori, sem gerir ou deter a propriedade operacional do processo.',
          },
          {
            key: 'D',
            text: 'Chefe de Departamento Funcional exclusivo da primeira etapa.',
            explanation:
              'Incorreta. O gestor funcional possui visão vertical restrita ao seu setor; deixar o processo sem dono horizontal reforça silos departamentais.',
          },
          {
            key: 'E',
            text: 'Administrador de Banco de Dados (DBA).',
            explanation:
              'Incorreta. O DBA cuida da infraestrutura, integridade e desempenho de bancos de dados, não da governança de negócio do processo.',
          },
        ],
        correct_option: 'A',
        general_commentary:
          'Sem um *Process Owner* nomeado, processos interfuncionais ficam "órfãos" entre departamentos: cada chefe otimiza seu próprio setor em detrimento do resultado global.',
        legal_or_normative_ref: 'ABPMP BPM CBOK v3.0 / v4.0 — Governança e Papéis em BPM',
        tags: ['Process Owner', 'Governança', 'BPM CBOK', 'Papéis'],
      },
      {
        id: 'esp-06-6-q2',
        difficulty: 'medium',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Correlacione as abordagens de melhoria contínua ao seu foco central de atuação e assinale a alternativa correta:\n\n1. Lean\n2. Six Sigma (DMAIC)\n3. Teoria das Restrições (TOC)\n\n( ) Redução da variabilidade e eliminação de defeitos com base em análise estatística rigorosa.\n( ) Identificação e gerenciamento sistemático do gargalo que limita o ganho global do sistema.\n( ) Maximização do valor ao cliente pela eliminação de desperdícios e estabelecimento de fluxo contínuo.',
        options: [
          {
            key: 'A',
            text: '1 – 2 – 3.',
            explanation:
              'Incorreta. Inverte todos os pares: variabilidade estatística é Six Sigma (2), gargalo é TOC (3) e eliminação de desperdícios é Lean (1).',
          },
          {
            key: 'B',
            text: '3 – 2 – 1.',
            explanation:
              'Incorreta. A primeira descrição pertence ao Six Sigma (2) e a segunda à Teoria das Restrições (3).',
          },
          {
            key: 'C',
            text: '2 – 1 – 3.',
            explanation:
              'Incorreta. A segunda descrição (gargalo) é da TOC (3), e a terceira (desperdícios/fluxo) é do Lean (1).',
          },
          {
            key: 'D',
            text: '1 – 3 – 2.',
            explanation:
              'Incorreta. Troca Lean (1) por Six Sigma (2) na primeira e na última afirmação.',
          },
          {
            key: 'E',
            text: '2 – 3 – 1.',
            explanation:
              'Correta! Six Sigma (2) foca redução estatística da variabilidade/defeitos (DMAIC); TOC (3) foca a restrição/gargalo do sistema; Lean (1) foca eliminação de desperdícios e fluxo de valor.',
          },
        ],
        correct_option: 'E',
        general_commentary:
          'Associação direta para provas: **Lean** → desperdício/fluxo; **Six Sigma** → variabilidade/estatística (3,4 DPMO); **TOC** → restrição/gargalo.',
        legal_or_normative_ref: 'ABPMP BPM CBOK v3.0 / v4.0 — Transformação de Processos e Metodologias de Melhoria',
        tags: ['Lean', 'Six Sigma', 'DMAIC', 'TOC'],
      },
      {
        id: 'esp-06-6-q3',
        difficulty: 'hard',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Ao aplicar a Teoria das Restrições (TOC) de Eliyahu Goldratt após identificar que a etapa de parecer jurídico é o principal gargalo do processo de celebração de convênios em uma IFES, o analista de processos deve seguir rigorosamente os passos de focalização da TOC. Qual é a sequência correta imediatamente após identificar a restrição?',
        options: [
          {
            key: 'A',
            text: 'Elevar imediatamente a restrição contratando novos procuradores, depois ignorar as demais etapas e encerrar o ciclo.',
            explanation:
              'Incorreta. Na TOC, investir para elevar a capacidade (passo 4) só ocorre **depois** de explorar ao máximo o recurso existente e subordinar os demais processos a ele; além disso, o ciclo nunca se encerra (evitar inércia).',
          },
          {
            key: 'B',
            text: 'Subordinar o gargalo ao ritmo da etapa mais rápida, eliminar os controles de qualidade e padronizar via SDCA.',
            explanation:
              'Incorreta. É o contrário: as **demais etapas** (não gargalos) é que devem ser subordinadas ao ritmo do gargalo, sob pena de acumular pilhas de processos em espera.',
          },
          {
            key: 'C',
            text: 'Explorar a restrição (otimizar sua utilização atual), subordinar as demais atividades à restrição, elevar a restrição (se ainda necessário) e, ao quebrá-la, voltar ao passo inicial evitando a inércia.',
            explanation:
              'Correta! Os 5 passos de Goldratt são: (1) Identificar → (2) **Explorar** (ex.: enviar processos já saneados/padronizados para não desperdiçar tempo do gargalo) → (3) **Subordinar** tudo o mais → (4) **Elevar** (aumentar capacidade) → (5) **Voltar ao passo 1**, pois o gargalo migrará para outra etapa.',
          },
          {
            key: 'D',
            text: 'Executar as fases Define, Measure e Control, substituindo o gargalo por uma automação RPA antes de analisar sua causa.',
            explanation:
              'Incorreta. *Define, Measure, Control* pertencem ao ciclo DMAIC do Six Sigma (não aos passos da TOC), e automatizar sem análise prévia viola as boas práticas de BPM.',
          },
          {
            key: 'E',
            text: 'Aumentar ao máximo a produção das etapas anteriores ao parecer jurídico para garantir que a fila nunca fique vazia, independentemente da capacidade de saída.',
            explanation:
              'Incorreta. Superproduzir antes do gargalo cria estoque/fila excessiva (desperdício Lean), aumenta o *lead time* e contraria o princípio de subordinação da TOC.',
          },
        ],
        correct_option: 'C',
        general_commentary:
          'Guarde a lógica econômica da TOC: **Explorar** (fazer melhor com o que já tem) e **Subordinar** (alinhar o resto ao gargalo) vêm **antes** de **Elevar** (gastar dinheiro expandindo capacidade).',
        legal_or_normative_ref: 'ABPMP BPM CBOK v3.0 / v4.0 — Transformação de Processos (Teoria das Restrições)',
        tags: ['TOC', 'Goldratt', 'Gargalo', 'Transformação de Processos'],
      },
    ],
  },

  'esp-06-7': {
    itemId: 'esp-06-7',
    readingTimeMinutes: 15,
    keywords: [
      'BPMS',
      'BPA',
      'BRMS e DMN',
      'iBPMS',
      'Process Mining',
      'RPA',
      'Low-Code',
      'ECM e GED',
    ],
    theoryMarkdown: `# Tecnologias de BPM

As tecnologias de BPM dão suporte ao ciclo de vida completo dos processos — desde o desenho colaborativo até a execução automatizada, o monitoramento em tempo real e a descoberta orientada a dados. O primeiro ponto cobrado em provas é distinguir **ferramentas de desenho/análise (BPA)** de **suítes de execução (BPMS)**.

## BPA × BPMS × iBPMS

| Categoria | Finalidade Principal | Executa em Produção? |
| --- | --- | --- |
| **BPA** (*Business Process Analysis*) | Modelagem, documentação, repositório, publicação e simulação (ex.: Bizagi Modeler) | **Não** |
| **BPMS** (*BPM Suite/System*) | Modelagem, **execução** (motor BPMN 2.0), integração, formulários, regras e monitoramento | **Sim** |
| **iBPMS** (*Intelligent BPMS*) | BPMS enriquecido com **IA/ML**, *analytics* avançado, CEP (*Complex Event Processing*), colaboração e decisões adaptativas em tempo real | **Sim (inteligente)** |

## Componentes Arquiteturais de um BPMS

- **Motor de Processos (*Process Engine*):** interpreta e executa modelos **BPMN 2.0**, controla instâncias, *tokens*, filas de tarefas humanas (*worklists*) e temporizadores.
- **Repositório de Processos:** armazena modelos, artefatos, versões e metadados com governança e rastreabilidade.
- **BRMS (*Business Rules Management System*) e DMN:** desacopla regras de decisão complexas do fluxo. A **tríade OMG** reúne **BPMN** (fluxos estruturados), **DMN** (*Decision Model and Notation* — regras/tabelas de decisão) e **CMMN** (*Case Management Model and Notation* — casos adaptativos/não estruturados).
- **BAM (*Business Activity Monitoring*):** painéis e alertas em tempo real sobre KPIs e SLAs.
- **Camada de Integração (SOA / APIs REST-SOAP / ESB / mensageria):** conecta o BPMS a sistemas legados (ERP, SEI, sistemas acadêmicos) evitando ilhas de informação.

## *Process Mining* (Mineração de Processos)

Técnica orientada a dados (sistematizada por Wil van der Aalst) que analisa **logs de eventos (*event logs*)** reais extraídos de sistemas corporativos. Todo *event log* exige **três atributos mínimos obrigatórios**: **Case ID** (identificador da instância), **Activity** (atividade executada) e **Timestamp** (data/hora). Possui **3 vertentes**:

1. **Descoberta (*Discovery*):** gera automaticamente o modelo real (AS-IS) a partir do log, **sem** modelo prévio.
2. **Verificação de Conformidade (*Conformance Checking*):** compara um **modelo esperado** com o **log real**, apontando desvios, atalhos e violações.
3. **Melhoria / Aprimoramento (*Enhancement*):** enriquece ou repara o modelo existente usando métricas do log (gargalos, durações, custos).

## RPA × BPMS, *Low-Code* e ECM/GED

- **RPA (*Robotic Process Automation*):** robôs de software que automatizam **tarefas repetitivas e baseadas em regras**, geralmente pela **interface gráfica (UI)** (útil em legados sem API). É automação **tática de tarefa**; o **BPMS** faz **orquestração ponta a ponta** (pessoas + APIs + robôs). São tecnologias **complementares** (base da *hiperautomação*).
- ***Low-Code*:** desenvolvimento visual com pouco código manual, acelerando criação de formulários e fluxos (exige governança para evitar *shadow IT*).
- **ECM / GED:** gestão eletrônica do ciclo de vida de **documentos e conteúdos não estruturados** (captura, indexação, versionamento, guarda e temporalidade), frequentemente integrada às tarefas do BPMS (ex.: processos digitais no setor público).

> **Atenção de Prova (FAPEC):** **RPA não substitui BPMS!** Enquanto o RPA imita ações humanas em tarefas pontuais na tela (UI), o BPMS orquestra o processo inteiro ponta a ponta. E em **Process Mining**, decore o tripé mínimo do *event log*: **Case ID + Activity + Timestamp**.`,
    review: {
      summaryBullets: [
        '**BPA × BPMS × iBPMS:** BPA só modela/analisa; BPMS **executa** e orquestra; iBPMS adiciona **IA, CEP e *analytics* em tempo real**.',
        '**Tríade OMG:** **BPMN** (fluxo estruturado), **DMN** (regras/decisões — BRMS) e **CMMN** (casos não estruturados/adaptativos).',
        '***Process Mining* (3 tipos):** **Descoberta** (cria modelo do log), **Conformidade** (modelo × log) e **Melhoria** (enriquece modelo).',
        '**Event log mínimo:** **Case ID** (instância) + **Activity** (etapa) + **Timestamp** (data/hora).',
        '**RPA × BPMS:** RPA automatiza **tarefas repetitivas** (geralmente via UI); BPMS **orquestra o processo ponta a ponta** — são complementares.',
      ],
      mindMapMarkdown: `- Tecnologias de BPM
  - Plataformas
    - BPA (modelagem/análise — não executa)
    - BPMS (engine BPMN 2.0 + repositório + BAM + integração)
    - iBPMS (BPMS + IA/ML + CEP + analytics)
  - Tríade OMG & Regras
    - BPMN (processos estruturados)
    - DMN / BRMS (regras de negócio)
    - CMMN (gestão de casos)
  - Process Mining
    - Log mínimo: Case ID + Activity + Timestamp
    - Descoberta (sem modelo prévio)
    - Conformidade (modelo vs log)
    - Melhoria / Enhancement (enriquecer)
  - Tecnologias Complementares
    - RPA (tarefas repetitivas / UI)
    - Low-Code (agilidade visual)
    - ECM / GED (documentos não estruturados)
    - SOA / APIs / ESB (integração)`,
      examTraps: [
        'Afirmar que **ferramentas de desenho (BPA)** executam instâncias reais de processos em produção: a execução exige o **motor (*engine*) de um BPMS**.',
        'Dizer que o **RPA substitui o BPMS** na orquestração ponta a ponta: RPA atua no nível de **tarefa** (tático, geralmente via UI), sendo orquestrado pelo BPMS em arquiteturas de hiperautomação.',
        'Confundir os 3 tipos de ***Process Mining***: **Descoberta** não usa modelo prévio; **Conformidade** compara modelo existente × log real; **Melhoria** estende/repara o modelo com dados de desempenho.',
        'Trocar **DMN** (regras e tabelas de decisão) por **CMMN** (gestão de casos flexíveis/orientados ao conhecimento).',
      ],
      checklist: [
        {
          id: 'esp-06-7-c1',
          label: 'Diferencio BPA, BPMS e iBPMS e descrevo os componentes internos de um BPMS.',
        },
        {
          id: 'esp-06-7-c2',
          label: 'Sei distinguir BPMN, DMN e CMMN (tríade OMG) e o papel do BRMS.',
        },
        {
          id: 'esp-06-7-c3',
          label: 'Domino os 3 atributos mínimos do event log e os 3 tipos de Process Mining.',
        },
        {
          id: 'esp-06-7-c4',
          label: 'Explico as diferenças e a complementaridade entre RPA, BPMS, Low-Code e ECM/GED.',
        },
      ],
      flashcards: [
        {
          id: 'esp-06-7-f1',
          front: 'Quais são os 3 atributos mínimos obrigatórios de um event log para aplicar Process Mining?',
          back: '**Case ID** (identificador único da instância do processo), **Activity** (nome do evento/atividade executada) e **Timestamp** (carimbo de data e hora da ocorrência).',
        },
        {
          id: 'esp-06-7-f2',
          front: 'O que caracteriza um iBPMS (Intelligent BPMS) frente a um BPMS tradicional?',
          back: 'A incorporação nativa de recursos inteligentes em tempo real: **IA/Machine Learning**, *analytics* preditivo/prescritivo, **CEP** (*Complex Event Processing*), colaboração avançada e suporte a decisões dinâmicas.',
        },
        {
          id: 'esp-06-7-f3',
          front: 'Quando o RPA é especialmente vantajoso em comparação a uma integração direta por API?',
          back: 'Quando há necessidade de automatizar rapidamente **tarefas repetitivas e baseadas em regras** envolvendo **sistemas legados que não possuem APIs** disponíveis ou cuja modificação interna é inviável/onerosa.',
        },
        {
          id: 'esp-06-7-f4',
          front: 'Qual é o papel de um ECM/GED integrado a um BPMS no setor público?',
          back: 'Gerenciar o ciclo de vida de **documentos e conteúdos não estruturados** (captura, indexação, versionamento, assinatura, controle de acesso e tabela de temporalidade) vinculados às instâncias do fluxo orquestrado pelo BPMS.',
        },
      ],
    },
    questions: [
      {
        id: 'esp-06-7-q1',
        difficulty: 'easy',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Uma equipe da AGETIC/UFMS precisa diferenciar dois softwares em um Estudo Técnico Preliminar (ETP): o Software X permite desenhar diagramas BPMN 2.0, gerar documentação e simular tempos, mas não executa instâncias reais; já o Software Y contém motor de execução BPMN 2.0, repositório versionado, portal de tarefas para servidores, camada de integração via APIs e monitoramento BAM em produção. Os softwares X e Y classificam-se, respectivamente, como:',
        options: [
          {
            key: 'A',
            text: 'BPMS e BPA.',
            explanation:
              'Incorreta. A classificação está invertida: BPA apenas modela/analisa, enquanto BPMS executa e monitora em produção.',
          },
          {
            key: 'B',
            text: 'RPA e GED.',
            explanation:
              'Incorreta. RPA automatiza tarefas via robôs de software, e GED gerencia documentos eletrônicos; nenhum corresponde aos perfis descritos.',
          },
          {
            key: 'C',
            text: 'BRMS e ESB.',
            explanation:
              'Incorreta. BRMS é motor de regras de negócio e ESB é barramento de integração — ambos são componentes específicos, não ferramentas completas de modelagem e suíte BPMS.',
          },
          {
            key: 'D',
            text: 'BPA (ferramenta de modelagem/análise) e BPMS.',
            explanation:
              'Correta! Ferramentas **BPA** concentram-se em modelagem, documentação, análise e simulação (sem execução em produção), enquanto **BPMS** (*Business Process Management Suite*) engloba o motor de execução, repositório, formulários, integrações e BAM.',
          },
          {
            key: 'E',
            text: 'Process Mining e CMMN.',
            explanation:
              'Incorreta. *Process Mining* descobre e analisa processos a partir de logs de eventos; CMMN é uma notação OMG para gestão de casos.',
          },
        ],
        correct_option: 'D',
        general_commentary:
          'Dica rápida: desenhou e documentou, mas não roda em produção? É **BPA** (modelador). Tem *engine* executando instâncias reais, filas de tarefas, integrações e BAM? É **BPMS**.',
        legal_or_normative_ref: 'ABPMP BPM CBOK v3.0 / v4.0 — Área de Conhecimento Tecnologias de BPM',
        tags: ['BPMS', 'BPA', 'Engine BPMN', 'Tecnologias BPM'],
      },
      {
        id: 'esp-06-7-q2',
        difficulty: 'medium',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'A auditoria interna da UFMS extraiu os registros de eventos (event logs) do sistema de tramitação eletrônica de compras — contendo identificador do processo (Case ID), atividade executada (Activity) e data/hora (Timestamp) — e os confrontou com o modelo BPMN oficial aprovado em norma, visando identificar atalhos não autorizados e etapas puladas na prática. Em Process Mining, essa técnica específica é denominada:',
        options: [
          {
            key: 'A',
            text: 'Descoberta de processos (Discovery).',
            explanation:
              'Incorreta. A descoberta gera automaticamente um modelo a partir do log **sem utilizar um modelo prévio** como referência.',
          },
          {
            key: 'B',
            text: 'Simulação de eventos discretos.',
            explanation:
              'Incorreta. A simulação projeta cenários futuros (*what-if*) com parâmetros probabilísticos, não confrontando logs históricos com o modelo oficial.',
          },
          {
            key: 'C',
            text: 'Verificação de conformidade (Conformance Checking).',
            explanation:
              'Correta! A verificação de conformidade recebe **duas entradas** — um modelo de processo pré-existente e um *event log* real — para detectar desvios, violações de regras, atividades ignoradas e retrabalhos.',
          },
          {
            key: 'D',
            text: 'Robotic Process Automation (RPA).',
            explanation:
              'Incorreta. RPA automatiza a execução repetitiva de tarefas, não realizando auditoria analítica entre logs e modelos.',
          },
          {
            key: 'E',
            text: 'Orquestração via barramento ESB.',
            explanation:
              'Incorreta. ESB é infraestrutura de integração de serviços/mensagens, sem relação com verificação de conformidade em mineração de processos.',
          },
        ],
        correct_option: 'C',
        general_commentary:
          'Resuma os 3 tipos de *Process Mining* pelas entradas: **Só log** → Descoberta; **Log + Modelo (comparar)** → Conformidade; **Log + Modelo (enriquecer/reparar)** → Melhoria (*Enhancement*).',
        legal_or_normative_ref: 'ABPMP BPM CBOK v4.0 — Tecnologias de BPM / Mineração de Processos (W. van der Aalst)',
        tags: ['Process Mining', 'Conformance Checking', 'Event Log', 'Auditoria'],
      },
      {
        id: 'esp-06-7-q3',
        difficulty: 'hard',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Considerando a arquitetura moderna de automação e as tecnologias de suporte a BPM (BPMS, iBPMS, BRMS/DMN, RPA, Low-Code e ECM/GED), assinale a alternativa correta.',
        options: [
          {
            key: 'A',
            text: 'O RPA substitui integralmente o BPMS em processos interfuncionais complexos, pois gerencia melhor o estado de longa duração, o versionamento de modelos e os acordos de SLA ponta a ponta.',
            explanation:
              'Incorreta. O gerenciamento de estado de longa duração, exceções, SLAs e orquestração ponta a ponta é papel do **BPMS**; o RPA atua de forma complementar em tarefas repetitivas pontuais.',
          },
          {
            key: 'B',
            text: 'Em uma arquitetura integrada, um BPMS pode orquestrar tarefas humanas, APIs de sistemas corporativos, regras externalizadas em BRMS/DMN, documentos versionados em ECM/GED e robôs RPA acionados para interagir com sistemas legados sem API.',
            explanation:
              'Correta! Essa é a visão de hiperautomação e arquitetura moderna de BPM: cada tecnologia cumpre seu papel complementar sob a orquestração central do BPMS, reduzindo acoplamento e ampliando governança.',
          },
          {
            key: 'C',
            text: 'A notação DMN (Decision Model and Notation) substitui a BPMN na modelagem de fluxos sequenciais e trocas de mensagem entre Pools.',
            explanation:
              'Incorreta. A DMN **complementa** a BPMN modelando a lógica de **decisões e regras de negócio** (ex.: tabelas de decisão), não substituindo o fluxo de processo.',
          },
          {
            key: 'D',
            text: 'Plataformas iBPMS eliminam a necessidade de logs de eventos e governança de dados, pois operam exclusivamente com diagramas estáticos de alto nível.',
            explanation:
              'Incorreta. Pelo contrário: iBPMS depende intensamente de dados e eventos em tempo real (CEP, IA/ML, *analytics*) para suportar decisões inteligentes durante a execução.',
          },
          {
            key: 'E',
            text: 'O uso de plataformas Low-Code elimina qualquer risco de shadow IT e dispensa políticas de segurança, versionamento e testes antes da publicação em produção.',
            explanation:
              'Incorreta. Sem governança de TI, a facilidade do *Low-Code* pode **aumentar** o *shadow IT* (aplicações paralelas fora de controle), exigindo políticas claras de segurança, versionamento e revisão.',
          },
        ],
        correct_option: 'B',
        general_commentary:
          'Na prova, desconfie de alternativas que colocam tecnologias complementares como mutuamente excludentes ("RPA substitui BPMS", "DMN substitui BPMN"). A sinergia arquitetural é a resposta padrão.',
        legal_or_normative_ref: 'ABPMP BPM CBOK v4.0 — Tecnologias de BPM e OMG BPMN/DMN/CMMN',
        tags: ['BPMS', 'RPA', 'DMN', 'iBPMS', 'Low-Code'],
      },
    ],
  },
};
