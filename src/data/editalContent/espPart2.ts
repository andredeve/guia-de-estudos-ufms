import type { EditalContentMap } from '../../types/editalContent';

export const ESP_PART2_CONTENT: EditalContentMap = {
  'esp-03-1': {
    itemId: 'esp-03-1',
    readingTimeMinutes: 14,
    keywords: [
      'Erro, Defeito e Falha',
      'Caixa-Preta (Funcional)',
      'Particionamento de Equivalência',
      'Análise do Valor Limite',
      'Caixa-Branca (Estrutural)',
      'Complexidade Ciclomática',
      'Cobertura de Desvios',
      'Mocks, Stubs e Drivers',
    ],
    theoryMarkdown: `# Teste de Software (Funcional e de Unidade)

Os testes de software constituem um conjunto de atividades voltadas a avaliar a qualidade de artefatos e reduzir o risco de falhas em operação. Segundo o **ISTQB** e o padrão **IEEE**, testes demonstram a **presença** de defeitos, nunca sua ausência absoluta — e o teste exaustivo é inviável, salvo em casos triviais.

## Cadeia Causal: Erro → Defeito → Falha

- **Erro (Engano / *Error*):** ação humana equivocada (ex.: desenvolvedor interpreta mal uma regra de matrícula ou digita \`<\` em vez de \`≤\`).
- **Defeito (Falta / *Defect / Bug*):** imperfeição inserida em um artefato (código-fonte, requisito ou especificação). Pode permanecer latente enquanto o trecho não for executado.
- **Falha (*Failure*):** manifestação observável em execução quando o sistema deixa de cumprir o comportamento esperado (ex.: aluno com média exata 6,0 é reprovado indevidamente). Também pode decorrer de fatores ambientais, como hardware ou radiação.

## Técnicas Caixa-Preta vs. Caixa-Branca

| Dimensão | Teste Caixa-Preta (Funcional) | Teste Caixa-Branca (Estrutural / Unidade) |
| --- | --- | --- |
| **Base de análise** | Especificação, requisitos e regras de negócio | Código-fonte, fluxo de controle e estrutura interna |
| **Conhecimento interno** | Não requer acesso ao código | Exige acesso e leitura do código |
| **Principais técnicas** | Particionamento de Equivalência, Valor Limite, Tabela de Decisão, Transição de Estados | Cobertura de Comandos, Desvios/Ramos, Condições, MC/DC e Caminhos Básicos |
| **Níveis típicos** | Todos (muito forte em sistema e aceitação) | Principalmente unidade e integração |

## Principais Técnicas Funcionais (Caixa-Preta)

- **Particionamento de Equivalência (PE):** divide entradas/saídas em classes válidas e inválidas com comportamento equivalente; testa-se ao menos um representante por partição.
- **Análise do Valor Limite (AVL):** explora fronteiras entre partições ordenadas, onde erros de operador relacional são mais frequentes. Para o intervalo inteiro fechado \`[1, 100]\`:
  - *AVL de 2 valores (ISTQB CTFL v4.0):* \`{0, 1, 100, 101}\` (limite + vizinho externo imediato).
  - *AVL de 3 valores:* \`{0, 1, 2, 99, 100, 101}\` (inclui o vizinho interno imediato).
- **Tabela de Decisão:** combina condições de entrada e ações correspondentes. Com \`n\` condições booleanas independentes, há até \`2ⁿ\` regras (colapsáveis quando há condição indiferente).
- **Transição de Estados:** modela estados, eventos, guardas e ações, permitindo exercitar transições válidas e inválidas (ex.: status de processo no SEI ou matrícula acadêmica).

## Teste Estrutural (Caixa-Branca), McCabe e Dublês

- **Hierarquia de cobertura:** **100% de cobertura de desvios (*branch*) garante 100% de cobertura de comandos (*statement*)**, mas a recíproca é falsa (num \`if\` sem \`else\`, testar só \`true\` cobre 100% dos comandos e apenas 50% dos desvios). Já 100% de cobertura de condição simples *não* garante 100% de decisão (ex.: \`A ∨ B\` com \`(V, F)\` e \`(F, V)\` resulta sempre em \`V\`).
- **Complexidade Ciclomática de McCabe — V(G):** mede o número de caminhos linearmente independentes no grafo de fluxo de controle (para 1 componente conexo):
  - \`V(G) = E − N + 2\` (\`E\` = arestas, \`N\` = nós);
  - \`V(G) = d + 1\` (\`d\` = nós de decisão/predicados simples);
  - \`V(G) = R\` (regiões fechadas + 1 região externa no grafo planar).
- **Dublês e isolamento em unidade:** **Stub** retorna respostas pré-programadas substituindo componente subordinado (verificação de estado); **Mock** verifica expectativas de interação — se e como foi chamado (verificação de comportamento); **Driver** invoca a unidade sob teste simulando o módulo chamador superior.

> **Atenção de Prova (FAPEC):** As bancas adoram inverter **erro, defeito e falha** e afirmar que "100% de cobertura de comandos garante 100% de desvios" (FALSO!). Lembre-se ainda: *stub* responde dados fixos; *mock* valida chamadas/interações; *driver* dispara a execução da unidade.`,
    review: {
      summaryBullets: [
        '**Cadeia ISTQB:** Erro (ação humana) → Defeito/Bug (no artefato/código) → Falha (em execução observável).',
        '**Caixa-Preta (funcional):** deriva testes dos requisitos (PE, AVL 2/3 valores, Tabela de Decisão, Transição de Estados).',
        '**Cobertura estrutural:** 100% de desvios (*branch*) implica 100% de comandos (*statement*), mas o inverso é falso.',
        '**McCabe V(G):** `E − N + 2` = `d + 1` = número de regiões; define caminhos linearmente independentes.',
        '**Dublês de teste:** Stub (simula subordinado com retorno fixo), Mock (verifica interações/chamadas) e Driver (simula chamador).',
      ],
      mindMapMarkdown: `- Teste de Software (Funcional e Unidade)
  - Fundamentos (ISTQB / IEEE)
    - Erro: engano humano
    - Defeito (Bug/Falta): imperfeição no artefato
    - Falha: desvio observável em execução
    - Princípios: prova presença (não ausência) de defeitos
  - Caixa-Preta (Funcional)
    - Particionamento de Equivalência (válidas e inválidas)
    - Análise do Valor Limite (2 valores vs. 3 valores)
    - Tabela de Decisão (até 2ⁿ regras)
    - Transição de Estados (válidas e inválidas)
  - Caixa-Branca (Estrutural / Unidade)
    - Cobertura de Comandos (Statement)
    - Cobertura de Desvios (Branch) → implica Comandos
    - Cobertura de Condição e MC/DC
    - Complexidade Ciclomática V(G) = E − N + 2 = d + 1
    - Isolamento: Stub (estado), Mock (interação), Driver (chamador)`,
      examTraps: [
        'Confundir defeito (estático no código/documento) com falha (comportamento incorreto durante a execução) ou erro (ato humano).',
        'Afirmar que 100% de cobertura de comandos garante 100% de cobertura de desvios — em um `if` sem `else`, apenas 1 caso cobre todos os comandos, deixando o desvio falso sem teste.',
        'Assumir que 100% de cobertura de condição simples garante 100% de cobertura de decisão (contraexemplo: `A ∨ B` testado com `(V,F)` e `(F,V)`).',
        'Misturar os papéis de Stub (substitui dependência retornando dados pré-definidos) e Driver (substitui o módulo superior que chama a unidade sob teste).',
      ],
      checklist: [
        { id: 'esp-03-1-c1', label: 'Sei diferenciar erro, defeito e falha com um exemplo prático de código?' },
        { id: 'esp-03-1-c2', label: 'Consigo derivar os valores exatos de AVL (2 valores e 3 valores) para qualquer intervalo inteiro?' },
        { id: 'esp-03-1-c3', label: 'Sei calcular V(G) tanto por E − N + 2 quanto por d + 1 (incluindo decisões compostas)?' },
        { id: 'esp-03-1-c4', label: 'Consigo distinguir Stub, Mock e Driver quanto à direção da chamada e ao tipo de verificação?' },
      ],
      flashcards: [
        {
          id: 'esp-03-1-f1',
          front: 'Qual é a diferença entre erro, defeito e falha segundo o ISTQB?',
          back: 'Erro é a ação humana equivocada; Defeito (bug/falta) é a imperfeição no código ou documento gerada pelo erro; Falha é a manifestação observável do defeito durante a execução do sistema.',
        },
        {
          id: 'esp-03-1-f2',
          front: 'Para o intervalo inteiro válido [10, 50], quais são os valores na AVL de 2 valores e de 3 valores?',
          back: 'AVL 2 valores: {9, 10, 50, 51} (4 valores). AVL 3 valores: {9, 10, 11, 49, 50, 51} (6 valores).',
        },
        {
          id: 'esp-03-1-f3',
          front: '100% de cobertura de desvios implica 100% de cobertura de comandos? E o inverso?',
          back: 'Sim: 100% de desvios (branches) garante 100% de comandos executáveis. O inverso é FALSO (ex.: um `if` sem `else` executado apenas com condição verdadeira).',
        },
        {
          id: 'esp-03-1-f4',
          front: 'Qual é a diferença essencial entre Stub e Mock?',
          back: 'Stub fornece respostas pré-programadas para o teste verificar o estado/saída resultante; Mock contém expectativas e verifica o comportamento/interação (se foi chamado, quantas vezes e com quais argumentos).',
        },
      ],
    },
    questions: [
      {
        id: 'esp-03-1-q1',
        difficulty: 'easy',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Durante a implementação da regra de aprovação do sistema acadêmico da UFMS ("aprovado se média ≥ 6,0"), um desenvolvedor, por distração, escreveu `if (media > 6.0)` no código-fonte. Meses depois, ao fechar o semestre, um discente com média exata 6,0 foi listado como reprovado no boletim. Conforme a terminologia do ISTQB e do padrão IEEE, a distração do desenvolvedor, a expressão `media > 6.0` no código e a reprovação indevida no boletim correspondem, respectivamente, a:',
        options: [
          {
            key: 'A',
            text: 'Defeito, falha e erro.',
            explanation: 'Incorreta. A ordem está trocada: defeito é a imperfeição no código, não a ação humana, e erro não é a manifestação final em execução.',
          },
          {
            key: 'B',
            text: 'Falha, erro e defeito.',
            explanation: 'Incorreta. Falha é o evento observável na execução (reprovação indevida), não o lapso humano inicial.',
          },
          {
            key: 'C',
            text: 'Erro, defeito e falha.',
            explanation: 'Correta! Na cadeia causal do ISTQB/IEEE: o lapso humano é o erro (mistake/error); o operador incorreto gravado no código é o defeito (defect/fault/bug); e a reprovação indevida exibida na execução é a falha (failure).',
          },
          {
            key: 'D',
            text: 'Erro, falha e incidente de requisito.',
            explanation: 'Incorreta. O código incorreto antes de ser executado é um defeito (estático), ainda não uma falha (dinâmica).',
          },
          {
            key: 'E',
            text: 'Defeito, erro e anomalia estrutural.',
            explanation: 'Incorreta. O engano humano é classificado como erro, e o problema registrado no código-fonte é o defeito.',
          },
        ],
        correct_option: 'C',
        general_commentary:
          'Memorize a sequência causal: Humano comete ERRO → introduz DEFEITO (estático no artefato) → execução dispara FALHA (dinâmica e observável).',
        legal_or_normative_ref: 'ISTQB Standard Glossary of Terms Used in Software Testing / CTFL Syllabus v4.0, Seção 1.2.',
        tags: ['ISTQB', 'Erro Defeito Falha', 'Fundamentos de Teste', 'Qualidade'],
      },
      {
        id: 'esp-03-1-q2',
        difficulty: 'medium',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'No módulo de pós-graduação de uma IFES, o campo "Créditos da Disciplina Eletiva" aceita exclusivamente números inteiros no intervalo fechado de 2 a 8 (inclusive). Aplicando as técnicas de teste caixa-preta de Particionamento de Equivalência (PE) e Análise do Valor Limite (AVL) de 2 valores (padrão ISTQB CTFL v4.0) para inteiros, o número total de partições (válidas e inválidas) e o conjunto mínimo de valores da AVL de 2 valores são, respectivamente:',
        options: [
          {
            key: 'A',
            text: '3 partições; {1, 2, 8, 9}.',
            explanation: 'Correta! As 3 partições inteiras são: inválida inferior (≤ 1), válida (2 a 8) e inválida superior (≥ 9). Na AVL de 2 valores, cada fronteira recebe o valor limite e seu vizinho adjacente na outra partição: {1, 2} na fronteira inferior e {8, 9} na superior.',
          },
          {
            key: 'B',
            text: '2 partições; {2, 8}.',
            explanation: 'Incorreta. Há duas partições inválidas distintas (uma abaixo de 2 e outra acima de 8), totalizando 3 partições; além disso, {2, 8} omite os valores externos imediatos (1 e 9).',
          },
          {
            key: 'C',
            text: '3 partições; {1, 2, 3, 7, 8, 9}.',
            explanation: 'Incorreta. O conjunto {1, 2, 3, 7, 8, 9} corresponde à Análise do Valor Limite de 3 valores (que inclui os vizinhos internos 3 e 7), e não à de 2 valores solicitada no enunciado.',
          },
          {
            key: 'D',
            text: '4 partições; {0, 2, 8, 10}.',
            explanation: 'Incorreta. Existem 3 partições inteiras (≤ 1, [2..8], ≥ 9), e os vizinhos imediatos de 2 e 8 no domínio dos inteiros são 1 e 9, não 0 e 10.',
          },
          {
            key: 'E',
            text: '3 partições; {0, 1, 2, 8, 9, 10}.',
            explanation: 'Incorreta. Os valores 0 e 10 não pertencem às fronteiras imediatas do intervalo [2, 8], gerando redundância desnecessária nas partições inválidas.',
          },
        ],
        correct_option: 'A',
        general_commentary:
          'Fique atento ao enunciado: AVL de 2 valores usa {min−1, min, max, max+1} (4 valores para um intervalo fechado); AVL de 3 valores usa {min−1, min, min+1, max−1, max, max+1} (6 valores).',
        legal_or_normative_ref: 'ISTQB CTFL Syllabus v4.0, Seção 4.2 (Técnicas de Teste Caixa-Preta) / ISO/IEC/IEEE 29119-4.',
        tags: ['Caixa-Preta', 'Particionamento de Equivalência', 'Valor Limite', 'ISTQB'],
      },
      {
        id: 'esp-03-1-q3',
        difficulty: 'hard',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Um analista de TI da UFMS modelou uma função crítica em um grafo de fluxo de controle conexo contendo 9 nós (N = 9) e 12 arestas (E = 12), com decisões binárias simples. Ao planejar os testes de unidade caixa-branca dessa função, assinale a alternativa que apresenta corretamente a Complexidade Ciclomática de McCabe V(G) e uma propriedade verdadeira sobre cobertura estrutural e dublês de teste:',
        options: [
          {
            key: 'A',
            text: 'V(G) = 3; atingir 100% de cobertura de comandos implica automaticamente atingir 100% de cobertura de desvios.',
            explanation: 'Incorreta. V(G) = 12 − 9 + 2 = 5 (não 3, pois faltou somar 2). Além disso, 100% de comandos não implica 100% de desvios.',
          },
          {
            key: 'B',
            text: 'V(G) = 5; atingir 100% de cobertura de condição simples implica automaticamente atingir 100% de cobertura de decisão.',
            explanation: 'Incorreta. Embora V(G) = 5 esteja correto, 100% de condição simples não garante 100% de decisão (ex.: em `A ∨ B`, os pares `(V, F)` e `(F, V)` testam V e F de cada condição, mas a decisão só resulta em V).',
          },
          {
            key: 'C',
            text: 'V(G) = 4; um stub tem como função principal invocar a função sob teste simulando o módulo chamador superior.',
            explanation: 'Incorreta. V(G) = 5 (4 é o número de nós de decisão `d`, devendo-se somar 1). Ademais, quem invoca a unidade sob teste é o *driver*, não o *stub*.',
          },
          {
            key: 'D',
            text: 'V(G) = 6; um mock apenas devolve dados fixos pré-programados e nunca valida a quantidade ou os argumentos das chamadas recebidas.',
            explanation: 'Incorreta. V(G) = 12 − 9 + 2 = 5 (não 6). Além disso, a definição apresentada descreve um *stub*, enquanto o *mock* verifica expectativas de interação (chamadas, ordem e argumentos).',
          },
          {
            key: 'E',
            text: 'V(G) = 5 (equivalente a 4 nós de predicado simples); atingir 100% de cobertura de desvios garante 100% de cobertura de comandos, e um mock permite verificar interações esperadas com dependências.',
            explanation: 'Correta! Aplicando McCabe: V(G) = E − N + 2 = 12 − 9 + 2 = 5, o que corresponde a d = V(G) − 1 = 4 predicados simples. Na hierarquia estrutural, 100% de desvios (branch) subsume 100% de comandos (statement), e *mocks* realizam verificação baseada em comportamento/interação.',
          },
        ],
        correct_option: 'E',
        general_commentary:
          'Lembre as duas fórmulas equivalentes de McCabe para grafo conexo: V(G) = E − N + 2 e V(G) = d + 1. Portanto, E − N + 2 = 12 − 9 + 2 = 5 → d = 4 nós de decisão.',
        legal_or_normative_ref: 'McCabe (1976) / Pressman & Maxim, Engenharia de Software / ISO/IEC/IEEE 29119-4.',
        tags: ['Caixa-Branca', 'Complexidade Ciclomática', 'Cobertura de Código', 'Mocks e Stubs'],
      },
    ],
  },

  'esp-03-2': {
    itemId: 'esp-03-2',
    readingTimeMinutes: 14,
    keywords: [
      'Níveis de Teste',
      'Integração Top-Down e Bottom-Up',
      'Teste de Regressão',
      'Smoke e Sanity Test',
      'Carga e Estresse',
      'Testes Alfa e Beta',
      'Pirâmide de Testes',
      'Modelo V (V-Model)',
    ],
    theoryMarkdown: `# Estratégias de Testes de Software

Uma estratégia de testes organiza **o quê, quando e como** testar ao longo do ciclo de vida do software, articulando níveis, abordagens de integração, tipos funcionais e não funcionais, além da proporção ideal de automação.

## Níveis de Teste e o Modelo V (*V-Model*)

No **Modelo V**, cada fase de definição/projeto (lado esquerdo) planeja antecipadamente seu nível de teste correspondente (lado direito), unindo **verificação** (*construir o produto corretamente*) e **validação** (*construir o produto certo*):

- **Requisitos do Usuário/Negócio ↔ Teste de Aceitação:** valida o valor de negócio e critérios contratuais. Inclui:
  - *Teste Alfa (Alpha):* conduzido por usuários potenciais ou equipe independente no **ambiente da organização desenvolvedora** (controlado).
  - *Teste Beta:* conduzido por usuários finais em seus **ambientes reais**, sem controle direto da equipe de desenvolvimento.
- **Especificação de Requisitos do Sistema ↔ Teste de Sistema:** avalia o sistema completo, integrado e ponta a ponta (requisitos funcionais e não funcionais).
- **Arquitetura / Projeto de Alto Nível ↔ Teste de Integração:** verifica interfaces, contratos e comunicação entre módulos ou sistemas.
- **Projeto Detalhado ↔ Teste de Unidade (Componente):** testa funções, métodos ou classes isoladamente (base do V: Codificação).

## Estratégias de Teste de Integração

| Abordagem | Tipo | Ordem de Integração | Auxiliares Necessários | Característica Principal |
| --- | --- | --- | --- | --- |
| **Big Bang** | Não incremental | Todos os módulos de uma vez | Mínimos | Difícil isolar a causa raiz dos defeitos |
| **Top-Down** | Incremental | Do módulo raiz/principal para os inferiores | **Stubs** (simulam subordinados) | Valida controle principal e fluxos cedo |
| **Bottom-Up** | Incremental | Dos módulos folha/inferiores para o topo | **Drivers** (invocam subordinados) | Valida rotinas utilitárias/dados cedo; UI por último |
| **Sanduíche (Híbrida)** | Incremental | Top-Down em cima + Bottom-Up embaixo | **Stubs e Drivers** | Converge na camada intermediária; paralelismo |

## Tipos de Teste: Reexecução e Não Funcionais

- **Teste de Fumaça (*Smoke Test*):** verificação **larga e rasa** das funções críticas logo após um novo *build* para decidir se ele está estável o bastante para testes aprofundados.
- **Teste de Sanidade (*Sanity Test*):** verificação **estreita e profunda** após pequena correção/ajuste para conferir rapidamente se a área alterada funciona antes de rodar a regressão completa.
- **Teste de Regressão:** reexecuta testes em partes **não modificadas** para garantir que mudanças ou correções não introduziram efeitos colaterais.
- **Testes Não Funcionais:**
  - *Desempenho:* tempo de resposta, vazão (*throughput*) e consumo de recursos.
  - *Carga (Load):* avalia comportamento sob demanda **esperada** e picos previstos (ex.: 25.000 alunos na matrícula da UFMS).
  - *Estresse (Stress):* leva o sistema **além dos limites especificados** para achar o ponto de ruptura e avaliar recuperação.
  - *Usabilidade e Segurança:* facilidade de uso/acessibilidade e proteção de confidencialidade, integridade e disponibilidade.

## Pirâmide de Testes de Mike Cohn

Propõe concentrar a automação na base e reduzir testes pesados no topo:
1. **Base (muitos, rápidos, baratos, isolados):** Testes de **Unidade**.
2. **Meio (moderados):** Testes de **Serviço / API / Integração**.
3. **Topo (poucos, lentos, caros, frágeis):** Testes de **UI / Ponta a Ponta (E2E)**.

O antipadrão inverso é o **Cone de Sorvete (*Ice Cream Cone*)**, com excesso de testes manuais/E2E e base unitária escassa.

> **Atenção de Prova (FAPEC):** Não troque **Top-Down (usa stubs)** por **Bottom-Up (usa drivers)**! Mnemônico: *Top-Down* desce para o **S**olo (**S**tubs); *Bottom-Up* sobe **D**irigindo (**D**rivers). E diferencie **Carga** (dentro do pico esperado) de **Estresse** (acima do limite máximo).`,
    review: {
      summaryBullets: [
        '**Integração:** Top-Down usa **stubs**; Bottom-Up usa **drivers**; Sanduíche usa ambos; Big Bang é não incremental.',
        '**Alfa vs. Beta:** Alfa ocorre nas instalações do desenvolvedor (controlado); Beta ocorre no ambiente real do cliente.',
        '**Smoke vs. Sanity:** Smoke é largo e raso (saúde do build); Sanity é estreito e profundo (área recém-alterada).',
        '**Carga vs. Estresse:** Carga testa volume esperado/pico normal; Estresse ultrapassa os limites para testar ruptura e recuperação.',
        '**Pirâmide de Mike Cohn:** Unidade (base larga) → Serviço/API (meio) → UI/E2E (topo estreito); inverso = Cone de Sorvete.',
      ],
      mindMapMarkdown: `- Estratégias de Testes
  - Níveis (Modelo V)
    - Unidade ↔ Projeto Detalhado
    - Integração ↔ Arquitetura
      - Big Bang (não incremental)
      - Top-Down (stubs)
      - Bottom-Up (drivers)
      - Sanduíche (stubs + drivers)
    - Sistema ↔ Requisitos do Sistema
    - Aceitação ↔ Requisitos de Negócio (Alfa e Beta)
  - Tipos de Reexecução
    - Smoke Test (largo e raso / aceitação de build)
    - Sanity Test (estreito e profundo / pós-ajuste)
    - Regressão (garante ausência de efeitos colaterais)
  - Testes Não Funcionais
    - Desempenho, Carga (limite normal), Estresse (além do limite)
    - Usabilidade e Segurança
  - Pirâmide de Testes (Mike Cohn)
    - Base: Unidade | Meio: Serviço/API | Topo: UI/E2E`,
      examTraps: [
        'Inverter o uso de stubs e drivers entre integração Top-Down (stubs) e Bottom-Up (drivers).',
        'Afirmar que o teste Beta é realizado em ambiente controlado pelo desenvolvedor — na verdade, esse é o teste Alfa.',
        'Confundir teste de carga (avaliar desempenho dentro da demanda esperada) com teste de estresse (submeter o sistema a condições extremas acima da capacidade nominal).',
        'Inverter a Pirâmide de Mike Cohn colocando maior volume de testes automatizados na camada de UI/E2E por "simular melhor o usuário".',
      ],
      checklist: [
        { id: 'esp-03-2-c1', label: 'Sei mapear os 4 pares do Modelo V (fases de desenvolvimento × níveis de teste)?' },
        { id: 'esp-03-2-c2', label: 'Consigo comparar Big Bang, Top-Down, Bottom-Up e Sanduíche com vantagens e desvantagens?' },
        { id: 'esp-03-2-c3', label: 'Diferencio Smoke, Sanity e Regressão em cenários práticos de entrega?' },
        { id: 'esp-03-2-c4', label: 'Sei explicar as 3 camadas da Pirâmide de Mike Cohn e o antipadrão Cone de Sorvete?' },
      ],
      flashcards: [
        {
          id: 'esp-03-2-f1',
          front: 'Quais auxiliares são necessários nas estratégias de integração Top-Down, Bottom-Up e Sanduíche?',
          back: 'Top-Down usa stubs; Bottom-Up usa drivers; Sanduíche (híbrida) usa stubs nas camadas superiores e drivers nas camadas inferiores.',
        },
        {
          id: 'esp-03-2-f2',
          front: 'Qual é a diferença entre Teste de Fumaça (Smoke) e Teste de Sanidade (Sanity)?',
          back: 'Smoke é amplo e superficial ("largo e raso"), avaliando se um novo build está estável para testes. Sanity é focado e específico ("estreito e profundo"), verificando rapidamente uma área alterada após pequena correção.',
        },
        {
          id: 'esp-03-2-f3',
          front: 'No que consiste o antipadrão "Cone de Sorvete" em automação de testes?',
          back: 'É a inversão da Pirâmide de Mike Cohn: poucos testes de unidade, quantidade moderada de integração e excesso de testes lentos, caros e frágeis de UI/E2E e manuais.',
        },
        {
          id: 'esp-03-2-f4',
          front: 'Diferencie Teste Alfa e Teste Beta no nível de aceitação.',
          back: 'Alfa é feito por usuários potenciais/equipe independente nas instalações controladas do desenvolvedor. Beta é feito por usuários reais em seus próprios ambientes, sem supervisão direta do desenvolvedor.',
        },
      ],
    },
    questions: [
      {
        id: 'esp-03-2-q1',
        difficulty: 'easy',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'A equipe de desenvolvimento de um novo portal de bolsas da UFMS decidiu realizar o teste de integração de forma incremental, iniciando pelos módulos de nível mais baixo (acesso a banco de dados e utilitários de cálculo) e agrupando-os progressivamente em direção à interface principal. Para executar essa estratégia antes que os módulos superiores estejam prontos, a estratégia escolhida e os componentes simuladores necessários são, respectivamente:',
        options: [
          {
            key: 'A',
            text: 'Integração Top-Down e stubs.',
            explanation: 'Incorreta. Top-Down inicia pelo módulo principal/superior e desce rumo aos subordinados, o que é o oposto do descrito.',
          },
          {
            key: 'B',
            text: 'Integração Bottom-Up e drivers.',
            explanation: 'Correta! Na integração Bottom-Up (ascendente), os módulos folha/inferiores são integrados primeiro em clusters e acionados por *drivers* (condutores) que simulam os módulos chamadores superiores ainda indisponíveis.',
          },
          {
            key: 'C',
            text: 'Integração Bottom-Up e stubs.',
            explanation: 'Incorreta. A estratégia é Bottom-Up, mas ela dispensa stubs para os níveis já construídos abaixo, exigindo *drivers* para invocá-los.',
          },
          {
            key: 'D',
            text: 'Integração Big Bang e mocks de interface.',
            explanation: 'Incorreta. Big Bang é uma abordagem não incremental que integra todos os módulos simultaneamente de uma única vez.',
          },
          {
            key: 'E',
            text: 'Integração Sanduíche e exclusivamente stubs.',
            explanation: 'Incorreta. A integração Sanduíche combina Top-Down e Bottom-Up simultaneamente e requer tanto stubs quanto drivers.',
          },
        ],
        correct_option: 'B',
        general_commentary:
          'Bottom-Up sobe a partir da base usando *drivers* (chamadores). Top-Down desce a partir do topo usando *stubs* (subordinados simulados).',
        legal_or_normative_ref: 'Pressman & Maxim, Engenharia de Software / ISTQB CTFL Syllabus v4.0, Seção 2.2.',
        tags: ['Teste de Integração', 'Bottom-Up', 'Drivers', 'Estratégias de Teste'],
      },
      {
        id: 'esp-03-2-q2',
        difficulty: 'medium',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Ao auditar a suíte automatizada de um sistema institucional, um Analista de TI constatou o seguinte cenário: 65% dos testes eram de interface gráfica ponta a ponta (E2E via navegador), 25% eram testes de API/serviço e apenas 10% eram testes de unidade. A suíte levava 3 horas para executar e falhava com frequência por pequenas mudanças de layout. À luz da Pirâmide de Testes de Mike Cohn, esse cenário ilustra:',
        options: [
          {
            key: 'A',
            text: 'A aplicação ideal da Pirâmide de Testes, pois testes E2E garantem maior isolamento de defeitos e menor custo de manutenção.',
            explanation: 'Incorreta. Testes E2E têm *menor* isolamento (difícil saber onde quebrou), são mais lentos, frágeis e caros de manter.',
          },
          {
            key: 'B',
            text: 'Uma distribuição recomendada para microsserviços, visto que Mike Cohn preconiza eliminar testes de unidade em favor da camada de serviço.',
            explanation: 'Incorreta. Mike Cohn coloca os testes de unidade como a base mais ampla da pirâmide, justamente pela rapidez e baixo custo.',
          },
          {
            key: 'C',
            text: 'O modelo V invertido, no qual testes de aceitação devem ser substituídos integralmente por testes de fumaça manuais.',
            explanation: 'Incorreta. A Pirâmide de Cohn não prega substituição por testes manuais nem se chama "modelo V invertido".',
          },
          {
            key: 'D',
            text: 'O antipadrão conhecido como Cone de Sorvete (pirâmide invertida), devendo-se inverter a proporção para priorizar ampla base de testes de unidade, camada intermediária de serviços/API e topo enxuto de testes de UI/E2E.',
            explanation: 'Correta! A concentração excessiva em testes de UI/E2E com poucos testes unitários forma o antipadrão *Ice Cream Cone* (Cone de Sorvete), elevando tempo de feedback, fragilidade e custo. A Pirâmide de Mike Cohn recomenda: base larga de Unidade, meio moderado de Serviço e topo reduzido de UI.',
          },
          {
            key: 'E',
            text: 'Aderência parcial satisfatória, bastando remover todos os testes de serviço/API para atingir a estrutura de duas camadas definida por Cohn.',
            explanation: 'Incorreta. A pirâmide clássica de Mike Cohn possui três camadas (Unidade, Serviço e UI), e a camada intermediária de serviço é crucial para testar regras de negócio integradas sem a fragilidade da UI.',
          },
        ],
        correct_option: 'D',
        general_commentary:
          'Quanto mais baixo na Pirâmide de Mike Cohn, mais rápidos, baratos, isolados e numerosos são os testes; quanto mais alto (UI/E2E), mais lentos, caros, frágeis e seletivos devem ser.',
        legal_or_normative_ref: 'Cohn, M. Succeeding with Agile (2009) / ISTQB CTFL Syllabus v4.0, Seção 5.1.',
        tags: ['Pirâmide de Testes', 'Mike Cohn', 'Automação', 'Cone de Sorvete'],
      },
      {
        id: 'esp-03-2-q3',
        difficulty: 'hard',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Antes da abertura do vestibular da UFMS, cujo edital prevê pico de 20.000 acessos simultâneos, a equipe de QA planejou quatro ações: (I) executar um conjunto rápido e abrangente nas funções críticas de cada novo build para decidir se prossegue com os testes; (II) simular 45.000 acessos simultâneos para identificar o ponto de ruptura e verificar se o sistema se recupera de forma controlada; (III) liberar a versão candidata para um grupo selecionado de vestibulandos acessarem de suas próprias casas, sem supervisão direta da equipe; e (IV) mapear os testes de integração à fase correspondente no Modelo V. Assinale a classificação correta das ações I, II, III e IV:',
        options: [
          {
            key: 'A',
            text: 'I – Teste de fumaça (smoke); II – Teste de estresse; III – Teste beta; IV – Projeto de arquitetura (alto nível).',
            explanation: 'Correta! (I) Smoke test é a verificação rápida e ampla para aceitar/rejeitar um build; (II) simular 45.000 acessos (mais que o dobro do pico previsto de 20.000) para achar ruptura é teste de estresse; (III) usuários reais em ambiente próprio sem controle direto caracteriza teste beta; (IV) no Modelo V, o teste de integração corresponde ao projeto de arquitetura/alto nível.',
          },
          {
            key: 'B',
            text: 'I – Teste de sanidade (sanity); II – Teste de carga; III – Teste beta; IV – Projeto detalhado.',
            explanation: 'Incorreta. (I) é smoke (amplo para validar build), (II) excede largamente o limite esperado (estresse, não carga), e no Modelo V o projeto detalhado corresponde ao teste de *unidade*, não de integração.',
          },
          {
            key: 'C',
            text: 'I – Teste de fumaça (smoke); II – Teste de estresse; III – Teste alfa; IV – Especificação de requisitos do sistema.',
            explanation: 'Incorreta. Teste alfa ocorre nas instalações controladas do desenvolvedor, e a especificação de requisitos do sistema corresponde ao teste de *sistema* no Modelo V.',
          },
          {
            key: 'D',
            text: 'I – Teste de regressão completa; II – Teste de carga; III – Teste alfa; IV – Projeto de arquitetura (alto nível).',
            explanation: 'Incorreta. Regressão completa não é rápida nem serve como porta de entrada do build; 45.000 vs. 20.000 é estresse; acesso remoto nas casas dos usuários é teste beta.',
          },
          {
            key: 'E',
            text: 'I – Teste de sanidade (sanity); II – Teste de usabilidade; III – Teste beta; IV – Requisitos de negócio.',
            explanation: 'Incorreta. (I) é smoke, (II) é estresse (não usabilidade), e requisitos de negócio correspondem ao teste de *aceitação* no Modelo V.',
          },
        ],
        correct_option: 'A',
        general_commentary:
          'Questão integradora típica de nível difícil: cheque cada detalhe — acima do pico = estresse; na casa do usuário = beta; integração no V-Model = arquitetura; checagem inicial de build = smoke.',
        legal_or_normative_ref: 'ISTQB CTFL Syllabus v4.0 / Sommerville, Engenharia de Software / ISO/IEC 25010.',
        tags: ['Smoke Test', 'Teste de Estresse', 'Teste Beta', 'Modelo V'],
      },
    ],
  },

  'esp-03-3': {
    itemId: 'esp-03-3',
    readingTimeMinutes: 12,
    keywords: [
      'Segregação de Ambientes',
      'Staging e Homologação',
      'Massa de Dados Sintética',
      'Anonimização e LGPD',
      'Pseudonimização',
      'Containers e Docker',
      'Infraestrutura como Código',
      'Paridade Dev/Prod',
    ],
    theoryMarkdown: `# Ambiente de Testes

O **ambiente de testes** engloba hardware, software, rede, configurações, serviços externos (ou *mocks* de integração) e **massa de dados** necessários para executar testes de maneira controlada, confiável e reprodutível. Falhas de ambiente geram falsos positivos, retrabalho e risco de vazamento de dados.

## Segregação de Ambientes

Separar ambientes evita que alterações imaturas comprometam usuários reais e garante governança (promoção controlada de artefatos):

| Ambiente | Sigla | Público Principal | Finalidade |
| --- | --- | --- | --- |
| **Desenvolvimento** | DEV | Desenvolvedores | Codificação, depuração e testes de unidade; alta mutabilidade |
| **Teste / Integração** | TEST / SIT | Devs e QA | Integração contínua entre módulos/APIs e testes automatizados |
| **Garantia da Qualidade** | QA | Equipe de QA | Testes de sistema, regressão e não funcionais em *builds* controlados |
| **Homologação** | HML / UAT | Área demandante / PO | Validação de regras de negócio e aceite formal (*sign-off*) |
| **Pré-Produção** | Staging | Ops / DevOps / QA | Espelho técnico fiel de produção para ensaio de *deploy* e carga |
| **Produção** | PROD | Usuários finais | Sistema em operação; mudanças só via processo formal e automatizado |

## Massa de Dados e Conformidade com a LGPD (Lei nº 13.709/2018)

Copiar diretamente o banco de produção para DEV/TEST **viola princípios da LGPD** — como **finalidade, adequação, necessidade, segurança e prevenção** (art. 6º) — ao expor dados pessoais e sensíveis (CPF, renda, saúde, dados bancários). Alternativas adequadas:

- **Massa de Dados Sintética:** gerada artificialmente por scripts/ferramentas (ex.: *Faker*). Risco nulo de exposição de titulares reais e ótima para cobrir casos extremos raros; exige cuidado para refletir distribuições e integridade referencial reais.
- **Massa de Dados Anonimizada (art. 5º, III e XI; art. 12):** dados tratados por meios técnicos razoáveis e disponíveis para perderem a possibilidade de associação, direta ou indireta, a um indivíduo. **Não é considerada dado pessoal pela LGPD**, salvo quando o processo de anonimização puder ser revertido com esforços razoáveis.
- **Pseudonimização (art. 13, § 4º):** substitui identificadores mantendo chave/informação adicional em ambiente separado que permite reidentificação. **Continua sendo dado pessoal** sob plena incidência da LGPD!

## Containers, Virtualização, IaC e Paridade

- **Máquinas Virtuais (VMs):** virtualizam hardware via *hypervisor*, cada qual com sistema operacional convidado completo; maior isolamento, porém maior consumo de memória e inicialização lenta.
- **Containers (Docker / OCI):** virtualização em nível de SO que compartilha o **kernel do host** (isolamento via *namespaces* e *cgroups*). Leves, portáveis e com *boot* em segundos — ideais para ambientes efêmeros em CI/CD.
- **Infraestrutura como Código (IaC):** descreve servidores, redes e bancos em arquivos versionados (Terraform, Ansible, manifestos Kubernetes), eliminando o *configuration drift* (desvio gradual de configuração entre ambientes).
- **Paridade Dev/Prod (Fator X dos *12-Factor Apps*):** manter mínimas as diferenças de tempo, pessoas e ferramentas (mesmo SGBD, versões de *runtime* e políticas de rede) entre teste e produção, prevenindo o clássico *"na minha máquina funciona"*.
- **Gerenciamento de Configuração do Ambiente:** versionar migrações de esquema (Flyway/Liquibase), isolar credenciais/segredos em cofres (nunca *hardcoded*) e restaurar/limpar o estado do banco entre execuções para garantir **idempotência**.

> **Atenção de Prova (FAPEC):** Pegadinha recorrente de LGPD aplicada a TI: **dado anonimizado** (irreversível por meios razoáveis) sai do conceito de dado pessoal; já **dado pseudonimizado / mascarado de forma reversível** **permanece** dado pessoal protegido pela lei!`,
    review: {
      summaryBullets: [
        '**Pipeline de ambientes:** DEV → TEST/SIT → QA → HML (aceite de negócio) → Staging (espelho técnico) → PROD.',
        '**LGPD na massa de dados:** nunca copiar banco real de PROD sem tratamento; preferir dados sintéticos ou anonimizados.',
        '**Anonimização vs. Pseudonimização:** anonimizado (irreversível) não é dado pessoal (art. 12); pseudonimizado continua sendo dado pessoal.',
        '**Docker vs. VM:** containers compartilham o **kernel do host** (leves/efêmeros); VMs executam SO convidado completo sobre *hypervisor*.',
        '**IaC + Paridade Dev/Prod:** versionar infraestrutura combate *configuration drift* e garante reprodutibilidade dos testes.',
      ],
      mindMapMarkdown: `- Ambiente de Testes
  - Segregação de Ambientes
    - DEV (codificação e unidade)
    - TEST / QA (integração, sistema, regressão)
    - HML / UAT (aceite negocial pelo cliente)
    - Staging (espelho de produção / dry-run deploy)
    - PROD (operação final controlada)
  - Massa de Dados e LGPD
    - Sintética (gerada por scripts; risco zero)
    - Anonimizada (irreversível; fora do escopo de dado pessoal)
    - Pseudonimizada (reversível com chave; segue como dado pessoal)
  - Provisionamento e Configuração
    - VMs (hypervisor + SO completo) vs. Containers (kernel compartilhado)
    - IaC (Terraform, Ansible) → evita configuration drift
    - Paridade Dev/Prod (12-Factor App)
    - Migrações versionadas, cofres de segredos e reset entre testes`,
      examTraps: [
        'Tratar pseudonimização (reversível com tabela de correspondência) como sinônimo de anonimização para afastar a aplicação da LGPD.',
        'Afirmar que containers Docker possuem kernel próprio independente do host — na verdade, compartilham o kernel do SO hospedeiro.',
        'Confundir a finalidade primária de HML (homologação funcional/aceite do usuário) com DEV (codificação/depuração) ou permitir depuração direta em PROD.',
        'Usar SGBDs diferentes em teste (ex.: SQLite em memória) e produção (ex.: PostgreSQL) acreditando haver paridade plena — diferenças de dialeto, índices e concorrência mascaram bugs.',
      ],
      checklist: [
        { id: 'esp-03-3-c1', label: 'Sei distinguir a finalidade de DEV, TEST, QA, HML, Staging e PROD?' },
        { id: 'esp-03-3-c2', label: 'Explico com precisão a diferença legal (LGPD) entre dado sintético, anonimizado e pseudonimizado?' },
        { id: 'esp-03-3-c3', label: 'Consigo comparar VMs e Containers quanto à arquitetura, isolamento e uso em CI/CD?' },
        { id: 'esp-03-3-c4', label: 'Sei o que é configuration drift e como IaC e paridade Dev/Prod o combatem?' },
      ],
      flashcards: [
        {
          id: 'esp-03-3-f1',
          front: 'Qual é a diferença conceitual entre os ambientes de Homologação (HML) e Staging?',
          back: 'HML (UAT) foca a validação negocial e o aceite formal pela área demandante/cliente; Staging (pré-produção) foca a paridade técnica fiel de infraestrutura com PROD para ensaiar deploy, configurações e carga.',
        },
        {
          id: 'esp-03-3-f2',
          front: 'Segundo a LGPD, um banco de testes com CPFs substituídos por tokens reversíveis via tabela secreta é considerado anonimizado?',
          back: 'Não! Trata-se de pseudonimização (art. 13, § 4º), pois admite reidentificação mediante informação adicional mantida em separado; logo, continua sendo dado pessoal sujeito à LGPD.',
        },
        {
          id: 'esp-03-3-f3',
          front: 'Por que containers Docker inicializam muito mais rápido que máquinas virtuais tradicionais?',
          back: 'Porque containers compartilham o kernel do sistema operacional do host (isolados por namespaces e cgroups), dispensando a virtualização de hardware e o boot de um SO convidado completo.',
        },
        {
          id: 'esp-03-3-f4',
          front: 'O que significa "configuration drift" em ambientes de teste e como mitigá-lo?',
          back: 'É o desvio gradual de configurações causado por alterações manuais não documentadas entre ambientes. Mitiga-se com Infraestrutura como Código (IaC) versionada e infraestrutura imutável.',
        },
      ],
    },
    questions: [
      {
        id: 'esp-03-3-q1',
        difficulty: 'easy',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'No fluxo de entrega de software da agência de tecnologia de uma universidade federal, após a conclusão dos testes técnicos internos pela equipe de QA, a versão candidata é disponibilizada para que os servidores da Pró-Reitoria de Graduação validem as regras de negócio do módulo de colação de grau e registrem o aceite formal antes da entrada em produção. O ambiente especificamente destinado a essa etapa é o de:',
        options: [
          {
            key: 'A',
            text: 'Desenvolvimento (DEV).',
            explanation: 'Incorreta. DEV é o ambiente utilizado pelos desenvolvedores para codificação, depuração e testes unitários iniciais, sujeito a instabilidade constante.',
          },
          {
            key: 'B',
            text: 'Produção (PROD).',
            explanation: 'Incorreta. PROD é o ambiente oficial já em operação para usuários finais; não se deve realizar validação de aceite diretamente em produção.',
          },
          {
            key: 'C',
            text: 'Sandbox de depuração local.',
            explanation: 'Incorreta. Sandbox local é isolado na máquina do desenvolvedor para experimentos, não servindo para aceite formal institucional.',
          },
          {
            key: 'D',
            text: 'Homologação (HML / UAT).',
            explanation: 'Correta! O ambiente de Homologação (HML / *User Acceptance Testing*) é dedicado à validação de requisitos de negócio pelos usuários demandantes/PO e à formalização do aceite antes da publicação em produção.',
          },
          {
            key: 'E',
            text: 'Repositório de artefatos binários.',
            explanation: 'Incorreta. O repositório de artefatos armazena pacotes/imagens versionadas, não sendo um ambiente de execução para validação negocial.',
          },
        ],
        correct_option: 'D',
        general_commentary:
          'Associe as palavras-chave: codificação → DEV; testes técnicos/regressão → QA; validação negocial e aceite do cliente → HML/UAT; espelho de infra para ensaio de deploy → Staging; uso real → PROD.',
        legal_or_normative_ref: 'Boas práticas de Gestão de Ambientes de Teste / ISO/IEC/IEEE 29119-2 / ITIL 4.',
        tags: ['Ambientes de Teste', 'Homologação', 'UAT', 'Segregação'],
      },
      {
        id: 'esp-03-3-q2',
        difficulty: 'medium',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Para testar o sistema de assistência estudantil da UFMS — que armazena CPF, renda familiar e laudos médicos de discentes —, um estagiário sugeriu restaurar um backup bruto do banco de produção no ambiente de testes. Um analista rejeitou a ideia e avaliou o uso de dados sintéticos, anonimizados ou pseudonimizados à luz da LGPD (Lei nº 13.709/2018). Assinale a alternativa correta:',
        options: [
          {
            key: 'A',
            text: 'A cópia bruta do banco de produção para testes internos é plenamente permitida sem medidas adicionais, pois a LGPD não se aplica a órgãos públicos federais.',
            explanation: 'Incorreta. A LGPD aplica-se expressamente a pessoas jurídicas de direito público (art. 1º e Capítulo IV), e copiar dados reais sem tratamento viola princípios como finalidade, necessidade e segurança (art. 6º).',
          },
          {
            key: 'B',
            text: 'Dados anonimizados de forma irreversível por meios técnicos razoáveis não são considerados dados pessoais para os fins da LGPD, ao passo que dados pseudonimizados (com chave de reidentificação guardada em separado) continuam sendo dados pessoais.',
            explanation: 'Correta! Conforme o art. 12 da LGPD, dados anonimizados não são considerados dados pessoais, salvo se o processo puder ser revertido com esforços razoáveis. Já a pseudonimização (art. 13, § 4º) mantém a possibilidade de associação mediante informação adicional em separado, permanecendo dado pessoal.',
          },
          {
            key: 'C',
            text: 'Dados sintéticos gerados artificialmente por algoritmos são classificados pela LGPD como dados pessoais sensíveis sempre que possuírem formato válido de CPF.',
            explanation: 'Incorreta. Dados sintéticos não se vinculam a pessoa natural identificada ou identificável; portanto, não são dados pessoais nem sensíveis (desde que não coincidam propositalmente com titulares reais).',
          },
          {
            key: 'D',
            text: 'A substituição do nome do aluno por um código reversível via tabela de mapeamento elimina totalmente a incidência da LGPD sobre o ambiente de testes.',
            explanation: 'Incorreta. Esse procedimento é pseudonimização (reversível), que reduz riscos como medida de segurança, mas não afasta a incidência da LGPD.',
          },
          {
            key: 'E',
            text: 'Laudos médicos de discentes são classificados como dados públicos irrestritos em universidades federais, dispensando mascaramento em ambientes de desenvolvimento.',
            explanation: 'Incorreta. Dados referentes à saúde são *dados pessoais sensíveis* (art. 5º, II, da LGPD), exigindo nível reforçado de proteção.',
          },
        ],
        correct_option: 'B',
        general_commentary:
          'Guarde os três conceitos na LGPD: cópia bruta = violação (finalidade/necessidade/segurança); pseudonimização = reversível com chave (ainda é dado pessoal); anonimização = irreversível por meios razoáveis (não é dado pessoal, art. 12).',
        legal_or_normative_ref: 'Lei nº 13.709/2018 (LGPD), arts. 5º (II, III, XI), 6º, 12 e 13, § 4º.',
        tags: ['LGPD', 'Massa de Dados', 'Anonimização', 'Pseudonimização'],
      },
      {
        id: 'esp-03-3-q3',
        difficulty: 'hard',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Uma equipe de TI enfrentava bugs que surgiam apenas em produção porque os testes de integração rodavam em um servidor compartilhado configurado manualmente há anos, utilizando SQLite em memória, enquanto a produção usava PostgreSQL 16 em Linux. Para modernizar o gerenciamento de configuração dos ambientes de teste, a equipe adotou Docker, Infraestrutura como Código (IaC) e scripts versionados de migração. Assinale a afirmação tecnicamente correta sobre essa solução:',
        options: [
          {
            key: 'A',
            text: 'Containers Docker oferecem isolamento idêntico ao de hardware dedicado porque cada container carrega seu próprio kernel Linux independente sobre um hypervisor Tipo 1.',
            explanation: 'Incorreta. Containers compartilham o *kernel* do SO hospedeiro (não executam kernel próprio nem exigem hypervisor Tipo 1 para cada container); a descrição se refere a máquinas virtuais.',
          },
          {
            key: 'B',
            text: 'Manter SQLite em memória nos testes de integração e PostgreSQL em produção é uma recomendação direta do fator de paridade Dev/Prod dos 12-Factor Apps.',
            explanation: 'Incorreta. É exatamente o oposto: o fator *Dev/Prod Parity* recomenda usar os mesmos serviços de apoio (ex.: PostgreSQL containerizado) em teste e produção para evitar divergências sutis.',
          },
          {
            key: 'C',
            text: 'Adotar IaC versionada em Git e subir instâncias efêmeras do PostgreSQL 16 em containers reduz o configuration drift, aumenta a paridade com produção e promove idempotência ao recriar a base limpa a cada execução.',
            explanation: 'Correta! IaC elimina alterações manuais divergentes (*configuration drift*); containers efêmeros com o mesmo SGBD/versão (PostgreSQL 16) elevam a paridade Dev/Prod; e recriar/migrar o esquema limpo garante testes isolados e idempotentes.',
          },
          {
            key: 'D',
            text: 'Para facilitar a automação de IaC, senhas de banco de produção e chaves privadas de API devem ser gravadas em texto claro diretamente nos arquivos Terraform do repositório.',
            explanation: 'Incorreta. Segredos nunca devem ser commitados em texto claro (*hardcoded*) no repositório; devem ser injetados por cofres de segredos (*secrets managers*) ou variáveis protegidas de CI/CD.',
          },
          {
            key: 'E',
            text: 'Em ambientes efêmeros containerizados, o controle de versão de migrações de banco de dados (como Flyway ou Liquibase) torna-se dispensável, pois o container preserva o esquema manualmente editado em produção.',
            explanation: 'Incorreta. Containers são efêmeros e imutáveis por natureza; justamente por isso, scripts versionados de migração são indispensáveis para reconstruir o esquema exato de produção de forma reproduzível.',
          },
        ],
        correct_option: 'C',
        general_commentary:
          'Boas práticas de ambiente moderno: IaC versionada (combate *drift*) + containers efêmeros com o mesmo SGBD de produção (paridade *12-Factor*) + migrações versionadas + gestão segura de segredos.',
        legal_or_normative_ref: 'The Twelve-Factor App (Fator X: Dev/Prod Parity) / ISO/IEC/IEEE 29119-2.',
        tags: ['Docker', 'IaC', 'Paridade Dev/Prod', 'Configuration Drift'],
      },
    ],
  },

  'esp-03-4': {
    itemId: 'esp-03-4',
    readingTimeMinutes: 13,
    keywords: [
      'Plano de Teste',
      'IEEE 829',
      'ISO/IEC/IEEE 29119',
      'Teste Baseado em Riscos',
      'Critérios de Entrada e Saída',
      'Suspensão e Retomada',
      'Matriz de Rastreabilidade',
      'Estimativa de Testes',
    ],
    theoryMarkdown: `# Planejamento de Testes

O **planejamento de testes** define a estratégia, os objetivos, o escopo, os recursos, o cronograma, os riscos e os critérios de controle das atividades de teste. Não é um evento estático: o **Plano de Teste** evolui ao longo do projeto conforme o contexto e os riscos mudam.

## Padrões: IEEE 829 → ISO/IEC/IEEE 29119

A clássica norma **IEEE 829** (*Standard for Software and System Test Documentation*) estruturou 8 artefatos fundamentais (incluindo Plano de Teste, Especificação de Caso de Teste, Log, Relatório de Incidente e Relatório Sumário). Ela foi **substituída pela série internacional ISO/IEC/IEEE 29119**:

- **Parte 1:** Conceitos e definições.
- **Parte 2:** Processos de teste (organizacional, gerenciamento e dinâmico).
- **Parte 3:** Documentação de teste (substitui diretamente a IEEE 829).
- **Parte 4:** Técnicas de teste (caixa-preta, caixa-branca e baseadas em experiência).

## Principais Componentes do Plano de Teste

- **Objetivos e Escopo:** especifica tanto os itens **a serem testados** (*features to be tested*) quanto os itens **NÃO a serem testados** (*features not to be tested*), sempre com justificativa (reduz ambiguidades contratuais).
- **Abordagem Baseada em Riscos (*Risk-Based Testing*):** prioriza esforço segundo \`Risco = Probabilidade × Impacto\`.
  - *Risco de Produto (Qualidade):* falha potencial do software entregue (ex.: erro no cálculo da folha/bolsa, vulnerabilidade SQL Injection).
  - *Risco de Projeto:* ameaça à capacidade de cumprir o projeto (ex.: atraso na entrega do ambiente, falta de pessoal, redução orçamentária).
- **Entregáveis, Papéis, Ambiente e Cronograma:** define documentos/evidências produzidos, responsabilidades (ex.: matriz RACI), necessidades de infraestrutura/treinamento e marcos.
- **Estimativa de Esforço:** combina técnicas **baseadas em métricas** (histórico de defeitos, *burndown*, índice de esforço dev/QA) e **baseadas em especialistas** (*Wideband Delphi*, *Planning Poker*).

## Critérios de Controle do Plano de Teste

| Critério | Pergunta-Chave | Exemplos Práticos |
| --- | --- | --- |
| **Entrada** (*Entry / DoR*) | *Podemos começar a testar?* | Build compilado, *smoke test* aprovado, ambiente e massa prontos, requisitos aprovados |
| **Saída** (*Exit / DoD*) | *Podemos encerrar esta fase?* | ≥ 95% de requisitos críticos cobertos, zero defeitos críticos abertos, ou fim do prazo com aceite formal de risco |
| **Suspensão** | *Devemos pausar os testes agora?* | Ambiente indisponível, erro bloqueante no login impedindo ≥ 30% da suíte, excesso de falhas críticas |
| **Retomada** | *Quando podemos continuar?* | Correção aplicada, novo build entregue e aprovado no *smoke test*, ambiente estabilizado |

## Matriz de Rastreabilidade de Testes (RTM)

Mapeia de forma **bidirecional** requisitos, casos de teste, execuções e defeitos:
- **Rastreabilidade para frente (*Forward*):** \`Requisito → Caso de Teste\` (verifica se todo requisito está coberto).
- **Rastreabilidade para trás (*Backward*):** \`Caso de Teste / Defeito → Requisito\` (identifica testes órfãos e mede impacto de defeitos no negócio).

> **Atenção de Prova (FAPEC):** Um Plano de Teste **precisa** declarar explicitamente o que **NÃO** será testado! Além disso, não confunda **critério de suspensão** (pausa temporária por impedimento grave) com **critério de saída** (conclusão planejada da fase).`,
    review: {
      summaryBullets: [
        '**Normas:** A série **ISO/IEC/IEEE 29119** (especialmente a Parte 3) substituiu a histórica **IEEE 829**.',
        '**Escopo completo:** o Plano de Teste define itens **a testar** e itens **NÃO a testar** (com justificativa).',
        '**Risco = Probabilidade × Impacto:** diferencie **risco de produto** (qualidade/falha) de **risco de projeto** (prazo/custo/recurso).',
        '**Critérios:** Entrada (iniciar), Saída (concluir), Suspensão (interromper temporariamente) e Retomada (voltar após correção).',
        '**RTM bidirecional:** *Forward* (requisito → teste = cobertura) e *Backward* (teste/bug → requisito = impacto e testes órfãos).',
      ],
      mindMapMarkdown: `- Planejamento de Testes
  - Normas
    - IEEE 829 (legado: 8 documentos)
    - ISO/IEC/IEEE 29119 (Partes 1, 2, 3 e 4)
  - Estrutura do Plano de Teste
    - Objetivos e Escopo (testar e NÃO testar)
    - Abordagem Baseada em Riscos (Produto vs. Projeto)
    - Critérios de Controle
      - Entrada (DoR) e Saída (DoD)
      - Suspensão (pausa) e Retomada (retorno)
    - Estimativas (métricas vs. especialistas)
    - Entregáveis, Papéis (RACI), Ambiente e Cronograma
  - Matriz de Rastreabilidade (RTM)
    - Forward: Requisito → Caso de Teste
    - Backward: Caso de Teste / Defeito → Requisito`,
      examTraps: [
        'Achar que o Plano de Teste lista apenas o que será testado — tanto a IEEE 829 quanto a ISO 29119-3 exigem explicitar funcionalidades fora de escopo.',
        'Confundir critério de suspensão (interrupção temporária por falha bloqueante ou queda de ambiente) com critério de saída (encerramento normal do ciclo).',
        'Classificar atraso de fornecedor ou falta de testadores como risco de *produto* (na verdade, são riscos de *projeto*).',
        'Acreditar que a matriz de rastreabilidade é apenas unidirecional (requisito → teste); o valor completo exige rastreabilidade *bidirecional*.',
      ],
      checklist: [
        { id: 'esp-03-4-c1', label: 'Sei indicar quais partes da ISO/IEC/IEEE 29119 tratam de conceitos, processos, documentação e técnicas?' },
        { id: 'esp-03-4-c2', label: 'Consigo dar dois exemplos de risco de produto e dois de risco de projeto?' },
        { id: 'esp-03-4-c3', label: 'Diferencio com segurança critérios de entrada, saída, suspensão e retomada?' },
        { id: 'esp-03-4-c4', label: 'Explico para que servem a rastreabilidade forward e a backward na RTM?' },
      ],
      flashcards: [
        {
          id: 'esp-03-4-f1',
          front: 'Qual norma internacional substituiu a IEEE 829 e qual parte trata especificamente da documentação de teste?',
          back: 'A série ISO/IEC/IEEE 29119 substituiu a IEEE 829; a Parte 3 (ISO/IEC/IEEE 29119-3) trata da documentação de teste (incluindo o Plano de Teste).',
        },
        {
          id: 'esp-03-4-f2',
          front: 'Qual é a diferença entre risco de produto e risco de projeto no planejamento de testes?',
          back: 'Risco de produto refere-se à possibilidade de o software falhar em atender requisitos/qualidade (ex.: erro de cálculo, falha de segurança). Risco de projeto ameaça a gestão/execução (ex.: atraso, orçamento, falta de equipe ou ambiente).',
        },
        {
          id: 'esp-03-4-f3',
          front: 'Qual é a diferença entre critérios de saída e critérios de suspensão?',
          back: 'Critérios de saída definem quando uma fase de testes pode ser formalmente concluída. Critérios de suspensão definem condições anômalas que exigem pausar temporariamente a execução até que os critérios de retomada sejam atendidos.',
        },
        {
          id: 'esp-03-4-f4',
          front: 'Por que a Matriz de Rastreabilidade de Testes (RTM) deve ser bidirecional?',
          back: 'Forward (Requisito → Teste) garante cobertura e evita requisitos sem teste. Backward (Teste/Defeito → Requisito) elimina testes órfãos e permite avaliar rapidamente o impacto de mudanças e defeitos no negócio.',
        },
      ],
    },
    questions: [
      {
        id: 'esp-03-4-q1',
        difficulty: 'easy',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Com base na norma histórica IEEE 829 e na série internacional ISO/IEC/IEEE 29119 que a substituiu, assinale a alternativa correta acerca do Plano de Teste e de sua documentação:',
        options: [
          {
            key: 'A',
            text: 'O Plano de Teste deve ser congelado na iniciação do projeto, sendo vedada sua revisão caso os riscos ou o escopo sofram alterações.',
            explanation: 'Incorreta. O planejamento de testes é uma atividade contínua; o Plano de Teste é um documento vivo atualizado conforme novos riscos, requisitos ou mudanças de contexto surgem.',
          },
          {
            key: 'B',
            text: 'A documentação de teste da ISO/IEC/IEEE 29119 está concentrada na Parte 1, pois a Parte 3 trata exclusivamente de testes unitários em linguagem orientada a objetos.',
            explanation: 'Incorreta. Na ISO/IEC/IEEE 29119, a Parte 1 aborda conceitos/definições, a Parte 2 processos, a Parte 3 documentação de teste e a Parte 4 técnicas de teste.',
          },
          {
            key: 'C',
            text: 'Para manter concisão, o Plano de Teste deve omitir quaisquer funcionalidades excluídas do escopo, registrando somente o que será testado.',
            explanation: 'Incorreta. Tanto a IEEE 829 quanto a ISO/IEC/IEEE 29119-3 exigem explicitar os recursos *não* a serem testados e as razões da exclusão, evitando falsas expectativas.',
          },
          {
            key: 'D',
            text: 'A IEEE 829 substituiu a ISO/IEC/IEEE 29119 em 2020 para padronizar exclusivamente projetos ágeis baseados em Scrum.',
            explanation: 'Incorreta. A relação cronológica está invertida: foi a ISO/IEC/IEEE 29119 que substituiu a IEEE 829 (além da IEEE 1008 e da BS 7925), e ela é independente de ciclo de vida.',
          },
          {
            key: 'E',
            text: 'A série ISO/IEC/IEEE 29119 substituiu a IEEE 829 (com a documentação prevista na Parte 3), e o Plano de Teste deve declarar explicitamente tanto as funcionalidades a serem testadas quanto aquelas que NÃO serão testadas, com justificativa.',
            explanation: 'Correta! A ISO/IEC/IEEE 29119-3 sucedeu a IEEE 829 na padronização de documentação de testes, e explicitar inclusões e exclusões de escopo (*features to be tested* e *not to be tested*) é elemento essencial do Plano de Teste.',
          },
        ],
        correct_option: 'E',
        general_commentary:
          'Decorou as 4 partes clássicas da ISO/IEC/IEEE 29119? 1 = Conceitos, 2 = Processos, 3 = Documentação (antiga IEEE 829), 4 = Técnicas.',
        legal_or_normative_ref: 'ISO/IEC/IEEE 29119 (Partes 1 a 4) / IEEE Std 829.',
        tags: ['Plano de Teste', 'IEEE 829', 'ISO 29119', 'Escopo de Teste'],
      },
      {
        id: 'esp-03-4-q2',
        difficulty: 'medium',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'No Plano de Teste do sistema de gestão de projetos de pesquisa da UFMS, constam as seguintes cláusulas: (1) "O ciclo de testes de sistema só se iniciará após o ambiente de QA estar provisionado e o smoke test atingir 100% de aprovação"; (2) "Caso um defeito no módulo de autenticação impeça a execução de mais de 30% dos casos de teste, a execução será interrompida"; (3) "A execução voltará após publicação de novo build com a correção validada"; e (4) "A fase será encerrada quando 100% dos requisitos críticos forem executados e não houver defeito bloqueante aberto". As cláusulas 1, 2, 3 e 4 correspondem, respectivamente, aos critérios de:',
        options: [
          {
            key: 'A',
            text: 'Saída, entrada, retomada e suspensão.',
            explanation: 'Incorreta. As cláusulas 1 e 4 e também 2 e 3 estão invertidas.',
          },
          {
            key: 'B',
            text: 'Entrada, saída, retomada e aceitação contratual.',
            explanation: 'Incorreta. A cláusula 2 não encerra a fase de forma bem-sucedida; ela impõe uma interrupção temporária (suspensão).',
          },
          {
            key: 'C',
            text: 'Entrada, suspensão, retomada e saída.',
            explanation: 'Correta! (1) Pré-condição para iniciar = critério de entrada; (2) condição para pausar temporariamente por bloqueio grave = critério de suspensão; (3) condição para reiniciar após saneamento = critério de retomada; (4) condição para concluir a fase = critério de saída.',
          },
          {
            key: 'D',
            text: 'Aprovação, cancelamento definitivo, regressão e entrada.',
            explanation: 'Incorreta. A cláusula 2 não representa cancelamento definitivo do projeto, mas suspensão temporária prevista no Plano de Teste.',
          },
          {
            key: 'E',
            text: 'Entrada, suspensão, saída e retomada.',
            explanation: 'Incorreta. As cláusulas 3 e 4 estão invertidas: (3) é retomada e (4) é saída.',
          },
        ],
        correct_option: 'C',
        general_commentary:
          'Em provas da FAPEC, relacione o verbo ao critério: iniciar = Entrada; pausar/interromper = Suspensão; reiniciar/voltar = Retomada; encerrar/concluir = Saída.',
        legal_or_normative_ref: 'ISO/IEC/IEEE 29119-3 / IEEE 829 / ISTQB CTFL Syllabus v4.0, Seção 5.1.',
        tags: ['Critérios de Entrada', 'Critérios de Saída', 'Suspensão e Retomada', 'Planejamento'],
      },
      {
        id: 'esp-03-4-q3',
        difficulty: 'hard',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Durante o planejamento baseado em riscos de um sistema de pagamento de bolsas, o gerente de QA listou: (X) possível vulnerabilidade de alteração indevida de conta bancária por usuário não autorizado; e (Y) indisponibilidade de um dos dois analistas de teste por licença médica durante a sprint final. Além disso, estruturou uma Matriz de Rastreabilidade de Testes (RTM) bidirecional e utilizou *Wideband Delphi* para estimar o esforço. Assinale a análise correta:',
        options: [
          {
            key: 'A',
            text: 'X é risco de projeto; Y é risco de produto; *Wideband Delphi* é técnica baseada exclusivamente em métricas históricas.',
            explanation: 'Incorreta. X e Y estão invertidos, e *Wideband Delphi* é uma técnica baseada em *especialistas* (consenso anônimo/iterativo), não em métricas.',
          },
          {
            key: 'B',
            text: 'X é risco de produto; Y é risco de projeto; na RTM, o sentido *backward* (caso de teste/defeito → requisito) permite identificar testes órfãos e avaliar o impacto de defeitos nos requisitos, e *Wideband Delphi* é técnica de estimativa baseada em especialistas.',
            explanation: 'Correta! Vulnerabilidade de segurança afeta a qualidade do software entregue (risco de produto); falta de pessoal ameaça o cumprimento do cronograma/capacidade (risco de projeto). Na RTM, *forward* verifica cobertura (requisito → teste) e *backward* identifica testes órfãos e impacto no negócio (teste/defeito → requisito). *Wideband Delphi* e *Planning Poker* são técnicas baseadas em especialistas.',
          },
          {
            key: 'C',
            text: 'Ambos X e Y são riscos de produto; a RTM no sentido *forward* (requisito → teste) serve exclusivamente para remover defeitos duplicados.',
            explanation: 'Incorreta. Y é risco de projeto (recurso humano), e a rastreabilidade *forward* serve para garantir cobertura de requisitos por casos de teste, não para deduplicar bugs.',
          },
          {
            key: 'D',
            text: 'X é risco de produto; Y é risco de projeto; o nível de risco é calculado pela soma da complexidade ciclomática com a taxa de passagem.',
            explanation: 'Incorreta. O nível de risco é determinado pela combinação de **probabilidade (verossimilhança)** de ocorrência e **impacto** do evento (Risco = Probabilidade × Impacto).',
          },
          {
            key: 'E',
            text: 'X é risco de projeto; Y é risco de projeto; na RTM, o sentido *backward* impede a inclusão de testes para requisitos não funcionais.',
            explanation: 'Incorreta. X é risco de produto (segurança do sistema), e a RTM rastreia tanto requisitos funcionais quanto não funcionais.',
          },
        ],
        correct_option: 'B',
        general_commentary:
          'Risco de produto = problema no software (impacto no usuário/qualidade). Risco de projeto = problema na execução do projeto (prazo, equipe, ambiente, orçamento). Estimativas ISTQB: baseadas em métricas (histórico/burndown/razões) vs. baseadas em especialistas (Wideband Delphi / Planning Poker).',
        legal_or_normative_ref: 'ISTQB CTFL Syllabus v4.0, Seções 1.4, 5.1 e 5.2 (Teste Baseado em Riscos e Rastreabilidade).',
        tags: ['Riscos', 'Matriz de Rastreabilidade', 'Estimativa', 'Wideband Delphi'],
      },
    ],
  },

  'esp-03-5': {
    itemId: 'esp-03-5',
    readingTimeMinutes: 14,
    keywords: [
      'Caso de Teste',
      'Script e Suíte de Teste',
      'Ciclo de Vida de Defeitos',
      'Severidade vs. Prioridade',
      'Reteste (Confirmação)',
      'Teste de Regressão',
      'Relatório Sumário de Testes',
      'Métricas de Teste',
    ],
    theoryMarkdown: `# Execução de Testes

A fase de **execução de testes** materializa o planejamento comparando o comportamento real do software com os resultados esperados (oráculo de teste), registrando evidências, gerenciando defeitos e consolidando métricas para tomada de decisão.

## Artefatos de Execução

- **Caso de Teste (*Test Case*):** especifica pré-condições, entradas, ações, **resultados esperados** e pós-condições para validar um objetivo específico. Sem resultado esperado, não é possível classificar o teste.
- **Script / Procedimento de Teste:** sequência passo a passo executável (manual ou automatizada em código, ex.: JUnit, Playwright) que operacionaliza um ou mais casos de teste.
- **Suíte de Teste (*Test Suite*):** agrupamento lógico de casos ou scripts (ex.: suíte de *smoke*, suíte de regressão, suíte de matrícula).
- **Log de Execução (*Test Log*):** registro cronológico das execuções (data/hora, responsável, versão do *build*, ambiente, status *Aprovado/Reprovado/Bloqueado/Ignorado* e evidências).

## Ciclo de Vida de Defeitos (*Bug Life Cycle*)

Fluxo principal: **Novo → Aberto/Atribuído → Em correção → Corrigido → Em reteste**.
- Se o **reteste passar** → **Fechado** (em boa prática de independência, fechado pelo **testador/QA**, não pelo desenvolvedor).
- Se o **reteste falhar** → **Reaberto** (retorna para *Em correção*).
- Estados de triagem alternativos: *Rejeitado* (conforme especificação), *Duplicado*, *Adiado (Deferred)* e *Não reproduzível*.

## Severidade vs. Prioridade

| Critério | **Severidade** | **Prioridade** |
| --- | --- | --- |
| **O que mede** | Impacto **técnico/funcional** no sistema | **Urgência de negócio** para correção |
| **Quem costuma definir** | Testador / Analista de QA | PO / Gerente de Projeto / Negócio |
| **Alta + Baixa (exemplo)** | *Alta severidade + Baixa prioridade:* queda em relatório anual legado usado uma vez por ano | *Baixa severidade + Alta prioridade:* erro de ortografia no nome da UFMS na capa do edital do vestibular |

## Reteste (Confirmação) vs. Teste de Regressão

- **Reteste (Teste de Confirmação):** reexecuta exatamente o(s) caso(s) de teste que **falharam** anteriormente para confirmar que o defeito foi corrigido.
- **Teste de Regressão:** executa casos de teste em áreas **não modificadas** (que antes passavam) para verificar se a correção não introduziu efeitos colaterais.

## Relatório Sumário de Testes e Métricas-Chave

O **Relatório Sumário** consolida escopo executado, desvios em relação ao plano, defeitos remanescentes, avaliação dos critérios de saída e recomendação de liberação (*go / no-go*). Principais fórmulas:

- **Taxa de Execução** = \`(Casos Executados ÷ Casos Planejados) × 100%\`
- **Taxa de Passagem (*Pass Rate*)** = \`(Casos Aprovados ÷ Casos Executados) × 100%\`
- **Densidade de Defeitos** = \`Defeitos Confirmados ÷ Tamanho do Software\` (ex.: defeitos/KLOC ou defeitos/PF)
- **Eficiência de Remoção de Defeitos (DRE)** = \`[Defeitos pré-entrega ÷ (Defeitos pré-entrega + Defeitos em produção)] × 100%\`
- **Taxa de Reabertura** = \`(Defeitos Reabertos ÷ Defeitos Retestados) × 100%\`

> **Atenção de Prova (FAPEC):** Duas campeãs absolutas de prova: (1) **Severidade ≠ Prioridade** (erro de grafia no logo/título oficial = baixa severidade e alta prioridade); (2) Na **Taxa de Passagem**, o denominador padrão é o total de casos **executados**, excluindo casos bloqueados ou não executados!`,
    review: {
      summaryBullets: [
        '**Artefatos:** Caso de Teste (o quê + resultado esperado), Script (como executar), Suíte (agrupamento) e Log (registro cronológico).',
        '**Ciclo de defeito:** Novo → Aberto → Em correção → Retestado → Fechado (pelo QA) ou Reaberto (se persistir).',
        '**Severidade vs. Prioridade:** Severidade = impacto técnico (QA); Prioridade = urgência de negócio (PO/gestão).',
        '**Reteste vs. Regressão:** Reteste valida o bug corrigido; Regressão verifica se áreas não alteradas continuam funcionando.',
        '**Métricas:** Pass Rate = Aprovados ÷ Executados; DRE = Pré-entrega ÷ (Pré-entrega + Produção); Densidade = Defeitos ÷ Tamanho.',
      ],
      mindMapMarkdown: `- Execução de Testes
  - Artefatos
    - Caso de Teste (entradas + resultado esperado)
    - Script / Procedimento (manual ou automatizado)
    - Suíte de Teste (coleção lógica)
    - Log de Execução e Evidências
  - Gestão de Defeitos
    - Estados: Novo → Aberto → Em correção → Reteste → Fechado / Reaberto
    - Triagem: Rejeitado, Duplicado, Adiado, Não reproduzível
    - Severidade (impacto técnico) vs. Prioridade (urgência de negócio)
  - Reexecução pós-correção
    - Reteste / Confirmação (mesmo teste que falhou)
    - Regressão (funcionalidades não modificadas)
  - Relatório Sumário e Métricas
    - Taxa de Execução e Taxa de Passagem
    - Densidade de Defeitos (por KLOC ou PF)
    - DRE (Eficiência de Remoção de Defeitos)`,
      examTraps: [
        'Assumir que todo defeito de alta severidade tem obrigatoriamente alta prioridade (ou vice-versa) — são dimensões independentes.',
        'Confundir reteste (confirmar a correção da falha específica) com teste de regressão (detectar efeitos colaterais em funcionalidades adjacentes).',
        'Dividir casos aprovados pelo total de casos *planejados* (em vez de *executados*) ao calcular a taxa de passagem quando há casos bloqueados.',
        'Permitir que o próprio desenvolvedor mova o defeito diretamente de "Corrigido" para "Fechado" sem reteste independente pelo QA.',
      ],
      checklist: [
        { id: 'esp-03-5-c1', label: 'Sei diferenciar caso de teste, script de teste, suíte de teste e log de execução?' },
        { id: 'esp-03-5-c2', label: 'Desenho de memória o ciclo de vida de um defeito incluindo estados alternativos?' },
        { id: 'esp-03-5-c3', label: 'Consigo dar exemplos reais para os 4 quadrantes da matriz Severidade × Prioridade?' },
        { id: 'esp-03-5-c4', label: 'Acerto de primeira os cálculos de Taxa de Passagem, Densidade de Defeitos e DRE?' },
      ],
      flashcards: [
        {
          id: 'esp-03-5-f1',
          front: 'Dê um exemplo de defeito de Baixa Severidade e Alta Prioridade e outro de Alta Severidade e Baixa Prioridade.',
          back: 'Baixa Sev / Alta Prio: erro de grafia no nome ou brasão da UFMS na página inicial do edital. Alta Sev / Baixa Prio: crash em tela de relatório legado usado apenas uma vez por ano por um único operador.',
        },
        {
          id: 'esp-03-5-f2',
          front: 'Qual é a diferença entre Reteste (Teste de Confirmação) e Teste de Regressão?',
          back: 'Reteste reexecuta os casos que falharam para confirmar que o defeito específico foi corrigido. Regressão executa testes em partes não modificadas para garantir ausência de efeitos colaterais.',
        },
        {
          id: 'esp-03-5-f3',
          front: 'No ciclo de vida de defeitos, qual status é atribuído quando o reteste comprova que a falha persiste, e quem deve fechar o defeito quando ele passa?',
          back: 'Se a falha persiste, o defeito vai para "Reaberto" (Reopened). Quando o reteste passa, quem deve movê-lo para "Fechado" (Closed) é o testador/QA (não o desenvolvedor).',
        },
        {
          id: 'esp-03-5-f4',
          front: 'Qual é a fórmula da Eficiência de Remoção de Defeitos (DRE)?',
          back: 'DRE = [Defeitos encontrados antes da entrega ÷ (Defeitos antes da entrega + Defeitos encontrados em produção)] × 100%.',
        },
      ],
    },
    questions: [
      {
        id: 'esp-03-5-q1',
        difficulty: 'easy',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Na véspera da publicação do portal de inscrições do concurso da UFMS, o analista de QA identificou um erro de ortografia no nome oficial da universidade exibido em destaque no cabeçalho da página principal. O defeito não impede o preenchimento do formulário, o envio de documentos nem a emissão da guia de pagamento. Quanto à classificação clássica de gestão de defeitos, esse problema deve ser classificado como de:',
        options: [
          {
            key: 'A',
            text: 'Baixa severidade e alta prioridade.',
            explanation: 'Correta! A severidade é baixa porque o impacto técnico/funcional no software é mínimo (todas as operações funcionam). Contudo, a prioridade é alta devido à urgência institucional/de negócio de corrigir a imagem da universidade antes da abertura das inscrições.',
          },
          {
            key: 'B',
            text: 'Alta severidade e baixa prioridade.',
            explanation: 'Incorreta. Esse quadrante descreve falhas graves (ex.: travamento/crash) em funcionalidades raramente usadas ou fora de prazo imediato.',
          },
          {
            key: 'C',
            text: 'Alta severidade e alta prioridade.',
            explanation: 'Incorreta. Não há impacto técnico severo, indisponibilidade nem perda de integridade de dados que justifique severidade alta/bloqueante.',
          },
          {
            key: 'D',
            text: 'Baixa severidade e baixa prioridade.',
            explanation: 'Incorreta. Embora o impacto técnico seja baixo, o erro está na página principal de um evento público iminente, exigindo correção urgente (alta prioridade).',
          },
          {
            key: 'E',
            text: 'Severidade nula, devendo ser encerrado como "Rejeitado" por não gerar exceção de código.',
            explanation: 'Incorreta. Erro textual em elemento oficial é um defeito válido (cosmético/de conteúdo) e não deve ser rejeitado.',
          },
        ],
        correct_option: 'A',
        general_commentary:
          'Pergunte-se sempre: "Quanto quebra o sistema?" → Severidade. "Com que pressa o negócio precisa disso corrigido?" → Prioridade.',
        legal_or_normative_ref: 'ISTQB CTFL Syllabus v4.0, Seção 5.5 (Gestão de Defeitos) / ISO/IEC/IEEE 29119.',
        tags: ['Severidade', 'Prioridade', 'Gestão de Defeitos', 'QA'],
      },
      {
        id: 'esp-03-5-q2',
        difficulty: 'medium',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Após o desenvolvedor corrigir um defeito no cálculo de descontos de um módulo financeiro e alterar o status do chamado para "Corrigido", o analista de QA realizou duas atividades: primeiro, reexecutou exatamente o caso de teste que havia falhado, constatando que o mesmo erro de arredondamento persistia em uma das faixas; além disso, planejou que, após a correção definitiva, rodará a suíte dos módulos de emissão de boleto e relatório contábil (não alterados). Respectivamente, o status a ser atribuído ao defeito e o nome das duas atividades de teste são:',
        options: [
          {
            key: 'A',
            text: 'Adiado; teste de regressão e teste de fumaça.',
            explanation: 'Incorreta. "Adiado" é usado quando se decide postergar a correção para versão futura, não quando a correção falhou no reteste.',
          },
          {
            key: 'B',
            text: 'Rejeitado; teste exploratório e teste de aceitação alfa.',
            explanation: 'Incorreta. "Rejeitado" indica que o registro não era defeito (ex.: conforme especificação), o que não é o caso.',
          },
          {
            key: 'C',
            text: 'Fechado; reteste (confirmação) e teste de sanidade.',
            explanation: 'Incorreta. O defeito jamais pode ser fechado se a falha ainda ocorre no reteste.',
          },
          {
            key: 'D',
            text: 'Duplicado; teste de unidade e teste de confirmação.',
            explanation: 'Incorreta. Não se trata de defeito duplicado, e a segunda atividade é regressão em módulos não alterados.',
          },
          {
            key: 'E',
            text: 'Reaberto; reteste (teste de confirmação) e teste de regressão.',
            explanation: 'Correta! Se o defeito persiste após a suposta correção, seu status passa para **Reaberto**. Reexecutar o teste que falhou para validar a correção é **reteste (teste de confirmação)**; testar áreas não modificadas para evitar efeitos colaterais é **teste de regressão**.',
          },
        ],
        correct_option: 'E',
        general_commentary:
          'No ISTQB, "reteste" é oficialmente denominado *teste de confirmação* (*confirmation testing*). Ele sempre precede ou acompanha o *teste de regressão*, e um reteste reprovado leva o bug ao status *Reaberto*.',
        legal_or_normative_ref: 'ISTQB CTFL Syllabus v4.0, Seções 2.2.3 e 5.5.',
        tags: ['Ciclo de Vida de Defeitos', 'Reteste', 'Teste de Regressão', 'ISTQB'],
      },
      {
        id: 'esp-03-5-q3',
        difficulty: 'hard',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'No Relatório Sumário de Testes de um módulo dimensionado em 400 Pontos de Função (PF), registraram-se: 200 casos de teste planejados, dos quais 160 foram executados (40 permaneceram bloqueados). Entre os executados, 136 foram aprovados e 24 reprovados. Foram confirmados 36 defeitos antes da entrega em produção e, nos 90 dias posteriores à implantação, os usuários reportaram 4 defeitos adicionais válidos. Considerando as fórmulas clássicas — Taxa de Execução (Executados ÷ Planejados), Taxa de Passagem (Aprovados ÷ Executados), Densidade de Defeitos pré-entrega (Defeitos pré-entrega ÷ PF) e DRE (Pré-entrega ÷ Total de defeitos) —, os valores corretos são, respectivamente:',
        options: [
          {
            key: 'A',
            text: '80%; 68%; 0,09 defeitos/PF; 90%.',
            explanation: 'Incorreta. 68% resulta de dividir 136 pelos 200 *planejados*, erro clássico na taxa de passagem (que usa os 160 *executados* no denominador).',
          },
          {
            key: 'B',
            text: '85%; 80%; 0,10 defeitos/PF; 88,9%.',
            explanation: 'Incorreta. Inverteu execução com passagem, usou 40 defeitos (totais) na densidade pré-entrega e errou a DRE (36 ÷ 40 = 90%, não 88,9%).',
          },
          {
            key: 'C',
            text: '80%; 85%; 0,10 defeitos/PF; 90%.',
            explanation: 'Incorreta. O enunciado pediu explicitamente a densidade de defeitos *pré-entrega*: 36 ÷ 400 = 0,09 defeitos/PF (0,10 seria a densidade total = 40 ÷ 400).',
          },
          {
            key: 'D',
            text: '80%; 85%; 0,09 defeitos/PF; 90%.',
            explanation: 'Correta! Conferindo passo a passo: Taxa de Execução = (160 ÷ 200) × 100% = 80%; Taxa de Passagem = (136 ÷ 160) × 100% = 85%; Densidade pré-entrega = 36 ÷ 400 = 0,09 defeitos/PF; DRE = [36 ÷ (36 + 4)] × 100% = (36 ÷ 40) × 100% = 90%.',
          },
          {
            key: 'E',
            text: '80%; 85%; 0,09 defeitos/PF; 11,1%.',
            explanation: 'Incorreta. 4 ÷ 36 ≈ 11,1% não é a DRE; a DRE é 36 ÷ (36 + 4) = 90% (e a taxa de escape seria 4 ÷ 40 = 10%).',
          },
        ],
        correct_option: 'D',
        general_commentary:
          'Conferência rápida: 136/160 = 17/20 = 85%; 36/400 = 9/100 = 0,09; DRE = 36/40 = 90%. Atenção absoluta ao denominador e ao recorte (pré-entrega vs. total) pedido no enunciado!',
        legal_or_normative_ref: 'Pressman & Maxim, Engenharia de Software / ISO/IEC/IEEE 29119-3 / ISTQB CTFL Syllabus v4.0, Seção 5.3.',
        tags: ['Métricas de Teste', 'DRE', 'Densidade de Defeitos', 'Taxa de Passagem'],
      },
    ],
  },

  'esp-03-6': {
    itemId: 'esp-03-6',
    readingTimeMinutes: 13,
    keywords: [
      'Integração Contínua (CI)',
      'Martin Fowler',
      'Trunk-Based Development',
      'Build Automatizado',
      'Continuous Delivery',
      'Continuous Deployment',
      'SAST e SonarQube',
      'Quality Gate',
    ],
    theoryMarkdown: `# Integração Contínua (CI)

Originada na **eXtreme Programming (XP)** e sistematizada por **Martin Fowler**, a **Integração Contínua (*Continuous Integration* — CI)** é a prática na qual cada membro da equipe integra seu trabalho com alta frequência (em geral **ao menos uma vez ao dia**) em uma **linha principal compartilhada (*trunk / main*)**, sendo cada integração verificada automaticamente por um **build e suíte de testes automatizados** para detectar defeitos de integração o mais cedo possível.

## Práticas Fundamentais de CI (Martin Fowler)

- **Repositório único de código-fonte:** todo o necessário para construir o sistema (código, testes, scripts de banco, IaC) reside em um único controle de versão (ex.: Git).
- **Commits frequentes na branch principal (*trunk*):** reduz divergências e elimina o *merge hell* típico de *branches* de longa duração. Funcionalidades incompletas podem ser protegidas por ***Feature Toggles* (sinalizadores de recurso)**.
- **Build automatizado e autotestável:** um único comando/pipeline compila, empacota e executa testes automatizados a cada *commit* em um servidor de CI (GitLab CI, GitHub Actions, Jenkins).
- **Build rápido (feedback ágil):** o estágio de *commit build* deve rodar em poucos minutos (diretriz clássica de Fowler/XP: **≤ 10 minutos**); testes mais pesados (carga, E2E extensos) seguem em estágios posteriores do *deployment pipeline*.
- **Build quebrado é prioridade máxima:** se o *build* ficar vermelho, a equipe para de empilhar mudanças e corrige imediatamente — ou **reverte o commit** que causou a quebra.
- **Visibilidade e clone de produção:** resultados transparentes (*radiadores de informação*) e validação em ambiente o mais próximo possível de produção.

## Análise Estática e Segurança no Pipeline (*Shift-Left*)

- **SonarQube / Linters e *Quality Gates*:** verificam complexidade, duplicação, *code smells*, cobertura mínima de testes e bugs estáticos; o *Quality Gate* **bloqueia o pipeline** se os limiares não forem atingidos.
- **SAST (*Static Application Security Testing*):** analisa código-fonte ou *bytecode* **sem executar a aplicação** (caixa-branca), integrado já no estágio de CI (ex.: Semgrep, SonarQube).
- **DAST (*Dynamic AST*):** testa a aplicação **em execução** (caixa-preta, ex.: OWASP ZAP), geralmente em estágio posterior (staging/QA).
- **SCA (*Software Composition Analysis*):** audita bibliotecas de terceiros buscando vulnerabilidades conhecidas (CVEs) e riscos de licença.

## CI vs. Continuous Delivery vs. Continuous Deployment

| Prática | Escopo Automatizado | Deploy em Produção | Objetivo Central |
| --- | --- | --- | --- |
| **Integração Contínua (CI)** | Build + testes unitários/integração + análise estática | Não incluso (gera artefato validado) | Detectar erros de integração rapidamente |
| **Entrega Contínua (*Continuous Delivery*)** | Tudo da CI + testes de aceitação + empacotamento/homologação | **Manual** (decisão/gatilho de negócio) | Manter o software **sempre pronto** para ir à produção |
| **Implantação Contínua (*Continuous Deployment*)** | Todo o pipeline de ponta a ponta | **Automático** (sem intervenção manual) | Publicar automaticamente toda mudança aprovada |

> **Atenção de Prova (FAPEC):** A diferença entre **Continuous Delivery (Entrega Contínua)** e **Continuous Deployment (Implantação Contínua)** está exclusivamente no **gatilho de produção**: na *Entrega* o deploy é **manual** (um clique/decisão de negócio); na *Implantação* o deploy é **100% automático**!`,
    review: {
      summaryBullets: [
        '**CI (Martin Fowler):** commits diários na linha principal (*trunk*) + build automatizado + testes rápidos em repositório único.',
        '**Build quebrado:** prioridade máxima da equipe — corrigir imediatamente ou reverter o commit.',
        '**Branches longas = antipadrão de CI:** causam *merge hell*; use *trunk-based development* e *feature toggles*.',
        '**SAST vs. DAST vs. SCA:** SAST analisa código parado (caixa-branca); DAST testa app rodando (caixa-preta); SCA verifica dependências.',
        '**CI vs. CD vs. CD:** Delivery = software sempre implantável (deploy **manual**); Deployment = deploy em produção **automático**.',
      ],
      mindMapMarkdown: `- Integração Contínua (CI)
  - Práticas de Martin Fowler
    - Repositório único (código, testes, scripts, IaC)
    - Commits diários no trunk (+ Feature Toggles)
    - Build automatizado e autotestável
    - Build rápido (≤ 10 min no commit stage)
    - Build quebrado = prioridade máxima (corrigir ou reverter)
    - Clone de produção + transparência
  - Qualidade e Segurança no CI
    - SonarQube e Quality Gates (aprovam/bloqueiam)
    - SAST (estático / caixa-branca)
    - SCA (dependências / CVEs)
    - DAST (dinâmico / caixa-preta, pós-deploy)
  - Evolução do Pipeline
    - CI → integra e valida código
    - Continuous Delivery → pronto para PROD (deploy manual)
    - Continuous Deployment → deploy em PROD automático`,
      examTraps: [
        'Trocar Continuous Delivery (deploy manual mediante aprovação de negócio) por Continuous Deployment (deploy automático em produção).',
        'Achar que basta instalar Jenkins ou GitLab CI para praticar CI — se a equipe mantém *feature branches* isoladas por semanas sem integrar no *trunk*, NÃO há Integração Contínua.',
        'Confundir SAST (análise estática do código-fonte, sem execução) com DAST (análise dinâmica contra a aplicação em execução).',
        'Inserir suítes E2E de 2 horas no estágio inicial de commit, violando o princípio de feedback rápido da CI.',
      ],
      checklist: [
        { id: 'esp-03-6-c1', label: 'Consigo listar pelo menos 6 práticas clássicas de CI segundo Martin Fowler?' },
        { id: 'esp-03-6-c2', label: 'Sei explicar por que *feature branches* de longa duração contradizem a CI e como *feature toggles* ajudam?' },
        { id: 'esp-03-6-c3', label: 'Diferencio com clareza CI, Continuous Delivery e Continuous Deployment?' },
        { id: 'esp-03-6-c4', label: 'Sei distinguir SAST, DAST, SCA e o papel de um Quality Gate no SonarQube?' },
      ],
      flashcards: [
        {
          id: 'esp-03-6-f1',
          front: 'Qual é a diferença exata entre Continuous Delivery e Continuous Deployment?',
          back: 'No Continuous Delivery (Entrega Contínua), o software está sempre pronto para produção, mas o deploy final é acionado manualmente por decisão de negócio. No Continuous Deployment (Implantação Contínua), toda mudança aprovada no pipeline é implantada automaticamente em produção.',
        },
        {
          id: 'esp-03-6-f2',
          front: 'O que a equipe deve fazer imediatamente quando um commit quebra o build da branch principal em CI?',
          back: 'Tratar o build quebrado como prioridade máxima: corrigir imediatamente ou reverter o commit causador para restaurar o build verde, evitando que outros desenvolvedores integrem sobre código quebrado.',
        },
        {
          id: 'esp-03-6-f3',
          front: 'Como integrar diariamente código de uma funcionalidade ainda incompleta sem expô-la aos usuários?',
          back: 'Por meio de Feature Toggles (ou Branch by Abstraction), mantendo o código integrado no trunk/main, porém desativado em produção até estar concluído.',
        },
        {
          id: 'esp-03-6-f4',
          front: 'Qual é a diferença entre SAST, DAST e SCA em um pipeline DevSecOps?',
          back: 'SAST analisa o código-fonte/bytecode estaticamente sem executá-lo (caixa-branca); DAST ataca/analisa a aplicação em execução (caixa-preta); SCA analisa bibliotecas e dependências de terceiros (CVEs e licenças).',
        },
      ],
    },
    questions: [
      {
        id: 'esp-03-6-q1',
        difficulty: 'easy',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'No pipeline automatizado de um sistema da UFMS, todo commit na branch `main` dispara automaticamente compilação, testes unitários, análise estática, testes de aceitação e geração de imagem Docker validada em ambiente de pré-produção. A versão permanece sempre pronta para ir ao ar, mas a publicação em produção depende de um clique manual de aprovação do gestor após avaliação de janela acadêmica. Essa prática caracteriza:',
        options: [
          {
            key: 'A',
            text: 'Implantação Contínua (*Continuous Deployment*).',
            explanation: 'Incorreta. Na Implantação Contínua não existe etapa manual de aprovação para produção; toda mudança que passa nos testes é implantada automaticamente.',
          },
          {
            key: 'B',
            text: 'Apenas Integração Contínua básica, sem automação de entrega.',
            explanation: 'Incorreta. O pipeline vai além da CI ao automatizar testes de aceitação, empacotamento e validação em pré-produção, deixando o sistema sempre implantável.',
          },
          {
            key: 'C',
            text: 'Entrega Contínua (*Continuous Delivery*).',
            explanation: 'Correta! *Continuous Delivery* garante que cada versão aprovada esteja sempre em estado implantável em produção, reservando o disparo do *deploy* produtivo a uma decisão/ação manual de negócio.',
          },
          {
            key: 'D',
            text: 'Desenvolvimento em Cascata com integração *Big Bang*.',
            explanation: 'Incorreta. Há integração frequente em `main` e pipeline automatizado contínuo, o oposto do modelo cascata com integração tardia.',
          },
          {
            key: 'E',
            text: 'Refatoração Contínua (*Continuous Refactoring*).',
            explanation: 'Incorreta. Não é o nome do estágio de pipeline descrito; o conceito exato é Entrega Contínua.',
          },
        ],
        correct_option: 'C',
        general_commentary:
          'Decisão de negócio + botão manual para ir a PROD = *Continuous Delivery* (Entrega Contínua). Sem intervenção humana até PROD = *Continuous Deployment* (Implantação Contínua).',
        legal_or_normative_ref: 'Humble & Farley, Continuous Delivery (2010) / Martin Fowler, Continuous Integration & Delivery.',
        tags: ['CI/CD', 'Continuous Delivery', 'Continuous Deployment', 'DevOps'],
      },
      {
        id: 'esp-03-6-q2',
        difficulty: 'medium',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Uma equipe afirma praticar Integração Contínua (CI) apenas por possuir um servidor Jenkins instalado. Porém, cada desenvolvedor trabalha em uma *feature branch* isolada durante 4 semanas antes de realizar *merge* na branch `main`, e quando o build de `main` quebra, costuma permanecer vermelho por 3 dias enquanto novas funcionalidades continuam sendo adicionadas. Segundo Martin Fowler, assinale a avaliação correta:',
        options: [
          {
            key: 'A',
            text: 'A equipe não pratica CI efetivamente, pois a CI exige commits frequentes (ao menos diários) na linha principal — usando técnicas como *feature toggles* se necessário — e o reparo imediato (ou reversão) de qualquer build quebrado como prioridade máxima.',
            explanation: 'Correta! Para Martin Fowler, CI é uma prática de equipe (não apenas uma ferramenta): exige integração diária no *trunk* (evitando *merge hell* de *branches* longas) e disciplina rigorosa para corrigir ou reverter imediatamente builds quebrados.',
          },
          {
            key: 'B',
            text: 'A equipe pratica CI corretamente, pois manter *branches* isoladas por 4 semanas é obrigatório para evitar conflitos de código e dispensar testes automatizados.',
            explanation: 'Incorreta. *Branches* de longa duração *aumentam* drasticamente o risco de conflitos complexos (*merge hell*) e atrasam a descoberta de incompatibilidades semânticas.',
          },
          {
            key: 'C',
            text: 'Deixar o build quebrado por 3 dias é aceitável em CI, desde que cada desenvolvedor continue compilando o código localmente em sua própria máquina.',
            explanation: 'Incorreta. Empilhar trabalho sobre um build quebrado mascara novos erros e paralisa a confiabilidade da linha principal.',
          },
          {
            key: 'D',
            text: 'A presença do servidor Jenkins é condição suficiente para caracterizar Integração Contínua, independentemente da frequência de integração na branch principal.',
            explanation: 'Incorreta. Fowler enfatiza que CI pode existir até com scripts simples se houver integração frequente e build autotestável, mas *não* existe quando apenas se instala um servidor sem integrar continuamente (*CI Theater*).',
          },
          {
            key: 'E',
            text: 'Para aderir à CI, a equipe deve proibir o uso de repositório único e criar um repositório Git separado para cada desenvolvedor integrar apenas no final do trimestre.',
            explanation: 'Incorreta. A primeira prática de CI de Martin Fowler é justamente manter um **repositório único** compartilhado com integrações frequentes.',
          },
        ],
        correct_option: 'A',
        general_commentary:
          'Martin Fowler define um teste simples para saber se há CI real: todos integram na *mainline* ao menos diariamente? Cada integração dispara build + testes automatizados? Quando quebra, é consertado em minutos?',
        legal_or_normative_ref: 'Fowler, M. Continuous Integration (martinfowler.com) / Beck, K. Extreme Programming Explained.',
        tags: ['Integração Contínua', 'Martin Fowler', 'Trunk-Based', 'Feature Toggles'],
      },
      {
        id: 'esp-03-6-q3',
        difficulty: 'hard',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Ao projetar um pipeline de CI/CD com foco em qualidade e segurança (*shift-left*), um arquiteto da AGETIC/UFMS configurou: (1) estágio de *commit* com compilação, testes unitários e análise de código-fonte no SonarQube com *Quality Gate* bloqueante em menos de 8 minutos; (2) verificação automática de CVEs conhecidas nas bibliotecas declaradas no `package.json` / `pom.xml`; e (3) varredura automatizada com OWASP ZAP contra a aplicação já implantada em *staging*, seguida de suíte E2E longa. Respectivamente, as técnicas de segurança presentes em (1), (2) e (3) e a razão para separar a suíte E2E longa do estágio de *commit* são:',
        options: [
          {
            key: 'A',
            text: 'DAST, SAST e SCA; porque testes E2E não podem ser automatizados em servidores Linux.',
            explanation: 'Incorreta. As siglas estão trocadas (SonarQube no código é SAST, não DAST), e testes E2E podem sim ser automatizados em Linux (modo *headless*).',
          },
          {
            key: 'B',
            text: 'SAST, DAST e SCA; para evitar que o *Quality Gate* do SonarQube avalie cobertura de testes.',
            explanation: 'Incorreta. Checagem de CVEs em dependências é SCA (não DAST), e OWASP ZAP contra app em execução é DAST (não SCA).',
          },
          {
            key: 'C',
            text: 'SCA, SAST e DAST; porque testes de unidade exigem ambiente de produção para funcionar.',
            explanation: 'Incorreta. A ordem entre (1) SAST e (2) SCA está invertida, e testes de unidade rodam isoladamente sem ambiente de produção.',
          },
          {
            key: 'D',
            text: 'SAST, SCA e DAST; para preservar o feedback rápido do estágio de *commit* (diretriz de ≤ 10 min) em um *deployment pipeline* multiestágio.',
            explanation: 'Correta! (1) Análise estática do código-fonte sem executá-lo = **SAST**; (2) auditoria de vulnerabilidades/licenças em dependências de terceiros = **SCA**; (3) varredura dinâmica caixa-preta contra a aplicação em execução = **DAST**. Dividir o pipeline mantém o *commit build* rápido (feedback ágil) enquanto testes lentos rodam em estágios subsequentes.',
          },
          {
            key: 'E',
            text: 'SAST, SCA e pentest estático; porque a CI proíbe executar testes de aceitação ou segurança após o estágio de *commit*.',
            explanation: 'Incorreta. OWASP ZAP é teste dinâmico (DAST), e o *deployment pipeline* de CI/CD justamente encadeia estágios secundários de aceitação, segurança e desempenho.',
          },
        ],
        correct_option: 'D',
        general_commentary:
          'Guarde as 3 siglas de DevSecOps no CI/CD: **S**AST = *Static* (código parado); **S**CA = *Composition* (dependências/CVEs); **D**AST = *Dynamic* (app rodando). E *commit build* rápido (≤ 10 min) + estágios lentos depois!',
        legal_or_normative_ref: 'Fowler, M. Continuous Integration / Humble & Farley, Continuous Delivery / OWASP DevSecOps Guideline.',
        tags: ['SAST', 'DAST', 'SCA', 'SonarQube', 'Pipeline CI'],
      },
    ],
  },

  'esp-03-7': {
    itemId: 'esp-03-7',
    readingTimeMinutes: 12,
    keywords: [
      'TDD',
      'Kent Beck',
      'Red Green Refactor',
      'Baby Steps',
      'BDD e Gherkin',
      'ATDD',
      'Design Emergente',
      'Documentação Viva',
    ],
    theoryMarkdown: `# Test-Driven Development (TDD)

Popularizado por **Kent Beck** no contexto da **eXtreme Programming (XP)**, o **Desenvolvimento Guiado por Testes (TDD)** é uma prática na qual **os testes automatizados são escritos ANTES do código de produção**. Mais do que técnica de verificação, o TDD é uma disciplina de **design de software**.

## O Ciclo Red → Green → Refactor (*Baby Steps*)

O TDD opera em ciclos curtíssimos (**baby steps** — passos mínimos de segundos ou minutos), repetindo três etapas:

1. **RED (Vermelho):** escreve-se **um pequeno teste automatizado** descrevendo um novo comportamento e executa-o para vê-lo **falhar** (confirma que o teste realmente verifica a ausência do comportamento e evita falsos positivos; falha de compilação já configura *Red*).
2. **GREEN (Verde):** implementa-se o **código de produção mais simples possível** para fazer o teste passar, sem *over-engineering* (estratégias de Beck: *Fake It*, *Obvious Implementation* e *Triangulation*).
3. **REFACTOR (Refatorar):** com a suíte **verde**, aprimora-se a estrutura interna tanto do **código de produção quanto do código de teste** (removendo duplicações, melhorando nomes e coesão), **sem alterar o comportamento observável**, mantendo todos os testes passando.

*As Três Leis do TDD (Robert C. Martin):* (1) não escrever código de produção sem um teste unitário falhando; (2) não escrever mais teste do que o suficiente para falhar; (3) não escrever mais código de produção do que o suficiente para passar o teste atual.

## Comparação: TDD vs. ATDD vs. BDD

| Abordagem | Foco Principal | Autores / Envolvidos | Linguagem / Ferramentas | Pergunta-Chave |
| --- | --- | --- | --- | --- |
| **TDD** | Design e implementação (nível de unidade) | Desenvolvedores | Código (JUnit, pytest, Jest) | *Estamos construindo o código corretamente?* |
| **ATDD** | Critérios de aceitação do sistema | "Três Amigos" (Negócio/PO + Dev + QA) | Tabelas/exemplos executáveis (FitNesse, Robot) | *Estamos construindo o sistema certo?* |
| **BDD** (Dan North) | Comportamento observável de negócio | Negócio + Dev + QA (**linguagem ubíqua**) | **Gherkin** (*Dado / Quando / Então* — Cucumber) | *Qual comportamento entrega valor ao usuário?* |

## Benefícios, Mitos e Limites

- **Benefícios reais:**
  - *Design emergente:* promove **baixo acoplamento**, alta coesão, interfaces enxutas e injeção de dependências (código difícil de testar sinaliza mau design).
  - *Documentação viva executável:* os testes descrevem o comportamento real e nunca ficam desatualizados silenciosamente.
  - *Rede de segurança contra regressões:* permite refatorar com confiança e reduz tempo de depuração.
- **Mitos e limites:**
  - **Mito:** "escrevem-se *todos* os testes do sistema antes de programar" → **FALSO!** É incremental (um teste por vez).
  - **Mito:** "TDD elimina bugs e substitui testes de sistema, aceitação, carga, segurança ou QA" → **FALSO!** Se o requisito for mal compreendido, o teste codifica o erro; testes não funcionais e exploratórios continuam essenciais.
  - **Limites práticos:** curva de aprendizado inicial, baixo retorno em *spikes*/protótipos descartáveis, interfaces puramente visuais e código legado fortemente acoplado sem pontos de isolamento (*seams*).

> **Atenção de Prova (FAPEC):** Lembre-se de que **nunca se refatora no vermelho** — a refatoração ocorre somente com os testes **verdes** e também abrange o **código de teste**! Além disso, **TDD NÃO é escrever todos os testes de uma vez** nem substitui testes de integração/aceitação/não funcionais.`,
    review: {
      summaryBullets: [
        '**Ciclo Red → Green → Refactor:** teste falha (Red) → código mínimo para passar (Green) → melhora interna sem mudar comportamento (Refactor).',
        '**Baby steps:** ciclos curtíssimos, um pequeno teste por vez (não escrever todos os testes antes do projeto!).',
        '**TDD vs. BDD vs. ATDD:** TDD (unidade/técnico), ATDD (critérios de aceitação / "três amigos"), BDD (comportamento em Gherkin *Given/When/Then*).',
        '**Benefício de design:** TDD induz baixo acoplamento, alta coesão, documentação viva e rede de segurança contra regressões.',
        '**Limites:** não garante ausência de bugs nem substitui testes de integração, sistema, usabilidade, desempenho ou segurança.',
      ],
      mindMapMarkdown: `- Test-Driven Development (TDD)
  - Ciclo (Kent Beck / XP)
    - RED: escrever 1 teste pequeno que falha
    - GREEN: código mínimo para passar (Fake It / Triangulation / Obvious)
    - REFACTOR: limpar código e testes mantendo tudo verde
    - Baby Steps (passos incrementais curtos)
  - Relação com outras práticas
    - TDD: foco técnico / unidade (devs)
    - ATDD: critérios de aceitação (Três Amigos)
    - BDD: comportamento / linguagem ubíqua (Gherkin: Dado-Quando-Então)
  - Benefícios
    - Design emergente (baixo acoplamento / alta coesão)
    - Documentação viva executável
    - Rede de segurança contra regressões
  - Mitos e Limites
    - Não prova ausência de defeitos
    - Não substitui QA / E2E / testes não funcionais
    - Menos indicado para spikes descartáveis e UI exploratória`,
      examTraps: [
        'Afirmar que no TDD o desenvolvedor deve escrever TODOS os testes da aplicação de uma só vez antes de escrever a primeira linha de código de produção.',
        'Dizer que a etapa Refactor altera o comportamento externo ou pode ser executada enquanto os testes estão falhando (no Red).',
        'Alegar que a adoção de TDD dispensa testes de aceitação, regressão de sistema, segurança, desempenho ou testes exploratórios.',
        'Confundir TDD (voltado a unidade/design em linguagem de programação) com BDD (voltado a comportamento de negócio em linguagem natural estruturada, como Gherkin).',
      ],
      checklist: [
        { id: 'esp-03-7-c1', label: 'Sei explicar a finalidade exata de cada fase: Red, Green e Refactor?' },
        { id: 'esp-03-7-c2', label: 'Entendo por que ver o teste falhar no Red é obrigatório antes de implementar?' },
        { id: 'esp-03-7-c3', label: 'Consigo diferenciar TDD, ATDD e BDD (incluindo Dan North e Gherkin)?' },
        { id: 'esp-03-7-c4', label: 'Sei rebater os três principais mitos sobre TDD e citar cenários de limite prático?' },
      ],
      flashcards: [
        {
          id: 'esp-03-7-f1',
          front: 'Por que, na fase RED do TDD, é obrigatório executar o teste e vê-lo falhar antes de codificar?',
          back: 'Para confirmar que o teste realmente exercita o novo requisito e é capaz de detectar sua ausência, evitando testes viciados ou falsos positivos que passam mesmo sem implementação.',
        },
        {
          id: 'esp-03-7-f2',
          front: 'O que se faz na fase GREEN do ciclo TDD?',
          back: 'Escreve-se o código de produção mais simples e mínimo possível para fazer o teste passar (sem otimização prematura ou over-engineering), usando técnicas como Fake It, Obvious Implementation ou Triangulation.',
        },
        {
          id: 'esp-03-7-f3',
          front: 'Qual sintaxe é típica do BDD (Behavior-Driven Development) e qual é o seu objetivo?',
          back: 'A sintaxe Gherkin (Dado / Quando / Então — Given / When / Then), que usa linguagem ubíqua compreensível por negócio, devs e QA para descrever comportamentos executáveis.',
        },
        {
          id: 'esp-03-7-f4',
          front: 'Por que se diz que o TDD é também uma técnica de design de software?',
          back: 'Porque escrever o teste antes força o desenvolvedor a pensar na interface de uso e a desacoplar dependências (ex.: injeção de dependência), resultando em módulos mais coesos e testáveis.',
        },
      ],
    },
    questions: [
      {
        id: 'esp-03-7-q1',
        difficulty: 'easy',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'No desenvolvimento guiado por testes (TDD), sistematizado por Kent Beck, o desenvolvedor trabalha em *baby steps* seguindo o ciclo iterativo **Red → Green → Refactor**. A sequência correta de ações que corresponde a essas três fases é:',
        options: [
          {
            key: 'A',
            text: 'Implementar toda a classe de produção → escrever o teste para quebrar o código → excluir os testes redundantes.',
            explanation: 'Incorreta. No TDD, o teste é escrito *antes* do código de produção, nunca depois de toda a classe pronta.',
          },
          {
            key: 'B',
            text: 'Escrever um pequeno teste automatizado e vê-lo falhar → escrever o código mínimo necessário para o teste passar → melhorar a estrutura interna do código mantendo todos os testes passando.',
            explanation: 'Correta! *Red*: escreve-se um pequeno teste e confirma-se sua falha; *Green*: implementa-se a solução mais simples para fazê-lo passar; *Refactor*: melhora-se a qualidade interna (código e testes) preservando o comportamento e mantendo a suíte verde.',
          },
          {
            key: 'C',
            text: 'Refatorar o código legado com os testes falhando → corrigir bugs em produção → gerar documentação manual em PDF.',
            explanation: 'Incorreta. Nunca se refatora no vermelho; a refatoração é a terceira fase, executada apenas após o *Green*.',
          },
          {
            key: 'D',
            text: 'Escrever um teste que já passe imediatamente → otimizar a performance do algoritmo → forçar o teste a falhar para validar exceções.',
            explanation: 'Incorreta. A primeira fase (*Red*) exige que o teste falhe primeiro, comprovando que a nova funcionalidade ainda não está implementada.',
          },
          {
            key: 'E',
            text: 'Criar todos os testes de carga do sistema → implementar o banco de dados → executar testes manuais de usabilidade.',
            explanation: 'Incorreta. TDD atua em ciclos incrementais curtos (em regra de testes unitários), não em testes de carga ou manuais de usabilidade.',
          },
        ],
        correct_option: 'B',
        general_commentary:
          'Memorize: RED (teste falha) → GREEN (código mínimo passa) → REFACTOR (limpa mantendo verde). Sempre em *baby steps*!',
        legal_or_normative_ref: 'Beck, K. Test-Driven Development: By Example (2002).',
        tags: ['TDD', 'Kent Beck', 'Red Green Refactor', 'Baby Steps'],
      },
      {
        id: 'esp-03-7-q2',
        difficulty: 'medium',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'A equipe do sistema de reservas de laboratórios da UFMS utiliza três abordagens complementares guiadas por testes: (I) desenvolvedores escrevem testes unitários em JUnit antes de cada método para guiar o design interno; (II) Product Owner, desenvolvedor e analista de QA ("três amigos") definem colaborativamente critérios de aceitação executáveis antes da implementação da história; e (III) cenários de comportamento são descritos em linguagem ubíqua no formato `Dado / Quando / Então` (Gherkin), executados via Cucumber. Essas práticas correspondem, respectivamente, a:',
        options: [
          {
            key: 'A',
            text: 'BDD, TDD e ATDD.',
            explanation: 'Incorreta. A ordem está trocada: (I) é TDD (nível unitário/técnico) e (III) é BDD (Gherkin).',
          },
          {
            key: 'B',
            text: 'ATDD, BDD e TDD.',
            explanation: 'Incorreta. JUnit antes de cada método para design interno é TDD, não ATDD.',
          },
          {
            key: 'C',
            text: 'TDD, BDD e Teste Caixa-Branca estrutural.',
            explanation: 'Incorreta. Gherkin (`Dado / Quando / Então`) no Cucumber é o ícone do BDD, não teste caixa-branca estrutural.',
          },
          {
            key: 'D',
            text: 'TDD, ATDD e BDD.',
            explanation: 'Correta! (I) **TDD** foca testes unitários e design técnico em código; (II) **ATDD** (*Acceptance TDD*) alinha os "três amigos" em torno de critérios de aceitação antes do desenvolvimento; (III) **BDD** (*Behavior-Driven Development*, proposto por Dan North) expressa comportamentos de negócio em linguagem ubíqua (*Dado/Quando/Então*).',
          },
          {
            key: 'E',
            text: 'TDD, DDD e FDD.',
            explanation: 'Incorreta. DDD é *Domain-Driven Design* e FDD é *Feature-Driven Development*; nenhuma das duas corresponde exatamente aos cenários (II) e (III).',
          },
        ],
        correct_option: 'D',
        general_commentary:
          'Pista infalível de prova: **JUnit/unidade/design** → TDD; **Três Amigos/critérios de aceitação** → ATDD; **Dan North / linguagem ubíqua / Gherkin (`Given-When-Then`)** → BDD.',
        legal_or_normative_ref: 'ISTQB CTFL Syllabus v4.0, Seção 2.1.3 / North, D. Introducing BDD (2006).',
        tags: ['TDD', 'ATDD', 'BDD', 'Gherkin'],
      },
      {
        id: 'esp-03-7-q3',
        difficulty: 'hard',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Avalie as proposições a seguir sobre benefícios, mitos e limites do Test-Driven Development (TDD) e assinale a única alternativa **correta**:',
        options: [
          {
            key: 'A',
            text: 'Adotar TDD rigorosamente garante 100% de ausência de defeitos em produção e torna dispensáveis testes de sistema, usabilidade e segurança.',
            explanation: 'Incorreta. Nenhum teste garante ausência total de defeitos (além de o desenvolvedor poder codificar no teste uma interpretação equivocada do requisito), e o TDD não substitui testes de integração, sistema, aceitação, exploratórios ou não funcionais.',
          },
          {
            key: 'B',
            text: 'Na prática do TDD, exige-se que todos os casos de teste unitários do módulo inteiro sejam escritos e compilados previamente, em lote, antes da primeira linha de código de produção.',
            explanation: 'Incorreta. Esse é um mito clássico: o TDD é estritamente incremental (*um pequeno teste por vez* no ciclo Red-Green-Refactor, conforme as Três Leis do TDD).',
          },
          {
            key: 'C',
            text: 'Na fase *Refactor*, apenas o código de produção deve ser refatorado, sendo proibido alterar ou limpar o código dos testes automatizados.',
            explanation: 'Incorreta. O código de teste também é cidadão de primeira classe: na fase *Refactor*, eliminam-se duplicações e melhora-se a legibilidade tanto do código de produção quanto dos testes.',
          },
          {
            key: 'D',
            text: 'O TDD é especialmente recomendado para *spikes* (protótipos exploratórios descartáveis) e ajustes puramente estéticos de CSS, onde dispensa qualquer curva de aprendizado.',
            explanation: 'Incorreta. *Spikes* descartáveis e layouts puramente visuais são justamente exemplos de *limites* onde o TDD puro costuma ter baixo custo-benefício; além disso, TDD possui curva de aprendizado inicial.',
          },
          {
            key: 'E',
            text: 'Ao exigir testabilidade desde o início, o TDD favorece um design emergente com menor acoplamento e maior coesão, produz documentação viva executável e cria uma rede de segurança contra regressões — embora não elimine a necessidade de outros níveis e tipos de teste.',
            explanation: 'Correta! Resume com precisão os ganhos reais (design emergente/desacoplamento, documentação viva, proteção contra regressões) e os limites do TDD (complementa, mas não substitui testes de integração, sistema, aceitação, carga, segurança e exploratórios).',
          },
        ],
        correct_option: 'E',
        general_commentary:
          'Em questões difíceis sobre TDD, desconfie de absolutismos ("garante zero bugs", "substitui QA", "escreve todos os testes antes"). TDD é design incremental + rede de segurança complementar.',
        legal_or_normative_ref: 'Beck, K. TDD: By Example / Martin, R. C. Clean Code (Capítulo 9 — Testes Unitários).',
        tags: ['TDD', 'Design Emergente', 'Mitos do TDD', 'Clean Code'],
      },
    ],
  },

  'esp-03-8': {
    itemId: 'esp-03-8',
    readingTimeMinutes: 13,
    keywords: [
      'Refactoring',
      'Martin Fowler',
      'Code Smells',
      'Feature Envy',
      'Extract Method',
      'Move Method',
      'Polimorfismo',
      'Dívida Técnica',
    ],
    theoryMarkdown: `# Refactoring (Refatoração)

Segundo **Martin Fowler**, **refatoração** (*refactoring*) é o processo de **melhorar a estrutura interna de um código existente** — tornando-o mais fácil de entender e mais barato de modificar — **sem alterar seu comportamento observável externo**.

## Princípios Essenciais e "Dois Chapéus"

- **O que refatoração NÃO é:** não adiciona novas funcionalidades (*features*), não corrige *bugs* perceptíveis ao usuário (pois isso altera comportamento observável) e não tem como objetivo primário otimizar desempenho (otimizações muitas vezes reduzem legibilidade).
- **Metáfora dos "Dois Chapéus" (Kent Beck / Fowler):** em cada momento, o desenvolvedor usa apenas um chapéu — ou está **adicionando funcionalidade** (sem reestruturar código antigo) ou está **refatorando** (sem adicionar funcionalidade nem mudar saídas).
- **Regra de Três (Don Roberts / Fowler):** na primeira vez faz; na segunda se incomoda com a duplicação e faz; na **terceira vez, refatora**.
- **Pré-requisito de segurança:** possuir uma **suíte confiável de testes automatizados autotestáveis**, executada após cada pequeno passo para provar que o comportamento externo permaneceu intacto.

## *Code Smells* Clássicos × Técnicas de Refatoração

*Code smells* ("maus cheiros no código") são **sintomas** de problemas estruturais — não são necessariamente bugs, mas elevam o custo de manutenção:

| *Code Smell* | Sintoma Típico | Técnica(s) de Refatoração (Fowler) |
| --- | --- | --- |
| **Código Duplicado** (*Duplicated Code*) | Mesma lógica repetida em múltiplos locais (viola DRY) | *Extract Method*, *Pull Up Method* |
| **Método Longo** (*Long Method*) | Função extensa com múltiplas tarefas | **Extract Method** (extrair sub-rotinas coesas) |
| **Classe Grande** (*Large Class / God Class*) | Classe inchada com responsabilidades demais (viola SRP) | *Extract Class*, *Extract Subclass* |
| **Inveja de Dados** (*Feature Envy*) | Método acessa mais dados/métodos de *outra* classe que da sua | **Move Method** (mover para a classe invejada) |
| **Lista Longa de Parâmetros** | Assinatura extensa, difícil de ler e evoluir | *Introduce Parameter Object*, *Preserve Whole Object* |
| **Números Mágicos** | Literais soltos sem significado (ex.: \`0.275\`, \`720\`) | **Replace Magic Number with Symbolic Constant** |
| **Condicionais Repetidas** | Cadeias de \`if/else\` ou \`switch\` por tipo | **Replace Conditional with Polymorphism** (favorece OCP) |
| **Nomes Obscuros** | Identificadores genéricos (\`x\`, \`calc1\`, \`tmp\`) | **Rename Method / Variable / Class** |

*Outros smells cobrados em prova:* **Divergent Change** (uma mesma classe muda por vários motivos distintos — 1 classe, N motivos) vs. **Shotgun Surgery** (uma única mudança exige editar muitas classes diferentes — 1 motivo, N classes).

## Relação com Dívida Técnica

Cunhada por **Ward Cunningham (1992)**, a **dívida técnica** representa o custo futuro ("juros" em lentidão e retrabalho) decorrente de escolhas de design subótimas tomadas para agilizar entregas no curto prazo. A **refatoração contínua é o principal meio de amortizar o principal da dívida técnica**, reduzindo os juros de manutenção.

> **Atenção de Prova (FAPEC):** Dois clássicos certos em prova: (1) Refatoração **NÃO** altera comportamento observável externo; (2) **Feature Envy** (inveja de dados) é tratada classicamente com **Move Method**, enquanto **Long Method** é tratado com **Extract Method** e \`switch\` por tipo com **Replace Conditional with Polymorphism**!`,
    review: {
      summaryBullets: [
        '**Definição (Fowler):** melhorar a estrutura interna **sem alterar o comportamento observável externo**.',
        '**Dois Chapéus:** nunca misturar, no mesmo instante, adição de funcionalidade com refatoração estrutural.',
        '**Code smells ≠ bugs:** são sintomas de má estrutura (Long Method, Large Class, Duplicated Code, Feature Envy, Long Parameter List).',
        '**Catálogo essencial:** Extract Method, Rename, Move Method (*Feature Envy*), Replace Magic Number, Replace Conditional with Polymorphism.',
        '**Testes + Dívida Técnica:** testes automatizados dão segurança para refatorar; refatoração amortiza a dívida técnica (Ward Cunningham).',
      ],
      mindMapMarkdown: `- Refactoring (Martin Fowler)
  - Conceito
    - Melhora estrutura interna (legibilidade / manutenibilidade)
    - Preserva comportamento observável externo
    - Dois Chapéus (nova feature ≠ refatoração)
    - Regra de Três (3ª duplicação → refatora)
  - Code Smells e Técnicas
    - Long Method / Duplicated Code → Extract Method
    - Feature Envy → Move Method
    - Large Class → Extract Class
    - Long Parameter List → Introduce Parameter Object
    - Magic Number → Symbolic Constant
    - Switch/If por tipo → Replace Conditional with Polymorphism
    - Nomes obscuros → Rename
    - Divergent Change (1 classe, N motivos) vs. Shotgun Surgery (1 motivo, N classes)
  - Engenharia e Governança
    - Pré-requisito: testes automatizados confiáveis
    - Dívida Técnica (Ward Cunningham): refatorar paga o principal`,
      examTraps: [
        'Afirmar que refatoração corrige bugs visíveis ao usuário ou adiciona novas funcionalidades — ambos alteram o comportamento observável externo.',
        'Confundir o objetivo da refatoração (clareza e manutenibilidade) com otimização de performance (que pode até reduzir legibilidade).',
        'Inverter **Divergent Change** (1 classe alterada por vários motivos diferentes) com **Shotgun Surgery** (1 mudança espalhada por várias classes).',
        'Classificar *code smells* como erros de compilação ou falhas funcionais obrigatórias — o código pode funcionar perfeitamente e ainda assim apresentar *smells*.',
      ],
      checklist: [
        { id: 'esp-03-8-c1', label: 'Sei recitar a definição de refatoração de Fowler e diferenciá-la de bugfix, feature e otimização?' },
        { id: 'esp-03-8-c2', label: 'Associo corretamente cada code smell clássico à sua técnica de refatoração principal?' },
        { id: 'esp-03-8-c3', label: 'Diferencio Divergent Change de Shotgun Surgery sem hesitar?' },
        { id: 'esp-03-8-c4', label: 'Explico o papel da suíte de testes automatizados e a relação da refatoração com a dívida técnica?' },
      ],
      flashcards: [
        {
          id: 'esp-03-8-f1',
          front: 'Qual é a definição clássica de Refactoring segundo Martin Fowler?',
          back: 'Alterar a estrutura interna de um software para torná-lo mais fácil de entender e mais barato de modificar, SEM alterar seu comportamento observável externo.',
        },
        {
          id: 'esp-03-8-f2',
          front: 'O que é o code smell Feature Envy (Inveja de Dados) e qual refatoração o resolve?',
          back: 'Ocorre quando um método acessa excessivamente atributos ou métodos de outra classe em vez dos da sua própria classe. Resolve-se tipicamente com Move Method (ou Extract Method + Move Method).',
        },
        {
          id: 'esp-03-8-f3',
          front: 'Qual é a diferença entre Divergent Change e Shotgun Surgery?',
          back: 'Divergent Change: uma única classe precisa ser alterada por vários motivos diferentes (baixa coesão). Shotgun Surgery: uma única mudança exige pequenas edições espalhadas em muitas classes diferentes.',
        },
        {
          id: 'esp-03-8-f4',
          front: 'Qual é o pré-requisito prático mais importante antes de iniciar uma refatoração segundo Fowler?',
          back: 'Contar com uma suíte sólida de testes automatizados (autotestáveis), executada após cada pequena transformação para garantir que o comportamento observável foi preservado.',
        },
      ],
    },
    questions: [
      {
        id: 'esp-03-8-q1',
        difficulty: 'easy',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Durante uma revisão de sprint na equipe de TI da UFMS, cinco desenvolvedores descreveram atividades que classificaram como "refatoração". À luz da definição clássica de Martin Fowler e da metáfora dos "Dois Chapéus", assinale a única atividade que **corresponde genuinamente** a uma refatoração:',
        options: [
          {
            key: 'A',
            text: 'Adicionar o botão de exportação em PDF ao relatório de frequência discente atendendo a um novo requisito do usuário.',
            explanation: 'Incorreta. Adicionar um novo recurso (*feature*) altera e amplia o comportamento observável do sistema; não é refatoração.',
          },
          {
            key: 'B',
            text: 'Corrigir um erro no cálculo de média ponderada que exibia notas incorretas no histórico escolar.',
            explanation: 'Incorreta. Corrigir um bug perceptível ao usuário altera a saída/comportamento observável (de incorreto para correto), sendo manutenção corretiva, não refatoração.',
          },
          {
            key: 'C',
            text: 'Substituir a interface web inteira por um novo layout com novos fluxos de navegação e novos campos obrigatórios.',
            explanation: 'Incorreta. A mudança altera substancialmente o comportamento externo percebido pelos usuários.',
          },
          {
            key: 'D',
            text: 'Alterar um algoritmo limpo tornando-o menos legível e mais acoplado exclusivamente para ganhar 5 ms de latência em um endpoint.',
            explanation: 'Incorreta. Trata-se de otimização de desempenho (que aqui inclusive piorou a clareza estrutural), não de refatoração.',
          },
          {
            key: 'E',
            text: 'Reorganizar internamente uma classe de cálculo — extraindo métodos coesos e renomeando variáveis obscuras — para melhorar legibilidade e manutenibilidade, mantendo rigorosamente inalterado seu comportamento observável externo.',
            explanation: 'Correta! Pela definição de Martin Fowler, refatoração melhora a estrutura interna (entendimento e facilidade de modificação) **sem alterar o comportamento observável externo**.',
          },
        ],
        correct_option: 'E',
        general_commentary:
          'Mudou o que o usuário/cliente observa (nova tela, novo recurso, bug corrigido)? Então NÃO é refatoração pura! Use a metáfora dos Dois Chapéus: um chapéu por vez.',
        legal_or_normative_ref: 'Fowler, M. Refactoring: Improving the Design of Existing Code (2ª ed., 2018), Capítulos 1 e 2.',
        tags: ['Refactoring', 'Martin Fowler', 'Dois Chapéus', 'Manutenibilidade'],
      },
      {
        id: 'esp-03-8-q2',
        difficulty: 'medium',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Ao inspecionar o código de um sistema legado de patrimônio, um analista identificou quatro *code smells*: (1) um método `processarTombamento()` com 320 linhas misturando validação, cálculo de depreciação e persistência; (2) um método em `RelatorioService` que acessa oito *getters* de `BemPatrimonial` sem usar nenhum atributo próprio; (3) o valor literal `0.15` repetido em várias expressões sem explicação de significado; e (4) um método recebendo 9 parâmetros correlatos referentes a endereço. As técnicas de refatoração do catálogo de Martin Fowler mais adequadas para (1), (2), (3) e (4) são, respectivamente:',
        options: [
          {
            key: 'A',
            text: 'Inline Method; Extract Class; Rename Variable; Pull Up Method.',
            explanation: 'Incorreta. *Inline Method* faz o inverso (incorpora o corpo do método no chamador), agravando um método longo.',
          },
          {
            key: 'B',
            text: 'Move Method; Extract Method; Introduce Parameter Object; Replace Magic Number with Symbolic Constant.',
            explanation: 'Incorreta. As técnicas de (1)/(2) e de (3)/(4) estão trocadas entre si.',
          },
          {
            key: 'C',
            text: 'Extract Method; Move Method; Replace Magic Number with Symbolic Constant; Introduce Parameter Object.',
            explanation: 'Correta! (1) *Long Method* → **Extract Method**; (2) *Feature Envy* (inveja de dados) → **Move Method** para `BemPatrimonial`; (3) número mágico `0.15` → **Replace Magic Number with Symbolic Constant**; (4) *Long Parameter List* / *Data Clumps* → **Introduce Parameter Object** (ex.: classe `Endereco`).',
          },
          {
            key: 'D',
            text: 'Extract Method; Hide Delegate; Replace Temp with Query; Remove Flag Argument.',
            explanation: 'Incorreta. *Feature Envy* é resolvida classicamente com *Move Method*; literal `0.15` exige constante simbólica; e 9 parâmetros de endereço pedem *Introduce Parameter Object*.',
          },
          {
            key: 'E',
            text: 'Replace Conditional with Polymorphism; Move Field; Inline Variable; Extract Superclass.',
            explanation: 'Incorreta. Nenhum dos quatro cenários descreveu cadeia condicional por tipo ou hierarquia de herança.',
          },
        ],
        correct_option: 'C',
        general_commentary:
          'Associação direta para acertar rápido: Método Longo → *Extract Method*; Inveja de Dados (*Feature Envy*) → *Move Method*; Literal solto → *Replace Magic Number*; Muitos parâmetros → *Introduce Parameter Object*.',
        legal_or_normative_ref: 'Fowler, M. Refactoring: Improving the Design of Existing Code (Capítulo 3 — Bad Smells in Code).',
        tags: ['Code Smells', 'Feature Envy', 'Extract Method', 'Move Method'],
      },
      {
        id: 'esp-03-8-q3',
        difficulty: 'hard',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Em um módulo de cálculo de bolsas institucionais, toda vez que a universidade cria uma nova modalidade de bolsa, o desenvolvedor precisa editar cinco estruturas `switch (tipoBolsa)` espalhadas em cinco classes distintas. Além disso, o módulo foi entregue às pressas no ano anterior com atalhos de design e possui hoje ampla suíte de testes unitários automatizados. Considerando *Refactoring*, *code smells* e dívida técnica, assinale a alternativa correta:',
        options: [
          {
            key: 'A',
            text: 'A necessidade de editar cinco classes distintas para uma única alteração evidencia o *code smell* *Shotgun Surgery*; aplicar *Replace Conditional with Polymorphism* promove aderência ao Princípio Aberto-Fechado (OCP), amortiza dívida técnica (Ward Cunningham) e tem nos testes automatizados a principal salvaguarda de preservação do comportamento.',
            explanation: 'Correta! Uma única mudança exigindo edições espalhadas em várias classes caracteriza **Shotgun Surgery** (diferente de *Divergent Change*, onde 1 classe muda por vários motivos). Substituir os `switch` por polimorfismo (*Replace Conditional with Polymorphism*) favorece o **OCP** (extensão sem modificar código existente), reduz a **dívida técnica** acumulada e apoia-se nos **testes automatizados** para garantir comportamento inalterado.',
          },
          {
            key: 'B',
            text: 'O cenário caracteriza *Divergent Change* (uma mudança em várias classes), devendo ser tratado pela remoção dos testes unitários antes de reescrever os `switch` como `if/else` aninhados.',
            explanation: 'Incorreta. Inverteu *Divergent Change* com *Shotgun Surgery*, trocar `switch` por `if/else` mantém o mesmo problema e remover testes antes de refatorar elimina a rede de segurança.',
          },
          {
            key: 'C',
            text: 'Segundo a metáfora de dívida técnica de Ward Cunningham, os atalhos de design acumulados são necessariamente defeitos de compilação e jamais podem ser assumidos de forma deliberada e prudente.',
            explanation: 'Incorreta. No Quadrante da Dívida Técnica de Martin Fowler, existe dívida *deliberada e prudente* ("precisamos entregar agora e lidaremos com as consequências depois"), e ela não corresponde a erro de compilação.',
          },
          {
            key: 'D',
            text: 'Aplicar *Replace Conditional with Polymorphism* viola o Princípio Aberto-Fechado (OCP), pois impede que novas modalidades de bolsa sejam adicionadas por meio de novas subclasses ou implementações de interface.',
            explanation: 'Incorreta. É justamente o contrário: o polimorfismo permite estender o sistema com novas modalidades *sem modificar* as classes existentes (essência do OCP).',
          },
          {
            key: 'E',
            text: 'A Regra de Três recomenda reescrever integralmente o sistema do zero (*big bang rewrite*) antes de qualquer duplicação ocorrer, dispensando pequenas refatorações incrementais.',
            explanation: 'Incorreta. A Regra de Três (Don Roberts / Fowler) orienta refatorar incrementalmente na terceira vez que uma duplicação/padrão se repete, evitando tanto abstração prematura quanto reescritas arriscadas.',
          },
        ],
        correct_option: 'A',
        general_commentary:
          'Diferencie sempre: **Shotgun Surgery** = 1 mudança dispara tiros em *várias classes*; **Divergent Change** = *1 mesma classe* sofre mudanças por vários motivos diferentes. Polimorfismo resolve `switch` repetido e realiza o OCP!',
        legal_or_normative_ref: 'Fowler, M. Refactoring (2ª ed., 2018) & Technical Debt Quadrant / Cunningham (1992).',
        tags: ['Shotgun Surgery', 'Polimorfismo', 'Dívida Técnica', 'OCP'],
      },
    ],
  },
};
