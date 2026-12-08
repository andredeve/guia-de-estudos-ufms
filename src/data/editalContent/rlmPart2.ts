import type { EditalContentMap } from '../../types/editalContent';

export const RLM_PART2_CONTENT: EditalContentMap = {
  'rlm-08': {
    itemId: 'rlm-08',
    readingTimeMinutes: 10,
    keywords: [
      'associação lógica',
      'tabela de dupla entrada',
      'parentesco',
      'ordenação linear',
      'mesa circular',
      'eliminação sistemática',
      'referencial espacial',
    ],
    theoryMarkdown: `# Relações entre Pessoas, Objetos, Lugares e Situações Hipotéticas

Os problemas de **associação lógica e ordenação** são presença garantida nas provas da FAPEC. Eles não exigem fórmulas avançadas, mas sim **organização visual**, **eliminação sistemática** e atenção rigorosa ao texto das pistas — uma única leitura apressada de "acima" por "imediatamente acima" invalida toda a grade.

## 1. Associação Lógica (Tabela de Dupla Entrada)

Quando o enunciado relaciona conjuntos distintos sem repetição (por exemplo, 3 analistas, 3 campi e 3 sistemas), monte uma **tabela de dupla entrada** usando **✓** (confirmado) e **✗** (eliminado).

**Regra de ouro da propagação:** toda vez que marcar um **✓** em uma célula, preencha imediatamente com **✗** o restante da **mesma linha** e da **mesma coluna** dentro daquele bloco.

| Analista | Java | Python | SQL |
| --- | :---: | :---: | :---: |
| **Ana** (não usa Java nem SQL) | ✗ | ✓ | ✗ |
| **Beto** (não usa SQL) | ✓ | ✗ | ✗ |
| **Caio** (restante) | ✗ | ✗ | ✓ |

Comece sempre pelas **pistas afirmativas diretas** ("Bruno lidera o Siscad"), depois pelas **negativas** ("Ana não atua em Campo Grande") e, por fim, pelas **relacionais/condicionais** ("Quem atua em Corumbá lidera o Passaporte").

## 2. Ordenação Linear, Prédios e Mesas Circulares

| Estrutura | Atenção crítica de leitura | Exemplo prático |
| --- | --- | --- |
| **Fila / Lista** | "À frente de" ≠ "imediatamente à frente de". | Se A está antes de B, pode haver outros entre eles. |
| **Prédio (andares)** | "Exatamente *k* andares entre A e B" implica \\|A − B\\| = *k* + 1. | Entre o 1º e o 4º andar há 2 andares (2º e 3º). |
| **Mesa circular** | Todos voltados para o centro: use o **referencial da própria pessoa**, nunca o do observador da folha! | Para quem está sentado no topo (12h) olhando o centro, a **direita** aponta para a esquerda da folha (10h). |

## 3. Problemas de Parentesco

Desenhe uma **árvore genealógica** por gerações e leia frases encadeadas **de trás para frente**.

- *"O filho único do pai de Carlos"*: o pai de Carlos tem apenas um filho → é o **próprio Carlos**.
- *"O irmão da única filha da mãe de Ana"*: se Ana é mulher, a única filha da mãe de Ana é a própria Ana → trata-se do **irmão de Ana**.

> **Atenção de Prova (FAPEC):** Nunca assuma restrições que o texto não afirmou. Em problemas de parentesco, "filho de" não impede a existência de irmãos (salvo se houver "filho único"). Em mesas circulares, marque setas voltadas para o centro antes de posicionar "direita" e "esquerda".`,
    review: {
      summaryBullets: [
        '**Tabela de dupla entrada:** cada **✓** elimina imediatamente toda a linha e toda a coluna do respectivo bloco.',
        '**Ordem das pistas:** aplique primeiro afirmações diretas, depois negações e por último pistas condicionais/relacionais.',
        '**Distância em prédios/filas:** exatamente *k* elementos entre X e Y significa diferença de posições igual a *k* + 1.',
        '**Mesas circulares:** fixe um elemento arbitrário para eliminar rotações e use sempre o referencial de quem olha para o centro.',
        '**Parentesco:** construa a árvore por gerações e interprete expressões compostas de trás para frente.',
      ],
      mindMapMarkdown: `- Associação e Ordenação Lógica
  - Associação (Dupla Entrada)
    - Símbolos ✓ (sim) e ✗ (não)
    - Propagação: 1 ✓ zera linha e coluna
    - Prioridade: diretas → negativas → relacionais
  - Ordenação Espacial
    - Linear (filas e rankings)
      - Adjacente ("imediatamente") vs não adjacente
    - Vertical (prédios e pilhas)
      - *k* andares entre X e Y → |X − Y| = *k* + 1
    - Circular (mesas redondas)
      - Pares diametralmente opostos (número par de lugares)
      - Direita/esquerda no referencial voltado ao centro
  - Parentesco
    - Desenho em árvore por gerações
    - Leitura regressiva (do fim para o início)
    - Atenção a "único(a)" e gênero implícito`,
      examTraps: [
        'Confundir "acima de" (qualquer andar superior) com "imediatamente acima de" (exatamente 1 andar acima).',
        'Usar a direita do observador (leitor da prova) para quem está sentado na parte superior da mesa circular olhando para o centro.',
        'Interpretar "há 2 andares entre o 1º e o X" como 1 + 2 = 3º andar, quando o correto é 1 + 2 + 1 = 4º andar (o 2º e o 3º ficam no meio).',
        'Esquecer de testar se restam dois cenários válidos antes de encerrar a dedução; sempre verifique todas as pistas ao final.',
      ],
      checklist: [
        {
          id: 'rlm-08-c1',
          label: 'Sei montar e propagar ✓ e ✗ em uma tabela de dupla entrada com 3 ou mais atributos.',
        },
        {
          id: 'rlm-08-c2',
          label: 'Diferencio com segurança pistas de adjacência imediata ("ao lado", "logo acima") de pistas gerais ("antes", "acima").',
        },
        {
          id: 'rlm-08-c3',
          label: 'Acerto a direita e a esquerda de qualquer pessoa sentada em mesa circular voltada para o centro.',
        },
        {
          id: 'rlm-08-c4',
          label: 'Resolvo relações de parentesco lendo de trás para frente e verificando a unicidade da resposta.',
        },
      ],
      flashcards: [
        {
          id: 'rlm-08-f1',
          front: 'Qual é a regra de propagação em uma tabela de associação lógica 1 para 1?',
          back: 'Sempre que marcar ✓ em uma célula, marque ✗ em todas as demais células da mesma linha e da mesma coluna daquele bloco.',
        },
        {
          id: 'rlm-08-f2',
          front: 'Se há exatamente 2 andares entre a unidade A (no 1º andar) e a unidade B, em qual andar está B?',
          back: 'No 4º andar! Os 2 andares intermediários são o 2º e o 3º (fórmula: |B − A| = k + 1 → 1 + 2 + 1 = 4).',
        },
        {
          id: 'rlm-08-f3',
          front: 'Em uma mesa circular com todos voltados para o centro, para que lado da folha aponta a direita de quem está às 12h?',
          back: 'Para a esquerda da folha (sentido 10h / oeste), pois a pessoa olha para baixo (sul).',
        },
        {
          id: 'rlm-08-f4',
          front: 'Quem é "o filho único do pai de Marcos" (sendo Marcos do sexo masculino)?',
          back: 'O próprio Marcos. Se o pai de Marcos tem um único filho homem e Marcos é filho dele, não pode ser outra pessoa.',
        },
      ],
    },
    questions: [
      {
        id: 'rlm-08-q1',
        difficulty: 'easy',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Três analistas de TI da UFMS — Ana, Bruno e Carla — atuam em três campi distintos (Campo Grande, Corumbá e Três Lagoas) e lideram, cada um, um sistema diferente (Passaporte, SIGProj e Siscad), sem repetições. Sabe-se que:\n\nI. Bruno lidera o Siscad e não atua em Campo Grande.\nII. Quem atua em Corumbá lidera o Passaporte.\nIII. Carla não atua em Corumbá.\n\nCom base nessas informações, é correto afirmar que:',
        options: [
          {
            key: 'A',
            text: 'Ana atua em Três Lagoas e lidera o Passaporte.',
            explanation:
              'Incorreta. Ana realmente lidera o Passaporte, mas atua em Corumbá (pista II), e não em Três Lagoas.',
          },
          {
            key: 'B',
            text: 'Carla atua em Campo Grande e lidera o SIGProj.',
            explanation:
              'Correta! Como Bruno lidera o Siscad (I), ele não está em Corumbá (pois Corumbá é Passaporte, por II) nem em Campo Grande (I), logo Bruno atua em Três Lagoas. Como Carla não está em Corumbá (III), Ana está em Corumbá (e lidera o Passaporte, por II). Sobra para Carla o campus Campo Grande e o sistema SIGProj.',
          },
          {
            key: 'C',
            text: 'Bruno atua em Corumbá e lidera o Siscad.',
            explanation:
              'Incorreta. Quem atua em Corumbá lidera o Passaporte (pista II); como Bruno lidera o Siscad, ele não pode atuar em Corumbá.',
          },
          {
            key: 'D',
            text: 'Ana atua em Campo Grande e lidera o SIGProj.',
            explanation:
              'Incorreta. Essa alternativa inverte completamente as atribuições de Ana (Corumbá / Passaporte) e Carla (Campo Grande / SIGProj).',
          },
          {
            key: 'E',
            text: 'Carla atua em Três Lagoas e lidera o Passaporte.',
            explanation:
              'Incorreta. Três Lagoas pertence a Bruno (Siscad) e o Passaporte pertence a Ana (Corumbá).',
          },
        ],
        correct_option: 'B',
        general_commentary:
          'Em associações 3×3, combine pistas negativas com pistas relacionais: "Bruno = Siscad" + "Corumbá = Passaporte" gera imediatamente a negação oculta "Bruno ≠ Corumbá".',
        legal_or_normative_ref: 'Edital UFMS 2026 — Raciocínio Lógico (Associação Lógica)',
        tags: ['associação lógica', 'tabela de dupla entrada', 'eliminação'],
      },
      {
        id: 'rlm-08-q2',
        difficulty: 'medium',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Um edifício administrativo da UFMS possui 5 andares (numerados do 1º ao 5º, de baixo para cima). Cada andar abriga exatamente uma unidade: AGETIC, PROECE, PROGEP, PROGRAD e PROPP. Considere as seguintes pistas:\n\nI. A AGETIC está imediatamente acima da PROGEP.\nII. A PROPP está em um andar acima da AGETIC, mas não ocupa o 5º andar.\nIII. Há exatamente dois andares entre a PROGEP e a PROECE.\nIV. A PROGRAD não ocupa o 1º andar.\n\nAssinale a alternativa que apresenta as unidades situadas, respectivamente, no 3º e no 4º andares.',
        options: [
          {
            key: 'A',
            text: 'AGETIC e PROPP.',
            explanation:
              'Incorreta. Isso ocorreria se a PROGEP estivesse no 2º andar, AGETIC no 3º, PROPP no 4º e PROECE no 5º — mas aí a PROGRAD ficaria no 1º andar, violando a pista IV.',
          },
          {
            key: 'B',
            text: 'AGETIC e PROECE.',
            explanation:
              'Incorreta. A AGETIC ocupa o 2º andar (imediatamente acima da PROGEP, no 1º), e não o 3º andar.',
          },
          {
            key: 'C',
            text: 'PROECE e PROPP.',
            explanation:
              'Incorreta. A ordem está invertida: a PROPP ocupa o 3º andar e a PROECE ocupa o 4º andar.',
          },
          {
            key: 'D',
            text: 'PROPP e PROECE.',
            explanation:
              'Correta! Pelas pistas I e II (AGETIC = PROGEP + 1 e AGETIC < PROPP ≤ 4), só há três triplas possíveis para (PROGEP, AGETIC, PROPP): (1,2,3), (1,2,4) e (2,3,4). Em (1,2,4), a pista III exige PROECE no 4º andar (conflito com PROPP). Em (2,3,4), a pista III põe PROECE no 5º andar, forçando PROGRAD no 1º (viola IV). Logo, vale (1,2,3): 1º PROGEP, 2º AGETIC, 3º PROPP, 4º PROECE (2º e 3º ficam entre 1º e 4º) e 5º PROGRAD.',
          },
          {
            key: 'E',
            text: 'PROPP e PROGRAD.',
            explanation:
              'Incorreta. A PROPP está no 3º andar, mas a PROGRAD ocupa o 5º andar (o 4º andar é da PROECE).',
          },
        ],
        correct_option: 'D',
        general_commentary:
          'Teste exaustivamente as posições do bloco colado (PROGEP, AGETIC) e lembre-se de que "2 andares entre X e Y" significa |Y − X| = 3.',
        legal_or_normative_ref: 'Edital UFMS 2026 — Raciocínio Lógico (Ordenação Vertical)',
        tags: ['ordenação', 'prédios', 'eliminação de casos'],
      },
      {
        id: 'rlm-08-q3',
        difficulty: 'hard',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Seis servidores da AGETIC (Daniel, Elisa, Fábio, Gisele, Heitor e Iara) sentam-se igualmente espaçados ao redor de uma mesa circular, todos voltados para o centro. Sabe-se que:\n\nI. Daniel senta-se diametralmente oposto a Elisa.\nII. Fábio senta-se imediatamente à direita de Daniel.\nIII. Gisele senta-se diametralmente oposta a Heitor.\nIV. Heitor não se senta ao lado de Daniel.\n\nConsiderando sempre o referencial de quem está sentado e voltado para o centro, quem se senta imediatamente à direita de Elisa e quem se senta imediatamente à esquerda de Daniel, respectivamente?',
        options: [
          {
            key: 'A',
            text: 'Iara e Gisele.',
            explanation:
              'Correta! Numerando os assentos de 1 a 6 no sentido anti-horário (de modo que, olhando para o centro, a direita de k é k + 1 e a esquerda é k − 1): fixe Daniel = 1 (6h). Por I, Elisa = 4 (12h). Por II, Fábio = 2 (4h). Os pares opostos são (1,4), (2,5) e (3,6); como 2 já é Fábio, por III {Gisele, Heitor} = {3,6}, restando Iara = 5 (oposta a Fábio). Por IV, Heitor ≠ 6 (vizinho de Daniel), logo Heitor = 3 e Gisele = 6. Assim, à direita de Elisa (4) está o assento 5 (Iara), e à esquerda de Daniel (1) está o assento 6 (Gisele).',
          },
          {
            key: 'B',
            text: 'Heitor e Gisele.',
            explanation:
              'Incorreta. Armadilha clássica de referencial: Heitor (assento 3, 2h) está à direita do observador da folha, mas à ESQUERDA de Elisa (que está às 12h olhando para baixo).',
          },
          {
            key: 'C',
            text: 'Iara e Heitor.',
            explanation:
              'Incorreta. Heitor não pode estar à esquerda de Daniel, pois a pista IV proíbe que Heitor se sente ao lado de Daniel.',
          },
          {
            key: 'D',
            text: 'Heitor e Iara.',
            explanation:
              'Incorreta. Iara está diametralmente oposta a Fábio (ao lado de Elisa e Gisele), e não ao lado de Daniel; além disso, Heitor está à esquerda de Elisa.',
          },
          {
            key: 'E',
            text: 'Gisele e Iara.',
            explanation:
              'Incorreta. Inverte os assentos 5 (Iara, ao lado de Elisa) e 6 (Gisele, ao lado de Daniel).',
          },
        ],
        correct_option: 'A',
        general_commentary:
          'Em mesas circulares com todos voltados para o centro, o sentido "ir para a direita" é sempre o sentido ANTI-HORÁRIO. Memorizar essa correspondência elimina erros de referencial sob pressão.',
        legal_or_normative_ref: 'Edital UFMS 2026 — Raciocínio Lógico (Ordenação Circular)',
        tags: ['mesa circular', 'referencial', 'pares opostos'],
      },
    ],
  },

  'rlm-09': {
    itemId: 'rlm-09',
    readingTimeMinutes: 11,
    keywords: [
      'verdades e mentiras',
      'redução ao absurdo',
      'pares contraditórios',
      'casa dos pombos',
      'princípio de Dirichlet',
      'pesagens',
      'pior caso + 1',
    ],
    theoryMarkdown: `# Problemas Lógico-Matemáticos e Dedução por Hipóteses

Este tópico cobra a capacidade de **formular hipóteses**, **detectar contradições** e **garantir resultados no pior cenário possível**. Três famílias de problemas dominam as provas de concursos: verdades e mentiras, princípio da casa dos pombos e pesagens/travessias.

## 1. Verdades e Mentiras (Dedução por Hipótese)

Quando algumas declarações são verdadeiras (**V**) e outras falsas (**F**), use duas estratégias complementares:

1. **Busque pares contraditórios:** se A afirma *"X é culpado"* e B afirma *"A está mentindo"* (ou *"X é inocente"*), eles **não podem ter o mesmo valor lógico** — um diz **V** e o outro diz **F**. Se o enunciado informar que **apenas 1 pessoa diz a verdade**, todos os demais fora desse par obrigatoriamente **mentem**.
2. **Teste de hipóteses (redução ao absurdo):** suponha cada suspeito como culpado, atribua V ou F a cada frase e verifique qual cenário bate exatamente com a contagem exigida.

## 2. Princípio da Casa dos Pombos (Dirichlet)

Se distribuirmos *n* + 1 objetos ("pombos") em *n* gavetas ("casas"), **pelo menos uma gaveta** conterá **2 ou mais objetos**.

Nos problemas de sorteio "no escuro" que pedem o **mínimo para ter certeza absoluta**, aplique a receita **Pior Caso + 1**:

- **Passo 1:** imagine a **má sorte máxima** — retire o máximo possível de cada categoria *sem* atingir a meta.
- **Passo 2:** **atenção às categorias pequenas!** Se a meta é obter 4 itens da mesma cor, mas uma cor só possui **2 itens**, no pior caso entram apenas **2** (e não 3).
- **Passo 3:** some **+ 1** ao total do pior caso.

## 3. Pesagens em Balança de Dois Pratos e Travessias

Cada pesagem em balança de dois pratos (sem pesos graduados) gera **3 resultados possíveis**: prato esquerdo mais leve (<), equilíbrio (=) ou prato direito mais leve (>). Por isso, para achar **1 item mais leve (ou mais pesado)** entre *n* idênticos, divida sempre em **3 grupos** (não ao meio!).

| Nº de pesagens (*k*) | Máximo de itens distinguíveis (3ᵏ) | Divisão inicial típica |
| :---: | :---: | --- |
| 1 | 3¹ = **3** | 1 vs 1 (1 fora) |
| 2 | 3² = **9** | 3 vs 3 (3 fora) |
| 3 | 3³ = **27** | 9 vs 9 (9 fora) |
| 4 | 3⁴ = **81** | 27 vs 27 (27 fora) |

Em problemas de **travessia** (como lobo, cabra e couve), lembre-se de que **é permitido trazer um item de volta** na viagem de retorno para evitar conflitos nas margens (clássico: 7 travessias).

> **Atenção de Prova (FAPEC):** No Princípio de Dirichlet, "mínimo para ter certeza" NÃO significa "caso de sorte"! Com 4 cores de cabos, a sorte daria 4 iguais em 4 retiradas; a **certeza absoluta** exige esgotar o pior cenário e somar 1.`,
    review: {
      summaryBullets: [
        '**Pares contraditórios:** duas frases opostas garantem exatamente 1 **V** e 1 **F** dentro do par.',
        '**Teste de hipóteses:** uma hipótese que gera contradição com as regras do enunciado é descartada por redução ao absurdo.',
        '**Casa dos Pombos (Dirichlet):** para certeza absoluta, calcule sempre **Pior Caso + 1**.',
        '**Categoria menor que a meta:** se uma cor tem menos itens que *(meta − 1)*, esgote todos os itens dessa cor no pior caso.',
        '**Balança de 2 pratos:** cada pesagem gera 3 saídas (<, =, >); com *k* pesagens, identifica-se 1 item mais leve entre até **3ᵏ** itens.',
      ],
      mindMapMarkdown: `- Dedução por Hipóteses
  - Verdades e Mentiras
    - Pares contraditórios (sempre 1 V e 1 F)
    - Pares equivalentes (ambos V ou ambos F)
    - Tabela de hipóteses + contagem de V e F
  - Casa dos Pombos (Dirichlet)
    - Formulação: *n* + 1 pombos em *n* casas → ≥ 2 em alguma casa
    - Estratégia prática: Pior Caso + 1
    - Cuidado com categorias menores que *(k − 1)*
  - Pesagens e Travessias
    - Balança de 2 pratos (defeito de sentido conhecido)
      - Divisão ternária: capacidade = 3ᵏ
    - Travessias de rio
      - Controle de estados das duas margens
      - Possibilidade de retorno com item`,
      examTraps: [
        'Somar (meta − 1) para todas as cores no princípio de Dirichlet sem notar que uma das cores tem quantidade menor que (meta − 1).',
        'Esquecer de adicionar "+ 1" após calcular o total do pior caso.',
        'Dividir os objetos ao meio (potências de 2) em vez de em três grupos (potências de 3) na balança de dois pratos, desperdiçando o caso de equilíbrio.',
        'Em verdades e mentiras, achar que "B está mentindo" implica que B é o culpado — muitas vezes um inocente mente ou o verdadeiro culpado é um terceiro.',
      ],
      checklist: [
        {
          id: 'rlm-09-c1',
          label: 'Identifico rapidamente pares contraditórios em problemas de verdades e mentiras.',
        },
        {
          id: 'rlm-09-c2',
          label: 'Sei montar a tabela de hipóteses testando cada suspeito e contando quantos dizem a verdade.',
        },
        {
          id: 'rlm-09-c3',
          label: 'Aplico "Pior Caso + 1" ajustando corretamente cores ou grupos com poucos elementos.',
        },
        {
          id: 'rlm-09-c4',
          label: 'Uso a divisão em 3 grupos (3ᵏ ≥ n) em problemas de balança de dois pratos.',
        },
      ],
      flashcards: [
        {
          id: 'rlm-09-f1',
          front: 'Se apenas 1 entre 4 suspeitos diz a verdade e dois deles se contradizem diretamente, o que concluímos sobre os outros dois?',
          back: 'Que ambos os outros dois estão MENTINDO, pois a única verdade já está obrigatoriamente contida no par contraditório.',
        },
        {
          id: 'rlm-09-f2',
          front: 'Uma gaveta tem 5 meias pretas, 4 brancas e 3 azuis. Qual o mínimo de retiradas no escuro para garantir 1 par da mesma cor?',
          back: '4 meias. Pior caso: 1 preta + 1 branca + 1 azul = 3. A 4ª meia (+1) obrigatoriamente repete uma cor.',
        },
        {
          id: 'rlm-09-f3',
          front: 'Por que a balança de dois pratos resolve até 3ᵏ itens em k pesagens (sabendo que o defeituoso é mais leve)?',
          back: 'Porque cada pesagem tem 3 resultados possíveis: esquerda mais leve, direita mais leve ou equilíbrio (defeituoso no grupo que ficou fora).',
        },
        {
          id: 'rlm-09-f4',
          front: 'No problema clássico do barqueiro com lobo, cabra e couve (barco leva barqueiro + 1), qual é o mínimo de travessias?',
          back: '7 travessias (o truque decisivo é trazer a cabra de volta na 4ª viagem após levar o lobo ou a couve).',
        },
      ],
    },
    questions: [
      {
        id: 'rlm-09-q1',
        difficulty: 'easy',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'No almoxarifado de TI da UFMS, uma caixa opaca contém cabos de rede de quatro cores: 10 azuis, 8 vermelhos, 6 verdes e 2 amarelos. Um técnico retira cabos ao acaso, sem reposição e sem olhar. Qual é o número mínimo de cabos que ele deve retirar para ter certeza absoluta de obter pelo menos 4 cabos de uma mesma cor?',
        options: [
          {
            key: 'A',
            text: '5 cabos.',
            explanation:
              'Incorreta. 5 cabos garantem apenas 2 cabos da mesma cor (1 de cada uma das 4 cores + 1), não 4 cabos da mesma cor.',
          },
          {
            key: 'B',
            text: '11 cabos.',
            explanation:
              'Incorreta. 11 é exatamente o pior caso (3 azuis + 3 vermelhos + 3 verdes + 2 amarelos), no qual nenhuma cor atingiu 4 unidades. Faltou somar + 1.',
          },
          {
            key: 'C',
            text: '12 cabos.',
            explanation:
              'Correta! Pelo Princípio da Casa dos Pombos (pior caso + 1), tentamos evitar 4 de qualquer cor: retiramos no máximo 3 azuis, 3 vermelhos, 3 verdes e todos os 2 amarelos (pois só existem 2!), totalizando 3 + 3 + 3 + 2 = 11 cabos. O 12º cabo obrigatoriamente será azul, vermelho ou verde, completando 4 da mesma cor.',
          },
          {
            key: 'D',
            text: '13 cabos.',
            explanation:
              'Incorreta. Pegadinha clássica: quem calcula 3 × 4 + 1 = 13 esquece que há apenas 2 cabos amarelos na caixa, não sendo possível retirar 3 amarelos.',
          },
          {
            key: 'E',
            text: '23 cabos.',
            explanation:
              'Incorreta. Esse valor seria necessário apenas se o técnico exigisse 4 cabos de uma cor específica (por exemplo, verdes: 10 + 8 + 2 + 3 = 23 ainda daria 3 verdes; para 4 verdes seriam 24). O enunciado pede qualquer cor.',
          },
        ],
        correct_option: 'C',
        general_commentary:
          'Distinga sempre "4 cabos de uma mesma cor (qualquer)" de "4 cabos de uma cor específica" — e nunca coloque mais itens no pior caso do que a quantidade existente na caixa.',
        legal_or_normative_ref: 'Edital UFMS 2026 — Raciocínio Lógico (Princípio de Dirichlet)',
        tags: ['casa dos pombos', 'Dirichlet', 'pior caso'],
      },
      {
        id: 'rlm-09-q2',
        difficulty: 'medium',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Um deploy indevido tirou do ar o portal de inscrições da UFMS. Sabe-se que exatamente um entre quatro desenvolvedores — Lucas, Marina, Nícolas e Otávio — executou o deploy. Ao serem ouvidos, fizeram as seguintes declarações:\n\n• Lucas: "Foi a Marina."\n• Marina: "Foi o Otávio."\n• Nícolas: "Não fui eu."\n• Otávio: "A Marina está mentindo."\n\nSabendo que exatamente um dos quatro disse a verdade (e os outros três mentiram), assinale a alternativa correta.',
        options: [
          {
            key: 'A',
            text: 'Marina realizou o deploy indevido, e Lucas disse a verdade.',
            explanation:
              'Incorreta. Se Marina fosse a culpada, Lucas (V), Nícolas (V) e Otávio (V) diriam a verdade — totalizando 3 verdades, contra a regra de apenas 1 verdade.',
          },
          {
            key: 'B',
            text: 'Otávio realizou o deploy indevido, e Marina disse a verdade.',
            explanation:
              'Incorreta. Se Otávio fosse o culpado, tanto Marina ("Foi o Otávio") quanto Nícolas ("Não fui eu") diriam a verdade — totalizando 2 verdades.',
          },
          {
            key: 'C',
            text: 'Lucas realizou o deploy indevido, e Nícolas disse a verdade.',
            explanation:
              'Incorreta. Se Lucas fosse o culpado, Nícolas ("Não fui eu") e Otávio ("A Marina está mentindo") diriam a verdade — totalizando 2 verdades.',
          },
          {
            key: 'D',
            text: 'Nícolas realizou o deploy indevido, e Marina disse a verdade.',
            explanation:
              'Incorreta. O culpado realmente é Nícolas, mas Marina afirmou "Foi o Otávio", portanto Marina mentiu (quem disse a verdade foi Otávio).',
          },
          {
            key: 'E',
            text: 'Nícolas realizou o deploy indevido, e Otávio disse a verdade.',
            explanation:
              'Correta! Marina e Otávio formam um par contraditório ("Foi o Otávio" vs "Marina está mentindo"), logo exatamente 1 deles diz V e o outro F. Como só há 1 verdade no total, Lucas e Nícolas necessariamente MENTEM. Sendo falsa a fala de Nícolas ("Não fui eu"), conclui-se que Nícolas é o culpado. Conferindo: Lucas (F), Marina (F), Nícolas (F) e Otávio (V) — exatamente 1 verdade!',
          },
        ],
        correct_option: 'E',
        general_commentary:
          'Localizar o par contraditório (Marina × Otávio) resolve o problema em segundos: se há apenas 1 verdade, todos fora do par mentem.',
        legal_or_normative_ref: 'Edital UFMS 2026 — Raciocínio Lógico (Verdades e Mentiras)',
        tags: ['verdades e mentiras', 'par contraditório', 'dedução'],
      },
      {
        id: 'rlm-09-q3',
        difficulty: 'hard',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Um laboratório da UFMS recebeu 25 módulos de memória RAM visualmente idênticos. Sabe-se que exatamente 1 módulo está defeituoso e apresenta massa ligeiramente menor que a dos demais 24 módulos (que possuem massas rigorosamente iguais). Dispondo apenas de uma balança mecânica de dois pratos, sem pesos graduados, qual é o número mínimo de pesagens necessário para garantir, em qualquer cenário, a identificação exata do módulo defeituoso?',
        options: [
          {
            key: 'A',
            text: '2 pesagens.',
            explanation:
              'Incorreta. Cada pesagem oferece apenas 3 resultados (<, =, >). Logo, 2 pesagens distinguem no máximo 3² = 9 módulos, número insuficiente para 25.',
          },
          {
            key: 'B',
            text: '3 pesagens.',
            explanation:
              'Correta! Como 3² = 9 < 25 ≤ 27 = 3³, são necessárias no mínimo 3 pesagens. Estratégia garantida: 1ª pesagem — divida em 9, 9 e 7 e pese 9 vs 9 (o grupo suspeito terá no máximo 9 módulos). 2ª pesagem — se restaram 9, pese 3 vs 3 (3 fora); se restaram 7, pese 3 vs 3 (1 fora); em ambos os casos restarão no máximo 3 suspeitos. 3ª pesagem — pese 1 vs 1 (1 fora): o mais leve é o defeituoso; se equilibrar, é o que ficou fora.',
          },
          {
            key: 'C',
            text: '4 pesagens.',
            explanation:
              'Incorreta. Esse é o erro de quem divide ao meio na 1ª pesagem (12 vs 12 + 1 fora → 6 vs 6 → 3 vs 3 → 1 vs 1), deixando de aproveitar a divisão ternária ótima.',
          },
          {
            key: 'D',
            text: '5 pesagens.',
            explanation:
              'Incorreta. Esse erro ocorre ao aplicar potências de 2 (2⁴ = 16 < 25 ≤ 32 = 2⁵), ignorando que a balança tem 3 estados possíveis, e não 2.',
          },
          {
            key: 'E',
            text: '12 pesagens.',
            explanation:
              'Incorreta. 12 seria o pior caso da estratégia ineficiente de comparar módulos aos pares (1 vs 1): 12 pares cobrem 24 módulos e, se todos equilibrarem, o 25º é o defeituoso.',
          },
        ],
        correct_option: 'B',
        general_commentary:
          'Guarde o limite da balança de 2 pratos (quando se sabe se o defeituoso é mais leve ou mais pesado): k pesagens resolvem até 3ᵏ objetos. Para garantir o passo a passo, nunca deixe nenhum dos 3 grupos com mais de 3^(k−1) itens.',
        legal_or_normative_ref: 'Edital UFMS 2026 — Raciocínio Lógico (Problemas de Pesagem)',
        tags: ['pesagens', 'balança de dois pratos', 'estratégia ternária'],
      },
    ],
  },

  'rlm-10': {
    itemId: 'rlm-10',
    readingTimeMinutes: 11,
    keywords: [
      'princípio fundamental da contagem',
      'princípio multiplicativo',
      'princípio aditivo',
      'restrições',
      'algarismos distintos',
      'zero na primeira casa',
      'números pares e ímpares',
    ],
    theoryMarkdown: `# Princípio Fundamental da Contagem (PFC)

O **Princípio Fundamental da Contagem (PFC)** é a base de toda a Análise Combinatória. Antes de decorar qualquer fórmula, domine a diferença entre o **princípio multiplicativo ("E")** e o **princípio aditivo ("OU")**.

## 1. Multiplicativo ("E") vs Aditivo ("OU")

| Princípio | Conectivo | Situação típica | Operação | Exemplo |
| --- | :---: | --- | :---: | --- |
| **Multiplicativo** | **E** | Decisão em **etapas sucessivas** | **×** | 3 rotas de A→B **E** 2 rotas de B→C = 3 × 2 = **6** trajetos |
| **Aditivo** | **OU** | **Casos mutuamente exclusivos** (disjuntos) | **+** | 3 ônibus **OU** 2 trens de A→B = 3 + 2 = **5** opções |

## 2. Regra de Ouro: Comece pela Posição Mais Restrita!

Em problemas de senhas, códigos, placas e formação de números, desenhe um **tracinho** para cada posição e preencha **primeiro** as casas que possuem restrição (paridade, letra inicial, proibição do zero).

- **Placa Mercosul** (*LLLNLNN*, 26 letras e 10 algarismos, com repetição):
  26 × 26 × 26 × 10 × 26 × 10 × 10 = 26⁴ × 10³ = 456.976 × 1.000 = **456.976.000** placas.
- **Atenção:** em **códigos/senhas**, o dígito **0** normalmente *pode* ocupar a primeira casa. Já em **números inteiros de *k* algarismos**, a primeira casa **NUNCA pode ser 0** (pois 042 tem apenas 2 algarismos!).

## 3. O Clássico Perigo: Pares Distintos com o Zero no Conjunto

Com o conjunto **{0, 1, 2, 3}**, quantos números de **3 algarismos distintos** são **pares**?

O dígito **0** disputa duas restrições ao mesmo tempo: **pode** estar no fim (é par), mas **não pode** estar no início. Por isso, **NUNCA faça em uma única conta** — **separe em dois casos disjuntos** (princípio aditivo):

- **Caso 1 — Termina em 0** (1 opção na unidade): centena = 3 opções ({1, 2, 3}); dezena = 2 opções → 3 × 2 × 1 = **6**.
- **Caso 2 — Termina em 2** (1 opção na unidade): centena = 2 opções (não pode 0 nem 2); dezena = 2 opções (agora o 0 volta!) → 2 × 2 × 1 = **4**.
- **Total de pares:** 6 + 4 = **10** (conferência: total geral = 3 × 3 × 2 = 18; ímpares = 2 × 2 × 2 = 8; 10 + 8 = 18 ✓).

> **Atenção de Prova (FAPEC):** Para números **ímpares** distintos com o zero no conjunto, *não* é preciso separar casos, pois nenhum dígito ímpar é zero! Já para números **pares** distintos (ou múltiplos de 5) com zero no conjunto, **separar o caso "termina em 0"** é obrigatório.`,
    review: {
      summaryBullets: [
        '**Multiplicativo ("E"):** multiplique as possibilidades quando as escolhas ocorrem em etapas sucessivas.',
        '**Aditivo ("OU"):** some as possibilidades ao dividir o problema em casos disjuntos (sem sobreposição).',
        '**Ordem de preenchimento:** preencha sempre a posição **mais restrita** primeiro.',
        '**Zero à esquerda:** números de *k* algarismos não começam por 0; códigos e senhas, em regra, podem começar por 0.',
        '**Pares distintos com 0:** separe obrigatoriamente em *(termina em 0)* **+** *(termina em par ≠ 0)*.',
      ],
      mindMapMarkdown: `- Princípio Fundamental da Contagem
  - Dois Pilares
    - Multiplicativo ("E" → etapas sucessivas → ×)
    - Aditivo ("OU" → casos disjuntos → +)
  - Senhas, Códigos e Placas
    - Com repetição: mantém o total de opções
    - Sem repetição (distintos): reduz 1 opção a cada etapa
    - Zero geralmente permitido no início de códigos
  - Formação de Números
    - Proibido 0 na 1ª casa
    - Ímpares distintos com 0: conta direta (começa na unidade)
    - Pares distintos com 0: separar em 2 casos
      - Caso 1: termina em 0
      - Caso 2: termina em par ≠ 0 (lembrar que o 0 volta nas casas internas!)`,
      examTraps: [
        'Tentar contar números pares de algarismos distintos com o zero em uma conta única, gerando um valor menor que o real.',
        'Após proibir o zero na primeira casa (Caso 2), esquecer de devolvê-lo como opção válida na segunda casa.',
        'Confundir "distintos" (sem repetição) com repetição livre ao ler rapidamente o enunciado de senhas e placas.',
        'Proibir o zero no início de códigos ou senhas quando o enunciado não trouxe essa restrição — ou permitir o zero no início de um número inteiro de 4 algarismos.',
      ],
      checklist: [
        {
          id: 'rlm-10-c1',
          label: 'Distingo quando multiplicar ("E") e quando somar ("OU") em problemas de contagem.',
        },
        {
          id: 'rlm-10-c2',
          label: 'Sempre começo o preenchimento dos tracinhos pela posição mais restrita.',
        },
        {
          id: 'rlm-10-c3',
          label: 'Sei calcular números ímpares distintos contendo 0 em uma única multiplicação.',
        },
        {
          id: 'rlm-10-c4',
          label: 'Separo corretamente "termina em 0" e "termina em par ≠ 0" para pares distintos com o zero.',
        },
      ],
      flashcards: [
        {
          id: 'rlm-10-f1',
          front: 'Quando devo usar o princípio aditivo (+) em vez do multiplicativo (×)?',
          back: 'Quando o problema é dividido em casos alternativos e mutuamente exclusivos ("OU"): um caso impede a ocorrência simultânea do outro.',
        },
        {
          id: 'rlm-10-f2',
          front: 'Por que devemos separar dois casos ao contar números PARES de algarismos distintos quando o 0 está disponível?',
          back: 'Porque, se o 0 ficar na unidade, ele não reduz as opções da 1ª casa; se outro par ficar na unidade, a 1ª casa perde 2 opções (o 0 e esse par).',
        },
        {
          id: 'rlm-10-f3',
          front: 'Qual a diferença entre "código de 4 algarismos" e "número inteiro de 4 algarismos" quanto ao dígito 0?',
          back: 'No código, 0123 é válido (o 0 pode abrir). No número inteiro de 4 algarismos, 0123 = 123 (só 3 algarismos), logo a 1ª casa não pode ser 0.',
        },
        {
          id: 'rlm-10-f4',
          front: 'Quantos números ímpares de 3 algarismos distintos existem usando {0, 1, 2, 3}?',
          back: '8 números. Unidade: 2 opções ({1,3}); centena: 2 opções (exclui 0 e a unidade); dezena: 2 opções (0 volta). Total: 2 × 2 × 2 = 8.',
        },
      ],
    },
    questions: [
      {
        id: 'rlm-10-q1',
        difficulty: 'easy',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'A AGETIC da UFMS cria códigos patrimoniais para equipamentos de rede formados por 2 letras distintas escolhidas entre as 5 vogais {A, E, I, O, U}, seguidas por 3 algarismos escolhidos entre {0, 1, 2, 3, 4, 5, 6, 7, 8, 9}, sendo permitida a repetição de algarismos (inclusive podendo iniciar a parte numérica por zero). Quantos códigos distintos podem ser gerados?',
        options: [
          {
            key: 'A',
            text: '20.000',
            explanation:
              'Correta! Pelo princípio multiplicativo: 1ª letra (5 opções) × 2ª letra distinta (4 opções) × 1º algarismo (10 opções) × 2º algarismo (10 opções) × 3º algarismo (10 opções) = 5 × 4 × 10 × 10 × 10 = 20 × 1.000 = 20.000.',
          },
          {
            key: 'B',
            text: '25.000',
            explanation:
              'Incorreta. Esse resultado (5 × 5 × 10³ = 25.000) permite repetir vogais, contrariando a exigência de "2 letras distintas".',
          },
          {
            key: 'C',
            text: '14.400',
            explanation:
              'Incorreta. Esse resultado (5 × 4 × 10 × 9 × 8 = 14.400) impede a repetição de algarismos, mas o enunciado permite repeti-los.',
          },
          {
            key: 'D',
            text: '18.000',
            explanation:
              'Incorreta. Esse resultado (5 × 4 × 9 × 10 × 10 = 18.000) exclui o zero do 1º algarismo, embora o enunciado autorize expressamente iniciar a parte numérica por zero.',
          },
          {
            key: 'E',
            text: '1.020',
            explanation:
              'Incorreta. Somou indevidamente a parte das letras com a parte numérica (5 × 4 + 10³ = 20 + 1.000 = 1.020); como o código exige letras E algarismos, deve-se multiplicar.',
          },
        ],
        correct_option: 'A',
        general_commentary:
          'Leia separadamente a regra de repetição para cada bloco do código: é muito comum a banca exigir letras distintas e algarismos com repetição (ou vice-versa).',
        legal_or_normative_ref: 'Edital UFMS 2026 — Raciocínio Lógico (Princípio Multiplicativo)',
        tags: ['PFC', 'códigos', 'princípio multiplicativo'],
      },
      {
        id: 'rlm-10-q2',
        difficulty: 'medium',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Utilizando apenas os algarismos do conjunto {0, 1, 2, 3, 4, 5}, quantos números inteiros ímpares de 4 algarismos distintos podem ser formados?',
        options: [
          {
            key: 'A',
            text: '108',
            explanation:
              'Incorreta. Resulta de 4 × 3 × 3 × 3 = 108, erro cometido por quem esquece de devolver o algarismo 0 como opção válida na casa das centenas.',
          },
          {
            key: 'B',
            text: '120',
            explanation:
              'Incorreta. Resulta de 5 × 4 × 3 × 2 = 120, usando contagem incorreta de opções para a unidade ímpar e para o milhar.',
          },
          {
            key: 'C',
            text: '144',
            explanation:
              'Correta! Começamos pelas posições mais restritas: unidade (4ª casa) deve ser ímpar → {1, 3, 5} = 3 opções. Milhar (1ª casa) não pode ser 0 nem o dígito usado na unidade → 6 − 2 = 4 opções. Centena (2ª casa): o 0 agora é permitido → 6 − 2 = 4 opções. Dezena (3ª casa) → 6 − 3 = 3 opções. Total = 4 × 4 × 3 × 3 = 16 × 9 = 144.',
          },
          {
            key: 'D',
            text: '156',
            explanation:
              'Incorreta. 156 é a quantidade de números PARES de 4 algarismos distintos (60 terminados em 0 + 96 terminados em 2 ou 4). Note que 144 + 156 = 300 (total geral).',
          },
          {
            key: 'E',
            text: '180',
            explanation:
              'Incorreta. Resulta de 5 × 4 × 3 × 3 = 180, pois não proibiu o zero na casa dos milhares (1ª posição).',
          },
        ],
        correct_option: 'C',
        general_commentary:
          'Para números ímpares distintos com 0 no conjunto, basta preencher Unidade → 1ª casa → demais casas, sempre devolvendo o zero após a 1ª casa.',
        legal_or_normative_ref: 'Edital UFMS 2026 — Raciocínio Lógico (Contagem com Restrições)',
        tags: ['PFC', 'números ímpares', 'algarismos distintos', 'zero'],
      },
      {
        id: 'rlm-10-q3',
        difficulty: 'hard',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Utilizando apenas os algarismos do conjunto {0, 1, 2, 3, 4, 5, 6}, quantos números inteiros pares de 4 algarismos distintos podem ser formados?',
        options: [
          {
            key: 'A',
            text: '300',
            explanation:
              'Incorreta. 300 representa apenas o Caso 2 (números terminados em 2, 4 ou 6: 5 × 5 × 4 × 3 = 300) — faltou somar os 120 números terminados em 0. (300 também é o total de ímpares.)',
          },
          {
            key: 'B',
            text: '360',
            explanation:
              'Incorreta. Quem calcula 120 + (5 × 4 × 4 × 3) = 120 + 240 = 360 esqueceu de reincluir o zero como opção válida na casa das centenas no Caso 2.',
          },
          {
            key: 'C',
            text: '400',
            explanation:
              'Incorreta. Armadilha clássica de não separar os casos e fazer 5 × 5 × 4 × 4 = 400 (subestimando as opções do milhar quando a unidade é 0).',
          },
          {
            key: 'D',
            text: '420',
            explanation:
              'Correta! Como o 0 é par e não pode abrir o número, dividimos em dois casos disjuntos: Caso 1 (termina em 0): unidade = 1; milhar = 6; centena = 5; dezena = 4 → 6 × 5 × 4 × 1 = 120. Caso 2 (termina em 2, 4 ou 6): unidade = 3; milhar = 5 (exclui 0 e a unidade); centena = 5 (0 volta!); dezena = 4 → 5 × 5 × 4 × 3 = 300. Total = 120 + 300 = 420. Conferência pelo total geral: (6 × 6 × 5 × 4) − ímpares = 720 − 300 = 420.',
          },
          {
            key: 'E',
            text: '480',
            explanation:
              'Incorreta. Resulta de 6 × 5 × 4 × 4 = 480, permitindo indevidamente o algarismo 0 na casa dos milhares.',
          },
        ],
        correct_option: 'D',
        general_commentary:
          'Dica de conferência ultrarrápida na prova: Total de pares = Total geral − Total de ímpares. Aqui: 720 − 300 = 420, confirmando a soma 120 + 300 = 420 sem margem de erro!',
        legal_or_normative_ref: 'Edital UFMS 2026 — Raciocínio Lógico (Princípios Aditivo e Multiplicativo)',
        tags: ['PFC', 'números pares', 'separação de casos', 'zero'],
      },
    ],
  },

  'rlm-11': {
    itemId: 'rlm-11',
    readingTimeMinutes: 13,
    keywords: [
      'análise combinatória',
      'arranjo',
      'permutação',
      'combinação',
      'anagramas',
      'permutação circular',
      'método complementar',
      'elementos juntos',
    ],
    theoryMarkdown: `# Análise Combinatória: Arranjos, Permutações e Combinações

Para escolher o modelo correto em 5 segundos, faça **duas perguntas** ao problema:
1. **A ordem dos elementos altera o resultado?** (Troque dois elementos de lugar mentalmente: mudou o agrupamento?)
2. **Usamos TODOS os *n* elementos disponíveis ou apenas *p* deles (*p* < *n*)?**

## 1. Quadro Comparativo das Fórmulas

| Modelo | Ordem importa? | Usa todos? | Fórmula | Exemplo clássico |
| --- | :---: | :---: | --- | --- |
| **Permutação simples** | **Sim** | Sim | P(*n*) = *n*! | Fila com 5 pessoas: 5! = **120** |
| **Permutação c/ repetição** | **Sim** | Sim | P*ₙ*^(a,b,...) = *n*! ÷ (*a*! × *b*! × ...) | Anagramas de **BANANA** (A=3, N=2): 6! ÷ (3!×2!) = **60** |
| **Permutação circular** | **Sim** | Sim | PC(*n*) = (*n* − 1)! | 5 pessoas em mesa redonda: (5−1)! = **24** |
| **Arranjo simples** | **Sim** | Não (*p* < *n*) | A(*n*, *p*) = *n*! ÷ (*n* − *p*)! | Pódio (1º e 2º) entre 5: 5×4 = **20** |
| **Combinação simples** | **Não** | Não (*p* < *n*) | C(*n*, *p*) = *n*! ÷ [*p*! × (*n* − *p*)!] | Comissão de 2 entre 5: (5×4)÷2 = **10** |

**Propriedade útil:** combinações complementares são iguais → **C(*n*, *p*) = C(*n*, *n* − *p*)**. Ex.: C(10, 8) = C(10, 2) = (10 × 9) ÷ 2 = **45**.

## 2. Estratégia de "Colar / Amarrar" (Elementos Juntos)

Quando o enunciado exige que certos elementos fiquem **sempre juntos**:
1. **Amarre-os em um único bloco** e conte esse bloco como **1 elemento** na permutação externa.
2. **Multiplique pela permutação interna** dos elementos dentro do bloco (dividindo pelos fatoriais de letras repetidas, se houver!).

*Exemplo:* 4 pessoas (A, B, C, D) em fila com A e B juntos → blocos \`[AB], C, D\` → 3! × 2! = 6 × 2 = **12**.

## 3. Método Complementar (Total − Proibidos)

Expressões como **"pelo menos um"**, **"ao menos um"** ou **"nunca juntos"** costumam ficar muito mais curtas pelo complemento:

**Válidos = Total irrestrito − Casos proibidos**

No exemplo acima, A e B **nunca juntos** = 4! − 12 = 24 − 12 = **12**.

> **Atenção de Prova (FAPEC):** Para formar equipes com "pelo menos 1 de cada grupo", **NUNCA** faça "escolho 1 de A × escolho 1 de B × escolho os restantes entre todos", pois isso gera **dupla contagem**! Use **Total − Proibidos** ou some os casos disjuntos.`,
    review: {
      summaryBullets: [
        '**Ordem importa → Arranjo/Permutação:** cargos distintos, pódios, senhas, filas e anagramas.',
        '**Ordem NÃO importa → Combinação:** comissões sem cargos, equipes, apertos de mão, subconjuntos e jogos de loteria.',
        '**Anagramas com repetição:** divida *n*! pelo fatorial da quantidade de cada letra repetida.',
        '**Bloco amarrado:** permute fora (contando o bloco como 1) **×** permute dentro (descontando repetições internas).',
        '**Complementar ("pelo menos 1"):** calcule *Total − Proibidos* e fuja da armadilha da dupla contagem.',
      ],
      mindMapMarkdown: `- Análise Combinatória
  - Ordem IMPORTA
    - Todos os elementos
      - Simples: P(*n*) = *n*!
      - Com repetição: *n*! ÷ (*a*! × *b*! × ...)
      - Circular: PC(*n*) = (*n* − 1)!
    - Parte dos elementos (*p* < *n*)
      - Arranjo: A(*n*, *p*) = *n*! ÷ (*n* − *p*)!
  - Ordem NÃO importa
    - Combinação: C(*n*, *p*) = *n*! ÷ [*p*! × (*n* − *p*)!]
    - Simetria: C(*n*, *p*) = C(*n*, *n* − *p*)
  - Técnicas Especiais
    - Juntos → colar bloco (P externa × P interna)
    - Separados / Pelo menos 1 → Total − Proibidos`,
      examTraps: [
        'Usar Arranjo quando o problema pede uma comissão ou equipe sem hierarquia (e esquecer de dividir por p!).',
        'Ao "amarrar" elementos juntos, esquecer de multiplicar pela permutação interna do bloco — ou esquecer de descontar letras repetidas dentro do bloco.',
        'Em "pelo menos 1 de cada grupo", escolher 1 obrigatório de cada grupo e completar com C(restantes, k), multiplicando e gerando contagem duplicada.',
        'Confundir permutação circular PC(n) = (n − 1)! com permutação linear P(n) = n!.',
      ],
      checklist: [
        {
          id: 'rlm-11-c1',
          label: 'Sei decidir instantaneamente entre Arranjo e Combinação testando a troca de ordem.',
        },
        {
          id: 'rlm-11-c2',
          label: 'Calculo anagramas com letras repetidas sem esquecer nenhum fatorial no denominador.',
        },
        {
          id: 'rlm-11-c3',
          label: 'Aplico a técnica do bloco amarrado com permutação externa e interna (inclusive com repetição).',
        },
        {
          id: 'rlm-11-c4',
          label: 'Resolvo problemas de "pelo menos um" tanto pelo método complementar quanto pela soma de casos disjuntos.',
        },
      ],
      flashcards: [
        {
          id: 'rlm-11-f1',
          front: 'Qual o teste prático para diferenciar Arranjo de Combinação?',
          back: 'Inverta dois elementos escolhidos: se gerar um novo agrupamento (ex.: presidente/vice), é Arranjo; se for o mesmo grupo (ex.: comissão), é Combinação.',
        },
        {
          id: 'rlm-11-f2',
          front: 'Por que a permutação circular de n elementos é (n − 1)! e não n!?',
          back: 'Porque em um círculo sem cadeiras numeradas, girar todos os elementos gera a mesma disposição relativa; dividimos n! pelas n rotações equivalentes → n! ÷ n = (n − 1)!.',
        },
        {
          id: 'rlm-11-f3',
          front: 'Quantos anagramas possui a palavra DADOS?',
          back: '60 anagramas. São 5 letras com repetição do D (2 vezes): 5! ÷ 2! = 120 ÷ 2 = 60.',
        },
        {
          id: 'rlm-11-f4',
          front: 'Qual é o valor de C(6, 4) usando a propriedade das combinações complementares?',
          back: 'C(6, 4) = C(6, 2) = (6 × 5) ÷ 2 = 15.',
        },
      ],
    },
    questions: [
      {
        id: 'rlm-11-q1',
        difficulty: 'easy',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Em uma divisão da AGETIC/UFMS composta por 7 analistas de TI, pretende-se, inicialmente, formar uma comissão de 3 analistas (sem hierarquia ou distinção de cargos) para emitir parecer técnico. Em um segundo momento, dentre os mesmos 7 analistas, serão escolhidos 1 coordenador e 1 vice-coordenador (cargos distintos). Os números de maneiras distintas de formar a comissão e de escolher a dupla de coordenação são, respectivamente:',
        options: [
          {
            key: 'A',
            text: '210 e 21.',
            explanation:
              'Incorreta. Inverteu os conceitos: aplicou Arranjo A(7,3) = 210 na comissão (onde a ordem não importa) e Combinação C(7,2) = 21 na coordenação (onde os cargos diferenciam a ordem).',
          },
          {
            key: 'B',
            text: '210 e 42.',
            explanation:
              'Incorreta. Aplicou Arranjo em ambas as situações, desconsiderando que a comissão não possui cargos distintos.',
          },
          {
            key: 'C',
            text: '35 e 21.',
            explanation:
              'Incorreta. Aplicou Combinação em ambas as situações, ignorando que {Ana coordenadora, Beto vice} ≠ {Beto coordenador, Ana vice}.',
          },
          {
            key: 'D',
            text: '21 e 14.',
            explanation:
              'Incorreta. Multiplicou diretamente 7 × 3 = 21 e 7 × 2 = 14, erro incompatível com a formação de agrupamentos.',
          },
          {
            key: 'E',
            text: '35 e 42.',
            explanation:
              'Correta! Na comissão (sem hierarquia, ordem NÃO importa), usamos Combinação: C(7,3) = 7! ÷ (3! × 4!) = (7 × 6 × 5) ÷ 6 = 35. Na dupla coordenador/vice (cargos distintos, ordem IMPORTA), usamos Arranjo: A(7,2) = 7! ÷ 5! = 7 × 6 = 42.',
          },
        ],
        correct_option: 'E',
        general_commentary:
          'Palavras-chave de Combinação: "comissão", "equipe", "grupo", "dupla sem distinção". Palavras-chave de Arranjo: "cargos distintos", "coordenador e vice", "1º, 2º e 3º lugares".',
        legal_or_normative_ref: 'Edital UFMS 2026 — Raciocínio Lógico (Arranjo e Combinação)',
        tags: ['combinação', 'arranjo', 'comissão'],
      },
      {
        id: 'rlm-11-q2',
        difficulty: 'medium',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Quantos anagramas da palavra PROJETO podem ser formados de modo que todas as suas vogais permaneçam sempre juntas (em qualquer ordem entre si)?',
        options: [
          {
            key: 'A',
            text: '120',
            explanation:
              'Incorreta. Calculou apenas a permutação externa dos 5 blocos (5! = 120), esquecendo de permutar internamente as vogais O, O e E.',
          },
          {
            key: 'B',
            text: '360',
            explanation:
              'Correta! A palavra PROJETO tem 7 letras: 4 consoantes distintas (P, R, J, T) e 3 vogais com repetição (O, O, E). Amarrando as vogais em um bloco [OOE], permutamos 5 elementos distintos ([OOE], P, R, J, T) de 5! = 120 modos. Internamente, as vogais O, O, E permutam de 3! ÷ 2! = 6 ÷ 2 = 3 modos (OOE, OEO, EOO). Total = 120 × 3 = 360.',
          },
          {
            key: 'C',
            text: '720',
            explanation:
              'Incorreta. Fez 5! × 3! = 120 × 6 = 720, esquecendo de dividir por 2! pela repetição da letra O dentro do bloco das vogais.',
          },
          {
            key: 'D',
            text: '2.520',
            explanation:
              'Incorreta. 7! ÷ 2! = 5.040 ÷ 2 = 2.520 é o total de anagramas de PROJETO sem a restrição de manter as vogais juntas.',
          },
          {
            key: 'E',
            text: '144',
            explanation:
              'Incorreta. Calculou 4! × 3! = 24 × 6 = 144, deixando de incluir o bloco de vogais na permutação externa e ainda ignorando a repetição do O.',
          },
        ],
        correct_option: 'B',
        general_commentary:
          'Ao amarrar letras em anagramas, verifique SEMPRE duas coisas: (1) o bloco entra na contagem externa (+1 elemento) e (2) se há letras repetidas dentro do bloco.',
        legal_or_normative_ref: 'Edital UFMS 2026 — Raciocínio Lógico (Permutação com Repetição)',
        tags: ['anagramas', 'permutação com repetição', 'elementos juntos'],
      },
      {
        id: 'rlm-11-q3',
        difficulty: 'hard',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Para conduzir um novo projeto de software na UFMS, será formada uma equipe com 4 profissionais escolhidos dentre 6 desenvolvedores e 4 analistas de qualidade (QA). De quantas maneiras distintas essa equipe pode ser composta de modo a conter pelo menos 1 desenvolvedor e pelo menos 1 analista de QA?',
        options: [
          {
            key: 'A',
            text: '194',
            explanation:
              'Correta! Pelo método complementar: Total irrestrito = C(10,4) = (10 × 9 × 8 × 7) ÷ 24 = 210. Casos proibidos: só desenvolvedores = C(6,4) = C(6,2) = 15; só analistas de QA = C(4,4) = 1. Logo, 210 − 15 − 1 = 194. Conferência direta: (3 dev, 1 QA) = C(6,3)×C(4,1) = 20×4 = 80; (2 dev, 2 QA) = C(6,2)×C(4,2) = 15×6 = 90; (1 dev, 3 QA) = C(6,1)×C(4,3) = 6×4 = 24 → 80 + 90 + 24 = 194.',
          },
          {
            key: 'B',
            text: '195',
            explanation:
              'Incorreta. Subtraiu apenas as 15 equipes formadas só por desenvolvedores (210 − 15 = 195), esquecendo de excluir a equipe formada só pelos 4 analistas de QA: C(4,4) = 1.',
          },
          {
            key: 'C',
            text: '209',
            explanation:
              'Incorreta. Subtraiu apenas a equipe exclusiva de QA (210 − 1 = 209), esquecendo de excluir as 15 equipes exclusivas de desenvolvedores.',
          },
          {
            key: 'D',
            text: '210',
            explanation:
              'Incorreta. 210 = C(10,4) é o total de equipes sem nenhuma restrição de composição.',
          },
          {
            key: 'E',
            text: '672',
            explanation:
              'Incorreta. Pegadinha famosíssima da dupla contagem: 6 × 4 × C(8,2) = 24 × 28 = 672. Perceba o absurdo lógico: o valor ultrapassa até o total irrestrito de 210 equipes!',
          },
        ],
        correct_option: 'A',
        general_commentary:
          'Quando o resultado de uma contagem com restrição ultrapassar o total sem restrição (como 672 > 210), acione o alerta vermelho: você certamente cometeu dupla contagem!',
        legal_or_normative_ref: 'Edital UFMS 2026 — Raciocínio Lógico (Combinação e Método Complementar)',
        tags: ['combinação', 'método complementar', 'pelo menos um'],
      },
    ],
  },

  'rlm-12': {
    itemId: 'rlm-12',
    readingTimeMinutes: 13,
    keywords: [
      'probabilidade',
      'espaço amostral',
      'evento complementar',
      'união de eventos',
      'eventos independentes',
      'mutuamente exclusivos',
      'probabilidade condicional',
      'sem reposição',
    ],
    theoryMarkdown: `# Probabilidade

Em um **espaço amostral equiprovável** Ω (todos os resultados têm a mesma chance), a probabilidade de um evento *A* ocorrer é:

**P(*A*) = *n*(*A*) ÷ *n*(Ω)**, sempre com **0 ≤ P(*A*) ≤ 1** (ou 0% a 100%).

*Exemplo:* ao lançar 2 dados comuns, *n*(Ω) = 6 × 6 = 36. A soma 7 ocorre em 6 pares — (1,6), (2,5), (3,4), (4,3), (5,2), (6,1) — logo P = 6/36 = **1/6**.

## 1. Principais Regras de Probabilidade

| Regra | Fórmula | Quando usar |
| --- | --- | --- |
| **Complementar** | P(*A*ᶜ) = 1 − P(*A*) | Expressões **"pelo menos um"**, **"ao menos um"** |
| **União ("OU")** | P(*A* ∪ *B*) = P(*A*) + P(*B*) − P(*A* ∩ *B*) | Ocorre *A*, ou *B*, ou ambos |
| **Mutuamente exclusivos** | *A* ∩ *B* = ∅ ⇒ P(*A* ∪ *B*) = P(*A*) + P(*B*) | Não podem ocorrer simultaneamente |
| **Independentes ("E")** | P(*A* ∩ *B*) = P(*A*) × P(*B*) | Um não altera a chance do outro (ex.: **com reposição**) |
| **Condicional** | P(*A*\\|*B*) = P(*A* ∩ *B*) ÷ P(*B*) | **"Sabendo-se que *B* ocorreu"**, **"dado que *B*"** |

## 2. Evento Complementar ("Pelo Menos Um")

Ao lançar 3 moedas honestas, a probabilidade de sair **pelo menos 1 cara** é:
P = 1 − P(nenhuma cara) = 1 − P(3 coroas) = 1 − (1/2)³ = 1 − 1/8 = **7/8**.

## 3. Probabilidade Condicional e Redução do Espaço Amostral

A frase *"sabendo-se que ocorreu B"* **encolhe o denominador** de Ω para *B*.
*Exemplo:* no lançamento de 1 dado, a chance de sair 2 é 1/6; porém, **sabendo-se que saiu um número par** (*B* = {2, 4, 6}), a chance passa a ser **1/3**.

Em problemas com porcentagens e duas etapas (estilo Teorema de Bayes), **suponha uma base de 100 ou 1.000 elementos** e distribua em uma tabela — o erro aritmético cai a quase zero!

## 4. Com Reposição vs Sem Reposição

- **Com reposição:** o denominador e o numerador **se mantêm** (eventos independentes).
- **Sem reposição:** o denominador **diminui em 1** a cada retirada (eventos dependentes: P(*A* ∩ *B*) = P(*A*) × P(*B*|*A*)).

> **Atenção de Prova (FAPEC):** **NUNCA confunda** eventos *mutuamente exclusivos* com *independentes*! Se P(*A*) > 0 e P(*B*) > 0 e eles são mutuamente exclusivos (P(*A* ∩ *B*) = 0), eles são **fortemente dependentes**, pois a ocorrência de um **impede** o outro (P(*A*) × P(*B*) > 0 ≠ 0).`,
    review: {
      summaryBullets: [
        '**Definição clássica:** P(*A*) = *n*(*A*) ÷ *n*(Ω), sempre entre 0 e 1 (jamais negativa ou maior que 100%).',
        '**Complementar:** "pelo menos um" = **1 − P(nenhum)** — economiza casos e evita esquecimentos.',
        '**União ("OU"):** subtraia a interseção P(*A* ∩ *B*) para não contá-la duas vezes.',
        '**Mutuamente exclusivos ≠ independentes:** exclusivos têm interseção 0; independentes têm P(*A* ∩ *B*) = P(*A*) × P(*B*).',
        '**Condicional P(*A*|*B*):** a condição conhecida (*B*) vai **sempre no denominador**; use base 100 em problemas com percentuais.',
      ],
      mindMapMarkdown: `- Probabilidade
  - Base
    - P(*A*) = *n*(*A*) ÷ *n*(Ω)
    - 0 ≤ P(*A*) ≤ 1
    - Complementar: P(*A*ᶜ) = 1 − P(*A*)
  - Operações
    - União ("OU"): P(*A*) + P(*B*) − P(*A* ∩ *B*)
    - Interseção ("E"): P(*A*) × P(*B*|*A*)
  - Classificação de Eventos
    - Mutuamente exclusivos: *A* ∩ *B* = ∅
    - Independentes: P(*A* ∩ *B*) = P(*A*) × P(*B*)
  - Condicional e Sorteios
    - P(*A*|*B*) = P(*A* ∩ *B*) ÷ P(*B*)
    - Com reposição → denominador fixo
    - Sem reposição → denominador reduz a cada retirada`,
      examTraps: [
        'Somar P(A) + P(B) esquecendo de subtrair P(A ∩ B) quando os eventos podem ocorrer ao mesmo tempo.',
        'Afirmar em questão teórica que "dois eventos mutuamente exclusivos de probabilidade positiva são independentes" (falso!).',
        'No sorteio sem reposição, esquecer de considerar as diferentes ordens possíveis (ex.: F,C e C,F) ao calcular pelo método direto.',
        'Inverter P(A|B) com P(B|A) na probabilidade condicional ou deixar de dividir por P(B), respondendo apenas P(A ∩ B).',
      ],
      checklist: [
        {
          id: 'rlm-12-c1',
          label: 'Uso P(A ∪ B) = P(A) + P(B) − P(A ∩ B) e sei diferenciá-la de "exatamente um".',
        },
        {
          id: 'rlm-12-c2',
          label: 'Sei explicar a diferença entre eventos mutuamente exclusivos e eventos independentes.',
        },
        {
          id: 'rlm-12-c3',
          label: 'Aplico P(pelo menos 1) = 1 − P(nenhum) em sorteios com e sem reposição.',
        },
        {
          id: 'rlm-12-c4',
          label: 'Calculo probabilidade condicional e Bayes usando redução do espaço amostral (base 100).',
        },
      ],
      flashcards: [
        {
          id: 'rlm-12-f1',
          front: 'Dois eventos A e B com P(A) = 0,3 e P(B) = 0,4 são mutuamente exclusivos. Eles são independentes?',
          back: 'Não! Se são mutuamente exclusivos, P(A ∩ B) = 0. Para serem independentes, seria preciso P(A ∩ B) = 0,3 × 0,4 = 0,12 ≠ 0.',
        },
        {
          id: 'rlm-12-f2',
          front: 'Qual o atalho mais seguro para calcular P("pelo menos um sucesso")?',
          back: 'Usar o evento complementar: 1 − P("nenhum sucesso").',
        },
        {
          id: 'rlm-12-f3',
          front: 'Na probabilidade condicional P(A|B), qual evento vai no denominador?',
          back: 'O evento B — isto é, a informação que já SABEMOS ter ocorrido ("dado que B", "sabendo-se que B").',
        },
        {
          id: 'rlm-12-f4',
          front: 'Em uma urna com 4 bolas azuis e 6 brancas, qual a diferença de retirar 2 azuis COM vs SEM reposição?',
          back: 'Com reposição: (4/10) × (4/10) = 16/100 = 4/25. Sem reposição: (4/10) × (3/9) = 12/90 = 2/15.',
        },
      ],
    },
    questions: [
      {
        id: 'rlm-12-q1',
        difficulty: 'easy',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Em uma pesquisa com 100 servidores da UFMS participantes de uma capacitação em gestão de projetos, verificou-se que 55 utilizam a ferramenta Jira, 40 utilizam a ferramenta Trello e 15 utilizam ambas as ferramentas. Sorteando-se ao acaso um desses servidores, qual é a probabilidade de ele utilizar pelo menos uma dessas duas ferramentas?',
        options: [
          {
            key: 'A',
            text: '20%',
            explanation:
              'Incorreta. 20% é o evento complementar: a probabilidade de o servidor NÃO utilizar nenhuma das duas ferramentas (100% − 80% = 20%).',
          },
          {
            key: 'B',
            text: '65%',
            explanation:
              'Incorreta. 65% corresponde a utilizar EXATAMENTE uma ferramenta (40 só Jira + 25 só Trello = 65), erro de quem subtrai a interseção duas vezes (55 + 40 − 30).',
          },
          {
            key: 'C',
            text: '73%',
            explanation:
              'Incorreta. Esse valor (0,55 + 0,40 − 0,55 × 0,40 = 0,73) pressupõe indevidamente independência entre os eventos, mas o enunciado informou P(J ∩ T) = 0,15 (≠ 0,22).',
          },
          {
            key: 'D',
            text: '80%',
            explanation:
              'Correta! Pela regra da união: P(J ∪ T) = P(J) + P(T) − P(J ∩ T) = 55% + 40% − 15% = 80%. Pelo diagrama de Venn: 40 (só Jira) + 15 (ambos) + 25 (só Trello) = 80 de 100 servidores.',
          },
          {
            key: 'E',
            text: '95%',
            explanation:
              'Incorreta. Somou 55% + 40% = 95% sem descontar os 15% da interseção (contou duas vezes quem usa ambas as ferramentas).',
          },
        ],
        correct_option: 'D',
        general_commentary:
          'Sempre cheque se há interseção antes de somar probabilidades! No diagrama de Venn, preencha primeiro a interseção central (15) e depois subtraia para achar as partes exclusivas.',
        legal_or_normative_ref: 'Edital UFMS 2026 — Raciocínio Lógico (União de Eventos)',
        tags: ['probabilidade', 'união', 'diagrama de Venn'],
      },
      {
        id: 'rlm-12-q2',
        difficulty: 'medium',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Em um lote de 10 servidores virtuais recém-provisionados na nuvem da UFMS, sabe-se que 3 apresentam falha de configuração e 7 estão configurados corretamente. Um analista seleciona 2 servidores ao acaso, sem reposição, para auditoria. Qual é a probabilidade de que pelo menos 1 dos servidores selecionados apresente falha de configuração?',
        options: [
          {
            key: 'A',
            text: '1/15',
            explanation:
              'Incorreta. (3/10) × (2/9) = 6/90 = 1/15 é a probabilidade de AMBOS apresentarem falha, e não de pelo menos 1.',
          },
          {
            key: 'B',
            text: '7/15',
            explanation:
              'Incorreta. (7/10) × (6/9) = 42/90 = 7/15 é a probabilidade de NENHUM apresentar falha (faltou fazer 1 − 7/15). Curiosamente, 7/15 também equivale a exatamente 1 falha (21/90 + 21/90).',
          },
          {
            key: 'C',
            text: '8/15',
            explanation:
              'Correta! Pelo evento complementar: P(pelo menos 1 falha) = 1 − P(ambos corretos). Sem reposição: P(ambos corretos) = (7/10) × (6/9) = 42/90 = 7/15. Logo, P = 1 − 7/15 = 8/15. Conferência por combinações: [C(10,2) − C(7,2)] ÷ C(10,2) = (45 − 21) ÷ 45 = 24/45 = 8/15.',
          },
          {
            key: 'D',
            text: '3/5',
            explanation:
              'Incorreta. Resulta de somar indevidamente 3/10 + 3/10 = 6/10 = 3/5, ignorando tanto a interseção (ambos com falha) quanto a ausência de reposição.',
          },
          {
            key: 'E',
            text: '14/15',
            explanation:
              'Incorreta. 1 − 1/15 = 14/15 é o complementar de "ambos falhos", ou seja, a probabilidade de pelo menos 1 estar configurado CORRETAMENTE.',
          },
        ],
        correct_option: 'C',
        general_commentary:
          'Atenção máxima ao complementar correto: o oposto de "pelo menos 1 com falha" é "NENHUM com falha" (ambos corretos), e não "ambos com falha"!',
        legal_or_normative_ref: 'Edital UFMS 2026 — Raciocínio Lógico (Evento Complementar e Sorteio sem Reposição)',
        tags: ['probabilidade', 'complementar', 'sem reposição'],
      },
      {
        id: 'rlm-12-q3',
        difficulty: 'hard',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'A central de serviços de TI da UFMS atende chamados de dois sistemas acadêmicos: 60% dos chamados são do Siscad e 40% são do SIGProj. Sabe-se que 25% dos chamados do Siscad e 50% dos chamados do SIGProj são classificados como de alta prioridade. Selecionando-se um chamado ao acaso e sabendo-se que ele é de alta prioridade, qual é a probabilidade de que pertença ao SIGProj?',
        options: [
          {
            key: 'A',
            text: '1/5',
            explanation:
              'Incorreta. 0,40 × 0,50 = 0,20 = 1/5 é P(SIGProj ∩ Alta) em relação ao total geral de chamados — faltou dividir pelo espaço amostral reduzido P(Alta) = 0,35.',
          },
          {
            key: 'B',
            text: '7/20',
            explanation:
              'Incorreta. 0,15 + 0,20 = 0,35 = 7/20 é a probabilidade total P(Alta), ou seja, apenas o denominador da probabilidade condicional.',
          },
          {
            key: 'C',
            text: '2/5',
            explanation:
              'Incorreta. 40% = 2/5 é apenas P(SIGProj) sem levar em conta a informação adicional de que o chamado é de alta prioridade.',
          },
          {
            key: 'D',
            text: '3/7',
            explanation:
              'Incorreta. 15/35 = 3/7 é a probabilidade condicional de o chamado pertencer ao SISCAD (e não ao SIGProj), dado que é de alta prioridade.',
          },
          {
            key: 'E',
            text: '4/7',
            explanation:
              'Correta! Supondo uma base de 100 chamados: Siscad tem 60, dos quais 25% são de alta prioridade (15 chamados); SIGProj tem 40, dos quais 50% são de alta prioridade (20 chamados). Total de chamados de alta prioridade = 15 + 20 = 35. Entre esses 35, 20 são do SIGProj: P(SIGProj | Alta) = 20/35 = 4/7.',
          },
        ],
        correct_option: 'E',
        general_commentary:
          'Em questões de Teorema de Bayes / probabilidade condicional com percentuais, adotar 100 (ou 1.000) casos fictícios substitui a fórmula longa por uma divisão simples e à prova de erros.',
        legal_or_normative_ref: 'Edital UFMS 2026 — Raciocínio Lógico (Probabilidade Condicional / Bayes)',
        tags: ['probabilidade condicional', 'Bayes', 'espaço reduzido'],
      },
    ],
  },

  'rlm-13': {
    itemId: 'rlm-13',
    readingTimeMinutes: 12,
    keywords: [
      'razão e proporção',
      'divisão proporcional',
      'inversamente proporcional',
      'regra de três composta',
      'porcentagem',
      'fator multiplicativo',
      'variação percentual',
    ],
    theoryMarkdown: `# Razões, Proporções e Porcentagem

Este é um dos assuntos de maior retorno na prova de Raciocínio Lógico da FAPEC, pois mistura interpretação prática com cálculos diretos — e traz pegadinhas clássicas em **divisão inversa**, **regra de três composta** e **percentuais sucessivos**.

## 1. Razão, Proporção e Divisão Proporcional

- **Razão:** quociente *a* ÷ *b* (*b* ≠ 0). **Proporção:** igualdade *a*/*b* = *c*/*d* ⇔ *a* × *d* = *b* × *c*.
- **Divisão diretamente proporcional** a (*a*, *b*, *c*): as partes são *a·k*, *b·k*, *c·k*, onde *k* = Total ÷ (*a* + *b* + *c*).
- **Divisão inversamente proporcional** a (*a*, *b*, *c*): equivale à divisão **diretamente proporcional aos inversos** (1/*a*, 1/*b*, 1/*c*)! Tire o MMC dos denominadores para trabalhar só com inteiros.
  - **Cuidado:** inverter a ordem de (2, 3, 4) para (4, 3, 2) é **ERRADO**! O correto é (1/2, 1/3, 1/4) = (6/12, 4/12, 3/12) → proporcional a **(6, 4, 3)**.

## 2. Regra de Três Composta

Compare **cada grandeza individualmente** com a grandeza da incógnita *x*:
- **Diretamente proporcional (DP):** se dobrar uma, a outra dobra → **mantém** a fração.
- **Inversamente proporcional (IP):** se dobrar uma, a outra cai pela metade → **inverte** a fração (ex.: nº de servidores, horas/dia e produtividade em relação ao nº de dias).

## 3. Fator Multiplicativo, Variações Sucessivas e Retorno

**NUNCA some ou subtraia percentuais sucessivos diretamente!** Multiplique os **fatores**:
- **Aumento de *i*:** multiplique por **(1 + *i*)**. Ex.: +20% → × 1,20.
- **Desconto de *d*:** multiplique por **(1 − *d*)**. Ex.: −20% → × 0,80.
- **Variação percentual:** Δ% = [(*V*_final − *V*_inicial) ÷ ***V*_inicial**] × 100%.

| Operação inicial | Fator | Operação para voltar ao valor original | Conferência |
| --- | :---: | --- | --- |
| Aumento de **25%** | × 1,25 | Desconto de **20%** (*0,25 ÷ 1,25*) | 1,25 × 0,80 = 1,00 |
| Aumento de **100%** | × 2,00 | Desconto de **50%** (*1,00 ÷ 2,00*) | 2,00 × 0,50 = 1,00 |
| Desconto de **20%** | × 0,80 | Aumento de **25%** (*0,20 ÷ 0,80*) | 0,80 × 1,25 = 1,00 |
| Desconto de **50%** | × 0,50 | Aumento de **100%** (*0,50 ÷ 0,50*) | 0,50 × 2,00 = 1,00 |

- Dois aumentos de 10%: 1,10 × 1,10 = 1,21 → **+21%** (não +20%).
- Dois descontos de 10%: 0,90 × 0,90 = 0,81 → **−19%** (não −20%).
- Aumento de 20% seguido de desconto de 20%: 1,20 × 0,80 = 0,96 → **−4%** (não 0%!).

> **Atenção de Prova (FAPEC):** A variação percentual divide **sempre pelo valor INICIAL** (de 80 para 100 = +25%; de 100 para 80 = −20%). E quando a **produtividade** sobe 25% (× 1,25), o **tempo** não cai 25% — ele é dividido por 1,25, caindo **20%**!`,
    review: {
      summaryBullets: [
        '**Divisão inversa:** nunca apenas troque a ordem dos números; tome os **inversos** (1/*a*, 1/*b*, 1/*c*) e iguale denominadores pelo MMC.',
        '**Regra de três composta:** compare cada grandeza com a coluna do *x*; mantenha DP e inverta IP.',
        '**Fator multiplicativo:** aumento de *i* = × (1 + *i*); desconto de *d* = × (1 − *d*). Multiplique os fatores sucessivos!',
        '**Retorno ao original:** após +*i*, desconto = *i* ÷ (1 + *i*); após −*d*, aumento = *d* ÷ (1 − *d*).',
        '**Variação percentual:** sempre (*V*_final − *V*_inicial) ÷ *V*_inicial × 100%.',
      ],
      mindMapMarkdown: `- Razões, Proporções e Porcentagem
  - Divisão Proporcional
    - Direta: partes = *a·k*, *b·k*, *c·k*
    - Inversa: direta a 1/*a*, 1/*b*, 1/*c* (usar MMC!)
  - Regra de Três
    - Simples (2 grandezas)
    - Composta (≥ 3 grandezas)
      - DP → mantém razão
      - IP → inverte razão (trabalhadores, h/dia, eficiência × tempo)
  - Porcentagem
    - Fatores: (1 + *i*) e (1 − *d*)
    - Variações sucessivas: produto dos fatores (ordem comutativa!)
    - Retorno ao original: *i*÷(1+*i*) ou *d*÷(1−*d*)
    - Δ% = (*V*_f − *V*_i) ÷ *V*_i × 100%`,
      examTraps: [
        'Somar ou subtrair percentuais sucessivos diretamente (ex.: achar que +30% e −20% resulta em +10%, quando resulta em 1,30 × 0,80 = 1,04 → +4%).',
        'Fazer divisão inversamente proporcional a (2, 3, 4) apenas invertendo para (4, 3, 2) em vez de usar os inversos (6, 4, 3).',
        'Achar que um aumento de 25% na produtividade reduz o prazo em 25% (× 0,75), quando na verdade o prazo divide por 1,25 (reduz 20%).',
        'Dividir a diferença (V_final − V_inicial) pelo valor FINAL em vez do valor INICIAL ao calcular variação percentual.',
      ],
      checklist: [
        {
          id: 'rlm-13-c1',
          label: 'Sei executar divisão inversamente proporcional usando MMC dos inversos e conferir que valor × peso = constante.',
        },
        {
          id: 'rlm-13-c2',
          label: 'Classifico corretamente cada grandeza em DP ou IP na regra de três composta.',
        },
        {
          id: 'rlm-13-c3',
          label: 'Calculo aumentos e descontos sucessivos multiplicando fatores (1 + i) e (1 − d).',
        },
        {
          id: 'rlm-13-c4',
          label: 'Determino o percentual exato para retornar ao valor original após um aumento ou desconto.',
        },
      ],
      flashcards: [
        {
          id: 'rlm-13-f1',
          front: 'Dividir um prêmio de forma inversamente proporcional a 2, 3 e 4 equivale à divisão direta por quais inteiros?',
          back: 'Por 6, 4 e 3! Pois MMC(2, 3, 4) = 12, logo 1/2 = 6/12, 1/3 = 4/12 e 1/4 = 3/12.',
        },
        {
          id: 'rlm-13-f2',
          front: 'A ordem de um aumento de 30% e um desconto de 20% altera o preço final?',
          back: 'Não! A multiplicação é comutativa: 1,30 × 0,80 = 0,80 × 1,30 = 1,04 (aumento líquido de 4% nos dois casos).',
        },
        {
          id: 'rlm-13-f3',
          front: 'Após um desconto de 20%, qual aumento percentual faz o preço voltar exatamente ao valor original?',
          back: '25%! Pois 0,20 ÷ (1 − 0,20) = 0,20 ÷ 0,80 = 0,25 = 25% (conferência: 0,80 × 1,25 = 1,00).',
        },
        {
          id: 'rlm-13-f4',
          front: 'Se uma tarifa subiu de R$ 80,00 para R$ 100,00, qual foi o aumento percentual?',
          back: '25%! Pois Δ% = (100 − 80) ÷ 80 = 20 ÷ 80 = 0,25 = 25% (sempre divida pelo valor inicial!).',
        },
      ],
    },
    questions: [
      {
        id: 'rlm-13-q1',
        difficulty: 'easy',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Durante o planejamento de uma compra de notebooks para a UFMS, o preço unitário de referência sofreu um aumento de 30% devido à variação cambial. Posteriormente, na fase de lances do pregão, a universidade obteve um desconto de 20% sobre o preço reajustado. Em relação ao preço original, o valor final apresentou:',
        options: [
          {
            key: 'A',
            text: 'redução de 6%.',
            explanation:
              'Incorreta. Multiplicou apenas as taxas (0,30 × 0,20 = 0,06) e atribuiu sinal negativo, ignorando a parcela (+0,30 − 0,20 = +0,10).',
          },
          {
            key: 'B',
            text: 'redução de 4%.',
            explanation:
              'Incorreta. Inverteu o sinal da variação: o fator acumulado é 1,04 (maior que 1), o que representa aumento de 4%, não redução.',
          },
          {
            key: 'C',
            text: 'aumento de 4%.',
            explanation:
              'Correta! Aplicando os fatores multiplicativos: (1 + 0,30) × (1 − 0,20) = 1,30 × 0,80 = 1,04. Como 1,04 − 1 = +0,04, houve aumento líquido de 4%. (Ex.: R$ 100 → R$ 130 → R$ 104.)',
          },
          {
            key: 'D',
            text: 'aumento de 6%.',
            explanation:
              'Incorreta. 6% é apenas o produto 0,30 × 0,20 = 0,06, que deve ser subtraído da diferença 10% (30% − 20% − 6% = 4%).',
          },
          {
            key: 'E',
            text: 'aumento de 10%.',
            explanation:
              'Incorreta. Pegadinha clássica de subtrair percentuais diretamente (30% − 20% = 10%), ignorando que o desconto de 20% incide sobre o valor já aumentado (130), e não sobre o original (100).',
          },
        ],
        correct_option: 'C',
        general_commentary:
          'Quando o enunciado não informar o valor inicial, adote R$ 100,00: o resultado final já mostra a variação percentual diretamente (104 → +4%; 96 → −4%).',
        legal_or_normative_ref: 'Edital UFMS 2026 — Raciocínio Lógico (Aumentos e Descontos Sucessivos)',
        tags: ['porcentagem', 'fator multiplicativo', 'variações sucessivas'],
      },
      {
        id: 'rlm-13-q2',
        difficulty: 'medium',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'Uma verba de R$ 23.400,00 destinada à renovação tecnológica será dividida entre três laboratórios de informática da UFMS — Alfa, Beta e Gama — de forma inversamente proporcional à quantidade de computadores novos que cada laboratório já possui: 2, 3 e 4 computadores, respectivamente. Quanto receberá o laboratório Alfa?',
        options: [
          {
            key: 'A',
            text: 'R$ 10.800,00',
            explanation:
              'Correta! Dividir inversamente a (2, 3, 4) equivale a dividir diretamente por (1/2, 1/3, 1/4). Com MMC(2, 3, 4) = 12, temos (6/12, 4/12, 3/12), ou seja, partes proporcionais a 6, 4 e 3. Soma = 6 + 4 + 3 = 13. Cada parte vale 23.400 ÷ 13 = R$ 1.800,00. Logo, Alfa recebe 6 × 1.800 = R$ 10.800,00 (Beta: 4 × 1.800 = R$ 7.200,00; Gama: 3 × 1.800 = R$ 5.400,00). Conferência: 10.800 × 2 = 7.200 × 3 = 5.400 × 4 = 21.600.',
          },
          {
            key: 'B',
            text: 'R$ 10.400,00',
            explanation:
              'Incorreta. Armadilha clássica: inverteu apenas a ordem de (2, 3, 4) para (4, 3, 2), dividindo 23.400 ÷ 9 = 2.600 e fazendo 4 × 2.600 = 10.400. Note que os produtos não permanecem constantes: Alfa daria 10.400 × 2 = 20.800, enquanto Beta daria 7.800 × 3 = 23.400.',
          },
          {
            key: 'C',
            text: 'R$ 7.800,00',
            explanation:
              'Incorreta. Corresponde à divisão igualitária (23.400 ÷ 3 = 7.800), ou à cota do laboratório Beta em uma divisão diretamente proporcional.',
          },
          {
            key: 'D',
            text: 'R$ 7.200,00',
            explanation:
              'Incorreta. R$ 7.200,00 é a parcela do laboratório Beta (4 × 1.800), e não do laboratório Alfa.',
          },
          {
            key: 'E',
            text: 'R$ 5.200,00',
            explanation:
              'Incorreta. Calculou divisão DIRETAMENTE proporcional para Alfa: 2 × (23.400 ÷ 9) = 2 × 2.600 = R$ 5.200,00.',
          },
        ],
        correct_option: 'A',
        general_commentary:
          'Prova real infalível da divisão inversamente proporcional: o produto (valor recebido × grandeza original) deve ser rigorosamente IGUAL para TODOS os participantes.',
        legal_or_normative_ref: 'Edital UFMS 2026 — Raciocínio Lógico (Divisão Proporcional)',
        tags: ['divisão proporcional', 'inversamente proporcional', 'MMC'],
      },
      {
        id: 'rlm-13-q3',
        difficulty: 'hard',
        source: 'Autoral — Estilo FAPEC/UFMS',
        statement:
          'No projeto de digitalização do acervo acadêmico da UFMS, 6 servidores, trabalhando 4 horas por dia, durante 10 dias, digitalizam 1.200 processos. Com a aquisição de novos scanners que aumentam o rendimento individual em 25%, em quantos dias 8 servidores, trabalhando 5 horas por dia, digitalizarão 3.000 processos?',
        options: [
          {
            key: 'A',
            text: '6 dias.',
            explanation:
              'Incorreta. Resulta de 10 × (6/8) × (4/5) = 6 dias, desconsiderando tanto o aumento da demanda (de 1.200 para 3.000 processos) quanto o ganho de produtividade de 25%.',
          },
          {
            key: 'B',
            text: '10 dias.',
            explanation:
              'Incorreta. Supõe indevidamente que os acréscimos de equipe, jornada e produtividade compensam exatamente o salto de 1.200 para 3.000 processos.',
          },
          {
            key: 'C',
            text: '11,25 dias.',
            explanation:
              'Incorreta. Armadilha muito frequente: encontrou corretamente 15 dias sem o novo scanner, mas multiplicou por 0,75 (desconto de 25%: 15 × 0,75 = 11,25) em vez de dividir por 1,25.',
          },
          {
            key: 'D',
            text: '12 dias.',
            explanation:
              'Correta! Comparando com DIAS: servidores (IP: 8/6), horas/dia (IP: 5/4), rendimento (IP: 125/100 = 5/4) e processos (DP: 1.200/3.000 = 2/5). Logo: 10/x = (8/6) × (5/4) × (5/4) × (2/5) = (4/3) × (5/4) × (5/4) × (2/5) = 10/12 ⇒ x = 12 dias. Conferência por taxa: antes, 1.200 ÷ (6×4×10) = 5 proc/serv·h; depois, 5 × 1,25 = 6,25 proc/serv·h → 8 × 5 × 12 × 6,25 = 3.000 processos.',
          },
          {
            key: 'E',
            text: '15 dias.',
            explanation:
              'Incorreta. 15 dias seria o prazo mantendo o rendimento anterior (sem os novos scanners): 10 × (6/8) × (4/5) × (3.000/1.200) = 15. Faltou dividir por 1,25.',
          },
        ],
        correct_option: 'D',
        general_commentary:
          'Aumento de 25% no rendimento equivale a multiplicar a velocidade por 1,25 — e, portanto, DIVIDIR o tempo por 1,25 (o que reduz o prazo em 20%, pois 1 ÷ 1,25 = 0,80).',
        legal_or_normative_ref: 'Edital UFMS 2026 — Raciocínio Lógico (Regra de Três Composta e Porcentagem)',
        tags: ['regra de três composta', 'porcentagem', 'grandezas inversas'],
      },
    ],
  },
};
