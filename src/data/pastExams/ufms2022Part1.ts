import type { PastExamPassage, PastExamQuestion } from '../../types/pastExams';

export const UFMS_2022_PART1_PASSAGES: PastExamPassage[] = [
  {
    id: 'ufms-2022-txt-1',
    title: 'Texto I — Sinopse de Crônicas da educação',
    subtitle:
      'As questões 04, 05 e 06 referem-se ao seguinte fragmento de texto, extraído de uma sinopse da obra Crônicas da educação, de Nonato Menezes:',
    questionNumbers: [4, 5, 6],
    contentMarkdown: `Nossa escola não tem percebido que a reprovação, em si, gera prejuízo econômico, além de produzir danos sociais e individuais. Estando esse indicador educacional tão longe de **suas** preocupações, há como esperar da nossa escola envolvimento com a gravidez na adolescência, com a normatização do ensino, com a tão comentada e necessária inclusão ou com a atual troca do ensino público por **sua** mercantilização? Mantida a atual dinâmica escolar, visivelmente apartada da rua, a resposta para **essas** (e outras) questões é “não!”, pelo simples fato de estarem fora de **seus** programas, ainda que as exigências sejam prementes e as críticas, inevitáveis.`,
    sourceCitation:
      'Disponível em: https://clubedeautores.com.br/livro/cronicas-da-educacao. Acesso em: 05/03/2022. Com adaptações e grifos nossos.',
  },
  {
    id: 'ufms-2022-txt-2',
    title: 'Texto II — Enunciados i) e ii)',
    subtitle: 'As questões de 10 a 14 referem-se aos seguintes enunciados:',
    questionNumbers: [10, 11, 12, 13, 14],
    contentMarkdown: `**i)** Pesquisadores apresentaram uma teoria que sustenta estudos ainda pouco difundidos, é verdade, mas cuja importância em diferentes esferas da ação humana é inegável.

**ii)** Parece-nos muito natural que uma instituição como o Sesc São Paulo – que tem entre seus compromissos propiciar ambientes mais saudáveis e estimular uma relação afetiva e cuidadosa com o ambiente urbano – tenha promovido a 10ª Conferência Internacional de Educação Ambiental e Sustentabilidade, cujo número de inscritos superou as expectativas.`,
  },
];

