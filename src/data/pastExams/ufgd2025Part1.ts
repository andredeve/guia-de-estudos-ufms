import type { PastExamPassage, PastExamQuestion } from '../../types/pastExams';

export const UFGD_2025_PART1_PASSAGES: PastExamPassage[] = [
  {
    id: 'ufgd-2025-passage-1',
    title:
      'A inclusão da terceira idade no mercado de trabalho: uma análise jurídica e social',
    subtitle: 'Gilda Figueiredo Ferraz de Andrade',
    questionNumbers: [1, 2, 3, 4, 5, 6, 7],
    contentMarkdown: `*As questões de **01 a 06** referem-se ao texto a seguir (a questão **07** também remete ao parágrafo [2]). Os parágrafos estão numerados e algumas palavras ou segmentos textuais estão sublinhados na prova original (aqui destacados em **negrito**) para facilitar sua identificação pelos candidatos.*

[...]

[1] Este artigo explora os aspectos jurídicos e sociais da inclusão da terceira idade no mercado de trabalho, destacando os desafios e as perspectivas de avanço.

[2] A Constituição Federal de 1988 estabelece, em seu art. 7º, inciso XXXI, a proibição de discriminação por idade para efeitos de admissão ao trabalho. Além disso, o Estatuto do Idoso (Lei 10.741/2003), em seu art. 27, **veio garantir a proteção contra a discriminação no mercado de trabalho e tem promovido o acesso da pessoa idosa a programas de capacitação e reinserção profissional**.

[3] **Essas normas** refletem a necessidade de garantir igualdade de oportunidades no mercado de **trabalho**, reconhecendo a experiência e a contribuição da população **idosa** para a sociedade, entretanto a efetividade dessas disposições depende de sua implementação **prática** e da conscientização social sobre a importância da inclusão.

[4] A inserção da terceira idade no mercado de trabalho não é apenas uma questão de direitos, mas também de desenvolvimento social e econômico. A experiência acumulada por esses **trabalhadores** pode ser um **diferencial** competitivo, realidade que contribuirá para a inovação e a transmissão de conhecimento no ambiente profissional, entretanto desafios significativos permanecem, como o preconceito etário e a falta de adaptação das empresas às necessidades dos **idosos**. A ausência de políticas voltadas para a capacitação e a reinserção profissional também **limita**, e muito, as oportunidades para **essa faixa etária**.

[5] A promoção da inclusão da terceira idade no mercado de trabalho requer esforços coordenados entre o setor **público** e o **privado**. Políticas públicas, como incentivos **fiscais** para empresas **que contratem idosos**, e programas de capacitação específicos são fundamentais para garantir a empregabilidade desse importante nicho populacional.

[6] Demais disso, iniciativas privadas podem desempenhar um papel importante, como a criação de ambientes de trabalho inclusivos e flexíveis, **que atendam às necessidades de saúde e bem-estar dos trabalhadores idosos**.

[7] Com o envelhecimento populacional, urge repensar o papel da terceira idade no mercado de trabalho. A transição para uma economia mais inclusiva exige não apenas mudanças legais, mas também transformações culturais **que valorizem a diversidade etária**. A Agenda 2030 da ONU, por meio do Objetivo de Desenvolvimento Sustentável 8, reforça a necessidade de promover o trabalho decente para todos, independentemente da idade. **Essa diretriz** pode orientar a criação de políticas mais abrangentes e eficazes no Brasil e no mundo.

[8] A inclusão da terceira idade no mercado de trabalho é uma questão central para a promoção da igualdade e do desenvolvimento sustentável. Embora o Brasil possua um arcabouço jurídico **que garante o direito ao trabalho sem discriminação etária**, a implementação de políticas públicas e iniciativas privadas **ainda é um desafio**. Somente por meio de esforços conjuntos será possível construir um mercado de trabalho verdadeiramente inclusivo para a população idosa.`,
    sourceCitation:
      '(Disponível em: https://www.migalhas.com.br/depeso/422388/terceira-idade-no-mercado-de-trabalho-analise-juridica-e-social. Acesso em: 9 jan. 2025. Com supressões, adaptações e grifos nossos)',
  },
];

