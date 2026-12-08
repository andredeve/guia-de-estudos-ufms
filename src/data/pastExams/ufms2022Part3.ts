import type { PastExamPassage, PastExamQuestion } from '../../types/pastExams';

export const UFMS_2022_PART3_PASSAGES: PastExamPassage[] = [];

export const UFMS_2022_PART3_QUESTIONS: PastExamQuestion[] = [
  {
    id: 'ufms-2022-q31',
    examId: 'ufms-2022-gps',
    number: 31,
    sectionTitle: 'Raciocínio Lógico',
    mappedDiscipline: 'RLM',
    weight: 2,
    editalRelevance: 'direct',
    relatedChecklistIds: ['rlm-01', 'rlm-02'],
    statement: `Observando o valor lógico das proposições p e q, assinale a alternativa correta.

Proposição p: ∀ x (x ∈ ℕ, então (2x − 1)² é sempre ímpar).

Proposição q: ∃ n (n ∈ ℤ, 2n < 0).`,
    options: [
      {
        key: 'A',
        text: 'A proposição composta p ↔ q possui valor lógico Verdadeiro.',
        explanation:
          'Alternativa verdadeira (motivo da anulação por duplicidade com a letra C). Como p é verdadeira — pois (2x − 1)² = 4x² − 4x + 1 = 2(2x² − 2x) + 1 é ímpar para todo x ∈ ℕ, inclusive para x = 0, em que (−1)² = 1 — e q também é verdadeira (ex.: n = −1 ∈ ℤ ⇒ 2 × (−1) = −2 < 0), tem-se p ↔ q = V ↔ V = V.',
      },
      {
        key: 'B',
        text: 'A proposição composta (~q → p) ∧ ~p possui valor lógico Verdadeiro.',
        explanation:
          'Incorreta. Com p = V e q = V, temos ~p = F e ~q = F. Substituindo: (~q → p) ∧ ~p = (F → V) ∧ F = V ∧ F = F, logo o valor lógico é falso, e não verdadeiro.',
      },
      {
        key: 'C',
        text: 'A proposição composta (p → ~q) ∨ ~q possui valor lógico falso.',
        explanation:
          'Alternativa também verdadeira (causando duplicidade de gabarito com a letra A). Com p = V e q = V (~q = F): (p → ~q) ∨ ~q = (V → F) ∨ F = F ∨ F = F. Assim, afirmar que a proposição composta possui valor lógico falso é igualmente correto.',
      },
      {
        key: 'D',
        text: 'A proposição composta (~p → p) ∧ ~q possui valor lógico verdadeira.',
        explanation:
          'Incorreta. Com p = V e q = V (~p = F e ~q = F): (~p → p) ∧ ~q = (F → V) ∧ F = V ∧ F = F. (Além do erro de concordância nominal "valor lógico verdadeira" no enunciado original.)',
      },
      {
        key: 'E',
        text: 'A proposição composta (p ∨ q) → q possui valor lógico falso.',
        explanation:
          'Incorreta. Com p = V e q = V: (p ∨ q) → q = (V ∨ V) → V = V → V = V, portanto o valor lógico é verdadeiro, e não falso.',
      },
    ],
    correctOption: null,
    isAnnulled: true,
    annulmentNote:
      'Questão anulada no Gabarito Definitivo oficial (Edital nº 33 - PROGEP/UFMS, 04/04/2022).',
    commentary:
      'A proposição p é verdadeira para todo x ∈ ℕ — adotando-se ou não 0 ∈ ℕ, pois (−1)² = 1 e, em geral, (2x − 1)² = 2(2x² − 2x) + 1 é sempre ímpar — e a proposição q é verdadeira porque existe inteiro negativo (ex.: n = −1 ∈ ℤ ⇒ 2n = −2 < 0). Com p = V e q = V, tanto a alternativa A (V ↔ V = V) quanto a alternativa C ((V → F) ∨ F = F) são corretas, gerando duplicidade de gabarito (além de informalidade notacional na escrita de p com "∀ x (x ∈ N, então ...)").',
    legalOrNormativeRef: 'Lógica de Primeira Ordem (quantificadores ∀ e ∃) e Lógica Proposicional (tabelas-verdade)',
    tags: ['lógica-proposicional', 'quantificadores', 'tabela-verdade', 'questão-anulada', 'duplicidade-de-gabarito'],
  },
  {
    id: 'ufms-2022-q32',
    examId: 'ufms-2022-gps',
    number: 32,
    sectionTitle: 'Raciocínio Lógico',
    mappedDiscipline: 'RLM',
    weight: 2,
    editalRelevance: 'direct',
    relatedChecklistIds: ['rlm-10', 'rlm-11'],
    statement:
      'Para formar a comissão dos servidores da UFMS, são escolhidas 6 pessoas. É obrigatório que na formação dessa comissão, haja a presença de pelo menos duas pessoas do sexo feminino. Estão aptas a participarem do processo de escolha da comissão 11 pessoas, sendo 7 do sexo masculino e 4 do sexo feminino. Existem quantas formas diferentes (possibilidades) de escolha para se montar essa comissão?',
    options: [
      {
        key: 'A',
        text: '756 possibilidades.',
        explanation:
          'Incorreta. Esse é o erro clássico de dupla contagem: calcular C(4, 2) × C(9, 4) = 6 × 126 = 756, escolhendo 2 mulheres fixas e depois 4 pessoas quaisquer entre as 9 restantes. Isso conta repetidamente as comissões com 3 ou 4 mulheres.',
      },
      {
        key: 'B',
        text: '371 possibilidades.',
        explanation:
          'Correta! Como a ordem não importa, somam-se os casos disjuntos com "pelo menos 2 mulheres": (2F e 4M) C(4,2) × C(7,4) = 6 × 35 = 210; (3F e 3M) C(4,3) × C(7,3) = 4 × 35 = 140; (4F e 2M) C(4,4) × C(7,2) = 1 × 21 = 21. Total: 210 + 140 + 21 = 371. Pelo complementar: C(11,6) − [C(4,0)×C(7,6) + C(4,1)×C(7,5)] = 462 − (7 + 84) = 371.',
      },
      {
        key: 'C',
        text: '320 possibilidades.',
        explanation:
          'Incorreta. Não corresponde à soma correta das combinações disjuntas (210 + 140 + 21 = 371) nem ao cálculo complementar (462 − 91 = 371).',
      },
      {
        key: 'D',
        text: '120 possibilidades.',
        explanation:
          'Incorreta. Subestima o total de comissões possíveis (120 equivale a 5! ou C(10,3), desconsiderando os três cenários válidos com 2, 3 ou 4 mulheres).',
      },
      {
        key: 'E',
        text: '81 possibilidades.',
        explanation:
          'Incorreta. Valor muito inferior ao total de 371 comissões (mesmo o caso isolado com exatamente 2 mulheres já gera 210 comissões).',
      },
    ],
    correctOption: 'B',
    isAnnulled: false,
    commentary:
      'Problemas de "formação de comissão" com restrição do tipo "pelo menos k" são marca registrada da FAPEC: use combinação simples e divida em casos mutuamente exclusivos — ou calcule o complementar (total menos os casos proibidos). Jamais multiplique C(4,2) × C(9,4), pois a banca coloca exatamente 756 na alternativa A para punir a contagem repetida!',
    legalOrNormativeRef: 'Análise Combinatória — Combinação Simples e Princípio Aditivo/Multiplicativo',
    tags: ['análise-combinatória', 'combinação', 'comissão', 'pelo-menos', 'contagem-complementar'],
  },
  {
    id: 'ufms-2022-q33',
    examId: 'ufms-2022-gps',
    number: 33,
    sectionTitle: 'Raciocínio Lógico',
    mappedDiscipline: 'RLM',
    weight: 2,
    editalRelevance: 'direct',
    relatedChecklistIds: ['rlm-09'],
    statement:
      'Celestino gosta muito de desafios lógicos matemáticos. Então propôs a seu amigo Antony que descobrisse o valor de cada forma geométrica na operação de adição representada pelas formas destacadas abaixo. Sabendo que formas distintas possuem valores numéricos diferentes, assinale a alternativa que descreve corretamente o valor numérico das formas. (Considere que só podem ser utilizados algarismos de 0 a 9)',
    imageUrl: '/provas/ufms2022-q33.png',
    imageCaption: 'Operação de adição com formas geométricas (caderno oficial UFMS/FAPEC 2022)',
    options: [
      {
        key: 'A',
        text: 'Triângulo, valor numérico 9; quadrado, 5; circunferência, 4.',
        explanation:
          'Correta! A figura representa a soma em colunas ○□△ + ○△□ = △□○. Substituindo △ = 9, □ = 5 e ○ = 4: 459 + 495 = 954, que corresponde exatamente a △□○ (9, 5, 4), com três algarismos distintos entre 0 e 9.',
      },
      {
        key: 'B',
        text: 'Triângulo, valor numérico 7; quadrado, 4; circunferência, 9.',
        explanation:
          'Incorreta. Substituindo △ = 7, □ = 4 e ○ = 9 na adição ○□△ + ○△□, obtemos 947 + 974 = 1.921, número de quatro algarismos diferente de △□○ (749).',
      },
      {
        key: 'C',
        text: 'Triângulo, valor numérico 5; quadrado, 4; circunferência, 9.',
        explanation:
          'Incorreta. Substituindo △ = 5, □ = 4 e ○ = 9, obtemos 945 + 954 = 1.899 ≠ 549.',
      },
      {
        key: 'D',
        text: 'Triângulo, valor numérico 6; quadrado, 9; circunferência, 7.',
        explanation:
          'Incorreta. Substituindo △ = 6, □ = 9 e ○ = 7, obtemos 796 + 769 = 1.565 ≠ 697.',
      },
      {
        key: 'E',
        text: 'Triângulo, valor numérico 6; quadrado, 4; circunferência, 8.',
        explanation:
          'Incorreta. Substituindo △ = 6, □ = 4 e ○ = 8, obtemos 846 + 864 = 1.710 ≠ 648.',
      },
    ],
    correctOption: 'A',
    isAnnulled: false,
    commentary:
      'Na criptoaritmética ○□△ + ○△□ = △□○, como a soma tem apenas 3 algarismos, ○ deve ser menor que 5 (o que já elimina B, C, D e E imediatamente!). Dedutivamente: nas dezenas, se não houvesse "vai 1", □ + △ terminaria em □ (△ = 0, impossível nas centenas); logo há "vai 1", de modo que □ + △ + 1 termina em □ ⇒ △ + 1 = 10 ⇒ △ = 9. Nas centenas, 2×○ + 1 = 9 ⇒ ○ = 4. Nas unidades, 9 + □ = 14 ⇒ □ = 5 (459 + 495 = 954).',
    legalOrNormativeRef: 'Raciocínio Lógico-Matemático — Criptoaritmética e Sistema de Numeração Decimal',
    tags: ['criptoaritmética', 'desafio-lógico', 'dedução', 'sistema-decimal'],
  },
  {
    id: 'ufms-2022-q34',
    examId: 'ufms-2022-gps',
    number: 34,
    sectionTitle: 'Raciocínio Lógico',
    mappedDiscipline: 'RLM',
    weight: 2,
    editalRelevance: 'direct',
    relatedChecklistIds: ['rlm-11'],
    statement:
      'No âmbito da Matemática e da Lógica, os anagramas estão relacionados com a análise combinatória e consistem na permutação das letras de uma palavra. A quantidade de anagramas é o total de possibilidades de formar palavras com ou sem sentido. Determine a alternativa em que TODAS as palavras possuem o mesmo número de anagramas e seguem a mesma lógica específica no desenvolvimento do cálculo desses anagramas.',
    options: [
      {
        key: 'A',
        text: 'BANANA, TUIUIU, MACACA, BABADA, PIRIRI.',
        explanation:
          'Correta! Todas têm 6 letras com o mesmo padrão de repetição (uma letra repetida 3 vezes, outra 2 vezes e outra 1 vez): BANANA [A(3), N(2), B(1)], TUIUIU [U(3), I(2), T(1)], MACACA [A(3), C(2), M(1)], BABADA [A(3), B(2), D(1)] e PIRIRI [I(3), R(2), P(1)]. Em todas, o cálculo é 6! ÷ (3! × 2!) = 720 ÷ 12 = 60 anagramas.',
      },
      {
        key: 'B',
        text: 'BABADA, ASSADA, BARBADA, AGUADA, PANACA.',
        explanation:
          'Incorreta. BABADA e ASSADA têm 60 anagramas cada [6! ÷ (3! × 2!)], mas BARBADA tem 7 letras [7! ÷ (3! × 2!) = 420], enquanto AGUADA e PANACA têm 6 letras com apenas A repetido 3 vezes [6! ÷ 3! = 120].',
      },
      {
        key: 'C',
        text: 'CHÁ, CAFÉ, TRUPÉ, BACULÉ, TREMEMBÉ.',
        explanation:
          'Incorreta. As palavras possuem quantidades crescentes de letras (3, 4, 5, 6 e 8 letras), gerando números totalmente distintos de anagramas (6, 24, 120, 720 e milhares, respectivamente).',
      },
      {
        key: 'D',
        text: 'PÃO, PORÃO, CARRÃO, BRASÃO, CACHORRÃO.',
        explanation:
          'Incorreta. As palavras têm tamanhos diferentes (3, 5, 6, 6 e 9 letras) e padrões de repetição distintos (CARRÃO repete R, diferindo de BRASÃO).',
      },
      {
        key: 'E',
        text: 'PIRIRI, BABADA, BEBADA, TACACA, PANACA.',
        explanation:
          'Incorreta. PIRIRI, BABADA e TACACA têm 60 anagramas [6! ÷ (3! × 2!)], mas BEBADA tem B(2) e A(2) [6! ÷ (2! × 2!) = 180] e PANACA tem apenas A(3) [6! ÷ 3! = 120].',
      },
    ],
    correctOption: 'A',
    isAnnulled: false,
    commentary:
      'A banca avalia permutação com repetição — Pₙ^(a, b, ...) = n! ÷ (a! × b! × ...) — usando um padrão estrutural muito rápido de verificar: contar o número total de letras e as multiplicidades. Todas as 5 palavras da alternativa A são isomorfas ao clássico exemplo "BANANA" (6 letras, repetições 3 e 2 → 60 anagramas).',
    legalOrNormativeRef: 'Análise Combinatória — Permutação com Elementos Repetidos',
    tags: ['análise-combinatória', 'anagramas', 'permutação-com-repetição'],
  },
  {
    id: 'ufms-2022-q35',
    examId: 'ufms-2022-gps',
    number: 35,
    sectionTitle: 'Raciocínio Lógico',
    mappedDiscipline: 'RLM',
    weight: 2,
    editalRelevance: 'direct',
    relatedChecklistIds: ['rlm-09', 'rlm-13'],
    statement:
      'Seu Nenê, o melhor pintor residencial de Campo Grande-MS, foi contratado para pintar a fachada lateral de um edifício de 10 andares. Cada andar possui 12,5 metros de comprimento por 4 metros de altura; duas janelas de blindex iguais, medindo 1,5 metros de comprimento por 1 metro de altura; e, ainda, uma janela menor do lavabo, medindo 0,5 metros de comprimento por 0,4 de altura. Sabendo que seu Nenê pinta todos os dias a mesma quantia, exatamente 23,4 m², ao final de 15 dias de trabalho, a porcentagem do edifício que ainda resta para pintar será de: (Veja o esboço de um dos andares da fachada lateral. Considere que todos os formatos são retangulares).',
    imageUrl: '/provas/ufms2022-q35.png',
    imageCaption: 'Esboço da fachada lateral de um andar — 12,5 m × 4 m (caderno oficial UFMS/FAPEC 2022)',
    options: [
      {
        key: 'A',
        text: '75%.',
        explanation:
          'Incorreta (pegadinha clássica!). 75% corresponde à porcentagem JÁ pintada em 15 dias (351 m² ÷ 468 m² = 0,75 = 75%), e não ao que ainda resta pintar.',
      },
      {
        key: 'B',
        text: '70,2%.',
        explanation:
          'Incorreta. Esse valor resulta de esquecer de descontar as janelas (área bruta = 10 × 50 = 500 m²) e ainda calcular a fração já pintada: 351 ÷ 500 = 0,702 = 70,2%.',
      },
      {
        key: 'C',
        text: '29,8%.',
        explanation:
          'Incorreta. Esse valor resulta de esquecer de descontar a área das janelas (500 m² em vez de 468 m²): (500 − 351) ÷ 500 = 149 ÷ 500 = 0,298 = 29,8%.',
      },
      {
        key: 'D',
        text: '25%.',
        explanation:
          'Correta! Em 1 andar: área bruta = 12,5 × 4 = 50 m²; descontam-se 2 janelas blindex [2 × (1,5 × 1) = 3 m²] e 1 janela do lavabo (0,5 × 0,4 = 0,2 m²), restando 50 − 3 − 0,2 = 46,8 m² por andar. Nos 10 andares: 468 m². Em 15 dias, pinta 15 × 23,4 = 351 m² (75%). Resta pintar: 468 − 351 = 117 m², ou seja, 117 ÷ 468 = 0,25 = 25%.',
      },
      {
        key: 'E',
        text: '12,5%.',
        explanation:
          'Incorreta. Corresponde à metade do percentual restante correto (25%) — não condiz com os 117 m² faltantes sobre o total de 468 m².',
      },
    ],
    correctOption: 'D',
    isAnnulled: false,
    commentary:
      'Atalho elegante: note que 23,4 m²/dia é exatamente metade de 1 andar (46,8 m²). Logo, em 15 dias seu Nenê pinta 7,5 andares dos 10 totais (75%), restando 2,5 andares (25%). Atenção máxima às três pegadinhas intencionais da FAPEC: A = já pintado (75%); B = já pintado sem descontar janelas (70,2%); C = restante sem descontar janelas (29,8%).',
    legalOrNormativeRef: 'Matemática Aplicada — Área de Figuras Planas (retângulo) e Porcentagem',
    tags: ['porcentagem', 'área-de-retângulo', 'problemas-lógico-matemáticos', 'pegadinha-fapec'],
  },
  {
    id: 'ufms-2022-q36',
    examId: 'ufms-2022-gps',
    number: 36,
    sectionTitle: 'Raciocínio Lógico',
    mappedDiscipline: 'RLM',
    weight: 2,
    editalRelevance: 'direct',
    relatedChecklistIds: ['rlm-12'],
    statement:
      'No ano de 2017, ano em que o time de futebol do Grêmio Foot-Ball Porto Alegrense sagrou-se tricampeão da Copa Libertadores da América, dois jogadores do elenco participaram de uma experiência sobre cobranças de pênaltis. O jogador Luan obteve, durante a experiência, uma probabilidade (A) de 2/3 de gols marcados. Já o jogador Lucas Barrios obteve, durante essa mesma experiência, a probabilidade (B) de 3/5 de gols marcados. Considerando os eventos (A) e (B) independentes e que os dois jogadores batam pênaltis em um mesmo evento(jogo), assinale qual a probabilidade de ao menos um deles marcar o gol.',
    options: [
      {
        key: 'A',
        text: '5/5, ou seja, 100%.',
        explanation:
          'Incorreta. Como ambos podem errar simultaneamente — com probabilidade (1/3) × (2/5) = 2/15 — o evento "ao menos um marcar" não é certo (não chega a 100%).',
      },
      {
        key: 'B',
        text: '13/15, aproximadamente 86,6%.',
        explanation:
          'Correta! Como A e B são independentes, P(A ∩ B) = (2/3) × (3/5) = 6/15. Pela regra da união: P(A ∪ B) = P(A) + P(B) − P(A ∩ B) = 2/3 + 3/5 − 6/15 = 10/15 + 9/15 − 6/15 = 13/15 ≈ 0,8666... (86,6% truncado). Pelo complementar: 1 − (1/3) × (2/5) = 1 − 2/15 = 13/15.',
      },
      {
        key: 'C',
        text: '9/15, aproximadamente 60%.',
        explanation:
          'Incorreta. 9/15 = 3/5 = 60% é apenas a probabilidade P(B) de Lucas Barrios marcar o gol isoladamente.',
      },
      {
        key: 'D',
        text: '1/2, ou seja, 50%',
        explanation:
          'Incorreta. 50% não corresponde à união dos eventos independentes (inclusive é menor que P(A) ≈ 66,7% e P(B) = 60%, o que é matematicamente impossível para P(A ∪ B)).',
      },
      {
        key: 'E',
        text: '6/15, ou seja, 40%.',
        explanation:
          'Incorreta. 6/15 = (2/3) × (3/5) = 2/5 = 40% é a probabilidade P(A ∩ B) de AMBOS marcarem o gol, e não de "ao menos um" marcar.',
      },
    ],
    correctOption: 'B',
    isAnnulled: false,
    commentary:
      'Sempre que a questão pedir "probabilidade de ao menos um ocorrer" em eventos independentes, o caminho mais rápido e seguro é o evento complementar: 1 − P(nenhum ocorrer). Aqui: 1 − (1/3 × 2/5) = 1 − 2/15 = 13/15. Observe que a banca truncou 86,66...% como "aproximadamente 86,6%".',
    legalOrNormativeRef: 'Teoria das Probabilidades — União de Eventos Independentes e Evento Complementar',
    tags: ['probabilidade', 'eventos-independentes', 'união-de-eventos', 'evento-complementar'],
  },
  {
    id: 'ufms-2022-q37',
    examId: 'ufms-2022-gps',
    number: 37,
    sectionTitle: 'Raciocínio Lógico',
    mappedDiscipline: 'RLM',
    weight: 2,
    editalRelevance: 'direct',
    relatedChecklistIds: ['rlm-01', 'rlm-02'],
    statement:
      'Considere o valor lógico das proposições **p** verdadeiro; **q** falso; **r** verdadeiro; **s** falso. Determine a alternativa que possui valor lógico verdadeiro:',
    options: [
      {
        key: 'A',
        text: '(p → q) ↔ (r → ~s).',
        explanation:
          'Incorreta. Substituindo p = V, q = F, r = V e ~s = V: (V → F) ↔ (V → V) = F ↔ V = F.',
      },
      {
        key: 'B',
        text: '(~q ∧ s) → (p → ~r).',
        explanation:
          'Correta! Substituindo ~q = V, s = F, p = V e ~r = F: (V ∧ F) → (V → F) = F → F = V. Como o antecedente da condicional é falso (V ∧ F = F), toda a condicional já é automaticamente verdadeira.',
      },
      {
        key: 'C',
        text: '(s ∨ ~p) ∧ (q ↔ r).',
        explanation:
          'Incorreta. Substituindo s = F, ~p = F, q = F e r = V: (F ∨ F) ∧ (F ↔ V) = F ∧ F = F.',
      },
      {
        key: 'D',
        text: '(p ∧ q) ∧ ~r.',
        explanation:
          'Incorreta. Substituindo p = V, q = F e ~r = F: (V ∧ F) ∧ F = F ∧ F = F.',
      },
      {
        key: 'E',
        text: '(r → ~p) ↔ (~p → r).',
        explanation:
          'Incorreta. Substituindo r = V e ~p = F: (V → F) ↔ (F → V) = F ↔ V = F.',
      },
    ],
    correctOption: 'B',
    isAnnulled: false,
    commentary:
      'Questão direta de valoração de proposições compostas. Relembre os quatro "atalhos de ouro": conjunção (∧) só é V se ambas forem V; disjunção (∨) só é F se ambas forem F; condicional (→) só é F em V → F (o famoso "Vera Fischer"); bicondicional (↔) é V quando os valores são iguais.',
    legalOrNormativeRef: 'Lógica Proposicional — Conectivos Lógicos e Tabelas-Verdade',
    tags: ['lógica-proposicional', 'conectivos', 'valoração', 'condicional', 'tabela-verdade'],
  },
  {
    id: 'ufms-2022-q38',
    examId: 'ufms-2022-gps',
    number: 38,
    sectionTitle: 'Raciocínio Lógico',
    mappedDiscipline: 'RLM',
    weight: 2,
    editalRelevance: 'partial',
    editalRelevanceNote:
      'Razões e proporções (rlm-13) estão diretamente no edital UFMS 2026, mas geometria espacial (área total e volume de paralelepípedo) não consta expressamente no programa de RLM de 2026, embora possa surgir como contexto de problema lógico-matemático.',
    relatedChecklistIds: ['rlm-13', 'rlm-09'],
    statement:
      'Uma indústria desenvolveu uma otimização de caixas de embalagens no formato de paralelepípedo retângulo, para alocar, da melhor forma possível, o transporte de determinado produto. A área total desse paralelepípedo retângulo é de 846 cm² e suas dimensões de comprimento, largura e altura são proporcionais aos números 3, 4 e 5 respectivamente. Sobre esse paralelepípedo retângulo, é correto afirmar que:',
    options: [
      {
        key: 'A',
        text: 'dimensões de comprimento, largura e altura de 9, 16, e 25 cm, respectivamente. O volume não excederá 1600 cm³.',
        explanation:
          'Incorreta. Os números 9, 16 e 25 são os quadrados de 3, 4 e 5 (e não proporcionais a eles), e o volume seria 9 × 16 × 25 = 3.600 cm³, excedendo 1.600 cm³.',
      },
      {
        key: 'B',
        text: 'essa embalagem possui dimensões de 12 cm, 16cm e 20 cm. Possui um volume de 3840 cm³.',
        explanation:
          'Incorreta. Embora 12, 16 e 20 sejam proporcionais a 3, 4 e 5 (constante k = 4) e deem volume 3.840 cm³, a área total seria 2 × (12×16 + 12×20 + 16×20) = 2 × 752 = 1.504 cm² ≠ 846 cm².',
      },
      {
        key: 'C',
        text: 'possui pelo menos uma de suas dimensões maior que 20 cm, e seu volume total é 2000cm³.',
        explanation:
          'Incorreta. A maior dimensão é 15 cm (menor que 20 cm) e o volume total é 1.620 cm³, não 2.000 cm³.',
      },
      {
        key: 'D',
        text: 'o volume dessa embalagem é maior que 1800 cm³ e suas dimensões são 10, 15 e 20 cm.',
        explanation:
          'Incorreta. As medidas 10, 15 e 20 são proporcionais a 2, 3 e 4 (não a 3, 4 e 5), geram área total de 1.300 cm² ≠ 846 cm² e volume de 3.000 cm³.',
      },
      {
        key: 'E',
        text: 'suas dimensões são 9 cm, 12 cm e 15 cm, e seu volume total é 1620 cm³.',
        explanation:
          'Correta! Sendo as arestas a = 3k, b = 4k e c = 5k (k > 0), a área total é 2(ab + ac + bc) = 846 ⇒ (3k)(4k) + (3k)(5k) + (4k)(5k) = 423 ⇒ (12 + 15 + 20)k² = 423 ⇒ 47k² = 423 ⇒ k² = 9 ⇒ k = 3. Logo, as dimensões são 9 cm, 12 cm e 15 cm, e o volume é V = 9 × 12 × 15 = 1.620 cm³.',
      },
    ],
    correctOption: 'E',
    isAnnulled: false,
    commentary:
      'Para dimensões proporcionais a 3, 4 e 5, use a constante de proporcionalidade k (3k, 4k e 5k) e substitua na fórmula da área total do paralelepípedo retângulo: A = 2(ab + ac + bc). Lembre-se de que área cresce com k² (47k² = 423 ⇒ k² = 9 ⇒ k = 3), e volume com k³ (V = 60k³ = 60 × 27 = 1.620 cm³).',
    legalOrNormativeRef: 'Razões e Proporções e Geometria Espacial (Paralelepípedo Retângulo)',
    tags: ['proporcionalidade', 'geometria-espacial', 'paralelepípedo', 'área-total', 'volume'],
  },
  {
    id: 'ufms-2022-q39',
    examId: 'ufms-2022-gps',
    number: 39,
    sectionTitle: 'Raciocínio Lógico',
    mappedDiscipline: 'RLM',
    weight: 2,
    editalRelevance: 'direct',
    relatedChecklistIds: ['rlm-10', 'rlm-11'],
    statement:
      'Em uma corrida de Fórmula 1, iniciaram 20 pilotos partindo do grid de largada. Porém, no decorrer da corrida, alguns carros tiveram problemas e não completaram a prova, que possuía 71 voltas. Abandonaram a corrida, por problemas no motor, 4 pilotos; 2 pilotos, por colisão com o muro; e 3 pilotos, por pneu(s) furado(s). Com a bandeira quadriculada balançando ao final da última volta, temos algumas posições ocupadas no resultado da corrida: Lewis Hamilton, piloto da Mercedes, terminou na 5ª colocação; Max Verstappen, da Redbull, na 6ª posição; e Fernando Alonso, da Alpine, terminou em 9º lugar. Com as informações dispostas, determine de quantas maneiras é possível formar um pódio de 1º, 2º e 3º colocados nessa corrida.',
    options: [
      {
        key: 'A',
        text: '40.320.',
        explanation:
          'Incorreta. 40.320 = 8! corresponde à permutação de todos os 8 pilotos elegíveis nas 8 posições livres, e não à escolha apenas do pódio (3 posições).',
      },
      {
        key: 'B',
        text: '5.040.',
        explanation:
          'Incorreta. 5.040 = 7! (ou A(10, 4)), que não corresponde ao arranjo de 8 pilotos em 3 colocações do pódio.',
      },
      {
        key: 'C',
        text: '756.',
        explanation:
          'Incorreta. Valor superior ao arranjo correto de 8 pilotos tomados 3 a 3 (336). (Mesmo que alguém esquecesse de descontar os 3 pilotos com posição fixa, obteria A(11, 3) = 990.)',
      },
      {
        key: 'D',
        text: '336.',
        explanation:
          'Correta! Dos 20 pilotos que largaram, 4 + 2 + 3 = 9 abandonaram, restando 11 que completaram a prova. Como 3 já ocuparam posições fora do pódio (5º, 6º e 9º), restam 11 − 3 = 8 pilotos elegíveis para o pódio. Como a ordem importa (1º ≠ 2º ≠ 3º), aplica-se arranjo simples: A(8, 3) = 8 × 7 × 6 = 336 maneiras.',
      },
      {
        key: 'E',
        text: '120.',
        explanation:
          'Incorreta. 120 = A(6, 3) = 6 × 5 × 4 (ou 5!), o que corresponderia a apenas 6 pilotos elegíveis para o pódio, e não 8.',
      },
    ],
    correctOption: 'D',
    isAnnulled: false,
    commentary:
      'Questão típica da FAPEC com narrativa contextualizada e dado distrator ("71 voltas"). Basta filtrar quantos pilotos podem disputar as 3 vagas (20 − 9 abandonos − 3 com colocação fixa fora do pódio = 8) e perceber que em pódio a ordem altera o resultado → Arranjo simples / Princípio Fundamental da Contagem: 8 × 7 × 6 = 336.',
    legalOrNormativeRef: 'Análise Combinatória — Princípio Fundamental da Contagem e Arranjo Simples',
    tags: ['análise-combinatória', 'arranjo-simples', 'princípio-multiplicativo', 'pódio'],
  },
  {
    id: 'ufms-2022-q40',
    examId: 'ufms-2022-gps',
    number: 40,
    sectionTitle: 'Raciocínio Lógico',
    mappedDiscipline: 'RLM',
    weight: 2,
    editalRelevance: 'direct',
    relatedChecklistIds: ['rlm-01', 'rlm-02', 'rlm-03'],
    statement: `Considerando as proposições
A: (~p ↔ q) → (~q ∧ p);
B: (p → q) ↔ (~q → ~p), é correto afirmar que:`,
    options: [
      {
        key: 'A',
        text: 'temos que A e B, são proposições equivalentes.',
        explanation:
          'Incorreta. Duas proposições são equivalentes quando possuem tabelas-verdade idênticas. A última coluna de A é (V, V, F, V) — contingência — enquanto a de B é (V, V, V, V) — tautologia.',
      },
      {
        key: 'B',
        text: 'temos que a negação das duas proposições são tautologias.',
        explanation:
          'Incorreta. A negação de A (~A) tem valores (F, F, V, F), sendo contingência; e a negação de B (~B) tem valores (F, F, F, F), sendo contradição. Nenhuma das negações é tautologia.',
      },
      {
        key: 'C',
        text: 'temos que a proposição A é uma contingência e, a proposição B, é uma tautologia.',
        explanation:
          'Correta! Em A = (~p ↔ q) → (~q ∧ p): para (V,V) ⇒ F → F = V; para (V,F) ⇒ V → V = V; para (F,V) ⇒ V → F = F; para (F,F) ⇒ F → F = V. Como alterna V e F (3 V e 1 F), A é contingência. Em B = (p → q) ↔ (~q → ~p), relaciona-se a condicional com sua contrapositiva equivalente, resultando sempre em V (V, V, V, V) — tautologia.',
      },
      {
        key: 'D',
        text: 'podemos considerar que a proposição A é uma tautologia, enquanto a proposição B, é uma contradição.',
        explanation:
          'Incorreta. A não é tautologia (é falsa quando p = F e q = V) e B não é contradição (é sempre verdadeira, logo tautologia).',
      },
      {
        key: 'E',
        text: 'a proposição A possui em sua última coluna, apenas dois valores lógicos verdadeiros e a proposição B é uma tautologia..',
        explanation:
          'Incorreta. Embora B seja de fato uma tautologia, a proposição A possui TRÊS valores lógicos verdadeiros na última coluna — (V, V, F, V) —, e não apenas dois.',
      },
    ],
    correctOption: 'C',
    isAnnulled: false,
    commentary:
      'Reconhecer equivalências economiza tempo precioso: em B, (~q → ~p) é a contrapositiva de (p → q), portanto a bicondicional entre ambas é automaticamente uma tautologia! Já em A, basta testar se é possível fazer V → F: para ~p ↔ q = V com ~q ∧ p = F, basta p = F e q = V (F → única linha falsa, pois A ≡ q → p).',
    legalOrNormativeRef: 'Lógica Proposicional — Tautologia, Contradição, Contingência e Contrapositiva',
    tags: ['tautologia', 'contingência', 'contrapositiva', 'equivalência-lógica', 'tabela-verdade'],
  },
  {
    id: 'ufms-2022-q41',
    examId: 'ufms-2022-gps',
    number: 41,
    sectionTitle: 'Conhecimentos Específicos',
    mappedDiscipline: 'ESP',
    weight: 2,
    editalRelevance: 'direct',
    relatedChecklistIds: ['esp-01-1', 'esp-01-3', 'esp-02-1', 'esp-02-2'],
    statement:
      'Considerando o processo de especificação de requisitos para o desenvolvimento de um *software*, assinale a alternativa correta.',
    options: [
      {
        key: 'A',
        text: 'As entrevistas com *stakeholders*, apesar de fornecerem informações sobre como o processo envolvido ocorre, são dispensáveis e de pouco utilidade para a compreensão dos requisitos necessários.',
        explanation:
          'Incorreta. Segundo Sommerville, entrevistas formais ou informais com *stakeholders* fazem parte da maioria dos processos de engenharia de requisitos e são muito úteis para obter uma compreensão geral do trabalho dos usuários e de como interagem com o sistema.',
      },
      {
        key: 'B',
        text: 'As entrevistas com *stakeholders* são importantes para compreender exatamente como os eles interagem com o processo, sendo a técnica mais importante do processo de levantamento de requisitos.',
        explanation:
          'Incorreta. Entrevistas não capturam *exatamente* todos os requisitos nem são isoladamente a técnica superior a todas: *stakeholders* omitem conhecimento tácito/implícito e usam jargão próprio, motivo pelo qual Sommerville recomenda combiná-las com outras técnicas (como etnografia/observação, cenários, casos de uso e prototipação).',
      },
      {
        key: 'C',
        text: 'O Documento de Requisitos de Software é um acordo formal, assinado entre os engenheiros de software e os desenvolvedores, que permite aos envolvidos desenvolver o software exatamente como solicitado pelo cliente.',
        explanation:
          'Incorreta. O Documento de Requisitos de Software (SRS) é a declaração oficial do que é exigido dos desenvolvedores (servindo a clientes, gerentes, engenheiros de teste e manutenção), e não um contrato assinado entre engenheiros de software e desenvolvedores.',
      },
      {
        key: 'D',
        text: 'Na fase de levantamento de requisitos, os *stakeholders* devem enviar aos desenvolvedores uma lista de requisitos necessários para o desenvolvimento do software, cabendo aos desenvolvedores transformarem esse artefato em histórias de usuários e devolvê-las para validação dos *stakeholders*.',
        explanation:
          'Incorreta. A elicitação de requisitos é uma atividade colaborativa e iterativa conduzida junto aos *stakeholders*, e não o recebimento passivo de uma lista pronta enviada por eles para simples conversão em *user stories*.',
      },
      {
        key: 'E',
        text: 'O documento de requisitos do usuário apenas define as características mais importantes do sistema.',
        explanation:
          'Correta! Conforme Sommerville (Cap. 4), os requisitos de usuário são declarações em linguagem natural e diagramas, voltados a leitores sem profundo conhecimento técnico, que definem apenas os principais recursos/características mais importantes do sistema e suas restrições operacionais, sem detalhar a implementação.',
      },
    ],
    correctOption: 'E',
    isAnnulled: false,
    commentary:
      'Questão baseada diretamente em Ian Sommerville (*Engenharia de Software*, Cap. 4 — Engenharia de Requisitos). O autor distingue **requisitos de usuário** (alto nível, definem apenas as características mais importantes do sistema) de **requisitos de sistema** (especificação detalhada das funções, serviços e restrições). Atenção também às armadilhas com absolutos ("dispensáveis", "exatamente", "mais importante").',
    legalOrNormativeRef: 'Sommerville, I. — Engenharia de Software (9ª/10ª ed., Cap. 4 — Engenharia de Requisitos)',
    tags: ['engenharia-de-requisitos', 'especificação-de-requisitos', 'requisitos-de-usuário', 'entrevistas', 'sommerville'],
  },
  {
    id: 'ufms-2022-q42',
    examId: 'ufms-2022-gps',
    number: 42,
    sectionTitle: 'Conhecimentos Específicos',
    mappedDiscipline: 'ESP',
    weight: 2,
    editalRelevance: 'direct',
    relatedChecklistIds: ['esp-02-1', 'esp-02-3', 'esp-02-4'],
    statement: 'Sobre o processo de engenharia de requisitos é correto afirmar que:',
    options: [
      {
        key: 'A',
        text: 'o principal mecanismo de validação de requisitos é a revisão técnica.',
        explanation:
          'Correta! Transcrição literal de Roger S. Pressman (*Engenharia de Software*): "O principal mecanismo de validação de requisitos é a revisão técnica." A equipe de revisão (engenheiros de software, clientes, usuários e demais *stakeholders*) examina o modelo/especificação em busca de erros, omissões, ambiguidades, inconsistências e conflitos.',
      },
      {
        key: 'B',
        text: 'o principal mecanismo de validação de requisitos é a revisão com o cliente.',
        explanation:
          'Incorreta. Embora o cliente participe da equipe de validação, Pressman define expressamente a **revisão técnica** (com participação multidisciplinar de engenheiros, clientes, usuários e *stakeholders*) como o principal mecanismo de validação de requisitos.',
      },
      {
        key: 'C',
        text: 'em metodologias ágeis (*Extreme Programming*, *Scrum*), escrever requisitos é uma prática desaconselhada.',
        explanation:
          'Incorreta. Métodos ágeis não eliminam nem desaconselham o registro de requisitos; eles os escrevem de forma enxuta, contínua e incremental (ex.: *User Stories* / cartões de histórias no *Product Backlog* com critérios de aceitação).',
      },
      {
        key: 'D',
        text: 'sob a ótica das metodologias ágeis, uma vez realizado o processo de levantamento de requisitos, estes são imutáveis, sob risco de inviabilizar todo o processo.',
        explanation:
          'Incorreta. Exatamente o oposto: o Manifesto Ágil acolhe mudanças de requisitos, mesmo em estágios tardios do desenvolvimento ("responder a mudanças mais que seguir um plano").',
      },
      {
        key: 'E',
        text: 'quando existem requisitos conflitantes, o Engenheiro de Software é o responsável pela decisão sobre quais requisitos devem ser ignorados e comunicar sua decisão ao cliente.',
        explanation:
          'Incorreta. Conflitos entre requisitos são resolvidos por meio de **negociação** com os *stakeholders* e priorização (abordagem *win-win*), nunca por descarte unilateral pelo engenheiro de software.',
      },
    ],
    correctOption: 'A',
    isAnnulled: false,
    commentary:
      'Cuidado com o par A vs. B! A FAPEC extraiu a frase literal de Pressman (*Engenharia de Software*, seção de Validação de Requisitos): "O principal mecanismo de validação de requisitos é a **revisão técnica**". Memorize essa formulação exata, pois é pegadinha recorrente em provas de engenharia de requisitos.',
    legalOrNormativeRef: 'Pressman, R. S. — Engenharia de Software: Uma Abordagem Profissional (Validação de Requisitos)',
    tags: ['engenharia-de-requisitos', 'validação-de-requisitos', 'revisão-técnica', 'pressman'],
  },
  {
    id: 'ufms-2022-q43',
    examId: 'ufms-2022-gps',
    number: 43,
    sectionTitle: 'Conhecimentos Específicos',
    mappedDiscipline: 'ESP',
    weight: 2,
    editalRelevance: 'direct',
    relatedChecklistIds: ['esp-08-1', 'esp-03-1'],
    statement:
      'A Qualidade de Software tem se aprimorado significativamente, em parte pela conscientização da importância do gerenciamento de qualidade de software, além da utilização de novas técnicas e tecnologias pelas empresas de software. Com relação ao gerenciamento de qualidade de software, assinale a alternativa correta.',
    options: [
      {
        key: 'A',
        text: 'O conceito de qualidade de software é análogo ao adotado pela manufatura, bastando que o software atenda às especificações do produto que o cliente deseja.',
        explanation:
          'Incorreta. Sommerville destaca que, diferentemente da manufatura tradicional (conformidade estrita a uma especificação física), especificações de software costumam ser incompletas e há atributos subjetivos ou implícitos difíceis de especificar por completo.',
      },
      {
        key: 'B',
        text: 'A equipe envolvida no processo de qualidade de software deve insistir nos processos padronizados e nos padrões definidos para a garantia de qualidade em todos os tipos de software desenvolvido.',
        explanation:
          'Incorreta. Os processos e padrões de qualidade devem ser adaptados ao tipo de software e ao contexto (ex.: sistemas críticos demandam rigor formal; projetos ágeis/inovadores requerem flexibilidade). Insistir cegamente em burocracia pode prejudicar a qualidade e a produtividade.',
      },
      {
        key: 'C',
        text: 'Equipes de garantia da qualidade de software devem estar próximas das equipes de desenvolvimento, compartilhando recursos, essencialmente os recursos financeiros, de modo a garantir que o orçamento não seja ultrapassado.',
        explanation:
          'Incorreta. Conforme Sommerville, a equipe de gerenciamento/garantia da qualidade (SQA) deve ser **independente** da equipe de desenvolvimento — inclusive em termos gerenciais e orçamentários — para evitar conflitos de interesse quando houver pressão por prazo ou custo.',
      },
      {
        key: 'D',
        text: 'Atender às especificações informadas pelo cliente não é suficiente para garantir a qualidade do software. Outros requisitos, como facilidade na manutenção, devem ser levados em conta para o gerenciamento de qualidade.',
        explanation:
          'Correta! Tanto Sommerville (Cap. 24) quanto Pressman e a norma ISO/IEC 25010 estabelecem que a qualidade de software abrange, além da conformidade aos requisitos explícitos do cliente, características implícitas e não funcionais essenciais, como manutenibilidade (facilidade de manutenção), confiabilidade, usabilidade, segurança e eficiência.',
      },
      {
        key: 'E',
        text: 'O padrão ISO 9001 é especificamente voltado para o desenvolvimento de software, estabelecendo princípios gerais que devem ser aplicados para a garantia da qualidade de software.',
        explanation:
          'Incorreta. A ISO 9001 é uma norma **genérica** de sistemas de gestão da qualidade aplicável a qualquer organização/setor, e não exclusiva de software (para aplicação da ISO 9001 em software existe a diretriz ISO/IEC 90003; para qualidade de produto de software, a família ISO/IEC 25000/SQuaRE).',
      },
    ],
    correctOption: 'D',
    isAnnulled: false,
    commentary:
      'Questão clássica do Cap. 24 de Sommerville (*Gerenciamento da Qualidade*). Guarde três pontos que a FAPEC adora cobrar: (1) qualidade de software vai além das especificações explícitas (inclui atributos como manutenibilidade); (2) a equipe de SQA deve ser independente do desenvolvimento; (3) a ISO 9001 é genérica, não exclusiva de software.',
    legalOrNormativeRef: 'Sommerville, I. — Engenharia de Software (Cap. 24 — Gerenciamento da Qualidade); ABNT NBR ISO 9001; ISO/IEC 25010',
    tags: ['qualidade-de-software', 'sqa', 'manutenibilidade', 'iso-9001', 'sommerville'],
  },
  {
    id: 'ufms-2022-q44',
    examId: 'ufms-2022-gps',
    number: 44,
    sectionTitle: 'Conhecimentos Específicos',
    mappedDiscipline: 'ESP',
    weight: 2,
    editalRelevance: 'direct',
    relatedChecklistIds: ['esp-03-1', 'esp-03-2', 'esp-03-7'],
    statement:
      'Uma das atividades importantes do processo de garantia da qualidade de software é o processo de teste. Sobre esse processo, é correto afirmar que:',
    options: [
      {
        key: 'A',
        text: 'o processo de teste de software tem três metas distintas: 1 - demonstrar que o software atende aos requisitos especificados, 2 - descobrir falhas, comportamentos indesejados ou não conformidade com as especificações e 3 - garantir ao cliente o sucesso do produto.',
        explanation:
          'Incorreta. Conforme Sommerville (Cap. 8), o teste de software possui **duas** metas distintas: (1) validação (demonstrar que o software atende aos requisitos) e (2) detecção de defeitos (descobrir comportamentos incorretos/indesejados). Testes não garantem o sucesso do produto nem provam ausência absoluta de defeitos.',
      },
      {
        key: 'B',
        text: 'em relação à metodologia TDD (*Test Driven Development*), podemos afirmar que entre as vantagens de sua utilização temos o foco no teste e não na implementação e a simplicidade. O software desenvolvido possui ao menos um teste de unidade, garantindo que ele funciona.',
        explanation:
          'Correta! No TDD (ciclo *Red → Green → Refactor*), o desenvolvedor escreve o teste automatizado antes do código de produção, favorecendo foco no comportamento esperado, simplicidade de projeto (código mínimo necessário) e cobertura contínua de testes unitários para cada funcionalidade implementada.',
      },
      {
        key: 'C',
        text: 'com relação ao Teste Funcional, é correto afirmar que a preocupação dessa técnica é validar os detalhes da implementação sob o ponto de vista do desenvolvedor. Essa técnica também é conhecida como teste de caixa branca.',
        explanation:
          'Incorreta. Inverteu as definições: o **Teste Funcional** é o teste de **caixa preta** (*black-box*), que avalia entradas e saídas conforme os requisitos/especificações sem olhar o código interno. Quem avalia detalhes internos de implementação é o **Teste Estrutural** (**caixa branca** / *white-box*).',
      },
      {
        key: 'D',
        text: 'a técnica estrutural requer a execução de partes ou de componentes elementares do programa, rodando sobre todos os caminhos lógicos e, portanto, trata-se de uma abordagem que não apresenta limitações inerentes à atividade de teste.',
        explanation:
          'Incorreta. O teste estrutural possui limitações relevantes: devido à explosão combinatória de caminhos em desvios e laços, testar exaustivamente *todos* os caminhos lógicos é geralmente impraticável, além de não detectar requisitos omitidos no código.',
      },
      {
        key: 'E',
        text: 'podemos afirmar que no paradigma de POO é suficiente que os testes sejam realizados nas superclasses, uma vez que as subclasses herdam as características e comportamentos da classe pai. Então, um teste que valida a superclasse, consequentemente, valida suas subclasses.',
        explanation:
          'Incorreta. Em POO, subclasses podem sobrescrever (*override*) métodos, adicionar atributos/comportamentos e interagir com polimorfismo e vinculação dinâmica; por isso, testar apenas a superclasse não valida as subclasses.',
      },
    ],
    correctOption: 'B',
    isAnnulled: false,
    commentary:
      'O gabarito oficial destaca os benefícios clássicos do TDD (foco no teste antes do código, simplicidade e cobertura de testes de unidade — Sommerville, Cap. 8). Dica prática: em teoria rigorosa, "garantir que funciona" refere-se aos cenários cobertos pelo teste (já que testes não provam ausência total de bugs), mas por eliminação todas as demais opções (A, C, D, E) contêm erros conceituais explícitos.',
    legalOrNormativeRef: 'Sommerville, I. — Engenharia de Software (Cap. 8 — Teste de Software); Beck, K. — TDD',
    tags: ['teste-de-software', 'tdd', 'caixa-preta', 'caixa-branca', 'teste-de-unidade'],
  },
  {
    id: 'ufms-2022-q45',
    examId: 'ufms-2022-gps',
    number: 45,
    sectionTitle: 'Conhecimentos Específicos',
    mappedDiscipline: 'ESP',
    weight: 2,
    editalRelevance: 'direct',
    relatedChecklistIds: ['esp-04-1', 'esp-04-2', 'esp-04-3'],
    statement:
      'Gerenciamento de projetos é a aplicação de conhecimentos, habilidades, ferramentas e técnicas às atividades do projeto, a fim de cumprir os seus requisitos. O gerenciamento de projetos é realizado por meio da aplicação e da integração apropriadas dos processos de gerenciamento de projetos identificados para o projeto. O gerenciamento de projetos permite que as organizações executem projetos de forma eficaz e eficiente. Assinale a alternativa correta.',
    options: [
      {
        key: 'A',
        text: 'No contexto do gerenciamento de projetos de software, podemos afirmar que determinar o escopo do software, entendendo qual problema se pretende solucionar, é de extrema importância, no entanto, devido à grande probabilidade de que seus requisitos sejam fluidos e venham a ser modificados conforme o projeto avança, não devemos priorizar essa atividade no início do processo.',
        explanation:
          'Incorreta. Compreender o problema e definir o escopo (ainda que em alto nível em projetos adaptativos/ágeis) é fundamental já no início do projeto, pois orienta estimativas, priorização, entregas e alinhamento com os objetivos de negócio.',
      },
      {
        key: 'B',
        text: 'Em um ciclo de vida preditivo, o escopo, o prazo e o custo do projeto são determinados nas fases iniciais do ciclo de vida. Quaisquer alterações no escopo são cuidadosamente gerenciadas. Os ciclos de vida preditivos são também chamados de ciclos de vida em cascata.',
        explanation:
          'Correta! Definição literal do Guia PMBOK 6ª ed. (Seção 1.2.4.1): no ciclo de vida preditivo (ou dirigido a planos / em cascata), escopo, prazo e custo são definidos nas fases iniciais e mudanças de escopo passam por controle formal rigoroso.',
      },
      {
        key: 'C',
        text: 'Segundo PMBOK, sobre o termo de abertura do projeto, é correto afirmar que é o documento emitido pelo gerente do projeto que autoriza formalmente a sua existência e fornecendo à equipe de desenvolvimento os recursos para as atividades do projeto.',
        explanation:
          'Incorreta (pegadinha clássica do PMBOK!). O Termo de Abertura do Projeto (TAP / *Project Charter*) é emitido pelo **iniciador do projeto ou patrocinador (*sponsor*)**, e NÃO pelo gerente do projeto; ademais, ele concede ao **gerente do projeto** a autoridade para aplicar recursos organizacionais nas atividades do projeto.',
      },
      {
        key: 'D',
        text: 'O PMBOK define o plano de gerenciamento do projeto como o documento que descreve como o projeto será executado, monitorado, controlado e encerrado. Dessa forma, podemos dizer que os planos de gerenciamento de comunicação, gerenciamento de aquisições e de engajamento das partes interessadas auxiliam, mas não estão contidos no plano de gerenciamento de projetos, podendo o plano de projetos existir sem que esses tenham sido elaborados.',
        explanation:
          'Incorreta. No PMBOK 6ª ed. (Seção 4.2 / Tabela 4-1), os planos auxiliares — incluindo comunicações, aquisições e engajamento das partes interessadas — **estão contidos** no Plano de Gerenciamento do Projeto, integrando-o junto às linhas de base e demais componentes.',
      },
      {
        key: 'E',
        text: 'O PMBOK descreve como uma das fases do gerenciamento de projetos, a fase de encerramento, que é uma fase de formalidade, que entrega ao cliente o projeto ou a fase em que este dá o aceite. Por se tratar de fase de formalidade, é tida como um item opcional no processo de gerenciamento de software e pode ser dispensada quando todos os requisitos foram cumpridos, uma vez que seu objetivo único é o arquivamento dos artefatos produzidos.',
        explanation:
          'Incorreta. Além de Encerramento ser um **grupo de processos** (não necessariamente uma fase opcional), ele **não é dispensável** nem serve apenas para arquivar documentos: formaliza o aceite/transição do produto, encerra contratos, libera recursos, consolida lições aprendidas e atualiza ativos de processos organizacionais.',
      },
    ],
    correctOption: 'B',
    isAnnulled: false,
    commentary:
      'A banca cobrou literalmente o **Guia PMBOK 6ª edição** (que continua sendo a referência expressa no edital UFMS 2026 — item 4!). Memorize as distinções entre ciclos de vida (preditivo/cascata, iterativo, incremental, adaptativo/ágil e híbrido) e nunca caia na pegadinha do TAP: quem emite o TAP é o *patrocinador/iniciador*, dando autoridade ao gerente de projeto.',
    legalOrNormativeRef: 'PMI — Guia PMBOK® 6ª Edição (Seções 1.2.2, 1.2.4.1, 4.1, 4.2 e 4.7)',
    tags: ['pmbok-6', 'ciclo-de-vida-preditivo', 'cascata', 'termo-de-abertura', 'plano-de-gerenciamento'],
  },
];
