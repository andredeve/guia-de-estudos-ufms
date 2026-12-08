import type { EditalContentMap } from '../../types/editalContent';

export const RLM_PART1_CONTENT: EditalContentMap = {
  'rlm-01': {
    itemId: 'rlm-01',
    readingTimeMinutes: 12,
    keywords: [
      'Proposição lógica',
      'Sentença aberta',
      'Conectivos lógicos',
      'Tabela-verdade',
      'Tautologia',
      'Contradição',
      'Contingência',
      'Princípios lógicos',
    ],
    theoryMarkdown: `# Lógica Proposicional: Proposições, Conectivos e Tabelas-Verdade

## 1. Conceito de Proposição e os Três Princípios Fundamentais
Uma **proposição lógica** é toda frase **declarativa fechada** (com verbo e sentido completo) à qual se pode atribuir, de modo inequívoco, um único valor lógico: **Verdadeiro (V)** ou **Falso (F)**.

A lógica clássica (bivalente) apoia-se em três princípios:
- **Identidade:** toda proposição é idêntica a si mesma (se **p** é verdadeira, então **p** é verdadeira).
- **Não contradição:** uma proposição não pode ser simultaneamente verdadeira e falsa.
- **Terceiro excluído:** uma proposição é verdadeira **ou** falsa, não existindo terceiro valor lógico.

### O que NÃO é proposição?
- **Frases interrogativas:** *"O sistema está no ar?"*
- **Frases exclamativas:** *"Que código excelente!"*
- **Frases imperativas (ordens/pedidos):** *"Reinicie o servidor."*
- **Frases optativas (desejos):** *"Tomara que a entrega atrase menos."*
- **Frases sem verbo:** *"O edital da UFMS 2026."*
- **Sentenças abertas (variável livre sem quantificador):** *"x + 4 = 10"* ou *"Ele foi aprovado."* (Tornam-se proposições ao substituir a variável por um valor ou usar um quantificador como ∀ ou ∃.)
- **Paradoxos (autorreferentes):** *"Esta frase é falsa."*

## 2. Conectivos Lógicos e Tabela-Verdade Completa
Para uma proposição composta com **n** proposições simples **distintas**, o número total de linhas da tabela-verdade é **2ⁿ** (ex.: 3 letras distintas → 2³ = 8 linhas; 4 letras distintas → 2⁴ = 16 linhas).

| p | q | ¬p (Negação) | p ∧ q (e) | p ∨ q (ou) | p ⊻ q (ou... ou) | p → q (se... então) | p ↔ q (se e somente se) |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| V | V | F | V | V | F | V | V |
| V | F | F | F | V | V | **F** | F |
| F | V | V | F | V | V | V | F |
| F | F | V | F | **F** | F | V | V |

**Resumo mnemônico para memorizar em 10 segundos:**
- **Conjunção (p ∧ q):** só é **V** quando **todas** forem V.
- **Disjunção inclusiva (p ∨ q):** só é **F** quando **todas** forem F.
- **Disjunção exclusiva (p ⊻ q):** é **V** quando os valores são **diferentes** (F quando iguais).
- **Condicional (p → q):** só é **F** no caso **V → F** (*regra da Vera Fischer*).
- **Bicondicional (p ↔ q):** é **V** quando os valores são **iguais** (F quando diferentes).

## 3. Tautologia, Contradição e Contingência
- **Tautologia:** coluna final da tabela-verdade é **sempre V** (ex.: p ∨ ¬p).
- **Contradição:** coluna final é **sempre F** (ex.: p ∧ ¬p).
- **Contingência (indeterminação):** coluna final mistura **V e F** (ex.: p → q).

> **Atenção de Prova (FAPEC):** Uma proposição **falsa** (ex.: *"Campo Grande é a capital de Goiás"*) **continua sendo proposição lógica**! Além disso, no cálculo de **2ⁿ**, conte apenas as proposições simples **distintas**, nunca as repetições da mesma letra nem as negações (¬p não gera nova letra).`,
    review: {
      summaryBullets: [
        '**Proposição:** frase declarativa fechada com verbo e valor lógico único (V ou F) — frase falsa É proposição.',
        '**Três princípios:** Identidade (p ≡ p), Não contradição (nunca V e F juntos) e Terceiro excluído (só V ou F).',
        '**Fórmula de linhas:** 2ⁿ, onde n é a quantidade de proposições simples **distintas**.',
        '**Casos críticos dos conectivos:** ∧ só V em V∧V; ∨ só F em F∨F; → só F em V→F; ⊻ V se diferentes; ↔ V se iguais.',
        '**Classificação final:** Tautologia (tudo V), Contradição (tudo F) e Contingência (misto de V e F).',
      ],
      mindMapMarkdown: `- Lógica Proposicional
  - Proposição
    - Declarativa fechada + verbo
    - Valor lógico único (V ou F)
    - Não são proposições: ? ! ordem desejo sem verbo sentença aberta paradoxo
  - Princípios Clássicos
    - Identidade
    - Não contradição
    - Terceiro excluído
  - Conectivos e Tabela-Verdade (2ⁿ linhas)
    - ¬ (não): inverte o valor
    - ∧ (e): tudo V → V
    - ∨ (ou): tudo F → F
    - ⊻ (ou... ou): diferentes → V
    - → (se... então): V → F é o único F
    - ↔ (sse): iguais → V
  - Classificação da Composta
    - Tautologia: 100% V
    - Contradição: 100% F
    - Contingência: V e F`,
      examTraps: [
        'Confundir proposição **falsa** com "não proposição": *"2 + 2 = 9"* é proposição lógica (valor F).',
        'Contar letras repetidas ou negações no expoente de 2ⁿ: em (p → q) ∧ (¬p ∨ r), há apenas n = 3 letras distintas (2³ = 8 linhas).',
        'Tratar sentença aberta (*"x > 5"* ou *"Ele é analista"*) como proposição antes de quantificar ou atribuir valor à variável.',
        'Esquecer que **p → q** é **Verdadeira** sempre que o antecedente **p** for Falso (F → V = V e F → F = V).',
      ],
      checklist: [
        { id: 'rlm-01-c1', label: 'Sei diferenciar proposição fechada de sentença aberta, paradoxo e frases interrogativas/imperativas.' },
        { id: 'rlm-01-c2', label: 'Domino de cabeça os 3 princípios da lógica clássica (identidade, não contradição e terceiro excluído).' },
        { id: 'rlm-01-c3', label: 'Reconstruo sem hesitar a tabela-verdade completa dos 6 conectivos (¬, ∧, ∨, ⊻, →, ↔).' },
        { id: 'rlm-01-c4', label: 'Consigo calcular 2ⁿ linhas e classificar uma fórmula em tautologia, contradição ou contingência.' },
      ],
      flashcards: [
        {
          id: 'rlm-01-f1',
          front: 'Qual é a diferença entre sentença aberta e proposição lógica?',
          back: 'A sentença aberta contém variável livre (ex.: "x + 2 = 7" ou "Ele estuda") e não tem valor lógico definido; a proposição é fechada e admite exatamente V ou F.',
        },
        {
          id: 'rlm-01-f2',
          front: 'Em qual único caso a condicional (p → q) resulta em Falso?',
          back: 'Apenas quando o antecedente p é Verdadeiro (V) e o consequente q é Falso (F) — mnemônico "Vera Fischer é Falsa".',
        },
        {
          id: 'rlm-01-f3',
          front: 'Compare os casos verdadeiros de p ⊻ q (disjunção exclusiva) e p ↔ q (bicondicional).',
          back: 'p ⊻ q é V quando p e q têm valores DIFERENTES (V/F ou F/V). Já p ↔ q é V quando p e q têm valores IGUAIS (V/V ou F/F).',
        },
        {
          id: 'rlm-01-f4',
          front: 'Quantas linhas tem a tabela-verdade de ((p ∧ ¬q) → (r ∨ p)) ↔ ¬s?',
          back: '16 linhas (2⁴ = 16), pois há 4 proposições simples distintas: p, q, r e s (repetições e negações não aumentam n).',
        },
      ],
    },
    questions: [
      {
        id: 'rlm-01-q1',
        difficulty: 'easy',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'De acordo com os fundamentos da Lógica Proposicional clássica, assinale a alternativa que apresenta uma **proposição lógica**.',
        options: [
          {
            key: 'A',
            text: 'Reinicie imediatamente o servidor de banco de dados da AGETIC!',
            explanation: 'Incorreta. Trata-se de frase imperativa/exclamativa (ordem), à qual não se pode atribuir valor lógico V ou F.',
          },
          {
            key: 'B',
            text: 'O número 17 é divisível por 3.',
            explanation: 'Correta! É uma frase declarativa fechada, com verbo e sentido completo, cujo valor lógico é claramente definido (Falso, pois 17 ÷ 3 deixa resto 2). Proposição falsa continua sendo proposição.',
          },
          {
            key: 'C',
            text: 'Quantos analistas de TI atuam na UFMS em Campo Grande?',
            explanation: 'Incorreta. Frases interrogativas não declaram nem valoram um fato, logo não são proposições lógicas.',
          },
          {
            key: 'D',
            text: 'x + 5 = 12, sendo x um número inteiro.',
            explanation: 'Incorreta. É uma sentença aberta, pois a variável livre x não foi quantificada nem substituída por um valor específico.',
          },
          {
            key: 'E',
            text: 'Esta frase é falsa.',
            explanation: 'Incorreta. É o clássico paradoxo do mentiroso (frase autorreferente): se for V, torna-se F; se for F, torna-se V, violando os princípios da lógica bivalente.',
          },
        ],
        correct_option: 'B',
        general_commentary:
          'A pegadinha mais comum da banca é colocar uma afirmação matematicamente falsa como gabarito. Lembre-se: ser proposição exige admitir valor V ou F — não exige ser verdadeira.',
        legal_or_normative_ref: 'Edital UFMS 2026 — Raciocínio Lógico (Princípios da Lógica Bivalente; Alencar Filho, Iniciação à Lógica Matemática).',
        tags: ['proposição', 'sentença aberta', 'paradoxo', 'princípios lógicos'],
      },
      {
        id: 'rlm-01-q2',
        difficulty: 'medium',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Considere a proposição composta P: ((p → q) ∧ (¬r ∨ p)) ↔ (s ⊻ q), em que p, q, r e s são proposições simples distintas. Sabe-se que, em determinada situação, **p = V**, **q = F**, **r = V** e **s = F**. O número total de linhas da tabela-verdade de P e o valor lógico de P para essa atribuição são, respectivamente:',
        options: [
          {
            key: 'A',
            text: '64 linhas e valor lógico Falso.',
            explanation: 'Incorreta. O candidato contou 6 ocorrências de letras (2⁶ = 64) em vez das 4 distintas (2⁴ = 16) e errou a valoração final da bicondicional.',
          },
          {
            key: 'B',
            text: '64 linhas e valor lógico Verdadeiro.',
            explanation: 'Incorreta. O valor lógico final é Verdadeiro, mas o total de linhas considera apenas proposições simples distintas: 2⁴ = 16, não 2⁶ = 64.',
          },
          {
            key: 'C',
            text: '16 linhas e valor lógico Falso.',
            explanation: 'Incorreta. Embora o número de linhas seja 16, ambos os lados da bicondicional resultam em Falso, e F ↔ F resulta em Verdadeiro.',
          },
          {
            key: 'D',
            text: '16 linhas e valor lógico Verdadeiro.',
            explanation: 'Correta! Como há 4 letras distintas (p, q, r, s), a tabela tem 2⁴ = 16 linhas. Avaliando P: (V → F) = F; (¬V ∨ V) = (F ∨ V) = V; lado esquerdo = F ∧ V = F. Lado direito: (F ⊻ F) = F. Logo, P = (F ↔ F) = V.',
          },
          {
            key: 'E',
            text: '8 linhas e valor lógico Verdadeiro.',
            explanation: 'Incorreta. 8 corresponde a 2 × 4 (ou 2³); a fórmula correta é exponencial: 2ⁿ = 2⁴ = 16 linhas.',
          },
        ],
        correct_option: 'D',
        general_commentary:
          'Resolva sempre de dentro para fora, respeitando os parênteses, e lembre-se: F ⊻ F = F (iguais dão F na disjunção exclusiva) e F ↔ F = V (iguais dão V na bicondicional).',
        legal_or_normative_ref: 'Edital UFMS 2026 — Raciocínio Lógico (Conectivos e Tabelas-Verdade).',
        tags: ['tabela-verdade', 'conectivos', 'valoração', 'bicondicional'],
      },
      {
        id: 'rlm-01-q3',
        difficulty: 'hard',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Sendo **p** e **q** proposições simples distintas, assinale a alternativa que apresenta uma **tautologia**.',
        options: [
          {
            key: 'A',
            text: '((p → q) ∧ ¬q) → ¬p',
            explanation: 'Correta! Testando as 4 linhas (p,q): (V,V) → (V∧F)→F = F→F = V; (V,F) → (F∧V)→F = F→F = V; (F,V) → (V∧F)→V = F→V = V; (F,F) → (V∧V)→V = V→V = V. Todas são V (tautologia que fundamenta o Modus Tollens).',
          },
          {
            key: 'B',
            text: '((p → q) ∧ q) → p',
            explanation: 'Incorreta. É uma contingência: para p = F e q = V, temos ((F → V) ∧ V) → F = (V ∧ V) → F = F. Já para p = V e q = V, resulta em V.',
          },
          {
            key: 'C',
            text: '(p ∧ q) ∧ (¬p ∨ ¬q)',
            explanation: 'Incorreta. É uma contradição (sempre F): por De Morgan, ¬p ∨ ¬q ≡ ¬(p ∧ q), resultando na forma X ∧ ¬X.',
          },
          {
            key: 'D',
            text: '(p ∨ q) → (p ∧ q)',
            explanation: 'Incorreta. É uma contingência: para p = V e q = F, temos V → F = F; para p = V e q = V, resulta em V.',
          },
          {
            key: 'E',
            text: '(p ↔ q) ⊻ (¬p ↔ ¬q)',
            explanation: 'Incorreta. É uma contradição (sempre F): como (p ↔ q) e (¬p ↔ ¬q) possuem exatamente o mesmo valor lógico em todas as linhas, a disjunção exclusiva (⊻) entre eles é sempre Falsa.',
          },
        ],
        correct_option: 'A',
        general_commentary:
          'Para testar rapidamente se uma condicional X → Y é tautologia, tente falsificá-la (faça X = V e Y = F). Em ((p → q) ∧ ¬q) → ¬p, exigir ¬p = F dá p = V; exigir ¬q = V dá q = F; mas então p → q = V → F = F, impedindo X = V. Logo, é tautologia!',
        legal_or_normative_ref: 'Edital UFMS 2026 — Raciocínio Lógico (Tautologia, Contradição e Contingência).',
        tags: ['tautologia', 'contradição', 'contingência', 'tabela-verdade'],
      },
    ],
  },

  'rlm-02': {
    itemId: 'rlm-02',
    readingTimeMinutes: 11,
    keywords: [
      'Negação lógica',
      'Leis de De Morgan',
      'Regra do MANÉ',
      'Bicondicional',
      'Disjunção exclusiva',
      'Quantificadores',
      'Regra do PEA',
    ],
    theoryMarkdown: `# Negação de Proposições Compostas e Quantificadores

Negar uma proposição **P** significa construir outra proposição **¬P** que possua **exatamente o valor lógico oposto** em todas as linhas da tabela-verdade.

## 1. Leis de De Morgan e Negação dos Conectivos
A tabela abaixo reúne todas as fórmulas de negação cobradas em concursos públicos:

| Proposição Original | Negação Lógica (Equivalente) | Mnemônico / Regra Prática |
| :--- | :--- | :--- |
| ¬p | p | Dupla negação cancela (¬(¬p) ≡ p) |
| p ∧ q (e) | **¬p ∨ ¬q** | **De Morgan:** nega tudo e troca **e** por **ou** |
| p ∨ q (ou) | **¬p ∧ ¬q** | **De Morgan:** nega tudo e troca **ou** por **e** |
| p → q (se... então) | **p ∧ ¬q** | **MANÉ:** **MA**ntém a 1ª, troca por **e**, **NE**ga a 2ª |
| p ↔ q (se e somente se) | **p ⊻ q** ou **(p ∧ ¬q) ∨ (q ∧ ¬p)** | Troca **↔** por **ou... ou (⊻)** (ou mantém 1 e nega o outro) |
| p ⊻ q (ou... ou) | **p ↔ q** ou **(p ∧ q) ∨ (¬p ∧ ¬q)** | Troca **⊻** por **se e somente se (↔)** |

**Exemplo de negação encadeada (MANÉ + De Morgan):**
- Original: *"Se p e q, então r."* → (p ∧ q) → r
- Negação: mantém (p ∧ q), coloca **e**, nega r → **p ∧ q ∧ ¬r**.
- Original: *"Se p, então q ou r."* → p → (q ∨ r)
- Negação: p ∧ ¬(q ∨ r) ≡ **p ∧ ¬q ∧ ¬r**.

## 2. Negação de Quantificadores (Proposições Categóricas)
Os quantificadores universais (**∀**: *todo, qualquer, cada, nenhum*) e existenciais (**∃**: *algum, existe um, pelo menos um* — mnemônico **PEA**) negam-se mutuamente:

| Proposição Categórica | Forma Simbólica | Negação Lógica | Exemplo de Negação |
| :--- | :---: | :--- | :--- |
| **Todo** A é B | ∀x (A(x) → B(x)) | **Algum** A **não** é B (**PEA + não**) | *"Todo código é testado"* → *"Pelo menos um código não é testado."* |
| **Nenhum** A é B | ∀x (A(x) → ¬B(x)) | **Algum** A é B (**PEA sem não**) | *"Nenhum bug é crítico"* → *"Existe algum bug crítico."* |
| **Algum** A é B | ∃x (A(x) ∧ B(x)) | **Nenhum** A é B (ou **Todo** A não é B) | *"Algum servidor caiu"* → *"Nenhum servidor caiu."* |
| **Algum** A **não** é B | ∃x (A(x) ∧ ¬B(x)) | **Todo** A é B | *"Algum aluno não entregou"* → *"Todo aluno entregou."* |

**Negação de desigualdades matemáticas:**
- ¬(x = y) ≡ **x ≠ y**
- ¬(x > y) ≡ **x ≤ y** (não esqueça a igualdade!)
- ¬(x < y) ≡ **x ≥ y**

> **Atenção de Prova (FAPEC):** A negação de **"Se p, então q"** **NUNCA** é outro "Se... então"! O erro mais famoso em prova é marcar *"Se ¬p, então ¬q"*. E a negação de **"Todo A é B"** **NUNCA** é *"Nenhum A é B"* — ambas podem ser falsas ao mesmo tempo (são proposições contrárias, não contraditórias).`,
    review: {
      summaryBullets: [
        '**De Morgan:** ¬(p ∧ q) ≡ ¬p ∨ ¬q e ¬(p ∨ q) ≡ ¬p ∧ ¬q (nega as partes e inverte ∧ ↔ ∨).',
        '**MANÉ (condicional):** ¬(p → q) ≡ p ∧ ¬q — nunca use "se... então" para negar uma condicional.',
        '**Bicondicional e XOR são negações mútuas:** ¬(p ↔ q) ≡ p ⊻ q e ¬(p ⊻ q) ≡ p ↔ q.',
        '**Todo ↔ PEA + não:** negar *"Todo A é B"* é *"Pelo menos um / Existe / Algum A não é B"*.',
        '**Nenhum ↔ PEA:** negar *"Nenhum A é B"* é *"Algum / Pelo menos um / Existe A que é B"*.',
      ],
      mindMapMarkdown: `- Negação de Proposições
  - Conectivos
    - De Morgan
      - ¬(p ∧ q) ≡ ¬p ∨ ¬q
      - ¬(p ∨ q) ≡ ¬p ∧ ¬q
    - Condicional (MANÉ)
      - ¬(p → q) ≡ p ∧ ¬q
    - Bicondicional e Exclusiva
      - ¬(p ↔ q) ≡ p ⊻ q
      - ¬(p ⊻ q) ≡ p ↔ q
  - Quantificadores
    - Todo A é B ↔ Algum A não é B (PEA + não)
    - Nenhum A é B ↔ Algum A é B (PEA)
  - Sinais Matemáticos
    - ¬(>) ≡ ≤
    - ¬(<) ≡ ≥
    - ¬(=) ≡ ≠`,
      examTraps: [
        'Tentar negar **p → q** com **¬p → ¬q** (inversa) ou **¬q → ¬p** (contrapositiva, que é equivalência!).',
        'Negar **"Todo A é B"** respondendo **"Nenhum A é B"** — basta UM contraexemplo (PEA + não) para falsificar o "Todo".',
        'Esquecer de aplicar **De Morgan** no consequente ao negar **p → (q ∨ r)**: o correto é **p ∧ ¬q ∧ ¬r**, não p ∧ (¬q ∨ ¬r).',
        'Negar **"x > 10"** escrevendo **"x < 10"**, esquecendo o caso **x = 10** (correto: **x ≤ 10**).',
      ],
      checklist: [
        { id: 'rlm-02-c1', label: 'Aplico as Leis de De Morgan sem esquecer de trocar ∧ por ∨ e ∨ por ∧.' },
        { id: 'rlm-02-c2', label: 'Aplico a regra do MANÉ na negação da condicional, inclusive quando há compostos dentro de p ou q.' },
        { id: 'rlm-02-c3', label: 'Sei negar a bicondicional (↔ virando ⊻) e a disjunção exclusiva (⊻ virando ↔).' },
        { id: 'rlm-02-c4', label: 'Nego corretamente Todo, Nenhum, Algum e Algum... não usando a regra do PEA.' },
      ],
      flashcards: [
        {
          id: 'rlm-02-f1',
          front: 'Como aplicar a regra do MANÉ para negar ¬(p → q)?',
          back: 'MAntém o antecedente (p), troca o conectivo por E (∧) e NEga o consequente (¬q): ¬(p → q) ≡ p ∧ ¬q.',
        },
        {
          id: 'rlm-02-f2',
          front: 'Qual é a negação lógica de "Estudo RLM se e somente se reviso SQL" (p ↔ q)?',
          back: '"Ou estudo RLM ou reviso SQL" (p ⊻ q), também equivalente a (p ∧ ¬q) ∨ (q ∧ ¬p).',
        },
        {
          id: 'rlm-02-f3',
          front: 'Por que "Nenhum A é B" NÃO é a negação de "Todo A é B"?',
          back: 'Porque se apenas parte dos A for B, ambas são falsas ao mesmo tempo. A negação exige valores sempre opostos: "Algum A não é B".',
        },
        {
          id: 'rlm-02-f4',
          front: 'Qual é a negação de "Não é verdade que a nota é maior ou igual a 6 e o aluno faltou"?',
          back: 'Atenção à dupla negação: negar "Não é verdade que P" retorna a própria P ("A nota é ≥ 6 e o aluno faltou"). Já negar apenas P gera "A nota é menor que 6 ou o aluno não faltou".',
        },
      ],
    },
    questions: [
      {
        id: 'rlm-02-q1',
        difficulty: 'easy',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Considere a proposição: *"Se o sistema acadêmico atualiza a matrícula, então o estudante recebe o comprovante."* A negação lógica dessa proposição está corretamente expressa em:',
        options: [
          {
            key: 'A',
            text: 'Se o sistema acadêmico não atualiza a matrícula, então o estudante não recebe o comprovante.',
            explanation: 'Incorreta. Essa é a inversa (¬p → ¬q), que não é equivalente à negação de p → q.',
          },
          {
            key: 'B',
            text: 'Se o estudante não recebe o comprovante, então o sistema acadêmico não atualiza a matrícula.',
            explanation: 'Incorreta. Essa é a contrapositiva (¬q → ¬p), que é logicamente **equivalente** à proposição original, e não sua negação.',
          },
          {
            key: 'C',
            text: 'O sistema acadêmico atualiza a matrícula e o estudante não recebe o comprovante.',
            explanation: 'Correta! Pela regra do MANÉ, ¬(p → q) ≡ p ∧ ¬q: mantém-se a primeira parte, troca-se a condicional por conjunção ("e") e nega-se a segunda parte.',
          },
          {
            key: 'D',
            text: 'O sistema acadêmico não atualiza a matrícula ou o estudante recebe o comprovante.',
            explanation: 'Incorreta. Trata-se de ¬p ∨ q, que é uma **equivalência** lógica de p → q (regra do NEYMAR), não a sua negação.',
          },
          {
            key: 'E',
            text: 'O sistema acadêmico não atualiza a matrícula e o estudante não recebe o comprovante.',
            explanation: 'Incorreta. Representa ¬p ∧ ¬q, erro clássico de negar ambas as partes em vez de manter o antecedente.',
          },
        ],
        correct_option: 'C',
        general_commentary:
          'Uma condicional p → q só é falsa na linha V → F. Portanto, sua negação (que só é verdadeira nessa linha) é exatamente p ∧ ¬q (MANÉ).',
        legal_or_normative_ref: 'Edital UFMS 2026 — Raciocínio Lógico (Negação da Condicional).',
        tags: ['negação', 'condicional', 'MANÉ', 'proposições'],
      },
      {
        id: 'rlm-02-q2',
        difficulty: 'medium',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Durante uma auditoria de governança de TI na UFMS, um analista registrou duas afirmações:\n\nI. *"Todo servidor de rede da unidade possui backup automatizado."*\nII. *"Nenhum módulo legado apresenta vulnerabilidade crítica."*\n\nAssinale a alternativa que apresenta, respectivamente, negações lógicas corretas das afirmações I e II.',
        options: [
          {
            key: 'A',
            text: 'I: "Nenhum servidor de rede da unidade possui backup automatizado." / II: "Todo módulo legado apresenta vulnerabilidade crítica."',
            explanation: 'Incorreta. "Todo" e "Nenhum" são proposições contrárias (podem ser ambas falsas), jamais negações uma da outra.',
          },
          {
            key: 'B',
            text: 'I: "Nenhum servidor de rede da unidade possui backup automatizado." / II: "Algum módulo legado apresenta vulnerabilidade crítica."',
            explanation: 'Incorreta. A negação de II está correta, mas a negação de I exige quantificador existencial com negação ("Algum... não").',
          },
          {
            key: 'C',
            text: 'I: "Algum servidor de rede da unidade possui backup automatizado." / II: "Algum módulo legado não apresenta vulnerabilidade crítica."',
            explanation: 'Incorreta. Em I faltou o "não" no predicado; em II inseriu-se um "não" indevido (o que negaria "Todo módulo legado apresenta vulnerabilidade crítica").',
          },
          {
            key: 'D',
            text: 'I: "Pelo menos um servidor de rede da unidade não possui backup automatizado." / II: "Todo módulo legado apresenta vulnerabilidade crítica."',
            explanation: 'Incorreta. A negação de I está correta, mas negar "Nenhum" exige apenas encontrar um caso afirmativo ("Algum/Existe"), não afirmar "Todo".',
          },
          {
            key: 'E',
            text: 'I: "Pelo menos um servidor de rede da unidade não possui backup automatizado." / II: "Existe algum módulo legado que apresenta vulnerabilidade crítica."',
            explanation: 'Correta! A negação de "Todo A é B" é "PEA + não" (Pelo menos um servidor... não possui backup). A negação de "Nenhum A é B" é "PEA sem não" (Existe algum módulo... que apresenta vulnerabilidade).',
          },
        ],
        correct_option: 'E',
        general_commentary:
          'Na negação de quantificadores, universal sempre vira existencial (e vice-versa). Use o mnemônico PEA (Pelo menos um, Existe um, Algum) — com "não" para negar TODO, e sem "não" para negar NENHUM.',
        legal_or_normative_ref: 'Edital UFMS 2026 — Raciocínio Lógico (Negação de Quantificadores / Lógica de Primeira Ordem).',
        tags: ['quantificadores', 'negação', 'todo', 'nenhum', 'PEA'],
      },
      {
        id: 'rlm-02-q3',
        difficulty: 'hard',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Considere a proposição composta: *"Se o sprint foi concluído e os testes foram aprovados, então o módulo entra em produção ou o cliente solicita revisão."* Assinale a alternativa que representa corretamente a **negação lógica** dessa proposição.',
        options: [
          {
            key: 'A',
            text: 'O sprint foi concluído ou os testes foram aprovados, e o módulo não entra em produção ou o cliente não solicita revisão.',
            explanation: 'Incorreta. Trocou indevidamente o "e" do antecedente por "ou" e deixou de aplicar De Morgan no consequente.',
          },
          {
            key: 'B',
            text: 'O sprint foi concluído e os testes foram aprovados, e o módulo não entra em produção e o cliente não solicita revisão.',
            explanation: 'Correta! Formalizando: (p ∧ q) → (r ∨ s). Aplicando MANÉ: (p ∧ q) ∧ ¬(r ∨ s). Aplicando De Morgan ao consequente: ¬(r ∨ s) ≡ ¬r ∧ ¬s. Resultado final: p ∧ q ∧ ¬r ∧ ¬s.',
          },
          {
            key: 'C',
            text: 'O sprint foi concluído e os testes foram aprovados, e o módulo não entra em produção ou o cliente não solicita revisão.',
            explanation: 'Incorreta. Aplicou o MANÉ corretamente no conectivo principal, mas esqueceu de trocar "ou" por "e" ao negar (r ∨ s) pela Lei de De Morgan.',
          },
          {
            key: 'D',
            text: 'O sprint não foi concluído ou os testes não foram aprovados, ou o módulo entra em produção ou o cliente solicita revisão.',
            explanation: 'Incorreta. Isso é ¬(p ∧ q) ∨ (r ∨ s) ≡ (¬p ∨ ¬q) ∨ (r ∨ s), que é **equivalente** à proposição original (NEYMAR), e não a sua negação.',
          },
          {
            key: 'E',
            text: 'Se o módulo não entra em produção e o cliente não solicita revisão, então o sprint não foi concluído ou os testes não foram aprovados.',
            explanation: 'Incorreta. Trata-se de ¬(r ∨ s) → ¬(p ∧ q), ou seja, a contrapositiva (**equivalência**) da proposição original.',
          },
        ],
        correct_option: 'B',
        general_commentary:
          'Em negações compostas, ataque primeiro o conectivo principal (aqui, a condicional → via MANÉ) e só depois distribua a negação interna com De Morgan. Confira: (p ∧ q) → (r ∨ s) só é F quando p=V, q=V, r=F e s=F.',
        legal_or_normative_ref: 'Edital UFMS 2026 — Raciocínio Lógico (Leis de De Morgan e Negação da Condicional).',
        tags: ['De Morgan', 'MANÉ', 'negação composta', 'condicional'],
      },
    ],
  },

  'rlm-03': {
    itemId: 'rlm-03',
    readingTimeMinutes: 13,
    keywords: [
      'Equivalência lógica',
      'Contrapositiva',
      'Regra do NEYMAR',
      'Implicação lógica',
      'Condição necessária',
      'Condição suficiente',
      'Propriedades algébricas',
    ],
    theoryMarkdown: `# Equivalências e Implicações Lógicas

## 1. Equivalência Lógica (⇔ ou ≡) × Implicação Lógica (⇒)
- **Equivalência lógica (P ⇔ Q ou P ≡ Q):** ocorre quando **P** e **Q** têm **tabelas-verdade idênticas**, ou seja, quando **P ↔ Q é uma tautologia**.
- **Implicação lógica (P ⇒ Q):** ocorre quando **Q é verdadeira sempre que P é verdadeira** (nunca acontece P = V e Q = F), ou seja, quando **P → Q é uma tautologia**.
  - Toda equivalência gera implicação nos dois sentidos (P ⇒ Q e Q ⇒ P), mas uma implicação **não** garante equivalência. Ex.: **(p ∧ q) ⇒ (p ∨ q)**, porém não são equivalentes (para p = V, q = F, p ∧ q = F e p ∨ q = V).

## 2. Principais Equivalências da Condicional e Bicondicional

| Nome da Equivalência | Proposição Original | Forma Equivalente | Regra Prática |
| :--- | :---: | :---: | :--- |
| **Contrapositiva** | p → q | **¬q → ¬p** | Inverte e nega ambas (*volta negando*) |
| **Condicional-Disjunção (NEYMAR)** | p → q | **¬p ∨ q** | **NE**ga a 1ª, troca por **ou**, **MA**ntém a 2ª |
| **Disjunção-Condicional** | p ∨ q | **¬p → q** | Nega a 1ª, troca por **se... então**, mantém a 2ª |
| **Bicondicional** | p ↔ q | **(p → q) ∧ (q → p)** | Ida **e** volta |
| **Exportação-Importação** | (p ∧ q) → r | **p → (q → r)** | Desdobra conjunção no antecedente |

**Cuidado com as falsas equivalências de p → q:**
- **Recíproca (q → p):** NÃO é equivalente a p → q!
- **Inversa / Contrária (¬p → ¬q):** NÃO é equivalente a p → q! (Mas é equivalente à recíproca!)

## 3. Propriedades Algébricas (Álgebra Proposicional)
- **Comutativa:** p ∧ q ≡ q ∧ p | p ∨ q ≡ q ∨ p | p ↔ q ≡ q ↔ p | p ⊻ q ≡ q ⊻ p (**→ NÃO é comutativa!**).
- **Associativa:** (p ∧ q) ∧ r ≡ p ∧ (q ∧ r) | (p ∨ q) ∨ r ≡ p ∨ (q ∨ r).
- **Distributiva:** p ∧ (q ∨ r) ≡ (p ∧ q) ∨ (p ∧ r) | p ∨ (q ∧ r) ≡ (p ∨ q) ∧ (p ∨ r).
- **Absorção:** p ∧ (p ∨ q) ≡ **p** | p ∨ (p ∧ q) ≡ **p**.
- **Idempotência:** p ∧ p ≡ p | p ∨ p ≡ p.

## 4. Condição Suficiente × Condição Necessária
Na condicional **p → q** (*"Se p, então q"*):
- **p** (antecedente) é **condição suficiente** para q.
- **q** (consequente) é **condição necessária** para p.
- Outras leituras equivalentes de **p → q**: *"p implica q"*, *"q, se p"*, *"p **somente se** q"*, *"todo p é q"*.
- Já na **bicondicional (p ↔ q)**: p é condição **necessária e suficiente** para q.

> **Atenção de Prova (FAPEC):** Para não confundir *suficiente* e *necessária*, grave o mnemônico **"Se Su / SÓ Ne"**: **Se** puxa a condição **Su**ficiente (vai antes da seta: **p** → q); **SÓ** (*somente se*) puxa a condição **Ne**cessária (vai depois da seta: p → **q**).`,
    review: {
      summaryBullets: [
        '**Duas equivalências campeãs de p → q:** Contrapositiva (**¬q → ¬p**) e NEYMAR (**¬p ∨ q**).',
        '**Falsas equivalências:** recíproca (q → p) e inversa (¬p → ¬q) NÃO equivalem a p → q.',
        '**Equivalência (⇔) × Implicação (⇒):** P ⇔ Q quando P ↔ Q é tautologia; P ⇒ Q quando P → Q é tautologia.',
        '**Absorção e Distributiva:** p ∧ (p ∨ q) ≡ p; p ∨ (q ∧ r) ≡ (p ∨ q) ∧ (p ∨ r); condicional NÃO é comutativa.',
        '**Suficiente × Necessária (p → q):** antecedente p é **suficiente**; consequente q é **necessário** (*p somente se q*).',
      ],
      mindMapMarkdown: `- Equivalências e Implicações
  - Diferença Conceitual
    - P ⇔ Q: P ↔ Q é tautologia (mesma tabela)
    - P ⇒ Q: P → Q é tautologia (sem linha V → F)
  - Equivalências de p → q
    - Contrapositiva: ¬q → ¬p (inverte e nega)
    - NEYMAR: ¬p ∨ q (nega 1ª, OU, mantém 2ª)
    - Bicondicional: (p → q) ∧ (q → p)
  - Álgebra Proposicional
    - Comutativa (∧, ∨, ↔, ⊻ — NÃO vale para →)
    - Associativa (∧, ∨)
    - Distributiva: p ∨ (q ∧ r) ≡ (p ∨ q) ∧ (p ∨ r)
    - Absorção: p ∧ (p ∨ q) ≡ p
  - Condições em p → q
    - p = suficiente ("se p")
    - q = necessária ("somente se q")`,
      examTraps: [
        'Confundir **"p se q"** (que é **q → p**) com **"p somente se q"** (que é **p → q**).',
        'Achar que a condicional é comutativa e trocar **p → q** por **q → p** (recíproca).',
        'Misturar **MANÉ** (negação: p ∧ ¬q) com **NEYMAR** (equivalência: ¬p ∨ q) na hora da pressa.',
        'Trocar a direção de condição necessária e suficiente: em *"Chove → molha a rua"*, chover é suficiente para molhar, e molhar é necessário para que tenha chovido.',
      ],
      checklist: [
        { id: 'rlm-03-c1', label: 'Transformo p → q rapidamente em ¬q → ¬p (contrapositiva) e em ¬p ∨ q (NEYMAR), e faço o caminho inverso.' },
        { id: 'rlm-03-c2', label: 'Identifico se uma frase usa "se", "somente se", "condição suficiente" ou "condição necessária" sem inverter a seta.' },
        { id: 'rlm-03-c3', label: 'Reconheço as leis comutativa, associativa, distributiva e de absorção.' },
        { id: 'rlm-03-c4', label: 'Sei explicar a diferença entre equivalência lógica (⇔) e implicação lógica (⇒).' },
      ],
      flashcards: [
        {
          id: 'rlm-03-f1',
          front: 'Como reescrever "Estudo ou não passo" (p ∨ ¬q) na forma condicional ("Se... então")?',
          back: 'Pelo NEYMAR invertido: nega a 1ª, troca por → e mantém a 2ª: "Se não estudo, então não passo" (¬p → ¬q). Pela contrapositiva, também equivale a "Se passo, então estudo" (q → p).',
        },
        {
          id: 'rlm-03-f2',
          front: 'Em "Passar na prova é condição necessária para assumir o cargo", qual é a seta correta?',
          back: 'Assumir o cargo → Passar na prova (a condição necessária fica sempre na ponta da seta, no consequente).',
        },
        {
          id: 'rlm-03-f3',
          front: 'Qual é a simplificação de p ∨ (p ∧ q) e p ∧ (p ∨ q)?',
          back: 'Ambas simplificam para p, pela Lei da Absorção.',
        },
        {
          id: 'rlm-03-f4',
          front: 'Dê um exemplo de implicação lógica (P ⇒ Q) que NÃO seja equivalência lógica (P ⇔ Q).',
          back: '(p ∧ q) ⇒ p (ou (p ∧ q) ⇒ (p ∨ q)). Sempre que p ∧ q é V, p é V; porém p = V com q = F torna p ∧ q = F, logo não são equivalentes.',
        },
      ],
    },
    questions: [
      {
        id: 'rlm-03-q1',
        difficulty: 'easy',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Considere verdadeira a seguinte regra de segurança da rede da UFMS: *"Se um pacote de rede possui certificado digital válido, então ele é aceito pelo gateway."* Com base apenas nessa proposição, assinale a alternativa **correta**.',
        options: [
          {
            key: 'A',
            text: 'Possuir certificado digital válido é condição suficiente para que o pacote seja aceito pelo gateway, e ser aceito pelo gateway é condição necessária para que o pacote possua certificado digital válido.',
            explanation: 'Correta! Em p → q, o antecedente p (certificado válido) é condição suficiente para o consequente q (ser aceito), e o consequente q é condição necessária para o antecedente p.',
          },
          {
            key: 'B',
            text: 'Possuir certificado digital válido é condição necessária para que o pacote seja aceito pelo gateway.',
            explanation: 'Incorreta. Isso corresponderia à recíproca q → p ("Se é aceito, então possui certificado válido"), que não decorre da regra dada (pode haver outra via de aceitação, como lista branca interna).',
          },
          {
            key: 'C',
            text: 'Ser aceito pelo gateway é condição suficiente para que o pacote possua certificado digital válido.',
            explanation: 'Incorreta. Também corresponde à recíproca q → p, invertendo a seta da condicional.',
          },
          {
            key: 'D',
            text: 'Possuir certificado digital válido é condição necessária e suficiente para que o pacote seja aceito pelo gateway.',
            explanation: 'Incorreta. "Necessária e suficiente" exige uma bicondicional (p ↔ q), mas o enunciado fornece apenas uma condicional simples (p → q).',
          },
          {
            key: 'E',
            text: 'Não possuir certificado digital válido é condição suficiente para que o pacote não seja aceito pelo gateway.',
            explanation: 'Incorreta. Isso equivale à inversa ¬p → ¬q, que não é logicamente equivalente a p → q.',
          },
        ],
        correct_option: 'A',
        general_commentary:
          'Nunca leia "se p, então q" como se fosse bicondicional. Na seta p → q: o que vem **antes** é suficiente; o que vem **depois** é necessário.',
        legal_or_normative_ref: 'Edital UFMS 2026 — Raciocínio Lógico (Condição Necessária e Condição Suficiente).',
        tags: ['condição suficiente', 'condição necessária', 'condicional', 'equivalência'],
      },
      {
        id: 'rlm-03-q2',
        difficulty: 'medium',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Assinale a alternativa que apresenta uma proposição logicamente **equivalente** a: *"O pull request não é aprovado no code review ou ele é mesclado à branch principal."*',
        options: [
          {
            key: 'A',
            text: 'Se o pull request não é aprovado no code review, então ele é mesclado à branch principal.',
            explanation: 'Incorreta. Representa ¬p → q ≡ p ∨ q. Se p = F e q = F, a original (¬p ∨ q) é V, mas esta alternativa é F.',
          },
          {
            key: 'B',
            text: 'Se o pull request é mesclado à branch principal, então ele é aprovado no code review.',
            explanation: 'Incorreta. Representa q → p (a recíproca). Se p = F e q = V, a original é V, mas q → p é F.',
          },
          {
            key: 'C',
            text: 'Se o pull request não é mesclado à branch principal, então ele não é aprovado no code review.',
            explanation: 'Correta! A original tem forma ¬p ∨ q. Pela regra do NEYMAR, ¬p ∨ q ≡ p → q. Aplicando a contrapositiva, p → q ≡ ¬q → ¬p ("Se não é mesclado, então não é aprovado").',
          },
          {
            key: 'D',
            text: 'O pull request é aprovado no code review e não é mesclado à branch principal.',
            explanation: 'Incorreta. Representa p ∧ ¬q, que é a **negação** de ¬p ∨ q (por De Morgan), e não uma equivalência.',
          },
          {
            key: 'E',
            text: 'Se o pull request não é aprovado no code review, então ele não é mesclado à branch principal.',
            explanation: 'Incorreta. Representa ¬p → ¬q ≡ p ∨ ¬q (a inversa). Se p = F e q = V, a original é V, mas esta é F.',
          },
        ],
        correct_option: 'C',
        general_commentary:
          'Questão clássica em duas etapas: quando a banca der ¬p ∨ q e não houver p → q entre as alternativas, aplique imediatamente a contrapositiva (¬q → ¬p)!',
        legal_or_normative_ref: 'Edital UFMS 2026 — Raciocínio Lógico (Equivalências da Condicional: Contrapositiva e Disjunção).',
        tags: ['equivalência', 'NEYMAR', 'contrapositiva', 'disjunção'],
      },
      {
        id: 'rlm-03-q3',
        difficulty: 'hard',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Julgue as assertivas a seguir sobre equivalência lógica (≡), implicação lógica (⇒) e propriedades algébricas das proposições:\n\nI. p ∧ (p ∨ q) ≡ p (Lei da Absorção).\nII. (p ∧ q) ⇒ (p ∨ q), porém (p ∧ q) não é logicamente equivalente a (p ∨ q).\nIII. p ∨ (q ∧ r) ≡ (p ∨ q) ∧ (p ∨ r) (Lei Distributiva).\nIV. (p → q) ≡ (q → p), pois a condicional satisfaz a propriedade comutativa.\n\nAssinale a alternativa correta.',
        options: [
          {
            key: 'A',
            text: 'Apenas I e III estão corretas.',
            explanation: 'Incorreta. A assertiva II também está correta, pois ((p ∧ q) → (p ∨ q)) é uma tautologia (implicação lógica), mas os conectivos diferem quando p e q têm valores distintos.',
          },
          {
            key: 'B',
            text: 'Apenas II e IV estão corretas.',
            explanation: 'Incorreta. I e III estão corretas, enquanto IV é falsa porque a condicional não é comutativa.',
          },
          {
            key: 'C',
            text: 'Apenas I e II estão corretas.',
            explanation: 'Incorreta. A assertiva III também está correta — a disjunção distribui sobre a conjunção.',
          },
          {
            key: 'D',
            text: 'Apenas I, II e III estão corretas.',
            explanation: 'Correta! I é a Lei da Absorção (sempre igual a p); II mostra que toda linha em que p ∧ q é V também torna p ∨ q = V, sem reciprocidade; III é a distributiva de ∨ sobre ∧; IV é falsa (para p = F e q = V, p → q = V, mas q → p = F).',
          },
          {
            key: 'E',
            text: 'Todas (I, II, III e IV) estão corretas.',
            explanation: 'Incorreta. A assertiva IV é falsa: a condicional (→) é o único conectivo binário clássico que **não** é comutativo.',
          },
        ],
        correct_option: 'D',
        general_commentary:
          'Na álgebra proposicional, diferentemente da aritmética comum (em que só × distribui sobre +), na lógica **tanto ∧ distribui sobre ∨ quanto ∨ distribui sobre ∧**. Já a condicional não é comutativa nem associativa.',
        legal_or_normative_ref: 'Edital UFMS 2026 — Raciocínio Lógico (Álgebra Proposicional, Equivalência e Implicação).',
        tags: ['absorção', 'distributiva', 'implicação lógica', 'comutativa'],
      },
    ],
  },

  'rlm-04': {
    itemId: 'rlm-04',
    readingTimeMinutes: 12,
    keywords: [
      'Argumento válido',
      'Solidez',
      'Modus Ponens',
      'Modus Tollens',
      'Silogismo Hipotético',
      'Silogismo Disjuntivo',
      'Falácias formais',
    ],
    theoryMarkdown: `# Argumentação Lógica: Validade, Regras de Inferência e Falácias

## 1. Argumento Válido × Verdadeiro (Sólido)
Um **argumento** é um conjunto de proposições chamado **premissas** (P₁, P₂, ..., Pₖ) do qual se pretende extrair uma **conclusão** (C).

- **Validade (forma lógica):** um argumento é **válido** quando é **impossível** que todas as premissas sejam verdadeiras e a conclusão seja falsa (ou seja, (P₁ ∧ P₂ ∧ ... ∧ Pₖ) → C é uma tautologia).
- **Verdade é propriedade de proposições; validade é propriedade de argumentos!**
  - Um argumento válido **pode** ter premissas falsas e conclusão falsa (ex.: *Todo gato é ave; toda ave nada; logo, todo gato nada* — **válido!**).
  - Um argumento **inválido** pode ter todas as proposições verdadeiras na vida real.
  - Quando o argumento é **válido E possui todas as premissas verdadeiras**, chama-se **sólido** (ou bem-fundado) — e sua conclusão será obrigatoriamente verdadeira.

## 2. Método Prático de Teste (Redução ao Absurdo / Contraexemplo)
1. **Assuma todas as premissas como V** (comece pelas proposições simples ou conjunções, que fixam valores imediatamente).
2. Propague os valores para as demais premissas.
3. Para testar uma conclusão candidata **C**, tente fazê-la **F** mantendo todas as premissas **V**:
   - Se gerar **contradição** (impossível), o argumento é **VÁLIDO**.
   - Se encontrar ao menos **uma linha** com todas as premissas **V** e **C = F**, o argumento é **INVÁLIDO**.

## 3. Regras de Inferência Válidas × Falácias Clássicas

| Estrutura | Premissas | Conclusão | Classificação |
| :--- | :---: | :---: | :--- |
| **Modus Ponens (MP)** | p → q ; p | **q** | **VÁLIDA** |
| **Modus Tollens (MT)** | p → q ; ¬q | **¬p** | **VÁLIDA** |
| **Silogismo Hipotético (SH)** | p → q ; q → r | **p → r** | **VÁLIDA** |
| **Silogismo Disjuntivo (SD)** | p ∨ q ; ¬p | **q** | **VÁLIDA** |
| **Adição / Simplificação** | p  /  (p ∧ q) | **p ∨ q**  /  **p** | **VÁLIDA** |
| **Afirmação do Consequente** | p → q ; q | p | **FALÁCIA (inválida!)** |
| **Negação do Antecedente** | p → q ; ¬p | ¬q | **FALÁCIA (inválida!)** |

**Contraexemplo universal das duas falácias:** atribua **p = F** e **q = V**!
- Na afirmação do consequente: p → q = (F → V) = **V**; q = **V**; mas C = p = **F**.
- Na negação do antecedente: p → q = (F → V) = **V**; ¬p = **V**; mas C = ¬q = **F**.

> **Atenção de Prova (FAPEC):** Na condicional **p → q** verdadeira, **p = F** *não* força q = F, e **q = V** *não* força p = V! Só há dedução forçada em dois caminhos: **afirmar o antecedente (p = V ⇒ q = V)** ou **negar o consequente (q = F ⇒ p = F)**.`,
    review: {
      summaryBullets: [
        '**Validade ≠ Verdade:** validade depende só da **forma**; nunca pode ocorrer todas as premissas **V** com conclusão **F**.',
        '**Estratégia de prova:** comece pelas premissas simples (ou ligadas por **e**) e force todas as premissas a serem **V**.',
        '**4 regras essenciais:** Modus Ponens (p → q, p ⊢ q), Modus Tollens (p → q, ¬q ⊢ ¬p), SH (p → q, q → r ⊢ p → r) e SD (p ∨ q, ¬p ⊢ q).',
        '**2 falácias campeãs:** afirmação do consequente (p → q, q ⊢ p) e negação do antecedente (p → q, ¬p ⊢ ¬q).',
        '**Teste do contraexemplo:** se existir uma única valoração com Premissas = V e Conclusão = F, o argumento é inválido.',
      ],
      mindMapMarkdown: `- Argumentação Lógica
  - Conceitos-Chave
    - Válido: impossível (Premissas = V e C = F)
    - Sólido: válido + premissas verdadeiras
    - Inválido (sofisma/falácia): existe contraexemplo
  - Regras de Inferência Válidas
    - Modus Ponens: p → q, p ⊢ q
    - Modus Tollens: p → q, ¬q ⊢ ¬p
    - Silogismo Hipotético: p → q, q → r ⊢ p → r
    - Silogismo Disjuntivo: p ∨ q, ¬p ⊢ q
  - Falácias Formais
    - Afirmação do consequente: p → q, q ⊢ p
    - Negação do antecedente: p → q, ¬p ⊢ ¬q
    - Contraexemplo padrão: p = F, q = V`,
      examTraps: [
        'Julgar um argumento como "inválido" só porque as premissas são absurdas ou falsas na realidade fática.',
        'Cair na **afirmação do consequente**: saber que *"Se chove, a rua molha"* e *"A rua molhou"* NÃO permite concluir que choveu.',
        'Cair na **negação do antecedente**: saber que *"Se chove, a rua molha"* e *"Não choveu"* NÃO permite concluir que a rua está seca.',
        'Perder o sinal em **Modus Tollens** quando há negações nas premissas (ex.: ¬p → q com ¬q conclui **p**, não ¬p).',
      ],
      checklist: [
        { id: 'rlm-04-c1', label: 'Sei distinguir argumento válido, inválido e sólido (bem-fundado).' },
        { id: 'rlm-04-c2', label: 'Resolvo cadeias de 4 ou 5 premissas assumindo-as verdadeiras a partir da premissa simples.' },
        { id: 'rlm-04-c3', label: 'Reconheço Modus Ponens, Modus Tollens, Silogismo Hipotético e Silogismo Disjuntivo mesmo com letras negadas.' },
        { id: 'rlm-04-c4', label: 'Identifico imediatamente as falácias de afirmação do consequente e negação do antecedente com contraexemplo.' },
      ],
      flashcards: [
        {
          id: 'rlm-04-f1',
          front: 'Um argumento com todas as premissas falsas pode ser válido?',
          back: 'Sim! A validade analisa a estrutura lógica: se as premissas falsas fossem verdadeiras, a conclusão seria obrigatória (ex.: "Todo cão é peixe; todo peixe voa; logo, todo cão voa").',
        },
        {
          id: 'rlm-04-f2',
          front: 'Qual é a diferença entre Modus Ponens e Modus Tollens?',
          back: 'Em p → q: Modus Ponens afirma o antecedente (p) e conclui o consequente (q). Modus Tollens nega o consequente (¬q) e conclui a negação do antecedente (¬p).',
        },
        {
          id: 'rlm-04-f3',
          front: 'Qual contraexemplo derruba a falácia da afirmação do consequente (p → q ; q ⊢ p)?',
          back: 'p = F e q = V. Com essa atribuição, p → q = (F → V) = V, q = V, porém a conclusão p é F.',
        },
        {
          id: 'rlm-04-f4',
          front: 'Das premissas "Estudo ou trabalho" (e ∨ t) e "Não trabalho" (¬t), o que se conclui e por qual regra?',
          back: 'Conclui-se "Estudo" (e), pela regra do Silogismo Disjuntivo.',
        },
      ],
    },
    questions: [
      {
        id: 'rlm-04-q1',
        difficulty: 'easy',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'A respeito da validade de argumentos dedutivos na Lógica Formal, assinale a alternativa **correta**.',
        options: [
          {
            key: 'A',
            text: 'Todo argumento composto por premissas verdadeiras e conclusão verdadeira é necessariamente válido.',
            explanation: 'Incorreta. A verdade isolada das frases não garante nexo dedutivo; ex.: "Campo Grande é capital de MS (V); logo, 2 + 2 = 4 (V)" ou uma afirmação do consequente com p = V e q = V continuam formalmente inválidos.',
          },
          {
            key: 'B',
            text: 'Um argumento válido não pode conter premissas falsas.',
            explanation: 'Incorreta. A validade diz respeito apenas à forma lógica. Um argumento válido pode ter premissas falsas (embora nesse caso não seja chamado de sólido).',
          },
          {
            key: 'C',
            text: 'Um argumento válido apresenta sempre conclusão verdadeira na realidade fática.',
            explanation: 'Incorreta. Só há garantia de conclusão verdadeira quando o argumento é **válido e tem todas as premissas verdadeiras** (argumento sólido).',
          },
          {
            key: 'D',
            text: 'Um argumento inválido possui sempre conclusão falsa.',
            explanation: 'Incorreta. Um argumento inválido pode ter conclusão verdadeira por mera coincidência; a invalidade significa apenas que a conclusão não decorre obrigatoriamente das premissas.',
          },
          {
            key: 'E',
            text: 'Um argumento é válido se, e somente se, for impossível que todas as suas premissas sejam verdadeiras e, simultaneamente, sua conclusão seja falsa.',
            explanation: 'Correta! Essa é a definição exata de validade dedutiva: a verdade conjunta das premissas preserva necessariamente a verdade da conclusão.',
          },
        ],
        correct_option: 'E',
        general_commentary:
          'Guarde a combinação proibida em argumentos válidos: **Premissas = V e Conclusão = F**. Todas as outras combinações (F→F, F→V, V→V) podem ocorrer em argumentos válidos.',
        legal_or_normative_ref: 'Edital UFMS 2026 — Raciocínio Lógico (Teoria da Argumentação Dedutiva).',
        tags: ['validade', 'solidez', 'argumento', 'lógica dedutiva'],
      },
      {
        id: 'rlm-04-q2',
        difficulty: 'medium',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Considere verdadeiras as cinco premissas abaixo sobre o fluxo de desenvolvimento de um sistema da UFMS:\n\n- P1: Se o requisito é aprovado pelo PO, então a tarefa entra na Sprint.\n- P2: Se a tarefa entra na Sprint, então o desenvolvedor cria o branch de código.\n- P3: Se o servidor Git está em manutenção, então o desenvolvedor não cria o branch de código.\n- P4: O analista de QA libera a homologação ou o servidor Git está em manutenção.\n- P5: O analista de QA não libera a homologação.\n\nA partir dessas premissas, conclui-se **necessariamente** que:',
        options: [
          {
            key: 'A',
            text: 'O servidor Git não está em manutenção e a tarefa entra na Sprint.',
            explanation: 'Incorreta. Ambas as afirmações são falsas: por P4 e P5, o servidor Git **está** em manutenção; e a tarefa **não** entra na Sprint.',
          },
          {
            key: 'B',
            text: 'O requisito não é aprovado pelo PO e a tarefa não entra na Sprint.',
            explanation: 'Correta! Encadeando: P5 dá ¬h (h = F). Em P4 (h ∨ m), como h = F, segue m = V (Silogismo Disjuntivo). Em P3 (m → ¬b), segue ¬b = V, isto é, b = F (Modus Ponens). Em P2 (s → b), segue s = F (Modus Tollens). Em P1 (r → s), segue r = F (Modus Tollens). Logo, ¬r ∧ ¬s é verdadeira.',
          },
          {
            key: 'C',
            text: 'O desenvolvedor cria o branch de código e o requisito é aprovado pelo PO.',
            explanation: 'Incorreta. Como m = V e P3 (m → ¬b) é verdadeira, o desenvolvedor **não** cria o branch (b = F), o que derruba s e r.',
          },
          {
            key: 'D',
            text: 'O requisito é aprovado pelo PO, mas a tarefa não entra na Sprint.',
            explanation: 'Incorreta. Essa conjunção (r ∧ ¬s) falsificaria P1 (r → s), pois geraria V → F = F.',
          },
          {
            key: 'E',
            text: 'A tarefa não entra na Sprint, mas o desenvolvedor cria o branch de código.',
            explanation: 'Incorreta. A segunda parte (b = V) contradiz P3, já que o servidor Git está em manutenção (m = V).',
          },
        ],
        correct_option: 'B',
        general_commentary:
          'Comece sempre de baixo para cima quando a premissa simples estiver no final! A valoração única encontrada foi: h = F, m = V, b = F, s = F, r = F.',
        legal_or_normative_ref: 'Edital UFMS 2026 — Raciocínio Lógico (Regras de Inferência: SD, MP e MT).',
        tags: ['Modus Tollens', 'Modus Ponens', 'silogismo disjuntivo', 'dedução'],
      },
      {
        id: 'rlm-04-q3',
        difficulty: 'hard',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Assinale a alternativa que apresenta um argumento formalmente **INVÁLIDO** (falácia lógica).',
        options: [
          {
            key: 'A',
            text: 'P1: Se o firewall não bloqueia a porta, então o tráfego é permitido. P2: O tráfego não é permitido. Conclusão: O firewall bloqueia a porta.',
            explanation: 'Incorreta. O argumento é VÁLIDO: tem forma ¬p → q; ¬q ⊢ p, uma aplicação correta de Modus Tollens com dupla negação ¬(¬p) ≡ p.',
          },
          {
            key: 'B',
            text: 'P1: O cache expirou ou a consulta não foi otimizada. P2: A consulta foi otimizada. Conclusão: O cache expirou.',
            explanation: 'Incorreta. O argumento é VÁLIDO: tem forma p ∨ ¬q; q ⊢ p. Como q = V torna ¬q = F, o Silogismo Disjuntivo obriga p = V.',
          },
          {
            key: 'C',
            text: 'P1: Se o usuário tem permissão de administrador, então o log de auditoria não é suprimido. P2: O log de auditoria não foi suprimido. Conclusão: O usuário tem permissão de administrador.',
            explanation: 'Correta! Este argumento é **INVÁLIDO** — trata-se da **falácia da afirmação do consequente** (p → ¬q; ¬q ⊢ p). Contraexemplo: se o usuário for comum (p = F) e o log não for suprimido (¬q = V), P1 = (F → V) = V e P2 = V, mas a conclusão p é F!',
          },
          {
            key: 'D',
            text: 'P1: Se a API retorna erro 500, então o monitoramento abre chamado. P2: Se o monitoramento abre chamado, então a equipe não encerra o plantão. Conclusão: Se a equipe encerra o plantão, então a API não retorna erro 500.',
            explanation: 'Incorreta. O argumento é VÁLIDO: por Silogismo Hipotético, P1 e P2 dão p → ¬r, e a conclusão é r → ¬p, sua contrapositiva equivalente.',
          },
          {
            key: 'E',
            text: 'P1: Se o token expirou, então a sessão é encerrada. P2: O token expirou. Conclusão: A sessão é encerrada ou o servidor reinicia.',
            explanation: 'Incorreta. O argumento é VÁLIDO: por Modus Ponens obtém-se q ("sessão encerrada"); pela regra da Adição, se q = V, então q ∨ r é necessariamente V para qualquer r.',
          },
        ],
        correct_option: 'C',
        general_commentary:
          'Quando há negações no meio das frases, traduza tudo para símbolos (p, q, r) antes de julgar. A estrutura (X → Y ; Y ⊢ X) é sempre a falácia da afirmação do consequente, mesmo quando Y é uma frase negada (¬q).',
        legal_or_normative_ref: 'Edital UFMS 2026 — Raciocínio Lógico (Validade de Argumentos e Falácias Formais).',
        tags: ['falácia', 'afirmação do consequente', 'contraexemplo', 'regras de inferência'],
      },
    ],
  },

  'rlm-05': {
    itemId: 'rlm-05',
    readingTimeMinutes: 14,
    keywords: [
      'Diagramas de Euler-Venn',
      'Operações com conjuntos',
      'Inclusão-exclusão',
      'Interseção',
      'União',
      'Diferença',
      'Complementar',
    ],
    theoryMarkdown: `# Diagramas Lógicos e Operações com Conjuntos

## 1. Diagramas de Euler-Venn (Proposições Categóricas)
Os diagramas traduzem proposições com quantificadores para relações geométricas entre conjuntos:

| Proposição | Relação de Conjuntos | Representação Visual / Significado | Atenção na Prova! |
| :--- | :---: | :--- | :--- |
| **Todo A é B** | **A ⊂ B** | Círculo A totalmente dentro de B (ou A = B) | **Não** implica que todo B é A! |
| **Algum A é B** | **A ∩ B ≠ ∅** | Existe ao menos **um** elemento em comum | Pode incluir o caso A ⊂ B ou B ⊂ A! |
| **Nenhum A é B** | **A ∩ B = ∅** | Círculos disjuntos (sem sobreposição) | É simétrica: *Nenhum B é A*. |
| **Algum A não é B** | **A − B ≠ ∅** | Existe ao menos um elemento em A fora de B | **Não** garante que exista A dentro de B! |

**Dica de ouro:** em silogismos, desenhe **mais de uma configuração possível** (tente "quebrar" cada alternativa). Só é conclusão necessária aquilo que vale em **todos** os desenhos compatíveis com as premissas.

## 2. Operações Fundamentais com Conjuntos
Sejam A e B subconjuntos de um conjunto universo **U**:
- **União (A ∪ B):** elementos que pertencem a A **ou** a B (ou a ambos).
- **Interseção (A ∩ B):** elementos que pertencem a A **e** a B simultaneamente.
- **Diferença (A − B):** elementos que pertencem **apenas** a A (estão em A e **não** estão em B). Atenção: A − B ≠ B − A.
- **Complementar (Aᶜ ou Ā = U − A):** elementos do universo U que **não** pertencem a A.
- **Subconjuntos (conjunto das partes):** um conjunto com **k** elementos possui **2ᵏ** subconjuntos (incluindo ∅ e ele mesmo).

## 3. Princípio da Inclusão-Exclusão (Cardinalidade)
Para evitar contar interseções duas (ou três) vezes:

- **2 conjuntos:**
  **n(A ∪ B) = n(A) + n(B) − n(A ∩ B)**
  Lembre-se do universo: **n(U) = n(A ∪ B) + n(nenhum)**

- **3 conjuntos:**
  **n(A ∪ B ∪ C) = n(A) + n(B) + n(C) − n(A ∩ B) − n(A ∩ C) − n(B ∩ C) + n(A ∩ B ∩ C)**

**Método do preenchimento (de dentro para fora):**
1. Comece sempre pela interseção central **x = n(A ∩ B ∩ C)**.
2. Nas interseções duplas exclusivas ("só A e B"), **subtraia x**: n(A ∩ B) − x.
3. Nas regiões exclusivas ("só A"), subtraia as três interseções que invadem A.
4. Some todas as 7 regiões disjuntas + "nenhum" e iguale ao total **n(U)**.

> **Atenção de Prova (FAPEC):** Leia com lupa a diferença entre **"A e B"** (inclui quem também está em C → **n(A ∩ B)**) e **"apenas A e B"** (exclui C → **n(A ∩ B) − x**). Para somar quem pertence a **exatamente dois** de 3 conjuntos, use: **[n(A ∩ B) + n(A ∩ C) + n(B ∩ C)] − 3·x**!`,
    review: {
      summaryBullets: [
        '**Todo A é B (A ⊂ B):** todo elemento de A está em B, mas pode haver B fora de A (não inverta!).',
        '**Algum A é B (A ∩ B ≠ ∅):** significa *pelo menos um* — em lógica, "Todo A é B" (com A ≠ ∅) não contraria "Algum A é B".',
        '**Inclusão-exclusão (2 conj.):** n(A ∪ B) = n(A) + n(B) − n(A ∩ B); desconte "nenhum" de n(U) antes!',
        '**Inclusão-exclusão (3 conj.):** soma individuais − soma duplas + tripla (alternância de sinais + − +).',
        '**Exatamente 2 de 3 conjuntos:** subtraia **3×** a interseção tripla da soma das três interseções duplas.',
      ],
      mindMapMarkdown: `- Diagramas e Conjuntos
  - Euler-Venn (Categóricas)
    - Todo A é B → A ⊂ B
    - Algum A é B → A ∩ B ≠ ∅
    - Nenhum A é B → A ∩ B = ∅
    - Algum A não é B → A − B ≠ ∅
  - Operações
    - União (∪): "ou"
    - Interseção (∩): "e"
    - Diferença (A − B): "apenas A"
    - Complementar (Aᶜ): U − A
  - Problemas Numéricos
    - 2 conjuntos: n(A)+n(B)−n(A∩B)
    - 3 conjuntos: sempre preencher de dentro para fora
    - Atenção ao "nenhum": n(U) = n(união) + n(nenhum)`,
      examTraps: [
        'Esquecer de subtrair os elementos que não pertencem a **nenhum** conjunto antes de igualar à união.',
        'Parar o cálculo na interseção **n(A ∩ B)** quando a questão pede **apenas A** (n(A) − n(A ∩ B)).',
        'No problema de 3 conjuntos, subtrair a interseção tripla **x** apenas uma vez ao buscar **exatamente dois** (deve-se subtrair 3x).',
        'Concluir de *"Algum A é B"* que *"Algum A não é B"* — logicamente inválido, pois A pode estar totalmente contido em B.',
      ],
      checklist: [
        { id: 'rlm-05-c1', label: 'Traduzo Todo, Algum, Nenhum e Algum... não em diagramas de Euler-Venn e testo casos extremos.' },
        { id: 'rlm-05-c2', label: 'Sei executar união (∪), interseção (∩), diferença (−) e complementar (Aᶜ) sem erros.' },
        { id: 'rlm-05-c3', label: 'Resolvo problemas com 2 conjuntos diferenciando "A", "apenas A", "A e B" e "nenhum".' },
        { id: 'rlm-05-c4', label: 'Aplico a fórmula de inclusão-exclusão para 3 conjuntos e calculo "exatamente um", "exatamente dois" e "pelo menos dois".' },
      ],
      flashcards: [
        {
          id: 'rlm-05-f1',
          front: 'Qual é o número de subconjuntos de um conjunto A com 5 elementos?',
          back: '2⁵ = 32 subconjuntos (incluindo o conjunto vazio ∅ e o próprio conjunto A). Subconjuntos próprios (excluindo A): 31.',
        },
        {
          id: 'rlm-05-f2',
          front: 'Qual a fórmula de inclusão-exclusão para 3 conjuntos A, B e C?',
          back: 'n(A ∪ B ∪ C) = n(A) + n(B) + n(C) − n(A ∩ B) − n(A ∩ C) − n(B ∩ C) + n(A ∩ B ∩ C).',
        },
        {
          id: 'rlm-05-f3',
          front: 'De "Todo A é B" e "Nenhum B é C", qual relação entre A e C é obrigatória?',
          back: 'Nenhum A é C (A ∩ C = ∅), pois A está inteiramente dentro de B, que é disjunto de C.',
        },
        {
          id: 'rlm-05-f4',
          front: 'Em 3 conjuntos com interseção tripla x, qual a diferença entre "exatamente 2" e "pelo menos 2"?',
          back: 'Exatamente 2 = [n(A∩B)+n(A∩C)+n(B∩C)] − 3x. Pelo menos 2 = (exatamente 2) + x = [n(A∩B)+n(A∩C)+n(B∩C)] − 2x.',
        },
      ],
    },
    questions: [
      {
        id: 'rlm-05-q1',
        difficulty: 'easy',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Em uma capacitação promovida pela UFMS para **120 servidores técnico-administrativos**, **75** participaram da oficina de Scrum, **62** participaram da oficina de Kanban e **15** não participaram de nenhuma das duas oficinas. Quantos servidores participaram **apenas** da oficina de Scrum?',
        options: [
          {
            key: 'A',
            text: '17',
            explanation: 'Incorreta. Esse valor surge ao ignorar os 15 servidores que não participaram de nenhuma oficina (75 + 62 − 120 = 17).',
          },
          {
            key: 'B',
            text: '30',
            explanation: 'Incorreta. 30 é a quantidade de servidores que participaram **apenas** da oficina de Kanban (62 − 32 = 30).',
          },
          {
            key: 'C',
            text: '32',
            explanation: 'Incorreta. 32 é a interseção n(S ∩ K), ou seja, quem participou de **ambas** as oficinas — falta subtrair de 75.',
          },
          {
            key: 'D',
            text: '43',
            explanation: 'Correta! Total na união: n(S ∪ K) = 120 − 15 = 105. Interseção: n(S ∩ K) = 75 + 62 − 105 = 137 − 105 = 32. Apenas Scrum: 75 − 32 = 43. Conferência: 43 + 32 + 30 + 15 = 120.',
          },
          {
            key: 'E',
            text: '58',
            explanation: 'Incorreta. Resultado de calcular 75 − 17, usando a interseção errada obtida ao esquecer os 15 servidores de fora.',
          },
        ],
        correct_option: 'D',
        general_commentary:
          'Sempre faça a prova real somando as quatro regiões disjuntas: só A + ambos + só B + nenhum = total (43 + 32 + 30 + 15 = 120).',
        legal_or_normative_ref: 'Edital UFMS 2026 — Raciocínio Lógico (Operações com Conjuntos e Inclusão-Exclusão).',
        tags: ['conjuntos', 'Venn', 'inclusão-exclusão', 'diferença'],
      },
      {
        id: 'rlm-05-q2',
        difficulty: 'medium',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Considere verdadeiras as seguintes afirmações sobre uma equipe de TI:\n\nI. *"Todo analista de requisitos é servidor efetivo."*\nII. *"Algum desenvolvedor é analista de requisitos."*\nIII. *"Nenhum estagiário é servidor efetivo."*\n\nCom base nos diagramas de Euler-Venn, é **necessariamente verdadeiro** concluir que:',
        options: [
          {
            key: 'A',
            text: 'Algum desenvolvedor não é estagiário.',
            explanation: 'Correta! Por II, existe ao menos um indivíduo x que é desenvolvedor e analista de requisitos (x ∈ D ∩ R). Por I (R ⊂ E), esse x é servidor efetivo (x ∈ E). Por III (G ∩ E = ∅), como x ∈ E, segue que x ∉ G. Logo, x é desenvolvedor e não é estagiário!',
          },
          {
            key: 'B',
            text: 'Nenhum desenvolvedor é estagiário.',
            explanation: 'Incorreta. Nada impede que exista outro desenvolvedor y fora de E que seja estagiário (ex.: R = {1}, E = {1, 2}, D = {1, 3}, G = {3} satisfaz I, II e III).',
          },
          {
            key: 'C',
            text: 'Todo servidor efetivo é analista de requisitos.',
            explanation: 'Incorreta. Inversão indevida de R ⊂ E para E ⊂ R; podem existir servidores efetivos que não são analistas de requisitos.',
          },
          {
            key: 'D',
            text: 'Todo desenvolvedor é servidor efetivo.',
            explanation: 'Incorreta. A premissa II garante apenas que **algum** desenvolvedor pertence a R (e, logo, a E), não todos.',
          },
          {
            key: 'E',
            text: 'Algum estagiário é analista de requisitos.',
            explanation: 'Incorreta. Como R ⊂ E e G ∩ E = ∅, conclui-se justamente o oposto: **nenhum** estagiário é analista de requisitos (G ∩ R = ∅).',
          },
        ],
        correct_option: 'A',
        general_commentary:
          'Uma técnica infalível para validar silogismos é montar um conjunto numérico mínimo de teste. Com R = {1}, E = {1, 2}, D = {1, 3} e G = {3}, todas as premissas são verdadeiras e apenas a alternativa A sobrevive!',
        legal_or_normative_ref: 'Edital UFMS 2026 — Raciocínio Lógico (Diagramas de Euler-Venn e Silogismos Categóricos).',
        tags: ['Euler-Venn', 'silogismo', 'diagramas lógicos', 'quantificadores'],
      },
      {
        id: 'rlm-05-q3',
        difficulty: 'hard',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Uma pesquisa com **200 profissionais de TI** avaliou o domínio de três linguagens — Python (P), Java (J) e SQL (S) — obtendo os seguintes dados:\n\n- 90 dominam Python; 70 dominam Java; 100 dominam SQL;\n- 32 dominam Python e Java; 40 dominam Python e SQL; 30 dominam Java e SQL;\n- 24 não dominam nenhuma das três linguagens.\n\nQuantos profissionais dominam **exatamente duas** dessas três linguagens?',
        options: [
          {
            key: 'A',
            text: '18',
            explanation: 'Incorreta. 18 corresponde a n(P ∩ J ∩ S), isto é, os profissionais que dominam **as três** linguagens simultaneamente.',
          },
          {
            key: 'B',
            text: '84',
            explanation: 'Incorreta. Resulta de fazer (32 + 40 + 30) − 18 = 84, erro clássico de subtrair a interseção tripla apenas uma vez em vez de três.',
          },
          {
            key: 'C',
            text: '66',
            explanation: 'Incorreta. 66 = 48 + 18 corresponde aos profissionais que dominam **pelo menos duas** linguagens (inclui os 18 que dominam todas as três).',
          },
          {
            key: 'D',
            text: '102',
            explanation: 'Incorreta. 102 = 32 + 40 + 30 é a soma bruta das interseções duplas, contando a interseção tripla (18) três vezes.',
          },
          {
            key: 'E',
            text: '48',
            explanation: 'Correta! Primeiro achamos a união: n(P ∪ J ∪ S) = 200 − 24 = 176. Pela inclusão-exclusão: 176 = 90 + 70 + 100 − 32 − 40 − 30 + x → 176 = 158 + x → x = 18. Regiões de exatamente duas linguagens: só P e J = 32 − 18 = 14; só P e S = 40 − 18 = 22; só J e S = 30 − 18 = 12. Total = 14 + 22 + 12 = 48.',
          },
        ],
        correct_option: 'E',
        general_commentary:
          'Conferência completa das 8 regiões: só P = 36, só J = 26, só S = 48 (soma = 110); exatamente duas = 14 + 22 + 12 = 48; todas as três = 18; nenhuma = 24. Total: 110 + 48 + 18 + 24 = 200!',
        legal_or_normative_ref: 'Edital UFMS 2026 — Raciocínio Lógico (Princípio da Inclusão-Exclusão para 3 Conjuntos).',
        tags: ['três conjuntos', 'inclusão-exclusão', 'exatamente dois', 'Venn'],
      },
    ],
  },

  'rlm-06': {
    itemId: 'rlm-06',
    readingTimeMinutes: 12,
    keywords: [
      'Progressão aritmética',
      'Progressão geométrica',
      'Diferenças de 2ª ordem',
      'Sequência intercalada',
      'Fibonacci',
      'Sequência cíclica',
      'Sequência alfabética',
    ],
    theoryMarkdown: `# Raciocínio Sequencial: Sequências Numéricas, Alfabéticas e Figurais

Questões de sequências exigem identificar a **lei de formação** (recursiva ou termo geral) com método, evitando chutes.

## 1. Principais Padrões Numéricos

| Tipo de Sequência | Como Identificar | Exemplo | Próximo Termo |
| :--- | :--- | :--- | :---: |
| **PA (1ª ordem)** | Diferença constante **r**: aₙ = a₁ + (n−1)·r | 4, 9, 14, 19, 24, ... (+5) | **29** |
| **PG** | Razão multiplicativa **q**: aₙ = a₁·qⁿ⁻¹ | 2, 6, 18, 54, ... (×3) | **162** |
| **PA de 2ª ordem** | As diferenças entre termos formam uma PA | 3, 7, 13, 21, 31, ... (+4, +6, +8, +10) | **43** (+12) |
| **PG de diferenças** | As diferenças formam uma PG | 3, 5, 9, 17, ... (+2, +4, +8) | **33** (+16) |
| **Intercalada (alternada)** | Duas sub-sequências (posições ímpares × pares) | **2**, 20, **4**, 17, **6**, 14, ... | **8** |
| **Fibonacci / soma anterior** | Cada termo é soma dos dois anteriores | 1, 1, 2, 3, 5, 8, 13, ... | **21** |
| **Quadrados / Cubos** | n² (1, 4, 9, 16, 25...) ou n³ (1, 8, 27, 64...) | 2, 5, 10, 17, 26, ... (n² + 1) | **37** |
| **Números primos** | Divisíveis apenas por 1 e por si mesmos | 2, 3, 5, 7, 11, 13, 17, ... | **19** |

## 2. Sequências Alfabéticas (Alfabeto Oficial: 26 Letras A–Z)
Desde o Acordo Ortográfico, o alfabeto oficial brasileiro tem **26 letras — incluindo K, W e Y!**

- **1–9:** A(1), B(2), C(3), D(4), E(5), F(6), G(7), H(8), I(9)
- **10–18:** J(10), **K(11)**, L(12), M(13), N(14), O(15), P(16), Q(17), R(18)
- **19–26:** S(19), T(20), U(21), V(22), **W(23)**, X(24), **Y(25)**, Z(26)

**Dica:** se a prova mostrar um pulo como H → L passando por I, J, **K**, confirma-se visualmente o alfabeto de 26 letras.

## 3. Sequências Cíclicas (Resto da Divisão)
Se um bloco de **k** elementos se repete indefinidamente (ex.: A-G-E-T-I-C, k = 6), para encontrar o elemento na posição **N**, divida **N ÷ k** e olhe o **resto r**:
- **r = 1** → 1º elemento do ciclo; **r = 2** → 2º elemento; ...
- **r = 0** (divisão exata!) → **ÚLTIMO (k-ésimo)** elemento do ciclo!

Quando dois ciclos de períodos **k₁** e **k₂** começam juntos na **1ª posição**, o par inicial se repete pela primeira vez na posição **1 + MMC(k₁, k₂)**.

## 4. Sequências Figurais (Texto/Tabela)
Decomponha cada figura em **atributos independentes** e analise um por vez:
- **Número de lados/elementos** (ex.: triângulo 3 → quadrado 4 → pentágono 5 → hexágono 6).
- **Rotação** (45° ou 90°, horário ou anti-horário).
- **Alternância de preenchimento/cor** (vazio → hachurado → cheio → ciclo de 3).

> **Atenção de Prova (FAPEC):** Na divisão **N ÷ k** de sequências cíclicas, **resto zero NUNCA é o primeiro elemento** — é sempre o **último** elemento do ciclo! E confira sempre se o enunciado pede o **próximo** termo ou **dois termos à frente** (ex.: o 8º quando foram dados 6).`,
    review: {
      summaryBullets: [
        '**Protocolo numérico:** teste primeiro diferenças de 1ª ordem, depois 2ª ordem, depois razões (PG) e, se oscilar, teste **sequência intercalada**.',
        '**Fórmulas clássicas:** PA aₙ = a₁ + (n−1)·r; PG aₙ = a₁·qⁿ⁻¹; quadrados n² e cubos n³ (± constante).',
        '**Alfabeto oficial:** 26 letras, **incluindo K(11), W(23) e Y(25)** — sempre anote os índices no rascunho.',
        '**Sequências cíclicas:** divida posição N pelo período k; **resto 0 = último elemento** do ciclo.',
        '**Repetição simultânea de dois ciclos:** a partir da posição 1, o próximo encontro ocorre em **1 + MMC(k₁, k₂)**.',
      ],
      mindMapMarkdown: `- Raciocínio Sequencial
  - Numéricas
    - PA / PG
    - Diferenças de 2ª ordem
    - Intercaladas (pares × ímpares)
    - Fibonacci, primos, n², n³
  - Alfabéticas (26 letras)
    - Atenção especial: K(11), W(23), Y(25)
    - Converter letras em números
  - Cíclicas (Aritmética Modular)
    - Dividir N ÷ k e ler o resto
    - Resto 0 → último elemento (k)
    - Dois ciclos → 1 + MMC(k₁, k₂)
  - Figurais
    - Contagem de lados/pontos
    - Rotação (horária / anti-horária)
    - Cor / preenchimento`,
      examTraps: [
        'Esquecer **K, W ou Y** ao contar saltos em sequências alfabéticas de 26 letras.',
        'Atribuir **resto 0** ao primeiro termo do ciclo em vez do **último** termo.',
        'Responder **MMC(k₁, k₂)** em vez de **1 + MMC(k₁, k₂)** quando a contagem começa na posição 1 (e não na 0).',
        'Calcular o **7º termo** por automatismo quando o enunciado pede o **8º termo** ou a **soma** dos dois próximos.',
      ],
      checklist: [
        { id: 'rlm-06-c1', label: 'Identifico PA, PG, diferenças de 2ª ordem, Fibonacci e sequências intercaladas com rapidez.' },
        { id: 'rlm-06-c2', label: 'Sei numerar o alfabeto de 26 letras de memória sem pular K, W e Y.' },
        { id: 'rlm-06-c3', label: 'Uso resto da divisão em sequências cíclicas e lembro que resto 0 indica o último item.' },
        { id: 'rlm-06-c4', label: 'Decomponho sequências figurais por atributo (lados, rotação, preenchimento, posição).' },
      ],
      flashcards: [
        {
          id: 'rlm-06-f1',
          front: 'Qual o primeiro sinal de que uma sequência numérica é intercalada?',
          back: 'Os valores sobem e descem alternadamente (oscilam) ou as diferenças consecutivas não têm padrão, mas separando posições ímpares e pares surgem duas regras simples.',
        },
        {
          id: 'rlm-06-f2',
          front: 'Na repetição contínua da palavra UFMS (período 4), qual letra está na 100ª posição?',
          back: 'Letra S! Pois 100 ÷ 4 = 25 com resto 0, e resto 0 corresponde sempre à última letra do ciclo (4ª letra = S).',
        },
        {
          id: 'rlm-06-f3',
          front: 'Quais são as posições oficiais de K, W e Y no alfabeto de 26 letras?',
          back: 'K = 11ª letra (entre J e L); W = 23ª letra (entre V e X); Y = 25ª letra (entre X e Z).',
        },
        {
          id: 'rlm-06-f4',
          front: 'Dois ciclos de tamanhos 4 e 6 começam alinhados na 1ª posição. Em qual posição se alinham novamente?',
          back: 'Na 13ª posição! MMC(4, 6) = 12, logo 1 + 12 = 13 (na 12ª ambos estão no último elemento, não no primeiro).',
        },
      ],
    },
    questions: [
      {
        id: 'rlm-06-q1',
        difficulty: 'easy',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Observe a sequência numérica a seguir, composta segundo uma regra lógica bem definida:\n\n**3, 7, 13, 21, 31, 43, ...**\n\nMantendo-se o mesmo padrão, qual é o **8º termo** dessa sequência?',
        options: [
          {
            key: 'A',
            text: '55',
            explanation: 'Incorreta. Obtém-se 55 somando +12 novamente a 43, ignorando que a diferença cresce de 2 em 2.',
          },
          {
            key: 'B',
            text: '57',
            explanation: 'Incorreta. Atenção ao comando! 57 (= 43 + 14) é o **7º termo**, mas a questão pede o **8º termo**.',
          },
          {
            key: 'C',
            text: '73',
            explanation: 'Correta! As diferenças de 1ª ordem são: +4, +6, +8, +10, +12 (PA de razão +2 — sequência de 2ª ordem). Assim, o 7º termo é 43 + 14 = 57 e o 8º termo é 57 + 16 = 73. (Conferência pela fórmula aₙ = n² + n + 1: 8² + 8 + 1 = 73.)',
          },
          {
            key: 'D',
            text: '71',
            explanation: 'Incorreta. Repetiu a diferença +14 do 7º para o 8º termo (57 + 14 = 71) em vez de avançar para +16.',
          },
          {
            key: 'E',
            text: '69',
            explanation: 'Incorreta. Somou +12 e +14 a partir do 6º termo (43 + 12 + 14 = 69), esquecendo que +12 já havia sido usado para chegar a 43.',
          },
        ],
        correct_option: 'C',
        general_commentary:
          'Quando as diferenças de 1ª ordem não forem constantes, calcule as diferenças das diferenças (2ª ordem). E sempre marque os índices a₁, a₂, ..., a₈ acima dos números para não errar a posição pedida.',
        legal_or_normative_ref: 'Edital UFMS 2026 — Raciocínio Lógico (Sequências Numéricas / PA de 2ª Ordem).',
        tags: ['sequência numérica', 'segunda ordem', 'PA', 'termo geral'],
      },
      {
        id: 'rlm-06-q2',
        difficulty: 'medium',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Um sistema de versionamento identifica pacotes de atualização segundo a sequência alfanumérica abaixo (considere o alfabeto oficial de **26 letras**, incluindo **K, W e Y**):\n\n**H3, L5, P9, T17, ?**\n\nSeguindo rigorosamente o padrão, qual código substitui a interrogação?',
        options: [
          {
            key: 'A',
            text: 'W33',
            explanation: 'Incorreta. O número 33 está correto, mas W ocupa a 23ª posição (salto de apenas +3 a partir de T = 20, em vez de +4).',
          },
          {
            key: 'B',
            text: 'Y33',
            explanation: 'Incorreta. Erro clássico de desconsiderar a letra W no alfabeto de 26 letras ao saltar 3 letras após T.',
          },
          {
            key: 'C',
            text: 'X31',
            explanation: 'Incorreta. A letra X está correta, mas o número deveria ser 17 + 16 = 33 (as diferenças dobram: +2, +4, +8, +16).',
          },
          {
            key: 'D',
            text: 'X33',
            explanation: 'Correta! Letras (+4 no alfabeto de 26 letras, pulando 3): H(8) → L(12, pula I,J,K) → P(16, pula M,N,O) → T(20, pula Q,R,S) → **X(24, pula U,V,W)**. Números: 3 → 5 (+2) → 9 (+4) → 17 (+8) → **33 (+16)** (também aₙ = 2·aₙ₋₁ − 1 = 2ⁿ + 1).',
          },
          {
            key: 'E',
            text: 'Z35',
            explanation: 'Incorreta. Tanto a letra (Z = 26) quanto o número (35) violam as leis de formação da sequência.',
          },
        ],
        correct_option: 'D',
        general_commentary:
          'Em sequências alfanuméricas, resolva letras e números separadamente. Numerar as letras elimina erros de contagem — especialmente ao atravessar K(11), W(23) e Y(25).',
        legal_or_normative_ref: 'Edital UFMS 2026 — Raciocínio Lógico (Sequências Alfabéticas e Numéricas).',
        tags: ['sequência alfabética', 'alfanumérico', 'PG de diferenças', '26 letras'],
      },
      {
        id: 'rlm-06-q3',
        difficulty: 'hard',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Um painel de monitoramento gera etiquetas combinando simultaneamente dois ciclos independentes que se repetem indefinidamente a partir da **1ª posição**:\n\n- **Ciclo de letras (período 6):** A, G, E, T, I, C, A, G, E, T, I, C, ...\n- **Ciclo figural (período 5):** Triângulo, Quadrado, Pentágono, Hexágono, Heptágono, Triângulo, ...\n\nAssim, a 1ª etiqueta é **(A, Triângulo)**, a 2ª é **(G, Quadrado)**, e assim por diante. Qual etiqueta aparecerá na **2028ª posição** e em qual posição o par **(A, Triângulo)** se repetirá pela **primeira vez** após o início?',
        options: [
          {
            key: 'A',
            text: 'Par (C, Pentágono) na 2028ª posição; primeira repetição na 31ª posição.',
            explanation: 'Correta! Letras: 2028 ÷ 6 = 338 com **resto 0** → última letra do ciclo = **C**. Figuras: 2028 ÷ 5 = 405 com **resto 3** → 3ª figura = **Pentágono**. Repetição de (A, Triângulo): MMC(6, 5) = 30; como o início está na posição 1, a primeira repetição ocorre em 1 + 30 = **31ª posição**.',
          },
          {
            key: 'B',
            text: 'Par (A, Pentágono) na 2028ª posição; primeira repetição na 30ª posição.',
            explanation: 'Incorreta. Cometeu as duas pegadinhas clássicas: associou resto 0 à 1ª letra (A) em vez da última (C) e esqueceu de somar 1 ao MMC(6, 5).',
          },
          {
            key: 'C',
            text: 'Par (C, Pentágono) na 2028ª posição; primeira repetição na 30ª posição.',
            explanation: 'Incorreta. A etiqueta da 2028ª posição está correta, mas a 30ª posição tem resto 0 em ambos os ciclos, exibindo **(C, Heptágono)** — o reinício **(A, Triângulo)** só ocorre na 31ª.',
          },
          {
            key: 'D',
            text: 'Par (C, Hexágono) na 2028ª posição; primeira repetição na 31ª posição.',
            explanation: 'Incorreta. Como 2028 = 5 × 405 + 3, a figura correta é a 3ª (Pentágono), e não a 4ª (Hexágono).',
          },
          {
            key: 'E',
            text: 'Par (I, Quadrado) na 2028ª posição; primeira repetição na 12ª posição.',
            explanation: 'Incorreta. Errou ambos os restos e somou os períodos (6 + 5 + 1 = 12) em vez de calcular o MMC(6, 5) = 30.',
          },
        ],
        correct_option: 'A',
        general_commentary:
          'Conferência rápida de divisibilidade: 2028 é par e a soma dos dígitos é 2 + 0 + 2 + 8 = 12 (múltiplo de 3), logo 2028 é múltiplo de 6 (resto 0 → última letra C). E 2028 termina em 8 → resto 3 na divisão por 5 (Pentágono).',
        legal_or_normative_ref: 'Edital UFMS 2026 — Raciocínio Lógico (Sequências Cíclicas, Figurais e Aritmética Modular).',
        tags: ['sequência cíclica', 'resto da divisão', 'MMC', 'sequência figural'],
      },
    ],
  },

  'rlm-07': {
    itemId: 'rlm-07',
    readingTimeMinutes: 13,
    keywords: [
      'Aritmética modular',
      'Anos bissextos',
      'Fusos horários',
      'Pontos cardeais',
      'Rotações',
      'Planificação de cubos',
      'Posições relativas',
    ],
    theoryMarkdown: `# Orientação Espacial e Temporal

## 1. Orientação Temporal: Dias da Semana e Anos Bissextos
- **Aritmética modular (mod 7):** a semana se repete a cada **7 dias**. Para avançar **D** dias, divida **D ÷ 7** e some apenas o **resto r** ao dia inicial (para retroceder, subtraia **r**).
- **Salto de anos para a mesma data:**
  - **Ano comum (365 dias):** 365 = 7 × 52 + **1** → avança **+1 dia** da semana.
  - **Ano com 29 de fevereiro no intervalo (366 dias):** 366 = 7 × 52 + **2** → avança **+2 dias** da semana.
- **Regra oficial dos anos bissextos (Calendário Gregoriano):**
  - Múltiplo de 4 → **bissexto** (ex.: 2024, 2028, 2032, 2036).
  - **Exceção:** múltiplo de 100 **não** é bissexto (ex.: 1900, 2100), **salvo** se também for múltiplo de 400 (ex.: 2000, 2400).
- **Relógios e Fusos Horários:**
  - Leste soma horas (+); Oeste subtrai horas (−).
  - **Contexto UFMS:** Mato Grosso do Sul adota **UTC−4** (**1 hora a menos** que o horário oficial de Brasília, **UTC−3**). Ex.: 14h00 em Brasília = **13h00 em Campo Grande**.
  - Ângulo entre ponteiros (hora H, minuto M): **θ = |30·H − 5,5·M|** (se θ > 180°, o menor ângulo é 360° − θ).

## 2. Orientação Espacial: Rosa dos Ventos e Rotações

| Direção | Sigla | Azimute (a partir do Norte, sentido horário) | Oposta (180°) |
| :--- | :---: | :---: | :---: |
| Norte | N | 0° (ou 360°) | Sul (S) |
| Nordeste | NE | 45° | Sudoeste (SO) |
| Leste | L | 90° | Oeste (O) |
| Sudeste | SE | 135° | Noroeste (NO) |
| Sul | S | 180° | Norte (N) |
| Sudoeste | SO | 225° | Nordeste (NE) |
| Oeste | O | 270° | Leste (L) |
| Noroeste | NO | 315° | Sudeste (SE) |

**Atalho para vários giros:** some todos os ângulos no **sentido horário (+)**, subtraia os do **sentido anti-horário (−)** e reduza o saldo módulo **360°**. Cada setor da rosa dos ventos mede **45°** (1/8 de volta).

## 3. Planificação de Dados/Cubos e Posições Relativas
- **Dado comum (honesto):** faces opostas **sempre somam 7** → **(1 ↔ 6)**, **(2 ↔ 5)**, **(3 ↔ 4)**.
- **Regra na planificação (ex.: formato em cruz ou em "Z"):**
  - Faces em linha reta separadas por **exatamente uma face** ("pula uma casa") são **opostas** ao dobrar o cubo.
  - Faces que compartilham aresta ou vértice na planificação **nunca** são opostas (são adjacentes).
- **Posições relativas (direita/esquerda/frente/trás):** coloque-se mentalmente **no ponto de vista do observador** (se a pessoa está **de frente** para você, a direita dela é a sua esquerda!). Em mesas circulares, desenhe e marque setas voltadas para o centro.

> **Atenção de Prova (FAPEC):** Ao avançar datas entre anos, só adicione o **+1 extra do ano bissexto** se o dia **29 de fevereiro** cair **estritamente dentro** do intervalo! Ex.: de 15/01/2035 para 15/01/2036 o salto é apenas **+1** (e não +2), pois 29/02/2036 ainda não passou.`,
    review: {
      summaryBullets: [
        '**Dias da semana (mod 7):** divida o total de dias por 7 e avance (ou recue) somente o **resto**.',
        '**Anos bissextos:** ÷4 sim, ÷100 não, ÷400 sim — e só some +1 dia extra se **29/02** estiver dentro do intervalo.',
        '**Fuso MS × Brasília:** Campo Grande/UFMS é **UTC−4** (1h a menos que Brasília, UTC−3).',
        '**Rosa dos Ventos e giros:** atribua **N = 0°**, horário = **+**, anti-horário = **−**; cada direção equivale a **45°**.',
        '**Dado comum e cubos:** faces opostas somam **7** (1-6, 2-5, 3-4) e, na planificação linear, separam-se pulando **uma** face.',
      ],
      mindMapMarkdown: `- Orientação Espacial e Temporal
  - Temporal
    - Dias da semana: resto de D ÷ 7
    - Salto anual: +1 (comum) / +2 (cruza 29/02)
    - Bissexto: ÷4, exceto ÷100 (salvo ÷400)
    - Fusos: Leste (+) / Oeste (−); MS = BSB − 1h
  - Espacial
    - Rosa dos Ventos (intervalos de 45°)
      - Cardeais: N, L, S, O
      - Colaterais: NE, SE, SO, NO
    - Giros: saldo = Σ(horário) − Σ(anti-horário) mod 360°
    - Cubos e Dados
      - Dado comum: opostas somam 7
      - Planificação: "pula uma casa" = oposta
    - Referencial: direita/esquerda de quem olha`,
      examTraps: [
        'Contar o dia extra de um ano bissexto quando o intervalo termina em **janeiro ou fevereiro** (antes de 29/02) ou começa em **março** (depois de 29/02).',
        'Achar que **1900** ou **2100** são bissextos apenas por serem múltiplos de 4 (são múltiplos de 100 e não de 400).',
        'Inverter o sinal ao converter horário de Brasília (UTC−3) para Mato Grosso do Sul (UTC−4) — MS é sempre **1 hora antes**.',
        'Em problemas de fila ou mesa, usar a **própria** esquerda/direita do leitor em vez do referencial da pessoa voltada para outra direção.',
      ],
      checklist: [
        { id: 'rlm-07-c1', label: 'Calculo qualquer dia da semana passado ou futuro usando resto da divisão por 7.' },
        { id: 'rlm-07-c2', label: 'Aplico a regra completa dos anos bissextos (4, 100, 400) e verifico se o 29/02 está no intervalo.' },
        { id: 'rlm-07-c3', label: 'Somo giros horários e anti-horários na rosa dos ventos usando azimutes múltiplos de 45°.' },
        { id: 'rlm-07-c4', label: 'Identifico faces opostas em planificações de cubos e aplico a soma 7 no dado comum.' },
      ],
      flashcards: [
        {
          id: 'rlm-07-f1',
          front: 'Os anos 1900, 2000 e 2100 são bissextos?',
          back: 'Apenas 2000 é bissexto (múltiplo de 400). 1900 e 2100 são múltiplos de 100 mas NÃO de 400, portanto são anos comuns (365 dias).',
        },
        {
          id: 'rlm-07-f2',
          front: 'Em uma prova da UFMS marcada para 14h00 no horário de Brasília (UTC−3), que horas são em Campo Grande/MS (UTC−4)?',
          back: '13h00 (1 hora a menos, pois MS está a oeste de Brasília).',
        },
        {
          id: 'rlm-07-f3',
          front: 'De frente para o Leste (90°), para onde olho após girar 135° no sentido anti-horário?',
          back: 'Para o Noroeste (NO)! 90° − 135° = −45° ≡ 315° (Noroeste).',
        },
        {
          id: 'rlm-07-f4',
          front: 'Em um dado comum, quais são os pares de faces opostas?',
          back: '1 e 6; 2 e 5; 3 e 4 (a soma das faces opostas é sempre 7).',
        },
      ],
    },
    questions: [
      {
        id: 'rlm-07-q1',
        difficulty: 'easy',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'O desenvolvimento de um novo portal da UFMS começou em uma **quinta-feira**, e o contrato estipula a entrega exatamente **165 dias** corridos após a data de início. Em qual dia da semana ocorrerá a entrega?',
        options: [
          {
            key: 'A',
            text: 'Domingo.',
            explanation: 'Incorreta. Domingo corresponde a avançar 3 dias a partir de quinta-feira, mas o resto de 165 ÷ 7 é 4.',
          },
          {
            key: 'B',
            text: 'Segunda-feira.',
            explanation: 'Correta! Dividindo 165 ÷ 7, obtemos quociente 23 (23 × 7 = 161) e **resto 4**. Avançando 4 dias a partir de quinta-feira: sexta (+1), sábado (+2), domingo (+3), **segunda-feira (+4)**.',
          },
          {
            key: 'C',
            text: 'Terça-feira.',
            explanation: 'Incorreta. Terça-feira corresponde a avançar 5 dias (resto 5), e não 4.',
          },
          {
            key: 'D',
            text: 'Quarta-feira.',
            explanation: 'Incorreta. Quarta-feira corresponde a avançar 6 dias (ou recuar 1 dia).',
          },
          {
            key: 'E',
            text: 'Sexta-feira.',
            explanation: 'Incorreta. Sexta-feira corresponde a resto 1, erro comum de divisão incorreta.',
          },
        ],
        correct_option: 'B',
        general_commentary:
          'Todo múltiplo de 7 retorna exatamente ao dia inicial (dia 161 = quinta-feira). Conte os 4 dias restantes um a um nos dedos para zerar o risco de erro por distração.',
        legal_or_normative_ref: 'Edital UFMS 2026 — Raciocínio Lógico (Orientação Temporal / Aritmética Modular mod 7).',
        tags: ['dias da semana', 'módulo 7', 'orientação temporal', 'calendário'],
      },
      {
        id: 'rlm-07-q2',
        difficulty: 'medium',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Um técnico de redes está no pátio da UFMS voltado inicialmente para o **Norte (N)**. Sem sair do lugar, ele executa, em sequência, quatro giros:\n\n1. **135°** no sentido **horário**;\n2. **90°** no sentido **anti-horário**;\n3. **225°** no sentido **horário**;\n4. **45°** no sentido **anti-horário**.\n\nAo término da sequência, para qual direção o técnico estará voltado?',
        options: [
          {
            key: 'A',
            text: 'Noroeste (NO).',
            explanation: 'Incorreta. Noroeste corresponde a 315° (ou −45°), resultado de errar a soma dos giros.',
          },
          {
            key: 'B',
            text: 'Sudeste (SE).',
            explanation: 'Incorreta. Sudeste corresponde a +135° (horário); o saldo líquido é **−135°** (anti-horário), equivalente a +225°.',
          },
          {
            key: 'C',
            text: 'Oeste (O).',
            explanation: 'Incorreta. Oeste (270°) é a direção ao final do 3º giro — faltou aplicar o 4º giro de 45° no sentido anti-horário.',
          },
          {
            key: 'D',
            text: 'Nordeste (NE).',
            explanation: 'Incorreta. Nordeste (45°) é apenas a posição intermediária após o 2º giro (135° − 90° = 45°).',
          },
          {
            key: 'E',
            text: 'Sudoeste (SO).',
            explanation: 'Correta! Somando os giros a partir de N = 0°: horários = 135° + 225° = +360°; anti-horários = −90° − 45° = −135°. Saldo = 360° − 135° = **225°**, que corresponde a **Sudoeste (SO)**. Passo a passo: N(0°) → SE(135°) → NE(45°) → O(270°) → SO(225°).',
          },
        ],
        correct_option: 'E',
        general_commentary:
          'Faça sempre pelos dois métodos (saldo algébrico e passo a passo): como 135° + 225° = 360° (uma volta completa, volta ao Norte), bastou girar 90° + 45° = 135° no sentido anti-horário a partir do Norte → Sudoeste!',
        legal_or_normative_ref: 'Edital UFMS 2026 — Raciocínio Lógico (Orientação Espacial, Rosa dos Ventos e Rotações).',
        tags: ['rosa dos ventos', 'rotações', 'pontos colaterais', 'orientação espacial'],
      },
      {
        id: 'rlm-07-q3',
        difficulty: 'hard',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Sabendo que **15 de janeiro de 2026** cai em uma **quinta-feira**, em qual dia da semana cairá **15 de janeiro de 2036**?',
        options: [
          {
            key: 'A',
            text: 'Domingo.',
            explanation: 'Incorreta. Esse resultado ignora completamente os anos bissextos: 10 ≡ 3 (mod 7), levando quinta + 3 = domingo.',
          },
          {
            key: 'B',
            text: 'Segunda-feira.',
            explanation: 'Incorreta. Contabiliza apenas 1 dia bissexto no período (10 + 1 = 11 ≡ 4 mod 7 → segunda), quando na verdade o intervalo cruza **dois** dias 29 de fevereiro (2028 e 2032).',
          },
          {
            key: 'C',
            text: 'Terça-feira.',
            explanation: 'Correta! De 15/01/2026 a 15/01/2036 passam-se 10 anos. Os dias 29 de fevereiro **dentro** desse intervalo são apenas **29/02/2028** e **29/02/2032** (29/02/2036 ainda não ocorreu em 15/01/2036!). Deslocamento total: 10 + 2 = 12 dias (ou 3652 dias). Como 12 ≡ **5 (mod 7)**, quinta-feira + 5 = **terça-feira**.',
          },
          {
            key: 'D',
            text: 'Quarta-feira.',
            explanation: 'Incorreta. Pegadinha clássica! Surge ao somar indevidamente o dia 29/02/2036 (10 + 3 = 13 ≡ 6 mod 7 → quarta), esquecendo que 15 de janeiro vem **antes** de 29 de fevereiro.',
          },
          {
            key: 'E',
            text: 'Quinta-feira.',
            explanation: 'Incorreta. Exigiria um deslocamento de 14 dias (múltiplo de 7), o que só ocorreria se houvesse 4 dias bissextos no intervalo.',
          },
        ],
        correct_option: 'C',
        general_commentary:
          'Verificação em dias corridos: 8 anos comuns × 365 + 2 anos com 29/02 × 366 = 2920 + 732 = 3652 dias. Dividindo 3652 ÷ 7 = 521 com resto 5 → quinta + 5 = terça-feira (equivalente a recuar 2 dias da quinta!).',
        legal_or_normative_ref: 'Edital UFMS 2026 — Raciocínio Lógico (Calendário Gregoriano, Anos Bissextos e Aritmética Modular).',
        tags: ['ano bissexto', 'calendário', 'módulo 7', 'orientação temporal'],
      },
    ],
  },
};