export const UFGD_2025_PART1_QUESTIONS: PastExamQuestion[] = [
  {
    id: 'ufgd-2025-q01',
    examId: 'ufgd-2025-infra',
    number: 1,
    sectionTitle: 'Língua Portuguesa',
    mappedDiscipline: 'POR',
    weight: 1,
    editalRelevance: 'direct',
    relatedChecklistIds: ['por-19', 'por-13', 'por-01'],
    passageId: 'ufgd-2025-passage-1',
    statement:
      'Esta questão avalia conhecimentos sobre pontuação e suas implicações na construção de sentidos no texto (compreensão e interpretação). Assinale a alternativa que traz o comentário correto.',
    options: [
      {
        key: 'A',
        text: 'Em [7], a ausência de vírgula antes da oração destacada garante o sentido restritivo que esta assume no período de que faz parte.',
        explanation:
          'Correta! Em [7], “transformações culturais **que valorizem a diversidade etária**” traz uma oração subordinada adjetiva restritiva. A ausência de vírgula antes do pronome relativo “que” delimita especificamente quais transformações culturais são exigidas.',
      },
      {
        key: 'B',
        text: 'Em [8], o sentido generalizante da oração destacada é garantido pela ausência de vírgula antes do pronome relativo (“que”) que a introduz.',
        explanation:
          'Incorreta. A ausência de vírgula antes do pronome relativo “que” caracteriza sentido **restritivo** (específico), e não generalizante/explicativo — este último exigiria o uso de vírgula.',
      },
      {
        key: 'C',
        text: 'Em [4], a oração destacada não está precedida de vírgula porque seu sentido é explicativo e generalizante, aplicando-se a todas as empresas.',
        explanation:
          'Incorreta. Além de não haver oração adjetiva destacada em [4] (a oração referente a “empresas **que contratem idosos**” está em [5]), a ausência de vírgula marca sentido **restritivo**, aplicando-se apenas às empresas que contratam idosos, e não a todas.',
      },
      {
        key: 'D',
        text: 'Em [8], a oração destacada deveria estar precedida de vírgula para garantir o sentido explicativo e generalizante que assume no período de que faz parte.',
        explanation:
          'Incorreta. Em [8], “um arcabouço jurídico **que garante o direito ao trabalho sem discriminação etária**” restringe qual arcabouço jurídico o Brasil possui; o sentido é restritivo, logo não deve haver vírgula antes de “que”.',
      },
      {
        key: 'E',
        text: 'Em [5], o pronome relativo (“que”) que inicia a oração destacada deveria estar precedido de vírgula para garantir o sentido de restrição que introduz no período.',
        explanation:
          'Incorreta. Orações subordinadas adjetivas restritivas **não** são precedidas de vírgula. Colocar vírgula antes de “que” em [5] alteraria a classificação para explicativa (além de destoar do modo subjuntivo em “contratem”).',
      },
    ],
    correctOption: 'A',
    isAnnulled: false,
    commentary:
      'Questão clássica da FAPEC associando pontuação e semântica nas orações subordinadas adjetivas. Guarde a regra de ouro: **sem vírgula = restritiva** (especifica/delimita uma parte do antecedente); **com vírgula = explicativa** (generaliza/acrescenta atributo ao todo do antecedente).',
    legalOrNormativeRef:
      'Gramática Normativa — Pontuação das orações subordinadas adjetivas (restritivas × explicativas).',
    tags: [
      'pontuação',
      'vírgula',
      'oração adjetiva restritiva',
      'oração adjetiva explicativa',
      'semântica',
    ],
  },
  {
    id: 'ufgd-2025-q02',
    examId: 'ufgd-2025-infra',
    number: 2,
    sectionTitle: 'Língua Portuguesa',
    mappedDiscipline: 'POR',
    weight: 1,
    editalRelevance: 'direct',
    relatedChecklistIds: ['por-04', 'por-01'],
    passageId: 'ufgd-2025-passage-1',
    statement:
      'Há, no texto, um problema de organização textual que interfere (negativamente) na coesão. Em qual das alternativas se aponta essa falha coesiva e uma possível solução para o problema?',
    options: [
      {
        key: 'A',
        text: 'O problema está no uso indevido de “Essas” [3] e “Essa” [7]; a autora deveria ter empregado “Estas” e “Esta”, remetendo aos respectivos termos mais próximos.',
        explanation:
          'Incorreta. Na coesão referencial anafórica (retomada de elementos já mencionados no texto), a norma-padrão recomenda exatamente os demonstrativos de 2ª pessoa (“esse/essa/esses/essas”). Tanto “Essas normas” [3] quanto “Essa diretriz” [7] foram empregados corretamente.',
      },
      {
        key: 'B',
        text: 'O problema está no uso do singular em “limita” [4]: como o sujeito da oração é composto, a forma verbal deveria estar no plural (“limitam”).',
        explanation:
          'Incorreta. Em [4], o sujeito é **simples**, cujo único núcleo é o substantivo singular “ausência” (“A **ausência** de políticas voltadas para a capacitação e a reinserção profissional também **limita**...”). O verbo está corretamente no singular.',
      },
      {
        key: 'C',
        text: 'O problema está na falta de paralelismo sintático entre as duas últimas orações destacadas em [2], o que inviabiliza sua ligação por “e”.',
        explanation:
          'Incorreta. Em [2], as duas orações compartilham o mesmo sujeito (“o Estatuto do Idoso”) e coordenam adequadamente duas locuções verbais (“**veio garantir** ... e **tem promovido** ...”), contrastando o marco inicial da lei com seu efeito contínuo no presente.',
      },
      {
        key: 'D',
        text: 'O problema está em [4]: não é possível identificar o referente de “essa faixa etária”; o ideal seria a repetição de “os idosos”.',
        explanation:
          'Incorreta. O referente de “essa faixa etária” é claramente recuperável pelo contexto (“os idosos”, ao final da frase anterior, e “terceira idade”, no início de [4]), configurando boa coesão lexical por substituição para evitar repetição.',
      },
      {
        key: 'E',
        text: 'O problema está na separação dos parágrafos [5] e [6], que poderiam ser articulados em um único (parágrafo).',
        explanation:
          'Correta! O tópico frasal de [5] anuncia esforços coordenados entre o **setor público e o privado**, mas [5] desenvolve apenas as políticas públicas, deixando as iniciativas privadas isoladas em [6] (iniciado por “Demais disso”). Unir [5] e [6] num único parágrafo garante melhor unidade temática e coesão.',
      },
    ],
    correctOption: 'E',
    isAnnulled: false,
    commentary:
      'A FAPEC costuma cobrar paragrafação e coesão em nível macrotextual junto com distratores gramaticais (anáfora, concordância e paralelismo). Quando um parágrafo anuncia dois eixos (“público e privado”), a ruptura abrupta para tratar do segundo eixo em outro parágrafo curto quebra a progressão do tópico frasal.',
    legalOrNormativeRef:
      'Linguística Textual — Coesão referencial, paragrafação e unidade temática.',
    tags: ['coesão textual', 'paragrafação', 'anáfora', 'concordância', 'paralelismo'],
  },
  {
    id: 'ufgd-2025-q03',
    examId: 'ufgd-2025-infra',
    number: 3,
    sectionTitle: 'Língua Portuguesa',
    mappedDiscipline: 'POR',
    weight: 1,
    editalRelevance: 'direct',
    relatedChecklistIds: ['por-09'],
    passageId: 'ufgd-2025-passage-1',
    statement:
      'Assinale a alternativa que traz três palavras que são empregadas no texto como substantivos.',
    options: [
      {
        key: 'A',
        text: 'Trabalho; idosa; prática [3].',
        explanation:
          'Incorreta. Em [3], “trabalho” é substantivo (“mercado de trabalho”), mas “**idosa**” é adjetivo (qualifica “população”) e “**prática**” também é adjetivo (qualifica “implementação”).',
      },
      {
        key: 'B',
        text: 'Público; privado; fiscais [5].',
        explanation:
          'Incorreta. Em [5], as três palavras atuam como **adjetivos**: “setor **público** e o [setor] **privado**” e “incentivos **fiscais**”.',
      },
      {
        key: 'C',
        text: 'Acesso; idosa; profissional [2].',
        explanation:
          'Incorreta. Em [2], “acesso” é substantivo (“o acesso”), porém “**idosa**” (qualifica “pessoa”) e “**profissional**” (qualifica “reinserção”) são adjetivos.',
      },
      {
        key: 'D',
        text: 'Trabalhadores; diferencial; idosos [4].',
        explanation:
          'Correta! Em [4], todas as três palavras são empregadas como substantivos, acompanhadas de determinantes: “esses **trabalhadores**”, “um **diferencial** competitivo” (substantivação pelo artigo indefinido “um”) e “dos **idosos**” (contração “de + os”).',
      },
      {
        key: 'E',
        text: 'Bem-estar; trabalhadores; idosos [6].',
        explanation:
          'Incorreta. Em [6], “bem-estar” e “trabalhadores” são substantivos, mas “**idosos**” é adjetivo, pois caracteriza o substantivo “trabalhadores” (“dos trabalhadores idosos”).',
      },
    ],
    correctOption: 'D',
    isAnnulled: false,
    commentary:
      'Na FAPEC, a classificação morfológica depende sempre do **contexto sintático**! Note como “idosos” é **substantivo** em [4] (“dos idosos”) e **adjetivo** em [6] (“dos trabalhadores idosos”), e como “diferencial” é substantivado pelo artigo “um” em [4].',
    legalOrNormativeRef:
      'Morfossintaxe — Classes de palavras: distinção contextual entre substantivo e adjetivo (derivação imprópria).',
    tags: [
      'classes de palavras',
      'substantivo',
      'adjetivo',
      'substantivação',
      'morfossintaxe',
    ],
  },
  {
    id: 'ufgd-2025-q04',
    examId: 'ufgd-2025-infra',
    number: 4,
    sectionTitle: 'Língua Portuguesa',
    mappedDiscipline: 'POR',
    weight: 1,
    editalRelevance: 'direct',
    relatedChecklistIds: ['por-02', 'por-01'],
    passageId: 'ufgd-2025-passage-1',
    statement:
      'Em qual das alternativas são apontados dois tipos de sequências textuais presentes no texto?',
    options: [
      {
        key: 'A',
        text: 'Argumentativas e narrativas.',
        explanation:
          'Incorreta. Embora o texto contenha sequências argumentativas, não há sequência narrativa (relato de fatos encadeados cronologicamente com personagens e enredo).',
      },
      {
        key: 'B',
        text: 'Argumentativas e injuntivas.',
        explanation:
          'Correta! O artigo combina sequências **argumentativas** (defesa de tese sobre a importância jurídica, social e econômica da inclusão, apoiada na CF/88, Estatuto do Idoso e Agenda 2030) e **injuntivas** (chamado à ação, recomendação e prescrição de medidas: “requer esforços coordenados”, “urge repensar”, “exige... transformações culturais”, “reforça a necessidade de promover”).',
      },
      {
        key: 'C',
        text: 'Descritivas e narrativas.',
        explanation:
          'Incorreta. Não predominam retratos detalhados de objetos, pessoas ou ambientes (descrição) nem relato ficcional ou factual com progressão temporal (narração).',
      },
      {
        key: 'D',
        text: 'Narrativas e injuntivas.',
        explanation:
          'Incorreta. Há traços injuntivos (apelo/recomendação à sociedade e ao poder público), mas inexiste sequência narrativa.',
      },
      {
        key: 'E',
        text: 'Injuntivas e dialogais.',
        explanation:
          'Incorreta. Não há sequência dialogal (alternância de turnos de fala entre interlocutores, típica de entrevistas ou peças teatrais).',
      },
    ],
    correctOption: 'B',
    isAnnulled: false,
    commentary:
      'Segundo a tipologia de sequências textuais de Jean-Michel Adam (muito utilizada pela FAPEC), os cinco tipos básicos são: narrativa, descritiva, argumentativa, explicativa/expositiva e dialogal — acrescendo-se na tradição escolar brasileira a **injuntiva** (instrução, conselho, exortação ou indicação do que deve ser feito).',
    legalOrNormativeRef:
      'Tipologia Textual — Sequências textuais (argumentativa, injuntiva, narrativa, descritiva e dialogal).',
    tags: [
      'tipologia textual',
      'sequências textuais',
      'texto argumentativo',
      'texto injuntivo',
    ],
  },
  {
    id: 'ufgd-2025-q05',
    examId: 'ufgd-2025-infra',
    number: 5,
    sectionTitle: 'Língua Portuguesa',
    mappedDiscipline: 'POR',
    weight: 1,
    editalRelevance: 'direct',
    relatedChecklistIds: ['por-16', 'por-17', 'por-15', 'por-07', 'por-04'],
    passageId: 'ufgd-2025-passage-1',
    statement:
      'Esta questão avalia conhecimentos sobre itens diversos do conteúdo previsto no Edital. Assinale a alternativa que traz a informação correta sobre o respectivo item em avaliação.',
    options: [
      {
        key: 'A',
        text: 'Coesão: “essa diretriz” [7] retoma “Agenda 2030 da ONU” [7].',
        explanation:
          'Incorreta. Em [7], “Essa diretriz” retoma especificamente a orientação do ODS 8 — a **necessidade de promover o trabalho decente para todos, independentemente da idade** —, e não a “Agenda 2030 da ONU” em sua totalidade.',
      },
      {
        key: 'B',
        text: 'Crase: em [2], faltou o sinal indicativo de crase em “a programas”.',
        explanation:
          'Incorreta. Não ocorre crase antes de substantivo **masculino** (“programas”) nem com “a” singular diante de palavra no plural; há apenas a preposição “a”.',
      },
      {
        key: 'C',
        text: 'Ortografia/uso de hífen: a palavra “bem-estar” [6] deveria ter sido grafada sem hífen, pois a segunda palavra do composto inicia-se por vogal.',
        explanation:
          'Incorreta. Pelo Acordo Ortográfico, o advérbio “bem-” recebe **hífen** quando o segundo elemento tem autonomia lexical e se inicia por vogal ou “h” (ex.: *bem-estar*, *bem-humorado*, *bem-aventurado*). A grafia está correta.',
      },
      {
        key: 'D',
        text: 'Concordância: em “ainda é um desafio” [8], há erros de concordância verbal e nominal; o correto é “ainda são desafios”, pois há dois núcleos do sujeito no plural.',
        explanation:
          'Incorreta. Em [8], o sujeito é **simples**, com núcleo singular “implementação” (“a **implementação** de políticas públicas e iniciativas privadas ainda **é um desafio**”). Os termos no plural são complementos nominais preposicionados.',
      },
      {
        key: 'E',
        text: 'Regência verbal: em [6], como o objeto de “atender” não é pessoa, esse verbo foi empregado como transitivo indireto, justificando o uso do sinal de crase em “às”.',
        explanation:
          'Correta! Na norma culta, o verbo “atender” com objeto não pessoa (no sentido de satisfazer/acolher pedidos ou necessidades) é empregado como **transitivo indireto** regido pela preposição “a”. A fusão dessa preposição com o artigo definido feminino plural “as” (“necessidades”) produz a crase em “atendam **às** necessidades”.',
      },
    ],
    correctOption: 'E',
    isAnnulled: false,
    commentary:
      'Formato “combo” recorrente da FAPEC: cada alternativa cobra um tópico distinto do edital (coesão, crase, hífen, concordância e regência). Memorize a regência clássica de **atender**: com pessoa, prefere-se VTD (ou VTI); com coisa/pedido/necessidade, é VTI (ou VTD segundo alguns gramáticos modernos), legitimando “atender às necessidades”.',
    legalOrNormativeRef:
      'Gramática Normativa e Acordo Ortográfico (Base XVI — uso do hífen com “bem-”).',
    tags: [
      'regência verbal',
      'crase',
      'concordância verbal',
      'hífen',
      'coesão referencial',
    ],
  },
  {
    id: 'ufgd-2025-q06',
    examId: 'ufgd-2025-infra',
    number: 6,
    sectionTitle: 'Língua Portuguesa',
    mappedDiscipline: 'POR',
    weight: 1,
    editalRelevance: 'direct',
    relatedChecklistIds: ['por-06'],
    passageId: 'ufgd-2025-passage-1',
    statement:
      'O modo como a autora emprega a expressão “terceira idade” no texto (título, [1], [4], [5], [7], [8]) corresponde a uma figura de linguagem. Em qual das alternativas é apontada essa figura?',
    options: [
      {
        key: 'A',
        text: 'Metáfora.',
        explanation:
          'Incorreta. A metáfora envolve comparação implícita baseada em **semelhança** entre dois elementos, e não substituição por contiguidade lógica.',
      },
      {
        key: 'B',
        text: 'Hipérbole.',
        explanation:
          'Incorreta. A hipérbole é o exagero expressivo intencional (ex.: “morrer de rir”), ausente no emprego de “terceira idade”.',
      },
      {
        key: 'C',
        text: 'Metonímia.',
        explanation:
          'Correta! Trata-se de **metonímia** (o abstrato pelo concreto / a faixa etária pelos indivíduos que a compõem): em vez de dizer “inclusão das pessoas idosas”, a autora substitui os seres humanos pela própria fase da vida (“inclusão da terceira idade”).',
      },
      {
        key: 'D',
        text: 'Prosopopeia.',
        explanation:
          'Incorreta. Prosopopeia (personificação) atribui características ou ações humanas a seres inanimados ou irracionais.',
      },
      {
        key: 'E',
        text: 'Silepse de gênero.',
        explanation:
          'Incorreta. A silepse de gênero é a concordância ideológica feita com o gênero natural do referente, e não com o gênero gramatical da palavra (ex.: “Vossa Excelência está preocupado”).',
      },
    ],
    correctOption: 'C',
    isAnnulled: false,
    commentary:
      'Embora “terceira idade” seja frequentemente lembrada como *eufemismo* para velhice, quando usada para designar as **pessoas idosas** (“a inserção da terceira idade no mercado de trabalho”), configura **metonímia** — substituição do concreto pelo abstrato, baseada em relação de contiguidade.',
    legalOrNormativeRef:
      'Estilística / Semântica — Figuras de linguagem (sentido próprio e figurado).',
    tags: ['figuras de linguagem', 'metonímia', 'sentido figurado', 'semântica'],
  },
  {
    id: 'ufgd-2025-q07',
    examId: 'ufgd-2025-infra',
    number: 7,
    sectionTitle: 'Língua Portuguesa',
    mappedDiscipline: 'POR',
    weight: 1,
    editalRelevance: 'direct',
    relatedChecklistIds: ['por-09'],
    passageId: 'ufgd-2025-passage-1',
    statement:
      'No segundo parágrafo [2], a partir da comparação entre “art. 7º” e “art. 27”, é correto afirmar que:',
    options: [
      {
        key: 'A',
        text: 'a autora respeitou a norma para uso de números ordinais ou cardinais em referências a artigos de leis.',
        explanation:
          'Correta! Tanto a gramática normativa quanto a técnica legislativa brasileira (LC nº 95/1998, art. 10, I) determinam o uso de **numeração ordinal até o nono** (`art. 1º` a `art. 9º` → `art. 7º`) e **cardinal a partir do décimo** (`art. 10` em diante → `art. 27`).',
      },
      {
        key: 'B',
        text: 'no primeiro caso, a autora deveria ter grafado o numeral por extenso: “art. sétimo”.',
        explanation:
          'Incorreta. Em referências a dispositivos legais, empregam-se algarismos arábicos seguidos do indicador ordinal de 1º a 9º (`art. 7º`), e não a grafia por extenso.',
      },
      {
        key: 'C',
        text: 'em ambos os casos, a autora deveria ter grafado por extenso os numerais.',
        explanation:
          'Incorreta. A norma padrão e a redação oficial empregam algarismos arábicos (`art. 7º` e `art. 27`), não formas por extenso.',
      },
      {
        key: 'D',
        text: 'para garantir o paralelismo, a autora deveria ter usado “art. 27º”.',
        explanation:
          'Incorreta. A partir do décimo artigo usa-se numeral **cardinal** (`art. 27`); acrescentar “º” (`art. 27º`) é erro clássico.',
      },
      {
        key: 'E',
        text: 'para garantir o paralelismo, a autora deveria ter usado “art. 7”.',
        explanation:
          'Incorreta. Do primeiro ao nono artigo é obrigatório o numeral **ordinal** (`art. 7º`), sendo incorreta a forma cardinal “art. 7”.',
      },
    ],
    correctOption: 'A',
    isAnnulled: false,
    commentary:
      'Obs.: embora o cabeçalho da prova indique que o texto se refere às questões 01 a 06, a questão 07 também faz referência direta ao parágrafo [2]. Regra fácil e muito cobrada em concursos federais: em leis, decretos e portarias, **1º a 9º = ordinal** (`art. 7º`, `§ 4º`); **10 em diante = cardinal** (`art. 27`, `§ 10`).',
    legalOrNormativeRef:
      'Lei Complementar nº 95/1998, art. 10, I; Manual de Redação da Presidência da República; Gramática Normativa (numerais).',
    tags: ['numerais', 'ordinal e cardinal', 'técnica legislativa', 'redação oficial'],
  },
  {
    id: 'ufgd-2025-q08',
    examId: 'ufgd-2025-infra',
    number: 8,
    sectionTitle:
      'Administração Pública, Legislação Relativa ao Servidor e Ética no Serviço Público',
    mappedDiscipline: 'LEG',
    weight: 2,
    editalRelevance: 'partial',
    editalRelevanceNote:
      'O Edital UFMS 2026 (Cargo 503) cobra o Código de Conduta Ética próprio da UFMS (Res. nº 496-COUN/UFMS, de 1º/04/2026), e não literalmente o Decreto nº 1.171/1994; contudo, o decreto federal fundamenta diretamente as regras deontológicas e a ética do serviço público federal.',
    relatedChecklistIds: ['leg-07'],
    statement:
      'Considerando as disposições do Código de Ética Profissional do Servidor Público Civil do Poder Executivo Federal, assinale a alternativa correta.',
    options: [
      {
        key: 'A',
        text: 'Toda pessoa tem direito à verdade, mas o servidor pode omiti-la ou falseá-la quando contrária aos interesses da própria pessoa interessada ou da Administração Pública.',
        explanation:
          'Incorreta. O inciso VIII da Seção I do Decreto nº 1.171/1994 estabelece o oposto: o servidor **não pode** omitir ou falsear a verdade, **ainda que** contrária aos interesses da própria pessoa interessada ou da Administração Pública.',
      },
      {
        key: 'B',
        text: 'Deixar o servidor público qualquer pessoa à espera de solução que compete ao setor em que exerça suas funções, permitindo a formação de longas filas ou qualquer outra espécie de atraso na prestação do serviço, não caracteriza atitude contra a ética ou ato de desumanidade, tão pouco grave dano moral aos usuários dos serviços públicos.',
        explanation:
          'Incorreta. Segundo o inciso X da Seção I do Decreto nº 1.171/1994, tal conduta **não caracteriza apenas** atitude contra a ética ou ato de desumanidade, **mas principalmente** grave dano moral aos usuários dos serviços públicos.',
      },
      {
        key: 'C',
        text: 'A função pública não deve ser tida como exercício profissional, pois os fatos e os atos verificados na conduta do dia a dia em sua vida privada poderão acrescer ou diminuir o seu bom conceito na vida funcional.',
        explanation:
          'Incorreta. O inciso VI da Seção I do Decreto nº 1.171/1994 prevê que a função pública **deve** ser tida como exercício profissional e, portanto, se integra na vida particular de cada servidor público.',
      },
      {
        key: 'D',
        text: 'A moralidade da Administração Pública se limita à distinção entre o bem e o mal, não havendo relevância na existência de equilíbrio entre a legalidade e a finalidade na conduta do servidor público.',
        explanation:
          'Incorreta. Pelo inciso III da Seção I do Decreto nº 1.171/1994, a moralidade **não se limita** à distinção entre o bem e o mal (devendo ser acrescida da ideia de que o fim é sempre o bem comum), e o **equilíbrio entre a legalidade e a finalidade** é justamente o que consolida a moralidade do ato administrativo.',
      },
      {
        key: 'E',
        text: 'O servidor público não poderá jamais desprezar o elemento ético de sua conduta. Assim, não terá que decidir somente entre o legal e o ilegal, o justo e o injusto, o conveniente e o inconveniente, o oportuno e o inoportuno, mas principalmente entre o honesto e o desonesto, consoante as regras contidas no art. 37, caput e § 4º da Constituição Federal.',
        explanation:
          'Correta! Reprodução literal do inciso II da Seção I (Das Regras Deontológicas) do Anexo do Decreto nº 1.171/1994.',
      },
    ],
    correctOption: 'E',
    isAnnulled: false,
    commentary:
      'A FAPEC testa ética pública com literalidade pura, inserindo ou removendo palavras de negação (“não”, “apenas”, “pode”) nas Regras Deontológicas. Atenção para a prova da UFMS 2026: estude com o mesmo rigor literal a **Resolução nº 496-COUN/UFMS** (que substituiu a Res. 426).',
    legalOrNormativeRef:
      'Decreto nº 1.171/1994, Anexo, Capítulo I, Seção I, incisos II, III, VI, VIII e X.',
    tags: [
      'ética no serviço público',
      'Decreto 1.171/1994',
      'regras deontológicas',
      'moralidade administrativa',
    ],
  },
  {
    id: 'ufgd-2025-q09',
    examId: 'ufgd-2025-infra',
    number: 9,
    sectionTitle:
      'Administração Pública, Legislação Relativa ao Servidor e Ética no Serviço Público',
    mappedDiscipline: 'LEG',
    weight: 2,
    editalRelevance: 'partial',
    editalRelevanceNote:
      'Baseada no Decreto nº 1.171/1994 (Código de Ética do Poder Executivo Federal). No Edital UFMS 2026 (Cargo 503), o normativo específico de ética é a Res. nº 496-COUN/UFMS, que adota lógica semelhante de deveres e vedações.',
    relatedChecklistIds: ['leg-07'],
    statement:
      'Considerando as disposições do Código de Ética Profissional do Servidor Público Civil do Poder Executivo Federal, assinale a alternativa correta.',
    options: [
      {
        key: 'A',
        text: 'O servidor deve ter respeito à hierarquia, porém sem nenhum temor de representar contra qualquer comprometimento indevido da estrutura em que se funda o poder estatal.',
        explanation:
          'Correta! Reprodução literal do inciso XIV, alínea “h”, da Seção II (Dos Principais Deveres do Servidor Público) do Anexo do Decreto nº 1.171/1994.',
      },
      {
        key: 'B',
        text: 'O servidor poderá deixar de utilizar os avanços técnicos e científicos ao seu alcance ou do seu conhecimento para atendimento do seu mister sempre que for de sua vontade.',
        explanation:
          'Incorreta. É expressamente **vedado** ao servidor deixar de utilizar os avanços técnicos e científicos ao seu alcance ou do seu conhecimento para atendimento do seu mister (Seção III, inciso XV, alínea “e”).',
      },
      {
        key: 'C',
        text: 'É vedado ao servidor participar dos movimentos e dos estudos que se relacionem com a melhoria do exercício de suas funções, tendo por escopo a realização do bem comum.',
        explanation:
          'Incorreta. Trata-se de um **dever** fundamental do servidor (Seção II, inciso XIV, alínea “p”), e não de uma vedação.',
      },
      {
        key: 'D',
        text: 'É permitido ao servidor usar de artifícios para procrastinar ou dificultar o exercício regular de direito por qualquer pessoa, causando-lhe dano moral ou material.',
        explanation:
          'Incorreta. É **vedado** ao servidor usar de artifícios para procrastinar ou dificultar o exercício regular de direito por qualquer pessoa (Seção III, inciso XV, alínea “d”).',
      },
      {
        key: 'E',
        text: 'É vedado ao servidor abster-se, de forma absoluta, de exercer sua função, poder ou autoridade com finalidade estranha ao interesse público, mesmo que observando as formalidades legais e não cometendo qualquer violação expressa à lei.',
        explanation:
          'Incorreta. Pegadinha de dupla negação (“vedado abster-se”): é **dever** do servidor abster-se, de forma absoluta, de exercer sua função com finalidade estranha ao interesse público (Seção II, inciso XIV, alínea “u”).',
      },
    ],
    correctOption: 'A',
    isAnnulled: false,
    commentary:
      'Repare na pegadinha da alternativa E (“é **vedado** ... **abster-se**”), que inverte um dever em proibição. Sempre separe mentalmente os dois verbos negativos quando a banca mistura listas de **deveres** e **vedações** em códigos de ética.',
    legalOrNormativeRef:
      'Decreto nº 1.171/1994, Anexo, Capítulo I, Seção II (inc. XIV, alíneas h, p, u) e Seção III (inc. XV, alíneas d, e).',
    tags: [
      'ética no serviço público',
      'Decreto 1.171/1994',
      'deveres do servidor',
      'vedações éticas',
    ],
  },
  {
    id: 'ufgd-2025-q10',
    examId: 'ufgd-2025-infra',
    number: 10,
    sectionTitle:
      'Administração Pública, Legislação Relativa ao Servidor e Ética no Serviço Público',
    mappedDiscipline: 'LEG',
    weight: 2,
    editalRelevance: 'partial',
    editalRelevanceNote:
      'Cobra o Decreto nº 1.171/1994; altamente útil para a UFMS 2026 porque a pena de censura é o mesmo pilar sancionatório da Comissão de Ética no serviço público federal e na Res. nº 496-COUN/UFMS.',
    relatedChecklistIds: ['leg-07'],
    statement:
      'De acordo com o Código de Ética Profissional do Servidor Público Civil do Poder Executivo Federal, a pena aplicável ao servidor público pela Comissão de Ética, cuja fundamentação constará do respectivo parecer, assinado por todos os seus integrantes, com ciência do faltoso, é a de:',
    options: [
      {
        key: 'A',
        text: 'demissão.',
        explanation:
          'Incorreta. Demissão é penalidade disciplinar prevista na Lei nº 8.112/1990 (art. 127, III), não podendo ser aplicada pela Comissão de Ética.',
      },
      {
        key: 'B',
        text: 'suspensão.',
        explanation:
          'Incorreta. Suspensão é penalidade disciplinar prevista na Lei nº 8.112/1990 (art. 127, II), fora da alçada da Comissão de Ética.',
      },
      {
        key: 'C',
        text: 'censura.',
        explanation:
          'Correta! Conforme o Capítulo II, inciso XXII, do Anexo do Decreto nº 1.171/1994, a **única** pena aplicável pela Comissão de Ética ao servidor público é a de **censura**, com fundamentação em parecer assinado por todos os integrantes e ciência do faltoso.',
      },
      {
        key: 'D',
        text: 'multa.',
        explanation:
          'Incorreta. O Decreto nº 1.171/1994 não prevê pena pecuniária (multa) pela Comissão de Ética.',
      },
      {
        key: 'E',
        text: 'a Comissão de Ética não pode aplicar pena ao servidor faltoso.',
        explanation:
          'Incorreta. A Comissão de Ética tem competência expressa para aplicar a penalidade ética de **censura** (inciso XXII do Decreto nº 1.171/1994).',
      },
    ],
    correctOption: 'C',
    isAnnulled: false,
    commentary:
      'Questão direta e de altíssima incidência em provas de universidades federais: **Comissão de Ética só aplica CENSURA**! Não confunda com advertência, suspensão ou demissão (que são penalidades **disciplinares** da Lei nº 8.112/1990).',
    legalOrNormativeRef:
      'Decreto nº 1.171/1994, Anexo, Capítulo II, inciso XXII.',
    tags: [
      'Comissão de Ética',
      'censura',
      'Decreto 1.171/1994',
      'ética no serviço público',
    ],
  },
  {
    id: 'ufgd-2025-q11',
    examId: 'ufgd-2025-infra',
    number: 11,
    sectionTitle:
      'Administração Pública, Legislação Relativa ao Servidor e Ética no Serviço Público',
    mappedDiscipline: 'LEG',
    weight: 2,
    editalRelevance: 'direct',
    relatedChecklistIds: ['leg-02'],
    statement:
      'De acordo com a Lei n.º 8.112, de 1990, que dispõe sobre o regime jurídico dos servidores públicos civis da União, das autarquias e das fundações públicas federais, é correto afirmar que:',
    options: [
      {
        key: 'A',
        text: 'a reintegração é a investidura do servidor estável no cargo anteriormente ocupado quando invalidada a sua exoneração por decisão administrativa, sem ressarcimento de vantagens',
        explanation:
          'Incorreta. Pelo art. 28 da Lei nº 8.112/1990, a reintegração é a reinvestidura do servidor estável quando invalidada a sua **demissão** (não exoneração) por decisão administrativa ou judicial, **com ressarcimento de todas as vantagens**.',
      },
      {
        key: 'B',
        text: 'reversão é o retorno à atividade a partir do requerimento do próprio servidor aposentado, podendo ocupar qualquer cargo que esteja vago na estrutura administrativa.',
        explanation:
          'Incorreta. A reversão (art. 25 da Lei nº 8.112/1990) ocorre de ofício (por invalidez, quando insubsistentes os motivos) ou no interesse da Administração (a pedido do aposentado voluntário), mas dar-se-á **no mesmo cargo ou no cargo resultante de sua transformação** (art. 25, § 1º), nunca em “qualquer cargo vago”.',
      },
      {
        key: 'C',
        text: 'readaptação é a reinvestidura do servidor no cargo que ocupava, em decorrência da anulação da aposentadoria por invalidez por decisão da junta médica oficial.',
        explanation:
          'Incorreta. Esse conceito se aproxima da **reversão** por invalidez (art. 25, I). Já a **readaptação** (art. 24) é a investidura do servidor em cargo de atribuições e responsabilidades compatíveis com a limitação que tenha sofrido em sua capacidade física ou mental.',
      },
      {
        key: 'D',
        text: 'o servidor habilitado em concurso público adquirirá estabilidade no serviço público quando for empossado em cargo de provimento efetivo.',
        explanation:
          'Incorreta. A estabilidade não surge na posse, mas somente após **3 anos de efetivo exercício** em cargo efetivo (art. 41 da CF/1988, EC nº 19/1998 — lembre-se de que o texto desatualizado do art. 21 da Lei nº 8.112/1990 menciona 2 anos, prevalecendo 3 anos pela CF), mediante avaliação especial de desempenho.',
      },
      {
        key: 'E',
        text: 'o retorno à atividade de servidor em disponibilidade far-se-á mediante aproveitamento obrigatório em cargo de atribuições e de vencimentos compatíveis com o anteriormente ocupado.',
        explanation:
          'Correta! Reprodução literal do art. 30 da Lei nº 8.112/1990.',
      },
    ],
    correctOption: 'E',
    isAnnulled: false,
    commentary:
      'Formas de provimento derivado são o assunto nº 1 da Lei nº 8.112/1990 na FAPEC! Memorize o mapa rápido: **Reintegração** = demissão invalidada (servidor estável); **Reversão** = volta do aposentado; **Readaptação** = limitação física/mental; **Aproveitamento** = volta do servidor em disponibilidade; **Recondução** = retorno do estável (inabilitado em estágio ou reintegração do anterior ocupante).',
    legalOrNormativeRef:
      'Lei nº 8.112/1990, arts. 21, 24, 25, 28 e 30; CF/1988, art. 41.',
    tags: [
      'Lei 8.112/1990',
      'provimento',
      'aproveitamento',
      'reintegração',
      'reversão',
      'readaptação',
    ],
  },
  {
    id: 'ufgd-2025-q12',
    examId: 'ufgd-2025-infra',
    number: 12,
    sectionTitle:
      'Administração Pública, Legislação Relativa ao Servidor e Ética no Serviço Público',
    mappedDiscipline: 'LEG',
    weight: 2,
    editalRelevance: 'direct',
    relatedChecklistIds: ['leg-02'],
    statement:
      'De acordo com a Lei n.º 8.112, de 1990, que dispõe sobre o Regime Jurídico dos Servidores Públicos Civis da União, das autarquias e das fundações públicas federais, a reversão é:',
    options: [
      {
        key: 'A',
        text: 'uma penalidade administrativa.',
        explanation:
          'Incorreta. As penalidades disciplinares estão no art. 127 (advertência, suspensão, demissão, cassação de aposentadoria/disponibilidade, destituição de cargo em comissão e destituição de função comissionada).',
      },
      {
        key: 'B',
        text: 'uma espécie de licença remunerada.',
        explanation:
          'Incorreta. As licenças constam no art. 81 da Lei nº 8.112/1990; reversão não é afastamento nem licença.',
      },
      {
        key: 'C',
        text: 'um tipo de vacância de cargo público.',
        explanation:
          'Incorreta. As formas de vacância estão no art. 33 (exoneração, demissão, promoção, readaptação, aposentadoria, posse em outro cargo inacumulável e falecimento). Reversão é exclusivamente forma de provimento.',
      },
      {
        key: 'D',
        text: 'uma forma de provimento de cargo público.',
        explanation:
          'Correta! Conforme o art. 8º, inciso VI, da Lei nº 8.112/1990, a **reversão** é uma das sete formas de provimento de cargo público (nomeação, promoção, readaptação, reversão, aproveitamento, reintegração e recondução).',
      },
      {
        key: 'E',
        text: 'um requisito para acumulação de cargo público.',
        explanation:
          'Incorreta. A acumulação lícita de cargos exige previsão constitucional (art. 37, XVI, CF/88) e compatibilidade de horários (art. 118 da Lei nº 8.112/1990).',
      },
    ],
    correctOption: 'D',
    isAnnulled: false,
    commentary:
      'A FAPEC cobrou duas questões seguidas sobre provimento da Lei nº 8.112/1990! Dica de prova: lembre que **promoção** e **readaptação** são as duas únicas hipóteses que geram simultaneamente **provimento e vacância** (arts. 8º e 33).',
    legalOrNormativeRef: 'Lei nº 8.112/1990, art. 8º, VI, e art. 25.',
    tags: ['Lei 8.112/1990', 'reversão', 'provimento', 'vacância'],
  },
  {
    id: 'ufgd-2025-q13',
    examId: 'ufgd-2025-infra',
    number: 13,
    sectionTitle:
      'Administração Pública, Legislação Relativa ao Servidor e Ética no Serviço Público',
    mappedDiscipline: 'LEG',
    weight: 2,
    editalRelevance: 'direct',
    relatedChecklistIds: ['leg-03'],
    statement:
      'De acordo com a com a Lei n.º 9.784, de 1999, que regula o processo administrativo no âmbito da Administração Pública federal, na Administração, a autoridade competente:',
    options: [
      {
        key: 'A',
        text: 'não pode anular os atos administrativos que praticar.',
        explanation:
          'Incorreta. Pelo princípio da autotutela (art. 53 da Lei nº 9.784/1999 e Súmula 473 do STF), a Administração **deve** anular seus próprios atos quando eivados de vício de legalidade.',
      },
      {
        key: 'B',
        text: 'pode revogar os seus atos administrativos por motivo de conveniência ou oportunidade, respeitados os direitos adquiridos.',
        explanation:
          'Correta! Reprodução literal da parte final do art. 53 da Lei nº 9.784/1999: “A Administração deve anular seus próprios atos, quando eivados de vício de legalidade, e **pode revogá-los por motivo de conveniência ou oportunidade, respeitados os direitos adquiridos**.”',
      },
      {
        key: 'C',
        text: 'pode anular os seus atos administrativos apenas quando forem inconvenientes ou inoportunos.',
        explanation:
          'Incorreta. Inconveniência e inoportunidade fundamentam a **revogação** (mérito administrativo, efeitos *ex nunc*), enquanto a **anulação** decorre de **ilegalidade** (efeitos *ex tunc*).',
      },
      {
        key: 'D',
        text: 'pode anular os seus atos administrativos quando ocorrer ilegalidade e revogar direitos adquiridos.',
        explanation:
          'Incorreta. A revogação deve sempre **respeitar os direitos adquiridos** (art. 53 da Lei nº 9.784/1999); não pode desconstituí-los.',
      },
      {
        key: 'E',
        text: 'não pode revogar os seus atos administrativos que praticar.',
        explanation:
          'Incorreta. A Administração tem o poder discricionário de revogar seus próprios atos válidos por razões de conveniência ou oportunidade.',
      },
    ],
    correctOption: 'B',
    isAnnulled: false,
    commentary:
      'Clássico absoluto da Lei nº 9.784/1999 (art. 53 — autotutela): **Anulação** = ato ilegal (*deve* anular, inclusive o Judiciário pode anular; prazo decadencial de 5 anos para atos favoráveis com boa-fé, art. 54); **Revogação** = ato válido mas inconveniente/inoportuno (*pode* revogar, só a própria Administração, respeitados direitos adquiridos). *(Nota: a repetição “com a com a” consta no enunciado original impresso.)*',
    legalOrNormativeRef:
      'Lei nº 9.784/1999, art. 53 (e Súmula 473 do STF).',
    tags: [
      'Lei 9.784/1999',
      'autotutela',
      'revogação',
      'anulação',
      'atos administrativos',
    ],
  },
  {
    id: 'ufgd-2025-q14',
    examId: 'ufgd-2025-infra',
    number: 14,
    sectionTitle:
      'Administração Pública, Legislação Relativa ao Servidor e Ética no Serviço Público',
    mappedDiscipline: 'LEG',
    weight: 2,
    editalRelevance: 'partial',
    editalRelevanceNote:
      'A Lei nº 8.429/1992 (Improbidade Administrativa) não integra expressamente o edital da UFMS 2026 (Cargo 503), mas dialoga diretamente com o art. 37, § 4º, da CF/1988 (item leg-01).',
    relatedChecklistIds: ['leg-01'],
    statement:
      'De acordo com a Lei n.º 8.429, de 1992, que dispõe sobre as sanções aplicáveis em virtude da prática de atos de improbidade administrativa, é correto afirmar que:',
    options: [
      {
        key: 'A',
        text: 'o ato de improbidade administrativa sempre exige a prova de enriquecimento ilícito do agente público.',
        explanation:
          'Incorreta. A LIA prevê três espécies de improbidade: enriquecimento ilícito (art. 9º), prejuízo ao erário (art. 10) e violação aos princípios da Administração Pública (art. 11).',
      },
      {
        key: 'B',
        text: 'o ato de improbidade administrativa pode decorrer da conduta culposa ou dolosa que cause danos ao erário.',
        explanation:
          'Incorreta. Com a reforma da Lei nº 14.230/2021, foi **extinta a modalidade culposa** na improbidade administrativa; todas as espécies exigem **dolo específico** (art. 1º, §§ 1º e 2º).',
      },
      {
        key: 'C',
        text: 'o mero exercício da função ou do desempenho de competências públicas, sem comprovação de ato doloso com fim ilícito, afasta a responsabilidade por ato de improbidade administrativa.',
        explanation:
          'Correta! Reprodução literal do art. 1º, § 3º, da Lei nº 8.429/1992, incluído pela Lei nº 14.230/2021.',
      },
      {
        key: 'D',
        text: 'atos que atentem contra os princípios da Administração Pública são meras irregularidade e jamais configuram ato de improbidade administrativa.',
        explanation:
          'Incorreta. O art. 11 da Lei nº 8.429/1992 tipifica, em rol taxativo (após a Lei nº 14.230/2021), condutas dolosas que atentam contra os princípios da Administração Pública como atos de improbidade.',
      },
      {
        key: 'E',
        text: 'os atos de improbidade administrativa são atos praticados exclusivamente por servidores públicos.',
        explanation:
          'Incorreta. A lei alcança agentes públicos em sentido amplo (art. 2º) e também particulares — pessoas físicas ou jurídicas — que induzam ou concorram dolosamente para a prática do ato de improbidade (art. 3º).',
      },
    ],
    correctOption: 'C',
    isAnnulled: false,
    commentary:
      'Questão atualizada pela **Nova LIA (Lei nº 14.230/2021)**: hoje não existe improbidade culposa, exigindo-se comprovação de **dolo específico** (vontade livre e consciente de alcançar o resultado ilícito). *(Nota: a grafia “meras irregularidade” reproduz o texto original impresso.)*',
    legalOrNormativeRef:
      'Lei nº 8.429/1992, art. 1º, §§ 1º a 3º, arts. 2º, 3º e 9º a 11 (redação dada pela Lei nº 14.230/2021); CF/1988, art. 37, § 4º.',
    tags: [
      'improbidade administrativa',
      'Lei 8.429/1992',
      'Lei 14.230/2021',
      'dolo específico',
    ],
  },
  {
    id: 'ufgd-2025-q15',
    examId: 'ufgd-2025-infra',
    number: 15,
    sectionTitle: 'Informática',
    mappedDiscipline: null,
    weight: 1,
    editalRelevance: 'outside',
    editalRelevanceNote:
      'Fora do Edital UFMS 2026 (Cargo 503): não há disciplina de Informática Básica (navegadores, URLs e pacote Office/Excel) na prova de Analista de TI — Gestão de Projetos de Software.',
    relatedChecklistIds: [],
    statement:
      'Quando você acessa um site pela internet, qual parte do endereço do site indica o protocolo usado para a comunicação entre o seu navegador e o servidor?',
    options: [
      {
        key: 'A',
        text: 'O parâmetro de pesquisa, como “?q=computadores”.',
        explanation:
          'Incorreta. A *query string* (`?q=computadores`) transmite parâmetros de consulta/filtro para o servidor web, não identificando o protocolo.',
      },
      {
        key: 'B',
        text: 'O protocolo, como “http://” ou “https://”.',
        explanation:
          'Correta! Na estrutura de uma URL, o esquema/protocolo aparece no início (`http://` ou `https://`, este com criptografia TLS/SSL) e define o protocolo de comunicação entre navegador (cliente) e servidor.',
      },
      {
        key: 'C',
        text: 'O domínio, como “www.exemplo.com”.',
        explanation:
          'Incorreta. O nome de domínio (*hostname*) identifica o endereço lógico do servidor na internet (traduzido para IP pelo DNS), não o protocolo.',
      },
      {
        key: 'D',
        text: 'A extensão do arquivo, como “.html”.',
        explanation:
          'Incorreta. A extensão (`.html`, `.pdf`, `.jpg`) indica o formato/tipo do arquivo ou recurso, não o protocolo de transmissão.',
      },
      {
        key: 'E',
        text: 'O caminho, como “/produtos”.',
        explanation:
          'Incorreta. O caminho (*path*) aponta a localização/rota específica do recurso dentro do servidor web.',
      },
    ],
    correctOption: 'B',
    isAnnulled: false,
    commentary:
      'Questão elementar de estrutura de URL (`protocolo://domínio/caminho/arquivo.ext?parâmetro=valor`). Como a UFMS 2026 não cobra Informática Básica para o Cargo 503, serve apenas como revisão rápida.',
    legalOrNormativeRef: 'RFC 3986 — Uniform Resource Identifier (URI/URL).',
    tags: ['informática básica', 'URL', 'HTTP', 'HTTPS', 'protocolos web'],
  },
  {
    id: 'ufgd-2025-q16',
    examId: 'ufgd-2025-infra',
    number: 16,
    sectionTitle: 'Informática',
    mappedDiscipline: null,
    weight: 1,
    editalRelevance: 'outside',
    editalRelevanceNote:
      'Fora do Edital UFMS 2026 (Cargo 503): Microsoft Excel / planilhas eletrônicas não integram o conteúdo programático de Analista de TI — Gestão de Projetos de Software.',
    relatedChecklistIds: [],
    statement:
      'No Microsoft Excel 2010 ou superior, é preciso calcular a média de valores em uma coluna, mas apenas daqueles que atendem a um critério específico. Qual função deve ser usada para obter esse resultado?',
    options: [
      {
        key: 'A',
        text: '=MÉDIA()',
        explanation:
          'Incorreta. Calcula a média aritmética simples de **todos** os valores numéricos de um intervalo, sem aplicar critério condicional.',
      },
      {
        key: 'B',
        text: '=SOMASE()',
        explanation:
          'Incorreta. Executa a **soma** (não a média) condicional das células que atendem ao critério.',
      },
      {
        key: 'C',
        text: '=MÉDIASE()',
        explanation:
          'Correta! A função `=MÉDIASE(intervalo; critérios; [intervalo_média])` calcula a média aritmética apenas das células que satisfazem um critério específico. (Para múltiplos critérios, utiliza-se `=MÉDIASES()`.)',
      },
      {
        key: 'D',
        text: '=CONT.SE()',
        explanation:
          'Incorreta. Apenas **conta** quantas células do intervalo satisfazem o critério informado.',
      },
      {
        key: 'E',
        text: '=PROCV()',
        explanation:
          'Incorreta. Pesquisa um valor na primeira coluna de uma tabela e retorna o conteúdo correspondente de outra coluna na mesma linha.',
      },
    ],
    correctOption: 'C',
    isAnnulled: false,
    commentary:
      'Item típico de Informática Básica em provas gerais da FAPEC (funções condicionais do Excel: `SOMASE`, `CONT.SE`, `MÉDIASE`). Tópico fora do edital do Cargo 503 da UFMS 2026.',
    legalOrNormativeRef:
      'Documentação Microsoft Excel — Função MÉDIASE (AVERAGEIF).',
    tags: ['informática básica', 'Microsoft Excel', 'MÉDIASE', 'funções condicionais'],
  },
  {
    id: 'ufgd-2025-q17',
    examId: 'ufgd-2025-infra',
    number: 17,
    sectionTitle: 'Informática',
    mappedDiscipline: null,
    weight: 1,
    editalRelevance: 'outside',
    editalRelevanceNote:
      'Fora do Edital UFMS 2026 (Cargo 503): Microsoft Excel / criação de gráficos não integram o conteúdo programático de Analista de TI — Gestão de Projetos de Software.',
    relatedChecklistIds: [],
    statement:
      'No Microsoft Excel 2010, você é solicitado a criar um gráfico para ilustrar as vendas de um produto ao longo de vários meses. Para garantir que os dados sejam visualizados corretamente, qual é o primeiro passo para criar um gráfico?',
    options: [
      {
        key: 'A',
        text: 'Selecionar os dados, ir até a aba “Design” e clicar em “Criar Gráfico”.',
        explanation:
          'Incorreta. A guia contextual “Design” (em Ferramentas de Gráfico) só fica visível **depois** que o gráfico já foi inserido e selecionado; além disso, não possui o comando “Criar Gráfico”.',
      },
      {
        key: 'B',
        text: 'Selecionar os dados, ir até a aba “Exibição” e selecionar “Gráfico de Linhas”.',
        explanation:
          'Incorreta. A guia “Exibição” reúne opções de visualização da planilha (zoom, linhas de grade, congelar painéis), não de criação de gráficos.',
      },
      {
        key: 'C',
        text: 'Inserir um gráfico manualmente no slide e configurar os dados posteriormente.',
        explanation:
          'Incorreta. “Slide” refere-se ao PowerPoint (não ao Excel), e o fluxo correto na planilha inicia pela seleção dos dados e acesso à guia “Inserir”.',
      },
      {
        key: 'D',
        text: 'Inserir uma fórmula de média para os dados e depois escolher um gráfico na aba “Fórmulas”.',
        explanation:
          'Incorreta. Não há necessidade de calcular média para plotar vendas mensais, e a guia “Fórmulas” não contém comandos de inserção de gráficos.',
      },
      {
        key: 'E',
        text: 'Selecionar os dados que deseja incluir no gráfico e, em seguida, clicar na aba “Inserir” e escolher o tipo de gráfico desejado.',
        explanation:
          'Correta! No Microsoft Excel 2010 (e posteriores), seleciona-se o intervalo de dados (incluindo cabeçalhos e rótulos de meses), clica-se na guia **Inserir** (grupo Gráficos) e escolhe-se o tipo desejado (ex.: Linhas ou Colunas).',
      },
    ],
    correctOption: 'E',
    isAnnulled: false,
    commentary:
      'Questão básica de interface (faixa de opções) do Microsoft Excel 2010. Tópico fora do edital UFMS 2026 para o Cargo 503.',
    legalOrNormativeRef:
      'Documentação Microsoft Excel 2010 — Guia Inserir > Grupo Gráficos.',
    tags: ['informática básica', 'Microsoft Excel', 'gráficos', 'guia Inserir'],
  },
];