export const UFMS_2022_PART1_QUESTIONS: PastExamQuestion[] = [
  {
    id: 'ufms-2022-q01',
    examId: 'ufms-2022-gps',
    number: 1,
    sectionTitle: 'Língua Portuguesa',
    mappedDiscipline: 'POR',
    weight: 1,
    editalRelevance: 'direct',
    editalRelevanceNote:
      'Cobra diretamente concordância, coesão, paronímia e crase, itens expressos no conteúdo de Língua Portuguesa do Edital UFMS 2026.',
    relatedChecklistIds: ['por-04', 'por-05', 'por-15', 'por-17'],
    statement: `Considerando a concordância, a coesão, o emprego de parônimos e o emprego (presença ou ausência) do “acento” indicativo de crase, assinale a alternativa que preenche corretamente as lacunas do enunciado a seguir: “Os títulos apresentados pelo candidato ________ ________ por comissão específica e será ________ pontuação a diferentes categorias, dentre ________ o tempo de serviço prestado ________ Administração Pública (municipal, estadual ou federal) e/ou ________ empresa privada”.`,
    options: [
      {
        key: 'A',
        text: 'serão; aferidos; atribuído; o qual; a; a.',
        explanation:
          'Incorreta. O particípio deve concordar com o sujeito feminino “pontuação” (“atribuída”, não “atribuído”); o pronome relativo retoma “diferentes categorias” (“as quais”, não “o qual”); e antes de “Administração Pública” (determinada) ocorre crase (“à”).',
      },
      {
        key: 'B',
        text: 'será; auferido; atribuída; a qual; à; a.',
        explanation:
          'Incorreta. O sujeito “Os títulos” exige locução verbal no plural (“serão aferidos”); além disso, “auferir” significa obter/lucrar, enquanto o sentido exigido é avaliar/conferir (“aferir”); e “a qual” deveria estar no plural (“as quais”) para retomar “categorias”.',
      },
      {
        key: 'C',
        text: 'serão; auferidos; atribuído; o qual; à; à.',
        explanation:
          'Incorreta. Erra no parônimo (“auferidos” em vez de “aferidos”), na concordância com “pontuação” (“atribuída”), na retomada de “categorias” (“as quais”) e no emprego indevido de crase antes do termo genérico “empresa privada” (“a”).',
      },
      {
        key: 'D',
        text: 'serão; aferidos; atribuída; as quais; à; a.',
        explanation:
          'Correta! “Os títulos” → “serão aferidos” (aferir = conferir/avaliar); “pontuação” (fem. sing.) → “atribuída”; “diferentes categorias” (fem. pl.) → “as quais”; “prestado à Administração Pública” (preposição “a” + artigo “a”); “e/ou a empresa privada” (substantivo tomado em sentido genérico/indeterminado, sem artigo, portanto sem crase).',
      },
      {
        key: 'E',
        text: 'será; aferidos; atribuída; os quais; à; à.',
        explanation:
          'Incorreta. O auxiliar “será” discorda do sujeito plural “Os títulos” (“serão”); “os quais” discorda em gênero de “categorias” (“as quais”); e “empresa privada” está em sentido genérico, dispensando artigo e, logo, a crase.',
      },
    ],
    correctOption: 'D',
    isAnnulled: false,
    commentary:
      'Questão clássica da FAPEC que integra quatro tópicos gramaticais em um único enunciado de preenchimento de lacunas. Destaque para o par parônimo aferir (avaliar, conferir) × auferir (obter vantagem/lucro) e para o contraste de crase entre substantivo determinado (“à Administração Pública”) e genérico (“a empresa privada”).',
    legalOrNormativeRef: 'Gramática Normativa da Língua Portuguesa (concordância, paronímia, pronome relativo e crase).',
    tags: ['concordância', 'parônimos', 'crase', 'coesão'],
  },
  {
    id: 'ufms-2022-q02',
    examId: 'ufms-2022-gps',
    number: 2,
    sectionTitle: 'Língua Portuguesa',
    mappedDiscipline: 'POR',
    weight: 1,
    editalRelevance: 'direct',
    editalRelevanceNote:
      'Acentuação gráfica conforme o Novo Acordo Ortográfico está prevista diretamente no programa de Língua Portuguesa.',
    relatedChecklistIds: ['por-08', 'por-07', 'por-15'],
    statement: `A acentuação da palavra destacada está correta na alternativa:`,
    options: [
      {
        key: 'A',
        text: 'Se saísse **dalí**, não teria para onde ir.',
        explanation:
          'Incorreta. “Dali” é palavra oxítona terminada em “i”, não recebendo acento gráfico (acentuam-se apenas oxítonas terminadas em a(s), e(s), o(s), em/ens).',
      },
      {
        key: 'B',
        text: 'Ainda não descobriu o que **contém** essas caixas?',
        explanation:
          'Incorreta. O sujeito é “essas caixas” (3ª pessoa do plural), de modo que o verbo derivado de “ter” deve receber acento circunflexo: “contêm” (“contém” é singular).',
      },
      {
        key: 'C',
        text: 'Vou **por** o modelo de requerimento na primeira gaveta.',
        explanation:
          'Incorreta. Trata-se do verbo “pôr” (sinônimo de colocar), que manteve o acento diferencial circunflexo no Novo Acordo Ortográfico para distinguir-se da preposição “por”.',
      },
      {
        key: 'D',
        text: 'Você não acha que são muitos os **papéis** sobre sua mesa?',
        explanation:
          'Correta! “Papéis” é oxítona terminada no ditongo aberto “-éi(s)”, que continua obrigatoriamente acentuado após o Novo Acordo Ortográfico (apenas as paroxítonas com “ei” e “oi” abertos perderam o acento, como “ideia” e “heroico”).',
      },
      {
        key: 'E',
        text: 'Ontem ele não **pode** sair mais cedo, mas hoje vai ser liberado.',
        explanation:
          'Incorreta. O advérbio “Ontem” exige o pretérito perfeito do indicativo: “pôde”, que manteve o acento diferencial circunflexo para diferenciar-se de “pode” (presente do indicativo).',
      },
    ],
    correctOption: 'D',
    isAnnulled: false,
    commentary:
      'A FAPEC explora os dois acentos diferenciais obrigatórios mantidos pelo Acordo Ortográfico de 1990 (pôr/por e pôde/pode), o diferencial de número dos derivados de ter/vir (contém/contêm) e a regra dos ditongos abertos em oxítonas (papéis, herói, chapéu).',
    legalOrNormativeRef: 'Acordo Ortográfico da Língua Portuguesa (Decreto nº 6.583/2008), Bases VIII, IX e X.',
    tags: ['acentuação gráfica', 'acordo ortográfico', 'acento diferencial', 'ditongo aberto'],
  },
  {
    id: 'ufms-2022-q03',
    examId: 'ufms-2022-gps',
    number: 3,
    sectionTitle: 'Língua Portuguesa',
    mappedDiscipline: 'POR',
    weight: 1,
    editalRelevance: 'direct',
    editalRelevanceNote:
      'Avalia classes de palavras, sintaxe do período composto e relações semânticas, diretamente previstos no Edital UFMS 2026.',
    relatedChecklistIds: ['por-01', 'por-09', 'por-12', 'por-13'],
    statement: `Para responder à questão **03**, leia este enunciado:

> “O exercício de dar aulas aprimora e fortalece tanto o caráter como a cultura de quem ensina. Ninguém tapeia alunos bem selecionados e bem preparados fingindo saber o que não sabe. Ou o sujeito sabe, ou não segura a turma.”
>
> (BUCCI, Eugênio. Uma aula de Direito e um tropeço. *Época*, nº 955, 13 outubro de 2016, p. 20. Com supressões e adaptações)

Esta questão avalia conhecimentos sobre diferentes itens do conteúdo previsto para a prova. Assinale a alternativa que contém a informação correta.`,
    options: [
      {
        key: 'A',
        text: 'Em “o que não sabe”, a palavra “o” é artigo definido.',
        explanation:
          'Incorreta. Nesse trecho, “o” equivale a “aquilo” (“saber aquilo que não sabe”), funcionando como pronome demonstrativo antecedente do pronome relativo “que”.',
      },
      {
        key: 'B',
        text: 'Em “tanto o caráter como a cultura”, há uma relação de comparação.',
        explanation:
          'Incorreta. A série correlativa “tanto ... como” estabelece relação de adição (soma entre “caráter” e “cultura”), e não de comparação.',
      },
      {
        key: 'C',
        text: 'A oração “de quem ensina” é subordinada substantiva objetiva indireta.',
        explanation:
          'Incorreta. “De quem ensina” não complementa um verbo transitivo indireto; liga-se aos substantivos “caráter” e “cultura”, indicando posse/agente.',
      },
      {
        key: 'D',
        text: 'A oração “de quem ensina” é subordinada substantiva completiva nominal.',
        explanation:
          'Incorreta. Por ligar-se a “caráter” e “cultura” com valor possessivo/agente (= do docente, e não alvo/paciente de um nome transitivo), a oração tem valor de adjunto adnominal (oração adjetiva/relativa livre), não de complemento nominal.',
      },
      {
        key: 'E',
        text: 'No último período, infere-se que a ocorrência do primeiro fato exclui a possibilidade de ocorrência do segundo.',
        explanation:
          'Correta! A conjunção coordenativa alternativa correlativa “Ou ... ou” em “Ou o sujeito sabe, ou não segura a turma” expressa alternância excludente: saber exclui não segurar a turma (e vice-versa).',
      },
    ],
    correctOption: 'E',
    isAnnulled: false,
    commentary:
      'Perfil típico de questão panorâmica da FAPEC, reunindo morfologia (“o” = aquilo → pronome demonstrativo), valor semântico de conectivos (“tanto... como” aditivo; “ou... ou” alternativo excludente) e distinção sintática entre adjunto adnominal e complemento nominal.',
    legalOrNormativeRef: 'Gramática Normativa da Língua Portuguesa (morfossintaxe e período composto).',
    tags: ['pronome demonstrativo', 'conjunções', 'período composto', 'orações coordenadas'],
  },
  {
    id: 'ufms-2022-q04',
    examId: 'ufms-2022-gps',
    number: 4,
    sectionTitle: 'Língua Portuguesa',
    mappedDiscipline: 'POR',
    weight: 1,
    editalRelevance: 'direct',
    editalRelevanceNote:
      'Coesão referencial (pronomes possessivos, demonstrativos e elipse) é tema recorrente e direto no edital de Português.',
    relatedChecklistIds: ['por-04', 'por-09', 'por-15'],
    passageId: 'ufms-2022-txt-1',
    statement: `Assinale a alternativa correta quanto às relações de coesão estabelecidas no texto.`,
    options: [
      {
        key: 'A',
        text: '“suas”, “sua” e “seus” referem-se a “escola”.',
        explanation:
          'Incorreta. Embora “suas” e “seus” retomem “Nossa escola”, o pronome “sua” (em “troca do ensino público por sua mercantilização”) refere-se ao “ensino público” (mercantilização do ensino), e não à escola.',
      },
      {
        key: 'B',
        text: '“esse indicador educacional” retoma “prejuízo econômico”.',
        explanation:
          'Incorreta. “Esse indicador educacional” é uma anáfora encapsuladora/nominal que retoma “a reprovação” (e não o prejuízo econômico por ela gerado).',
      },
      {
        key: 'C',
        text: '“suas” e “seus” referem-se a “Nossa escola”; “sua” refere-se a ensino.',
        explanation:
          'Correta! “Suas preocupações” são as preocupações de “Nossa escola”; “seus programas” são os programas de “Nossa escola”; e “sua mercantilização” é a mercantilização do “ensino” (ensino público).',
      },
      {
        key: 'D',
        text: '“essas [questões]” retoma “gravidez na adolescência”, “normatização do ensino”, “inclusão” e “mercantilização”.',
        explanation:
          'Incorreta. O último elemento enumerado na interrogativa não é apenas “mercantilização”, mas “a atual troca do ensino público por sua mercantilização” (reduzi-lo apenas a “mercantilização” distorce a retomada referencial).',
      },
      {
        key: 'E',
        text: 'Em “estarem fora”, o mecanismo de coesão é a elipse, mas o verbo deveria estar no singular, pois o termo omitido é “rua”.',
        explanation:
          'Incorreta. De fato há elipse do sujeito, mas o termo retomado é “essas (e outras) questões” (plural), e não “rua”; portanto, o infinitivo flexionado “estarem” está corretamente no plural.',
      },
    ],
    correctOption: 'C',
    isAnnulled: false,
    commentary:
      'Para acertar questões de coesão referencial na FAPEC, substitua mentalmente cada possessivo por “de + referente”: preocupações da escola (“suas”), mercantilização do ensino (“sua”) e programas da escola (“seus”).',
    legalOrNormativeRef: 'Gramática Normativa e Linguística Textual (coesão referencial: anáfora e elipse).',
    tags: ['coesão referencial', 'anáfora', 'pronomes possessivos', 'elipse'],
  },
  {
    id: 'ufms-2022-q05',
    examId: 'ufms-2022-gps',
    number: 5,
    sectionTitle: 'Língua Portuguesa',
    mappedDiscipline: 'POR',
    weight: 1,
    editalRelevance: 'direct',
    editalRelevanceNote:
      'Relações semânticas em orações desenvolvidas e reduzidas correspondem diretamente aos itens de período composto e orações reduzidas.',
    relatedChecklistIds: ['por-13', 'por-14', 'por-04'],
    passageId: 'ufms-2022-txt-1',
    statement: `O sentido introduzido pela oração, no respectivo período do texto, está corretamente indicado na alternativa:`,
    options: [
      {
        key: 'A',
        text: '“Estando esse indicador educacional tão longe de suas preocupações”: condição.',
        explanation:
          'Incorreta. No contexto, o período anterior afirma como fato que a escola não percebe a reprovação; assim, a oração reduzida de gerúndio expressa causa (“uma vez que / já que esse indicador está tão longe...”), não condição hipotética.',
      },
      {
        key: 'B',
        text: '“pelo simples fato de estarem fora de seus programas”: causa.',
        explanation:
          'Correta! A expressão “pelo simples fato de” introduz oração reduzida de infinitivo com nítido valor causal (= “porque estão fora de seus programas”), explicando o motivo de a resposta ser “não!”.',
      },
      {
        key: 'C',
        text: '“além de produzir danos sociais e individuais”: causa.',
        explanation:
          'Incorreta. A locução prepositiva “além de” introduz ideia de adição/acréscimo (aos prejuízos econômicos somam-se danos sociais e individuais), não de causa.',
      },
      {
        key: 'D',
        text: '“ainda que as exigências sejam prementes”: tempo.',
        explanation:
          'Incorreta. “Ainda que” é locução conjuntiva subordinativa concessiva (= “embora”, “mesmo que”), não temporal.',
      },
      {
        key: 'E',
        text: '“Mantida a atual dinâmica escolar”: consequência.',
        explanation:
          'Incorreta. A oração reduzida de particípio equivale a “Caso seja mantida / Se mantivermos a atual dinâmica escolar”, indicando condição (não consequência).',
      },
    ],
    correctOption: 'B',
    isAnnulled: false,
    commentary:
      'Questão excelente sobre desdobramento de orações reduzidas (gerúndio, infinitivo e particípio). A técnica mais segura é reescrever a oração reduzida como desenvolvida com um conectivo explícito mantendo o sentido global do parágrafo.',
    legalOrNormativeRef: 'Gramática Normativa da Língua Portuguesa (orações subordinadas adverbiais e reduzidas).',
    tags: ['orações reduzidas', 'orações adverbiais', 'valor semântico', 'causa'],
  },
  {
    id: 'ufms-2022-q06',
    examId: 'ufms-2022-gps',
    number: 6,
    sectionTitle: 'Língua Portuguesa',
    mappedDiscipline: 'POR',
    weight: 1,
    editalRelevance: 'direct',
    editalRelevanceNote:
      'Identificação e classificação contextual das classes de palavras (substantivo × adjetivo).',
    relatedChecklistIds: ['por-09'],
    passageId: 'ufms-2022-txt-1',
    statement: `A única palavra que NÃO foi empregada como substantivo é:`,
    options: [
      {
        key: 'A',
        text: 'indicador.',
        explanation:
          'Incorreta. Em “esse indicador educacional”, “indicador” é o núcleo do sintagma nominal (determinado pelo pronome “esse” e qualificado pelo adjetivo “educacional”), logo é substantivo.',
      },
      {
        key: 'B',
        text: 'dinâmica.',
        explanation:
          'Incorreta. Em “a atual dinâmica escolar”, “dinâmica” é o núcleo nominal precedido de artigo “a” e modificado por “atual” e “escolar”, atuando como substantivo.',
      },
      {
        key: 'C',
        text: 'público.',
        explanation:
          'Correta! Em “do ensino público”, o termo “público” qualifica/especifica o substantivo “ensino”, exercendo função de adjetivo (e não de substantivo).',
      },
      {
        key: 'D',
        text: 'danos.',
        explanation:
          'Incorreta. Em “produzir danos sociais e individuais”, “danos” é substantivo (núcleo do objeto direto, qualificado por “sociais” e “individuais”).',
      },
      {
        key: 'E',
        text: 'troca.',
        explanation:
          'Incorreta. Em “a atual troca do ensino público”, “troca” é substantivo deverbal precedido do artigo “a” e caracterizado por “atual”.',
      },
    ],
    correctOption: 'C',
    isAnnulled: false,
    commentary:
      'Palavras como “público”, “dinâmica” e “indicador” podem ser substantivos ou adjetivos dependendo do contexto. Sempre volte ao texto para identificar qual termo é o núcleo do sintagma nominal (substantivo) e qual o modifica (adjetivo).',
    legalOrNormativeRef: 'Gramática Normativa da Língua Portuguesa (classes de palavras: substantivo e adjetivo).',
    tags: ['classes de palavras', 'substantivo', 'adjetivo', 'morfologia'],
  },
  {
    id: 'ufms-2022-q07',
    examId: 'ufms-2022-gps',
    number: 7,
    sectionTitle: 'Língua Portuguesa',
    mappedDiscipline: 'POR',
    weight: 1,
    editalRelevance: 'direct',
    editalRelevanceNote:
      'Integra regência, crase, coesão (pronomes de tratamento e demonstrativos) e concordância, todos previstos no Edital UFMS 2026.',
    relatedChecklistIds: ['por-15', 'por-16', 'por-17', 'por-04'],
    statement: `Assinale a alternativa correta quanto à regência, ao emprego (presença ou ausência) do “acento” indicativo de crase, à coesão e à concordância.`,
    options: [
      {
        key: 'A',
        text: 'Em resposta a sua solicitação, encaminhamos a Vossa Senhoria, anexos a esta mensagem, os relatórios pertinentes aos projetos de extensão desenvolvidos durante o ano de 2021.',
        explanation:
          'Correta! A crase antes de possessivo feminino singular adjetivo (“a sua”) é facultativa; “sua” (3ª pessoa) harmoniza-se com “Vossa Senhoria”; não há crase antes de “Vossa Senhoria” nem antes de “esta”; o adjetivo “anexos” concorda com “os relatórios”; “esta” indica adequadamente a própria mensagem; e “pertinentes aos projetos ... desenvolvidos” respeita regência e concordância.',
      },
      {
        key: 'B',
        text: 'Em resposta à sua solicitação, encaminhamos à Vossa Senhoria, anexos à esta mensagem, os relatórios pertinentes aos projetos de extensão desenvolvidos durante o ano de 2021.',
        explanation:
          'Incorreta. Ocorre crase proibida antes do pronome de tratamento “Vossa Senhoria” (“a Vossa Senhoria”) e antes do pronome demonstrativo “esta” (“a esta mensagem”).',
      },
      {
        key: 'C',
        text: 'Em resposta a sua solicitação, encaminhamos à Vossa Senhoria, anexa a essa mensagem, os relatórios pertinentes os projetos de extensão desenvolvidos durante o ano de 2021.',
        explanation:
          'Incorreta. Há crase proibida em “à Vossa Senhoria”, erro de concordância em “anexa” (deve ser “anexos”, concordando com “relatórios”), imprecisão no demonstrativo “essa” (preferível “esta”) e erro de regência nominal em “pertinentes os projetos” (falta a preposição “a”: “aos projetos”).',
      },
      {
        key: 'D',
        text: 'Em resposta a vossa solicitação, encaminhamos a Vossa Senhoria, anexo a essa mensagem, os relatórios pertinente aos projetos de extensão desenvolvido durante o ano de 2021.',
        explanation:
          'Incorreta. Mistura possessivo de 2ª pessoa (“vossa”) com pronome de tratamento “Vossa Senhoria” (que exige 3ª pessoa: “sua”); além disso, apresenta erros de concordância nominal em “anexo” (“anexos”), “pertinente” (“pertinentes”) e “desenvolvido” (“desenvolvidos”).',
      },
      {
        key: 'E',
        text: 'Em resposta à vossa solicitação, encaminhamos à Vossa Senhoria, anexos a esta mensagem, os relatórios pertinente os projetos de extensão desenvolvidos durante o ano de 2021.',
        explanation:
          'Incorreta. Emprega “vossa” em vez de “sua”, usa crase proibida em “à Vossa Senhoria”, erra na concordância em “pertinente” (“pertinentes”) e omite a preposição exigida por “pertinentes” em “os projetos” (“aos projetos”).',
      },
    ],
    correctOption: 'A',
    isAnnulled: false,
    commentary:
      'Questão com cara de redação oficial: lembre-se de que pronomes de tratamento (Vossa Senhoria, Vossa Excelência) levam concordância verbal e pronominal na 3ª pessoa (“sua solicitação”, nunca “vossa solicitação”), não admitem crase (exceto senhora, senhorita e dona) e “anexo” é adjetivo variável (só “em anexo” é invariável).',
    legalOrNormativeRef: 'Gramática Normativa e Manual de Redação da Presidência da República (pronomes de tratamento).',
    tags: ['crase', 'concordância nominal', 'regência nominal', 'pronomes de tratamento'],
  },
  {
    id: 'ufms-2022-q08',
    examId: 'ufms-2022-gps',
    number: 8,
    sectionTitle: 'Língua Portuguesa',
    mappedDiscipline: 'POR',
    weight: 1,
    editalRelevance: 'direct',
    editalRelevanceNote:
      'Gêneros e tipos textuais constituem item expresso (P1) no edital de Língua Portuguesa da UFMS 2026.',
    relatedChecklistIds: ['por-02', 'por-11'],
    statement: `Considere o seguinte fragmento de texto para responder à questão **08**:

> Para se tornar alguém compassivo ou melhorar seus atos de compaixão, não julgue as pessoas; procure ser alguém melhor; valorize o que os outros sentem; tenha iniciativa para ajudar gratuitamente; deixe de lado a raiva, a agressividade e a ironia e faça o melhor para promover um ambiente sereno em casa, no trabalho, na sua comunidade [...].
>
> (SOUZA, Cesar Vasconcellos de. Compaixão e saúde mental. *Vida e saúde*, ano 83, nº 11, p. 41)

As sequências em que se estrutura o texto são do tipo:`,
    options: [
      {
        key: 'A',
        text: 'argumentativo.',
        explanation:
          'Incorreta. A sequência argumentativa defende uma tese por meio de provas, justificativas e contra-argumentos, o que não ocorre no fragmento.',
      },
      {
        key: 'B',
        text: 'dissertativo.',
        explanation:
          'Incorreta. O tipo dissertativo (expositivo ou argumentativo) analisa e discute conceitos ou pontos de vista, sem centrar-se em comandos diretos ao interlocutor.',
      },
      {
        key: 'C',
        text: 'descritivo.',
        explanation:
          'Incorreta. A sequência descritiva retrata características físicas, psicológicas ou espaciais de seres, objetos ou cenários, com predomínio de adjetivos e verbos de estado.',
      },
      {
        key: 'D',
        text: 'narrativo.',
        explanation:
          'Incorreta. A sequência narrativa relata ações/fatos situados no tempo e no espaço, protagonizados por personagens em torno de um enredo.',
      },
      {
        key: 'E',
        text: 'injuntivo.',
        explanation:
          'Correta! O fragmento emprega sucessivos verbos no modo imperativo (“não julgue”, “procure”, “valorize”, “tenha”, “deixe”, “faça”) para instruir, orientar e aconselhar a conduta do leitor — marca clássica do tipo textual injuntivo.',
      },
    ],
    correctOption: 'E',
    isAnnulled: false,
    commentary:
      'Sempre que um texto orienta o leitor sobre “como agir” ou “como fazer” por meio de verbos no imperativo (ou infinitivo/futuro do presente com valor de ordem/conselho), a tipologia predominante é a injuntiva (receitas, manuais, editais, textos de autoajuda).',
    legalOrNormativeRef: 'Linguística Textual (tipologias/sequências textuais: narrativa, descritiva, dissertativa, expositiva, argumentativa e injuntiva).',
    tags: ['tipologia textual', 'texto injuntivo', 'modo imperativo'],
  },
  {
    id: 'ufms-2022-q09',
    examId: 'ufms-2022-gps',
    number: 9,
    sectionTitle: 'Língua Portuguesa',
    mappedDiscipline: 'POR',
    weight: 1,
    editalRelevance: 'direct',
    editalRelevanceNote:
      'Pontuação (especialmente vírgula em orações intercaladas e proibição entre sujeito/verbo/complemento) é item direto do edital.',
    relatedChecklistIds: ['por-19', 'por-13'],
    statement: `A pontuação está correta na alternativa:`,
    options: [
      {
        key: 'A',
        text: 'O quadrinista Dash Shaw disse que quando alguém lhe pergunta o que faz? Ele responde que, é cartunista ou romancista gráfico.',
        explanation:
          'Incorreta. Emprega ponto de interrogação indevido em frase interrogativa indireta (“o que faz”), fragmenta indevidamente o período, omite as vírgulas da oração temporal intercalada e separa a conjunção “que” do verbo “é” com vírgula.',
      },
      {
        key: 'B',
        text: 'O quadrinista Dash Shaw disse que, quando alguém lhe pergunta o que faz, ele responde que é cartunista ou romancista gráfico.',
        explanation:
          'Correta! A oração subordinada adverbial temporal intercalada (“quando alguém lhe pergunta o que faz”) está devidamente isolada por duas vírgulas entre a conjunção integrante “que” e o sujeito “ele”, sem vírgulas proibidas entre sujeito, verbo e complementos.',
      },
      {
        key: 'C',
        text: 'O quadrinista Dash Shaw disse: que quando alguém lhe pergunta “o que faz?”. Ele responde que, é cartunista ou romancista gráfico.',
        explanation:
          'Incorreta. Os dois-pontos não se usam antes da conjunção integrante “que” em discurso indireto; o ponto final após as aspas quebra a estrutura sintática; e há vírgula proibida após “que” (“responde que, é”).',
      },
      {
        key: 'D',
        text: 'O quadrinista Dash Shaw, disse que quando alguém lhe pergunta o que faz, ele responde, que é cartunista ou romancista gráfico.',
        explanation:
          'Incorreta. Separa sujeito e verbo com vírgula (“Dash Shaw, disse”), omite a primeira vírgula da oração temporal intercalada (antes de “quando”) e separa verbo e oração objetiva direta com vírgula (“responde, que”).',
      },
      {
        key: 'E',
        text: 'O quadrinista Dash Shaw disse que, quando alguém lhe pergunta o que faz ele responde, que é cartunista ou romancista gráfico.',
        explanation:
          'Incorreta. Desloca a segunda vírgula da oração temporal intercalada para depois de “responde” — o correto é fechá-la após “faz” (“...o que faz, ele responde que é...”), evitando separar o verbo “responde” de seu objeto direto.',
      },
    ],
    correctOption: 'B',
    isAnnulled: false,
    commentary:
      'Dica de ouro para vírgulas duplas: ao remover a oração intercalada (“quando alguém lhe pergunta o que faz”), o período restante deve ficar perfeitamente legível e sem vírgula solta: “O quadrinista Dash Shaw disse que ele responde que é cartunista ou romancista gráfico.”',
    legalOrNormativeRef: 'Gramática Normativa da Língua Portuguesa (emprego da vírgula em orações adverbiais intercaladas).',
    tags: ['pontuação', 'vírgula', 'oração intercalada', 'oração adverbial'],
  },
  {
    id: 'ufms-2022-q10',
    examId: 'ufms-2022-gps',
    number: 10,
    sectionTitle: 'Língua Portuguesa',
    mappedDiscipline: 'POR',
    weight: 1,
    editalRelevance: 'direct',
    editalRelevanceNote:
      'Emprego e concordância do pronome relativo “cujo” na coesão referencial — tema direto e favorito da FAPEC.',
    relatedChecklistIds: ['por-04', 'por-09', 'por-15'],
    passageId: 'ufms-2022-txt-2',
    statement: `O comentário sobre relações de coesão estabelecidas no respectivo enunciado é correto na alternativa:`,
    options: [
      {
        key: 'A',
        text: 'em i), o pronome “cuja” retoma o termo antecedente “estudos” e está no feminino singular porque concorda com o termo subsequente “importância”.',
        explanation:
          'Correta! Em “estudos ainda pouco difundidos, é verdade, mas cuja importância ... é inegável”, o sentido é “a importância dos estudos”. O pronome relativo “cujo(a)(s)” retoma o possuidor antecedente (“estudos”) e concorda em gênero e número com a coisa possuída subsequente (“importância”).',
      },
      {
        key: 'B',
        text: 'em ii), o pronome “cujo” retoma “10ª Conferência Internacional de Educação Ambiental e Sustentabilidade”, devendo, portanto, ser substituído por “a qual”.',
        explanation:
          'Incorreta. O referente é de fato “10ª Conferência...”, mas “cujo” não pode ser substituído por “a qual”, pois exprime relação de posse (“o número de inscritos da 10ª Conferência”) e concorda com o substantivo seguinte (“número”).',
      },
      {
        key: 'C',
        text: 'em ii), o pronome “cujo” está no masculino singular porque retoma “Sesc São Paulo”.',
        explanation:
          'Incorreta. “Cujo” está no masculino singular porque concorda com o termo subsequente “número”, e seu referente é “10ª Conferência Internacional de Educação Ambiental e Sustentabilidade”, não “Sesc São Paulo”.',
      },
      {
        key: 'D',
        text: 'em i), os pronomes relativos “que” e “cuja” retomam o mesmo referente: “teoria”.',
        explanation:
          'Incorreta. “Que” retoma “uma teoria” (a teoria sustenta estudos), enquanto “cuja” retoma “estudos” (estudos pouco difundidos, mas de importância inegável).',
      },
      {
        key: 'E',
        text: 'em i), o pronome “cuja” poderia ser substituído por “onde a”.',
        explanation:
          'Incorreta. O pronome relativo “onde” só retoma antecedentes que indicam lugar físico e não expressa posse; além disso, “cujo” jamais admite artigo depois de si (“cujo o/a” é incorreto).',
      },
    ],
    correctOption: 'A',
    isAnnulled: false,
    commentary:
      'Regra de ouro do pronome relativo “cujo”: (1) estabelece relação de posse entre o antecedente e o consequente; (2) concorda em gênero e número com o termo seguinte (possuído), nunca com o antecedente (possuidor); (3) não admite artigo posposto.',
    legalOrNormativeRef: 'Gramática Normativa da Língua Portuguesa (emprego do pronome relativo “cujo”).',
    tags: ['pronome relativo', 'cujo', 'coesão referencial', 'concordância'],
  },
  {
    id: 'ufms-2022-q11',
    examId: 'ufms-2022-gps',
    number: 11,
    sectionTitle: 'Língua Portuguesa',
    mappedDiscipline: 'POR',
    weight: 1,
    editalRelevance: 'direct',
    editalRelevanceNote:
      'Classificação de orações subordinadas adjetivas (restritivas × explicativas) e sua relação com a pontuação.',
    relatedChecklistIds: ['por-13', 'por-19'],
    passageId: 'ufms-2022-txt-2',
    statement: `Sobre as orações subordinadas adjetivas “cuja importância em diferentes esferas da ação humana é inegável”, em i), e “que tem entre seus compromissos” e “cujo número de inscritos superou as expectativas”, em ii), é correto afirmar que:`,
    options: [
      {
        key: 'A',
        text: 'as três são restritivas.',
        explanation:
          'Incorreta. A segunda (isolada por travessões) e a terceira (precedida de vírgula após referente único e determinado) são explicativas.',
      },
      {
        key: 'B',
        text: 'as três são explicativas.',
        explanation:
          'Incorreta. A primeira (“cuja importância... é inegável”) coordena-se ao modificador restritivo “ainda pouco difundidos”, especificando “estudos” (a vírgula isola a intercalação “é verdade” e precede “mas”).',
      },
      {
        key: 'C',
        text: 'a primeira é explicativa; a segunda e a terceira são restritivas.',
        explanation:
          'Incorreta. Inverte exatamente as classificações: a primeira é restritiva, enquanto a segunda e a terceira são explicativas.',
      },
      {
        key: 'D',
        text: 'a segunda e a terceira são explicativas; a primeira é restritiva.',
        explanation:
          'Correta! Em ii), “– que tem entre seus compromissos... –” (entre travessões) e “, cujo número de inscritos superou as expectativas” (após vírgula, comentando evento específico) são explicativas. Em i), “cuja importância... é inegável” une-se por “mas” a “ainda pouco difundidos” para delimitar que tipo de estudos a teoria sustenta, sendo restritiva.',
      },
      {
        key: 'E',
        text: 'a primeira e a terceira são restritivas; a segunda é explicativa.',
        explanation:
          'Incorreta. A terceira oração está separada por vírgula e acrescenta informação acessória a um evento já individualizado (“10ª Conferência...”), sendo explicativa.',
      },
    ],
    correctOption: 'D',
    isAnnulled: false,
    commentary:
      'Atenção à pegadinha visual em i): a vírgula antes de “mas cuja importância...” não torna a oração explicativa — ela ocorre pela intercalação de “é verdade” e pela presença da conjunção adversativa “mas”. Já travessões duplos em ii) cumprem papel equivalente às vírgulas das adjetivas explicativas.',
    legalOrNormativeRef: 'Gramática Normativa da Língua Portuguesa (orações subordinadas adjetivas restritivas e explicativas).',
    tags: ['orações adjetivas', 'restritiva', 'explicativa', 'pontuação'],
  },
  {
    id: 'ufms-2022-q12',
    examId: 'ufms-2022-gps',
    number: 12,
    sectionTitle: 'Língua Portuguesa',
    mappedDiscipline: 'POR',
    weight: 1,
    editalRelevance: 'direct',
    editalRelevanceNote:
      'Concordância verbal/nominal com núcleo de sujeito preposicionado e acentuação de “tem/têm”.',
    relatedChecklistIds: ['por-15', 'por-08'],
    passageId: 'ufms-2022-txt-2',
    statement: `Considerando relações de concordância (verbal ou nominal) nos enunciados, assinale a alternativa que contém a informação correta.`,
    options: [
      {
        key: 'A',
        text: 'Em ii), a forma verbal “superou” deveria estar no plural para concordar com “inscritos”.',
        explanation:
          'Incorreta. O núcleo do sujeito “cujo número de inscritos” é “número” (singular), levando o verbo “superou” ao singular (“de inscritos” é adjunto adnominal preposicionado).',
      },
      {
        key: 'B',
        text: 'Em ii), a forma verbal “tem” poderia estar no plural, concordando com “compromissos”.',
        explanation:
          'Incorreta. “Entre seus compromissos” é termo preposicionado (não sujeito). O sujeito de “tem” é o relativo “que”, cujo antecedente está no singular.',
      },
      {
        key: 'C',
        text: 'Em ii), a forma verbal “superou” deveria estar no plural para concordar com “expectativas”.',
        explanation:
          'Incorreta. “As expectativas” exerce função de objeto direto do verbo “superou”, e o verbo nunca concorda com seu objeto direto.',
      },
      {
        key: 'D',
        text: 'Em i), a construção “é inegável” poderia estar no plural (“são inegáveis”), concordando com “esferas”.',
        explanation:
          'Incorreta. O núcleo do sujeito é “importância” (singular); “em diferentes esferas da ação humana” é termo preposicionado que não comanda a concordância verbal nem do predicativo.',
      },
      {
        key: 'E',
        text: 'Em ii), a forma verbal “tem” não está graficamente acentuada porque está no singular, concordando com o sujeito a que se relaciona.',
        explanation:
          'Correta! Em “uma instituição como o Sesc São Paulo – que tem...”, o sujeito “que” retoma referente no singular (“uma instituição como o Sesc São Paulo”), razão pela qual o verbo “ter” fica na 3ª pessoa do singular (“tem”, sem acento circunflexo; no plural seria “têm”).',
      },
    ],
    correctOption: 'E',
    isAnnulled: false,
    commentary:
      'Regra essencial de concordância verbal: o núcleo do sujeito nunca é preposicionado. Por isso, termos como “de inscritos”, “entre seus compromissos” e “em diferentes esferas” não puxam o verbo para o plural.',
    legalOrNormativeRef: 'Gramática Normativa da Língua Portuguesa (concordância verbal com pronome relativo “que” e núcleo do sujeito).',
    tags: ['concordância verbal', 'núcleo do sujeito', 'tem e têm', 'acentuação'],
  },
  {
    id: 'ufms-2022-q13',
    examId: 'ufms-2022-gps',
    number: 13,
    sectionTitle: 'Língua Portuguesa',
    mappedDiscipline: 'POR',
    weight: 1,
    editalRelevance: 'direct',
    editalRelevanceNote:
      'Avalia coesão lexical, regência, crase e oração subordinada substantiva subjetiva — todos itens expressos no edital.',
    relatedChecklistIds: ['por-13', 'por-16', 'por-17', 'por-04', 'por-05'],
    passageId: 'ufms-2022-txt-2',
    statement: `Esta questão incide sobre o enunciado ii) e avalia conhecimentos sobre diferentes itens do conteúdo previsto para a prova. Assinale a alternativa correta.`,
    options: [
      {
        key: 'A',
        text: 'A relação de coesão referencial entre “instituição” e “Sesc São Paulo” é estabelecida por sinonímia.',
        explanation:
          'Incorreta. Trata-se de relação de hiperonímia/hiponímia (“instituição” é termo genérico/hiperônimo e “Sesc São Paulo” é termo específico/hipônimo), e não de sinonímia.',
      },
      {
        key: 'B',
        text: 'O “a”, em “chamar a atenção”, deveria receber “acento” indicativo de crase.',
        explanation:
          'Incorreta. Além de a expressão “chamar a atenção” não constar no enunciado ii), o verbo “chamar” nessa construção é transitivo direto, havendo apenas artigo definido “a” (sem preposição, logo sem crase).',
      },
      {
        key: 'C',
        text: 'Deveria ter sido usado “acento” indicativo de crase em “as expectativas”.',
        explanation:
          'Incorreta. O verbo “superar” é transitivo direto (“superou o quê?” → “as expectativas”); não há preposição “a”, apenas artigo definido feminino plural.',
      },
      {
        key: 'D',
        text: 'O “a”, em “promovido a”, deveria receber “acento” indicativo de crase.',
        explanation:
          'Incorreta. O verbo “promover” é transitivo direto (“tenha promovido o quê?” → “a 10ª Conferência...”); o “a” é mero artigo definido feminino singular, sem crase.',
      },
      {
        key: 'E',
        text: 'Há, no enunciado, uma oração subordinada substantiva subjetiva.',
        explanation:
          'Correta! Em “Parece-nos muito natural [que uma instituição como o Sesc São Paulo ... tenha promovido a 10ª Conferência ...]”, a oração iniciada pela conjunção integrante “que” funciona como sujeito da oração principal (“Isso nos parece muito natural”), sendo uma oração subordinada substantiva subjetiva.',
      },
    ],
    correctOption: 'E',
    isAnnulled: false,
    commentary:
      'Construções formadas por verbo de ligação + predicativo do sujeito (“Parece-nos muito natural que...”, “É importante que...”, “Convém que...”) introduzem classicamente orações subordinadas substantivas subjetivas. Substitua toda a oração por “ISSO” para confirmar a função de sujeito.',
    legalOrNormativeRef: 'Gramática Normativa da Língua Portuguesa (orações subordinadas substantivas, regência e crase).',
    tags: ['oração subjetiva', 'crase', 'regência verbal', 'hiperonímia'],
  },
  {
    id: 'ufms-2022-q14',
    examId: 'ufms-2022-gps',
    number: 14,
    sectionTitle: 'Língua Portuguesa',
    mappedDiscipline: 'POR',
    weight: 1,
    editalRelevance: 'direct',
    editalRelevanceNote:
      'Emprego dos sinais de pontuação (vírgula e travessão) e seus efeitos de sentido.',
    relatedChecklistIds: ['por-19', 'por-13', 'por-12'],
    passageId: 'ufms-2022-txt-2',
    statement: `Sobre o emprego de sinais de pontuação no(s) enunciado(s), está correta a informação contida na alternativa:`,
    options: [
      {
        key: 'A',
        text: 'em i), o não emprego de vírgula antes de “que sustenta estudos ainda pouco difundidos” deixa pressuposto o sentido restritivo da oração.',
        explanation:
          'Correta! Sem vírgula antes do pronome relativo, a oração subordinada adjetiva é restritiva, delimitando o universo de “uma teoria” àquela específica que sustenta estudos ainda pouco difundidos.',
      },
      {
        key: 'B',
        text: 'em ii), os travessões são usados para indicar mudança de interlocutor.',
        explanation:
          'Incorreta. Os travessões duplos em ii) isolam uma oração subordinada adjetiva explicativa intercalada (papel semelhante ao de vírgulas ou parênteses), e não diálogo ou troca de falante.',
      },
      {
        key: 'C',
        text: 'na segunda oração em ii), poderia haver vírgula após “que” (“que, uma instituição”).',
        explanation:
          'Incorreta. Não se coloca vírgula isolada entre a conjunção integrante “que” e o sujeito de sua oração (“uma instituição”). A vírgula após “que” só ocorreria se houvesse um termo intercalado entre duas vírgulas.',
      },
      {
        key: 'D',
        text: 'em i), as vírgulas são usadas para isolar um aposto.',
        explanation:
          'Incorreta. Em “, é verdade,”, há verbo (“é”); as vírgulas isolam uma oração intercalada (ou interferente) de caráter ressalvativo, e não um aposto.',
      },
      {
        key: 'E',
        text: 'em i), deveria haver vírgula após a conjunção “mas”.',
        explanation:
          'Incorreta. A vírgula é empregada antes da conjunção adversativa “mas”, não depois dela (só há vírgula após “mas” quando seguida imediatamente de termo intercalado entre vírgulas).',
      },
    ],
    correctOption: 'A',
    isAnnulled: false,
    commentary:
      'Questão que reforça a distinção prática da vírgula em adjetivas (sem vírgula = restritiva; com vírgula = explicativa) e a diferença entre aposto (termo nominal explicativo) e oração intercalada/interferente (“é verdade”, estruturada com verbo).',
    legalOrNormativeRef: 'Gramática Normativa da Língua Portuguesa (pontuação: vírgula e travessão).',
    tags: ['pontuação', 'vírgula', 'travessão', 'oração restritiva'],
  },
  {
    id: 'ufms-2022-q15',
    examId: 'ufms-2022-gps',
    number: 15,
    sectionTitle: 'Língua Portuguesa',
    mappedDiscipline: 'POR',
    weight: 1,
    editalRelevance: 'direct',
    editalRelevanceNote:
      'Emprego e efeitos de sentido dos tempos e modos verbais (item expresso em P2 do Edital UFMS 2026).',
    relatedChecklistIds: ['por-11', 'por-01'],
    statement: `A questão **15** refere-se ao seguinte fragmento de texto:

> [...]
>
> Ela, então, permaneceu à espera. Estava perdida, desesperada. Sentia um medo aterrador.
>
> [...]
>
> Ela deixara às pressas Três Lagoas, onde as pessoas costumavam comemorar a “brisa gostosa” quando a temperatura baixava para 30°C. Era, em meados dos anos 1970, uma pequena cidade, quase uma vila, com estilo de vida muito simples. Só mais tarde o local conheceria as vantagens do progresso, que chegaria, sobretudo, com a usina hidrelétrica de Jupiá, inaugurada em 1974, e a interligação viária com o interior paulista. [...]
>
> (MARQUES, Jairo. *Malacabado*: a história de um jornalista sobre rodas. São Paulo: Três Estrelas, 2016. p. 15)

Sobre o emprego de tempos verbais, está correto o comentário contido na alternativa:`,
    options: [
      {
        key: 'A',
        text: 'o uso do futuro do pretérito em “conheceria” e “chegaria” produz efeito de fantasia ou de processos sobre cuja concretização o autor lança dúvidas.',
        explanation:
          'Incorreta. Nesse contexto narrativo, o futuro do pretérito indica o “futuro no passado” — fatos efetivamente ocorridos, posteriores ao marco temporal passado de referência (meados dos anos 1970), sem sentido de dúvida ou fantasia.',
      },
      {
        key: 'B',
        text: 'em “estava”, “sentia” e “costumavam”, o uso do pretérito imperfeito produz efeito de fatos que se repetiam com frequência.',
        explanation:
          'Incorreta. Embora os três verbos estejam no pretérito imperfeito do indicativo, apenas “costumavam” denota hábito/repetição; “estava” e “sentia” descrevem estados psicológicos contínuos/durativos da personagem na cena de espera.',
      },
      {
        key: 'C',
        text: 'em “deixara”, o pretérito mais-que-perfeito expressa fatos anteriores a “costumavam”, “baixava”, “conheceria” e “chegaria”.',
        explanation:
          'Incorreta. “Costumavam” e “baixava” retratam hábitos locais simultâneos/anteriores à partida da personagem, e não posteriores a “deixara”.',
      },
      {
        key: 'D',
        text: 'por meio do pretérito mais-que-perfeito, em “deixara”, representa-se um fato anterior aos narrados no parágrafo precedente.',
        explanation:
          'Correta! O pretérito mais-que-perfeito simples (“deixara” = “tinha/havia deixado”) marca o “passado do passado”: a partida às pressas de Três Lagoas ocorreu antes de ela permanecer à espera, perdida e com medo (fatos narrados no parágrafo anterior).',
      },
      {
        key: 'E',
        text: 'em “Era”, o uso do pretérito imperfeito produz o mesmo efeito de repetição que ocorre em “costumavam” e “permaneceu”.',
        explanation:
          'Incorreta. “Era” expressa característica/descrição permanente da cidade naquela época (não repetição), e “permaneceu” está no pretérito perfeito do indicativo (ação concluída), não no imperfeito.',
      },
    ],
    correctOption: 'D',
    isAnnulled: false,
    commentary:
      'Questão de alto nível sobre semântica dos tempos do indicativo: pretérito perfeito (fato pontual/concluído: “permaneceu”), pretérito imperfeito (estado durativo: “estava”, “sentia”, “era”; ou hábito: “costumavam”), pretérito mais-que-perfeito (passado anterior a outro passado: “deixara”) e futuro do pretérito narrativo (fato posterior a um marco passado: “conheceria”, “chegaria”).',
    legalOrNormativeRef: 'Gramática Normativa da Língua Portuguesa (emprego e valor semântico dos tempos verbais).',
    tags: ['tempos verbais', 'mais-que-perfeito', 'pretérito imperfeito', 'futuro do pretérito'],
  },
];
