import type { PastExamPassage, PastExamQuestion } from '../../types/pastExams';

export const UFMS_2022_PART2_PASSAGES: PastExamPassage[] = [
  {
    id: 'ufms-2022-txt-ing',
    title: 'Text I',
    subtitle: 'Read Text I to answer questions 26 to 30.',
    questionNumbers: [26, 27, 28, 29, 30],
    contentMarkdown: `Quality of life is a highly subjective measure of happiness that is an essential component of many financial decisions. Factors that play a role in the quality of life vary according to personal preferences, but they often include financial security, job satisfaction, family life, health, and safety.

Financial decisions can often involve a tradeoff wherein quality of life is decreased to save money or earn more money. Conversely, quality of life can be increased by spending more money.

Quality of life is a non-financial component associated with job and life satisfaction. When used in a work-related way, qualify of life often refers to the time and ability to do the thing you enjoy. If a job pays a lot of money but requires so many working hours that the worker cannot enjoy any of the money earned, that is a poor quality of life.

If a job provides time to enjoy life but leaves the worker too tired, injured, stressed out, or otherwise unable to enjoy their earnings, this is another detriment to the quality of life. Today, it is common to weigh both salary and quality of life when considering how good or bad a job is.

These markers may include access to good healthcare, loving relationships, meaningful work or volunteerism, making time for hobbies you enjoy, good rest, healthy food, and the ability to perform an enjoyable form of exercise all help to improve the quality of one's life.

In addition, studies have found that practicing gratitude, meditation, and treating any mental health disorders, can improve your quality of life. Experts recommended adequate sleep (at the very least seven hours per night) to improve the quality of life and better control mood and energy levels`,
    sourceCitation:
      'Texto Adaptado. Disponível em: <https://www.investopedia.com/terms/q/quality-of-life.asp>. Acesso em: 2 mar. 2022',
  },
];

export const UFMS_2022_PART2_QUESTIONS: PastExamQuestion[] = [
  {
    id: 'ufms-2022-q16',
    examId: 'ufms-2022-gps',
    number: 16,
    sectionTitle:
      'Legislação Relativa ao Servidor e à Instituição e Ética no Serviço Público',
    mappedDiscipline: 'LEG',
    weight: 2,
    editalRelevance: 'direct',
    relatedChecklistIds: ['leg-02'],
    statement:
      'De acordo com o Regime Jurídico dos Servidores Públicos Federais, é correto afirmar que:',
    options: [
      {
        key: 'A',
        text: 'reversão é a investidura do servidor em cargo de atribuições e responsabilidades compatíveis com a limitação que tenha sofrido em sua capacidade física ou mental, verificada em inspeção médica.',
        explanation:
          'Incorreta. Esse é o conceito de readaptação (Lei nº 8.112/1990, art. 24). Já a reversão é o retorno à atividade de servidor aposentado (art. 25).',
      },
      {
        key: 'B',
        text: 'readaptação é o retorno à atividade de servidor aposentado por invalidez, quando junta médica oficial declarar insubsistentes os motivos da aposentadoria.',
        explanation:
          'Incorreta. Esse é o conceito de reversão por invalidez (Lei nº 8.112/1990, art. 25, I), e não de readaptação (art. 24).',
      },
      {
        key: 'C',
        text: 'recondução é retorno à atividade de servidor em disponibilidade mediante aproveitamento obrigatório em cargo de atribuições e vencimentos compatíveis com o anteriormente ocupado.',
        explanation:
          'Incorreta. A banca descreveu o aproveitamento (Lei nº 8.112/1990, art. 30). A recondução é o retorno do servidor estável ao cargo anteriormente ocupado, decorrente de inabilitação em estágio probatório relativo a outro cargo ou de reintegração do anterior ocupante (art. 29).',
      },
      {
        key: 'D',
        text: 'aproveitamento é o deslocamento do servidor, a pedido ou de ofício, no âmbito do mesmo quadro, com ou sem mudança de sede.',
        explanation:
          'Incorreta. Esse é o conceito de remoção (Lei nº 8.112/1990, art. 36), que é forma de deslocamento — e não de provimento derivado.',
      },
      {
        key: 'E',
        text: 'reintegração é a reinvestidura do servidor estável no cargo anteriormente ocupado ou no cargo resultante de sua transformação, quando invalidada a sua demissão por decisão administrativa ou judicial, com ressarcimento de todas as vantagens.',
        explanation:
          'Correta! Reproduz fielmente o conceito legal de reintegração previsto no art. 28 da Lei nº 8.112/1990.',
      },
    ],
    correctOption: 'E',
    isAnnulled: false,
    commentary:
      'Questão clássica da FAPEC de troca direta de definições entre as formas de provimento derivado da Lei nº 8.112/1990 (arts. 24 a 30) e remoção (art. 36). Memorize os mnemônicos-chave: readaptação = limitação física/mental; reversão = retorno do aposentado; reintegração = servidor estável cuja demissão foi invalidada; recondução = retorno ao cargo anterior; aproveitamento = retorno da disponibilidade.',
    legalOrNormativeRef: 'Lei nº 8.112/1990, arts. 24, 25, 28, 29, 30 e 36',
    tags: ['Lei 8.112/1990', 'provimento derivado', 'reintegração', 'deslocamento'],
  },
  {
    id: 'ufms-2022-q17',
    examId: 'ufms-2022-gps',
    number: 17,
    sectionTitle:
      'Legislação Relativa ao Servidor e à Instituição e Ética no Serviço Público',
    mappedDiscipline: 'LEG',
    weight: 2,
    editalRelevance: 'direct',
    relatedChecklistIds: ['leg-02'],
    statement:
      'Em relação aos direitos e às vantagens dos servidores públicos federais, o Regime Jurídico dos Servidores Públicos Federais estabelece que:',
    options: [
      {
        key: 'A',
        text: 'vencimento é a retribuição pecuniária do cargo efetivo, acrescido das vantagens financeiras, de natureza indenizatória, previstas em Lei.',
        explanation:
          'Incorreta. Vencimento é a retribuição pecuniária pelo exercício de cargo público, com valor fixado em lei (art. 40). Remuneração é o vencimento do cargo efetivo acrescido das vantagens pecuniárias permanentes — não indenizatórias — estabelecidas em lei (art. 41).',
      },
      {
        key: 'B',
        text: 'o servidor em débito com o erário não poderá ser demitido, exonerado ou ter sua aposentadoria ou disponibilidade cassada até que haja a quitação do débito.',
        explanation:
          'Incorreta. O débito não impede a demissão, exoneração ou cassação; nos termos do art. 47 da Lei nº 8.112/1990, o servidor nessas condições terá o prazo de 60 (sessenta) dias para quitar o débito.',
      },
      {
        key: 'C',
        text: 'o vencimento, a remuneração e o provento não serão objeto de arresto, sequestro ou penhora, exceto nos casos de prestação de alimentos resultante de decisão judicial.',
        explanation:
          'Correta! Reprodução literal do art. 48 da Lei nº 8.112/1990, que consagra a impenhorabilidade alimentar com a exceção expressa de prestação de alimentos fixada judicialmente.',
      },
      {
        key: 'D',
        text: 'as indenizações recebidas pelo servidor público federal, por período superior a 36 meses, incorporam-se automaticamente ao vencimento ou provento.',
        explanation:
          'Incorreta. Segundo o art. 49, § 1º, da Lei nº 8.112/1990, as indenizações não se incorporam ao vencimento ou provento para qualquer efeito, independentemente do tempo de recebimento.',
      },
      {
        key: 'E',
        text: 'as vantagens pecuniárias serão computadas e acumuladas, para efeito de concessão de outros acréscimos pecuniários ulteriores, sob o mesmo título ou idêntico fundamento.',
        explanation:
          'Incorreta. Tanto o art. 50 da Lei nº 8.112/1990 quanto o art. 37, XIV, da CF/1988 vedam o chamado "efeito cascata": as vantagens pecuniárias não serão computadas nem acumuladas para concessão de acréscimos pecuniários ulteriores sob o mesmo título ou idêntico fundamento.',
      },
    ],
    correctOption: 'C',
    isAnnulled: false,
    commentary:
      'Cobrança literal do Título III (Dos Direitos e Vantagens — arts. 40 a 50) da Lei nº 8.112/1990. Observe o padrão da FAPEC de inverter proibições expressas ("não se incorporam", "não serão computadas") e criar exceções ou prazos fictícios (como "36 meses").',
    legalOrNormativeRef:
      'Lei nº 8.112/1990, arts. 40, 41, 47, 48, 49 (§ 1º) e 50',
    tags: [
      'Lei 8.112/1990',
      'vencimento e remuneração',
      'impenhorabilidade',
      'vantagens pecuniárias',
    ],
  },
  {
    id: 'ufms-2022-q18',
    examId: 'ufms-2022-gps',
    number: 18,
    sectionTitle:
      'Legislação Relativa ao Servidor e à Instituição e Ética no Serviço Público',
    mappedDiscipline: 'LEG',
    weight: 2,
    editalRelevance: 'direct',
    relatedChecklistIds: ['leg-02'],
    statement:
      'Com base no Regime Jurídico dos Servidores Públicos Federais, é correto afirmar que:',
    options: [
      {
        key: 'A',
        text: 'o servidor exonerado perderá sua gratificação natalina.',
        explanation:
          'Incorreta. Conforme o art. 65 da Lei nº 8.112/1990, o servidor exonerado perceberá sua gratificação natalina proporcionalmente aos meses de exercício, calculada sobre a remuneração do mês da exoneração.',
      },
      {
        key: 'B',
        text: 'o servidor que fizer jus aos adicionais de insalubridade e de periculosidade receberá as respectivas quantias de forma acumulada, que passarão a integrar sua remuneração permanente.',
        explanation:
          'Incorreta. O art. 68, §§ 1º e 2º, da Lei nº 8.112/1990 determina que o servidor deverá optar por um dos adicionais (vedada a acumulação) e que o direito cessa com a eliminação das condições ou dos riscos que deram causa à sua concessão.',
      },
      {
        key: 'C',
        text: 'o serviço extraordinário será remunerado com acréscimo de 100% (cem por cento) em relação à hora normal de trabalho e será permitido para atender a situações excepcionais e temporárias, respeitado o limite máximo de 2 (duas) horas por jornada.',
        explanation:
          'Incorreta. Embora o limite máximo de 2 horas por jornada em situações excepcionais e temporárias esteja correto (art. 74), o acréscimo remuneratório do serviço extraordinário é de 50% — e não 100% — em relação à hora normal (art. 73).',
      },
      {
        key: 'D',
        text: 'as férias somente poderão ser interrompidas por motivo de calamidade pública, comoção interna, convocação para júri, serviço militar ou eleitoral ou por necessidade do serviço declarada pela autoridade máxima do órgão ou entidade.',
        explanation:
          'Correta! Reproduz literalmente as hipóteses taxativas de interrupção das férias previstas no art. 80 da Lei nº 8.112/1990.',
      },
      {
        key: 'E',
        text: 'o serviço noturno, prestado em horário compreendido entre 18 (dezoito) horas de um dia e 6 (seis) horas do dia seguinte, terá o valor-hora acrescido de 50% (cinquenta por cento), computando-se cada hora como cinquenta e dois minutos e trinta segundos.',
        explanation:
          'Incorreta. Pelo art. 75 da Lei nº 8.112/1990, o serviço noturno ocorre entre 22 horas de um dia e 5 horas do dia seguinte (não 18h às 6h), com acréscimo de 25% (não 50%). Apenas a hora reduzida de 52min30s está correta.',
      },
    ],
    correctOption: 'D',
    isAnnulled: false,
    commentary:
      'Questão que explora percentuais, horários e o rol taxativo do art. 80 da Lei nº 8.112/1990. Atenção redobrada aos números clássicos: hora extra = +50% (máx. 2h/dia); adicional noturno = 22h às 5h, +25%, hora de 52min30s; interrupção de férias por necessidade do serviço exige declaração da autoridade máxima do órgão ou entidade.',
    legalOrNormativeRef:
      'Lei nº 8.112/1990, arts. 65, 68 (§§ 1º e 2º), 73, 74, 75 e 80',
    tags: [
      'Lei 8.112/1990',
      'férias',
      'adicionais',
      'serviço extraordinário',
      'serviço noturno',
    ],
  },
  {
    id: 'ufms-2022-q19',
    examId: 'ufms-2022-gps',
    number: 19,
    sectionTitle:
      'Legislação Relativa ao Servidor e à Instituição e Ética no Serviço Público',
    mappedDiscipline: 'LEG',
    weight: 2,
    editalRelevance: 'direct',
    relatedChecklistIds: ['leg-02'],
    statement:
      'Leia as alternativas abaixo e, com base no Regime Jurídico dos Servidores Públicos Federais, assinale a alternativa correta.',
    options: [
      {
        key: 'A',
        text: 'As penalidades de advertência e de suspensão terão seus registros cancelados após o decurso de 3 (três) e 5 (cinco) anos de efetivo exercício, respectivamente, se o servidor não houver, nesse período, praticado nova infração disciplinar.',
        explanation:
          'Correta! É a literalidade do art. 131, caput, da Lei nº 8.112/1990. Vale lembrar que, segundo o parágrafo único, o cancelamento não surtirá efeitos retroativos.',
      },
      {
        key: 'B',
        text: 'O servidor responde apenas civil e administrativamente pelo exercício irregular de suas atribuições.',
        explanation:
          'Incorreta. Conforme o art. 121 da Lei nº 8.112/1990, o servidor responde civil, penal e administrativamente pelo exercício irregular de suas atribuições.',
      },
      {
        key: 'C',
        text: 'A demissão será aplicada em caso de ofensa física, em serviço, a servidor ou a particular, inclusive na hipótese de legítima defesa própria ou de outrem.',
        explanation:
          'Incorreta. O art. 132, VII, da Lei nº 8.112/1990 prevê expressamente a excludente: "salvo em legítima defesa própria ou de outrem".',
      },
      {
        key: 'D',
        text: 'A responsabilidade civil-administrativa resulta apenas de ato comissivo praticado no desempenho do cargo ou função.',
        explanation:
          'Incorreta. Nos termos do art. 124 da Lei nº 8.112/1990, a responsabilidade civil-administrativa resulta de ato omissivo ou comissivo praticado no desempenho do cargo ou função.',
      },
      {
        key: 'E',
        text: 'O abandono de cargo somente se configura com a ausência intencional do servidor ao serviço por mais de sessenta dias consecutivos ou noventa intercalados.',
        explanation:
          'Incorreta. O abandono de cargo configura-se pela ausência intencional por mais de 30 (trinta) dias consecutivos (art. 138). Já a falta injustificada por 60 (sessenta) dias, interpoladamente, durante o período de 12 meses caracteriza inassiduidade habitual (art. 139).',
      },
    ],
    correctOption: 'A',
    isAnnulled: false,
    commentary:
      'Não confunda os prazos de cancelamento de registro (art. 131: advertência = 3 anos; suspensão = 5 anos de efetivo exercício) com os prazos de prescrição da ação disciplinar (art. 142: advertência = 180 dias; suspensão = 2 anos; demissão/cassação/destituição = 5 anos). Essa distinção é uma das favoritas da banca FAPEC.',
    legalOrNormativeRef:
      'Lei nº 8.112/1990, arts. 121, 124, 131, 132 (VII), 138 e 139',
    tags: [
      'Lei 8.112/1990',
      'regime disciplinar',
      'cancelamento de penalidades',
      'responsabilidades',
    ],
  },
  {
    id: 'ufms-2022-q20',
    examId: 'ufms-2022-gps',
    number: 20,
    sectionTitle:
      'Legislação Relativa ao Servidor e à Instituição e Ética no Serviço Público',
    mappedDiscipline: 'LEG',
    weight: 2,
    editalRelevance: 'partial',
    editalRelevanceNote:
      'A Lei nº 12.527/2011 (LAI) foi cobrada na prova UFMS 2022, mas não consta expressamente no conteúdo programático de Legislação do Edital UFMS 2026 (Cargo 503). Mantém relevância parcial por dialogar com o princípio constitucional da publicidade (CF/1988, art. 37).',
    relatedChecklistIds: ['leg-01'],
    statement:
      'Em relação à Lei de Acesso à Informação, é correto afirmar que:',
    options: [
      {
        key: 'A',
        text: 'o acesso à informação compreende inclusive informações referentes a projetos de pesquisa e desenvolvimento científicos ou tecnológicos relacionados à segurança da sociedade e do Estado.',
        explanation:
          'Incorreta. O art. 7º, § 1º, da Lei nº 12.527/2011 exclui do acesso à informação os projetos de pesquisa e desenvolvimento científicos ou tecnológicos cujo sigilo seja imprescindível à segurança da sociedade e do Estado.',
      },
      {
        key: 'B',
        text: 'quando se tratar de acesso à informação contida em documento cuja manipulação possa prejudicar sua integridade, deverá ser oferecida a consulta de cópia, com certificação de que esta confere com o original.',
        explanation:
          'Correta! Reprodução literal do art. 13, caput, da Lei nº 12.527/2011 (LAI). Na impossibilidade de obtenção de cópias, o parágrafo único faculta reprodução por outro meio seguro, às expensas do interessado e sob supervisão de servidor.',
      },
      {
        key: 'C',
        text: 'qualquer interessado poderá apresentar pedido anônimo de acesso a informações aos órgãos e entidades da administração pública, por qualquer meio legítimo, bastando a especificação da informação requerida.',
        explanation:
          'Incorreta. O art. 10, caput, da LAI exige que o pedido contenha a identificação do requerente e a especificação da informação requerida — não é admitido pedido anônimo (o que é vedado exigir são os motivos determinantes da solicitação, conforme § 3º).',
      },
      {
        key: 'D',
        text: 'no caso de indeferimento de acesso a informações ou às razões da negativa do acesso, não haverá recurso administrativo, cabendo ao interesse buscar a tutela jurisdicional para o acesso à informação de seu interesse.',
        explanation:
          'Incorreta. O art. 15 da LAI garante ao interessado interpor recurso administrativo no prazo de 10 (dez) dias a contar da ciência da decisão, dirigido à autoridade hierarquicamente superior. (Mantida a grafia original "ao interesse" impressa na prova.)',
      },
      {
        key: 'E',
        text: 'a Lei de Acesso à Informação proibiu a existência de dados sigilosos no âmbito da administração pública brasileira e determinou que os documentos públicos sejam disponibilizados através da Internet para livre acesso aos interessados.',
        explanation:
          'Incorreta. A LAI estabelece a publicidade como preceito geral e o sigilo como exceção (art. 3º, I), prevendo expressamente informações classificadas como ultrassecretas, secretas e reservadas (arts. 23 e 24), além de informações pessoais (art. 31).',
      },
    ],
    correctOption: 'B',
    isAnnulled: false,
    commentary:
      'Questão de literalidade da Lei nº 12.527/2011 (LAI), norma que não aparece na lista de Legislação do Edital UFMS 2026 (Cargo 503), mas reforça a lógica FAPEC de testar exceções ao princípio da publicidade e literalidade legal.',
    legalOrNormativeRef:
      'Lei nº 12.527/2011 (LAI), arts. 3º (I), 7º (§ 1º), 10, 13, 15, 23 e 24',
    tags: ['LAI', 'Lei 12.527/2011', 'acesso à informação', 'publicidade'],
  },
  {
    id: 'ufms-2022-q21',
    examId: 'ufms-2022-gps',
    number: 21,
    sectionTitle:
      'Legislação Relativa ao Servidor e à Instituição e Ética no Serviço Público',
    mappedDiscipline: 'LEG',
    weight: 2,
    editalRelevance: 'partial',
    editalRelevanceNote:
      'A Lei nº 12.527/2011 (LAI) não consta expressamente no Edital UFMS 2026 (Cargo 503). Possui relevância parcial pela interface com publicidade administrativa e proteção da privacidade no serviço público.',
    relatedChecklistIds: ['leg-01'],
    statement:
      'Em relação às informações pessoais, a Lei de Acesso à Informação dispõe que:',
    options: [
      {
        key: 'A',
        text: 'as informações pessoais, relativas à intimidade, vida privada, honra e imagem terão seu acesso restrito, independentemente de classificação de sigilo e pelo prazo máximo de 10 (dez) anos, a contar da sua data de produção.',
        explanation:
          'Incorreta. Conforme o art. 31, § 1º, I, da Lei nº 12.527/2011, o prazo máximo de restrição das informações pessoais é de 100 (cem) anos a contar da data de sua produção — e não 10 anos.',
      },
      {
        key: 'B',
        text: 'a restrição de acesso à informação relativa à vida privada, honra e imagem de pessoa sempre poderá ser invocada perante processo de apuração de irregularidades em que o titular das informações estiver envolvido.',
        explanation:
          'Incorreta. Pelo art. 31, § 4º, da LAI, a restrição não poderá ser invocada com o intuito de prejudicar processo de apuração de irregularidades em que o titular estiver envolvido, nem em ações voltadas à recuperação de fatos históricos de maior relevância.',
      },
      {
        key: 'C',
        text: 'sempre será exigida autorização para divulgação de informações pessoais referentes à prevenção e ao diagnóstico médico, mesmo quando a pessoa estiver física ou legalmente incapaz e se destinar ao uso único e exclusivamente para o tratamento médico.',
        explanation:
          'Incorreta. O art. 31, § 3º, I, da LAI dispensa expressamente o consentimento quando as informações forem necessárias à prevenção e diagnóstico médico de pessoa física ou legalmente incapaz, para utilização única e exclusivamente para tratamento médico.',
      },
      {
        key: 'D',
        text: 'o tratamento das informações pessoais deve ser feito de forma transparente e com respeito à intimidade, vida privada, honra e imagem das pessoas, bem como às liberdades e garantias individuais.',
        explanation:
          'Correta! Reproduz integralmente o art. 31, caput, da Lei nº 12.527/2011.',
      },
      {
        key: 'E',
        text: 'as informações pessoais constantes em banco de dados dos órgãos da Administração Pública poderão ser fornecidas às empresas prestadoras de serviços que com ela mantenham contrato, de forma que essas empresas possam oferecer serviços privados diretamente aos servidores.',
        explanation:
          'Incorreta. O acesso de terceiros a informações pessoais somente é autorizado diante de previsão legal ou consentimento expresso da pessoa a que se referirem (art. 31, § 1º, II), sendo responsabilizado quem fizer uso indevido (§ 2º).',
      },
    ],
    correctOption: 'D',
    isAnnulled: false,
    commentary:
      'Toda a questão deriva do art. 31 da Lei nº 12.527/2011. Repare como a banca constrói os distratores inserindo advérbios absolutos ("sempre") e alterando o prazo de 100 anos para 10 anos.',
    legalOrNormativeRef: 'Lei nº 12.527/2011 (LAI), art. 31 (caput e §§ 1º a 4º)',
    tags: ['LAI', 'Lei 12.527/2011', 'informações pessoais', 'privacidade'],
  },
  {
    id: 'ufms-2022-q22',
    examId: 'ufms-2022-gps',
    number: 22,
    sectionTitle:
      'Legislação Relativa ao Servidor e à Instituição e Ética no Serviço Público',
    mappedDiscipline: 'LEG',
    weight: 2,
    editalRelevance: 'partial',
    editalRelevanceNote:
      'Questão baseada no Código de Ética vigente em 2022 (Resolução nº 123-COUN/UFMS/2021), posteriormente substituído no Edital UFMS 2026 pela Resolução nº 496-COUN/UFMS, de 1º/04/2026. Os princípios gerais de conduta seguem alinhados, mas priorize o texto atualizado da Res. nº 496/2026.',
    relatedChecklistIds: ['leg-07'],
    statement:
      'De acordo com o Código de Ética Profissional dos Servidores no âmbito da Fundação Universidade Federal de Mato Grosso do Sul, assinale a alternativa correta.',
    options: [
      {
        key: 'A',
        text: 'Durante o atendimento ao público, o servidor deverá se expressar utilizando linguagem formal e rebuscada, procurando fazer uso da norma culta de linguagem visando a repassar apenas as informações básicas para a solução da demanda do cidadão.',
        explanation:
          'Incorreta. O servidor deve adotar linguagem clara, objetiva e acessível — não rebuscada —, fornecendo informações completas e adequadas ao atendimento da demanda do cidadão.',
      },
      {
        key: 'B',
        text: 'Nos processos de contratação de terceiros, o servidor deverá atuar com pessoalidade, favorecendo, sempre que necessário, o contratado que, no seu ponto de vista, realiza o trabalho de forma adequada.',
        explanation:
          'Incorreta. Viola frontalmente o princípio da impessoalidade e da moralidade administrativa; é vedado qualquer favorecimento pessoal em contratações públicas.',
      },
      {
        key: 'C',
        text: 'Quando da concessão de audiências a particulares, o servidor deverá, preferencialmente, realizar o atendimento sozinho e em local isolado, de forma a propiciar o sigilo das informações e do assunto em pauta.',
        explanation:
          'Incorreta. Por transparência e integridade, audiências com particulares devem ser realizadas em local adequado e, preferencialmente, com o acompanhamento de outro servidor ou colaborador, nunca de modo isolado para ocultar o encontro.',
      },
      {
        key: 'D',
        text: 'O servidor, investido no poder diretivo, poderá exercer a autoridade inerente ao cargo e fazer uso das prerrogativas de suas atribuições funcionais de forma livre, no âmbito interno ou externo da UFMS.',
        explanation:
          'Incorreta. O exercício da autoridade e das prerrogativas do cargo vincula-se à finalidade pública, à legalidade e ao respeito aos demais, não sendo "livre" nem utilizável para interesses particulares fora do serviço.',
      },
      {
        key: 'E',
        text: 'Nas comunicações oficiais ou internas, inclusive as disponibilizadas em mídia eletrônica ou na Internet, o servidor deve expressar-se de maneira clara e assertiva, utilizando linguagem apropriada ao contexto, de modo a facilitar a compreensão e a respeitar o direito do cidadão à informação.',
        explanation:
          'Correta! Reflete o dever ético de clareza, assertividade e adequação linguística nas comunicações oficiais, internas e digitais previsto no Código de Ética da UFMS vigente à época da prova (Resolução nº 123-COUN/UFMS/2021).',
      },
    ],
    correctOption: 'E',
    isAnnulled: false,
    commentary:
      'Nas questões de ética da UFMS, a FAPEC costuma opor um dever positivo literal a quatro distorções óbvias de impessoalidade, transparência e urbanidade. Para 2026, atenção: estude a Resolução nº 496-COUN/UFMS, de 1º/04/2026, que substituiu os normativos anteriores.',
    legalOrNormativeRef:
      'Resolução nº 123-COUN/UFMS/2021 (substituída no Edital 2026 pela Resolução nº 496-COUN/UFMS, de 1º/04/2026)',
    tags: [
      'Ética UFMS',
      'comunicação institucional',
      'Res. 123-COUN/2021',
      'Res. 496-COUN/2026',
    ],
  },
  {
    id: 'ufms-2022-q23',
    examId: 'ufms-2022-gps',
    number: 23,
    sectionTitle:
      'Legislação Relativa ao Servidor e à Instituição e Ética no Serviço Público',
    mappedDiscipline: 'LEG',
    weight: 2,
    editalRelevance: 'partial',
    editalRelevanceNote:
      'Questão baseada no Código de Ética vigente em 2022 (Resolução nº 123-COUN/UFMS/2021), substituído no Edital UFMS 2026 pela Resolução nº 496-COUN/UFMS, de 1º/04/2026. Os deveres e vedações essenciais continuam úteis como treino, mas confira o texto atualizado da Res. nº 496/2026.',
    relatedChecklistIds: ['leg-07'],
    statement:
      'Com base no Código de Ética Profissional dos Servidores no âmbito da Fundação Universidade Federal de Mato Grosso do Sul, assinale a alternativa INCORRETA.',
    options: [
      {
        key: 'A',
        text: 'É permitida a prática de atos de gestão de bens e direitos, diretamente ou por intermédio de terceiros, a respeito dos quais o servidor tenha informações privilegiadas, em razão do cargo ou função.',
        explanation:
          'Correta (é a alternativa INCORRETA pedida no enunciado)! É expressamente vedado ao servidor utilizar informações privilegiadas obtidas em razão do cargo ou função para praticar atos de gestão de bens e direitos, diretamente ou por terceiros.',
      },
      {
        key: 'B',
        text: 'É vedado ao servidor disponibilizar, por qualquer meio ou atividade, informações que beneficiem particulares em detrimento do interesse público ou que propiciem ao particular burlar as tutelas e os controles exercidos pela administração ou, ainda, que coloquem em risco a imagem da UFMS.',
        explanation:
          'Incorreta (a afirmativa está correta perante o Código de Ética). De fato, é vedado vazar ou disponibilizar informações em prejuízo do interesse público, dos controles administrativos ou da imagem institucional.',
      },
      {
        key: 'C',
        text: 'A utilização de recursos e bens públicos disponibilizados para o trabalho deverá ser pautada pelos princípios da legalidade, da economicidade e da responsabilidade social e ecológica, evitando-se todo e qualquer desperdício e desvio de uso.',
        explanation:
          'Incorreta (a afirmativa está correta perante o Código de Ética). O zelo com recursos e bens públicos — com economicidade e sustentabilidade — é dever ético expresso.',
      },
      {
        key: 'D',
        text: 'Sem prejuízo do pensamento crítico e da liberdade de expressão, o servidor não deverá realizar ou provocar exposições nas redes sociais e em mídias alternativas que resultem em dano à reputação da UFMS, de membros da Comunidade Universitária e de terceiros.',
        explanation:
          'Incorreta (a afirmativa está correta perante o Código de Ética). O normativo equilibra liberdade de expressão com o dever de não causar dano à reputação da instituição, da comunidade universitária e de terceiros.',
      },
      {
        key: 'E',
        text: 'O servidor deverá respeitar a autoria de iniciativas, trabalhos ou soluções de problemas apresentados por colegas, conferindo-lhes os respectivos créditos.',
        explanation:
          'Incorreta (a afirmativa está correta perante o Código de Ética). Dar o devido crédito a ideias, trabalhos e soluções de colegas é dever ético de urbanidade e integridade profissional.',
      },
    ],
    correctOption: 'A',
    isAnnulled: false,
    commentary:
      'Atenção ao comando negativo ("INCORRETA") destacado em caixa alta. A banca apenas trocou "vedada" por "permitida" na letra A — uso de informação privilegiada para gestão de bens e direitos configura grave conflito de interesses e infração ética.',
    legalOrNormativeRef:
      'Resolução nº 123-COUN/UFMS/2021 (substituída no Edital 2026 pela Resolução nº 496-COUN/UFMS, de 1º/04/2026)',
    tags: [
      'Ética UFMS',
      'vedações éticas',
      'informação privilegiada',
      'Res. 496-COUN/2026',
    ],
  },
  {
    id: 'ufms-2022-q24',
    examId: 'ufms-2022-gps',
    number: 24,
    sectionTitle:
      'Legislação Relativa ao Servidor e à Instituição e Ética no Serviço Público',
    mappedDiscipline: 'LEG',
    weight: 2,
    editalRelevance: 'direct',
    relatedChecklistIds: ['leg-06'],
    statement:
      'De acordo com o Regimento Geral da Fundação Universidade Federal de Mato Grosso do Sul, assinale a alternativa correta.',
    options: [
      {
        key: 'A',
        text: 'Compete ao Conselho Diretor aprovar a criação, implantação, alteração e extinção de Unidades da Administração Central, Setorial e Suplementares, respeitada a disponibilidade de Cargos de Direção, Funções Gratificadas e Funções Comissionadas de Coordenação de Curso.',
        explanation:
          'Incorreta. Aprovar a criação, implantação, alteração e extinção de Unidades da Administração Central, Setorial e Suplementares é competência do Conselho Universitário (COUN), órgão máximo deliberativo, e não do Conselho Diretor (CD).',
      },
      {
        key: 'B',
        text: 'Compete ao Conselho Universitário aprovar a regulamentação de prestação de serviços e as tabelas de preços dos serviços oferecidos pela UFMS.',
        explanation:
          'Incorreta. Matérias de regulamentação de prestação de serviços e tabelas de preços (gestão administrativo-financeira) são de competência do Conselho Diretor (CD), e não do Conselho Universitário (COUN).',
      },
      {
        key: 'C',
        text: 'Compete ao Conselho de Extensão, Cultura e Esporte manifestar-se sobre a criação, a suspensão e a extinção de Programas de Residência.',
        explanation:
          'Incorreta. Programas de Residência (médica, uniprofissional e multiprofissional) vinculam-se à área de pós-graduação, não competindo ao Conselho de Extensão, Cultura e Esporte (COEX), mas ao Conselho de Pesquisa e Pós-Graduação (COPP).',
      },
      {
        key: 'D',
        text: 'Compete ao Conselho Diretor administrar o orçamento e as finanças, assessorado pela Pró-Reitoria de Planejamento, Orçamento e Finanças.',
        explanation:
          'Incorreta. Administrar (executar) o orçamento e as finanças, assessorado pela PROPLAN, é competência executiva da Reitoria — o Conselho Diretor é órgão deliberativo/fiscalizador em matéria orçamentária e financeira.',
      },
      {
        key: 'E',
        text: 'Compete à Reitoria praticar os atos pertinentes ao provimento e à vacância dos cargos do Quadro da Universidade, bem como os relativos ao pessoal temporário, assessorado pela Pró-Reitoria de Gestão de Pessoas.',
        explanation:
          'Correta! Reproduz atribuição executiva expressa da Reitoria no Regimento Geral da UFMS (Resolução nº 137-COUN/UFMS, de 29/10/2021), assessorada pela PROGEP. (Mantida a concordância "assessorado" conforme impressa na prova.)',
      },
    ],
    correctOption: 'E',
    isAnnulled: false,
    commentary:
      'Regra de ouro para o Estatuto e o Regimento Geral da UFMS na FAPEC: separe verbos executivos ("administrar", "praticar atos de provimento e vacância", assessorada por Pró-Reitorias → Reitoria) dos deliberativos (estrutura máxima/unidades → COUN; finanças/serviços/preços → Conselho Diretor; graduação → COGRAD; pesquisa/pós/residências → COPP; extensão/cultura/esporte → COEX).',
    legalOrNormativeRef:
      'Regimento Geral da UFMS (Resolução nº 137-COUN/UFMS, de 29 de outubro de 2021)',
    tags: [
      'Regimento Geral UFMS',
      'Res. 137-COUN/2021',
      'Reitoria',
      'conselhos superiores',
    ],
  },
  {
    id: 'ufms-2022-q25',
    examId: 'ufms-2022-gps',
    number: 25,
    sectionTitle:
      'Legislação Relativa ao Servidor e à Instituição e Ética no Serviço Público',
    mappedDiscipline: 'LEG',
    weight: 2,
    editalRelevance: 'direct',
    relatedChecklistIds: ['leg-06'],
    statement:
      'De acordo com o Regimento Geral da Fundação Universidade Federal de Mato Grosso do Sul, é correto afirmar que:',
    options: [
      {
        key: 'A',
        text: 'a atividade de ensino tem como objetivo a investigação científica e a inovação tecnológica, a crítica e a difusão do conhecimento no âmbito da cultura, ciência e tecnologia.',
        explanation:
          'Incorreta. A banca descreveu o objetivo da atividade de pesquisa (investigação científica e inovação tecnológica), e não o da atividade de ensino.',
      },
      {
        key: 'B',
        text: 'a atividade de desenvolvimento institucional tem como objetivo o desenvolvimento de programas, projetos, atividades e operações especiais, de natureza infraestrutural, material e/ou laboratorial, que levem à melhoria mensurável das condições da UFMS, para cumprimento eficiente e eficaz de sua missão, conforme Plano de Desenvolvimento Institucional (PDI) integrado ao Projeto Pedagógico Institucional (PPI).',
        explanation:
          'Correta! Reprodução fiel do art. 56 do Regimento Geral da UFMS (Resolução nº 137-COUN/UFMS, de 29 de outubro de 2021).',
      },
      {
        key: 'C',
        text: 'a atividade de pesquisa tem como objetivo viabilizar a relação transformadora entre a Universidade e a sociedade, por meio de processo educativo, cultural e científico que articula o ensino e o empreendedorismo, a inovação e o desenvolvimento sustentável.',
        explanation:
          'Incorreta. Essa definição corresponde à atividade de extensão (relação transformadora entre Universidade e sociedade), e não à de pesquisa.',
      },
      {
        key: 'D',
        text: 'as ações, programas e projetos de pesquisa e extensão terão sua proposição, avaliação e execução estabelecidas em normas específicas expedidas pelo Conselho Universitário.',
        explanation:
          'Incorreta. A normatização específica de pesquisa e extensão cabe aos conselhos superiores temáticos competentes (COPP e COEX), e não diretamente ao Conselho Universitário.',
      },
      {
        key: 'E',
        text: 'as ações, programas e projetos de Empreendedorismo, de Inovação e de Sustentabilidade serão desenvolvidos, exclusivamente, por meio da Extensão e do Desenvolvimento Institucional, e terão sua proposição, avaliação e execução estabelecidas em normas específicas, definidas pela Reitoria.',
        explanation:
          'Incorreta. O erro duplo está na restrição "exclusivamente" (eles articulam ensino, pesquisa, extensão e/ou desenvolvimento institucional) e na atribuição exclusiva à Reitoria para expedir as normas específicas.',
      },
    ],
    correctOption: 'B',
    isAnnulled: false,
    commentary:
      'Questão direta sobre as atividades acadêmicas e institucionais no Regimento Geral da UFMS (Res. nº 137-COUN/2021), tema expressamente mantido no Edital 2026. Desconfie de trocas entre ensino/pesquisa/extensão e de termos restritivos como "exclusivamente".',
    legalOrNormativeRef:
      'Regimento Geral da UFMS (Resolução nº 137-COUN/UFMS, de 29 de outubro de 2021), art. 56',
    tags: [
      'Regimento Geral UFMS',
      'Res. 137-COUN/2021',
      'desenvolvimento institucional',
      'PDI e PPI',
    ],
  },
  {
    id: 'ufms-2022-q26',
    examId: 'ufms-2022-gps',
    number: 26,
    sectionTitle: 'Língua Inglesa',
    mappedDiscipline: 'ING',
    weight: 1,
    editalRelevance: 'direct',
    relatedChecklistIds: ['ing-01'],
    passageId: 'ufms-2022-txt-ing',
    statement:
      'Leia o Texto I e assinale a alternativa que responda: qual é o assunto abordado?',
    options: [
      {
        key: 'A',
        text: 'It is about financial decisions.',
        explanation:
          'Incorreta. Decisões financeiras (*financial decisions*) são apenas um dos aspectos associados à qualidade de vida mencionados no texto, não o tema global.',
      },
      {
        key: 'B',
        text: 'Understanding Quality of Life.',
        explanation:
          'Correta! Resume com exatidão o assunto central do Texto I: compreender o conceito de qualidade de vida, seus fatores, a relação com decisões financeiras e trabalho, e práticas que a aprimoram. (Gabarito definitivo alterado para B após recursos — Anexo II do Edital nº 33 - PROGEP/UFMS, de 04/04/2022.)',
      },
      {
        key: 'C',
        text: 'It discusses personal preferences.',
        explanation:
          'Incorreta. Preferências pessoais aparecem apenas como critério de variação dos fatores da qualidade de vida no 1º parágrafo.',
      },
      {
        key: 'D',
        text: 'A job is must important than to enjoy life.',
        explanation:
          'Incorreta. Além do desvio gramatical presente na prova original (*must important*), a ideia contraria o texto, que destaca a necessidade de equilibrar salário e qualidade de vida.',
      },
      {
        key: 'E',
        text: 'Practicing gratitude and meditation.',
        explanation:
          'Incorreta. Gratidão e meditação são apenas exemplos pontuais citados no último parágrafo como formas de melhorar a qualidade de vida.',
      },
    ],
    correctOption: 'B',
    isAnnulled: false,
    commentary:
      'Questão típica de *skimming* (sentido global do texto): descarte alternativas que recortam apenas um parágrafo ou exemplo secundário (A, C, E) e busque a síntese abrangente. Nota histórica: no Gabarito Definitivo oficial (Edital nº 33 - PROGEP/UFMS, 04/04/2022, Anexo II), o gabarito desta questão foi alterado para B após recursos.',
    tags: ['Língua Inglesa', 'sentido global', 'skimming', 'compreensão textual'],
  },
  {
    id: 'ufms-2022-q27',
    examId: 'ufms-2022-gps',
    number: 27,
    sectionTitle: 'Língua Inglesa',
    mappedDiscipline: 'ING',
    weight: 1,
    editalRelevance: 'direct',
    relatedChecklistIds: ['ing-04'],
    passageId: 'ufms-2022-txt-ing',
    statement:
      'Em qual tempo verbal está a seguinte frase: “Experts recommended adequate sleep (at the very least seven hours per night) to improve the quality of life and better control mood and energy levels”?',
    options: [
      {
        key: 'A',
        text: 'Simple Present Tense.',
        explanation:
          'Incorreta. No *Simple Present*, o verbo principal seria *recommend* (sem a desinência *-ed*).',
      },
      {
        key: 'B',
        text: 'Anomalous Verb.',
        explanation:
          'Incorreta. Não há verbo modal/anômalo (*can, could, may, might, must, should, will, would*) na frase; *recommended* é um verbo regular.',
      },
      {
        key: 'C',
        text: 'Simple Past Tense.',
        explanation:
          'Correta! O verbo principal da oração é *recommended* (forma regular de passado simples de *recommend* + *-ed*, sem verbo auxiliar), caracterizando o *Simple Past Tense*.',
      },
      {
        key: 'D',
        text: 'Past Continuous Tense.',
        explanation:
          'Incorreta. O *Past Continuous* exige a estrutura *was/were + verbo-ing* (ex.: *were recommending*), ausente na frase.',
      },
      {
        key: 'E',
        text: 'Present Continuous Tense.',
        explanation:
          'Incorreta. O *Present Continuous* exige *am/is/are + verbo-ing* (ex.: *are recommending*), o que não ocorre.',
      },
    ],
    correctOption: 'C',
    isAnnulled: false,
    commentary:
      'Para identificar o tempo verbal em provas da FAPEC, foque no verbo finito da oração principal (*recommended*), ignorando formas nominais no infinitivo (*to improve*, *control*). Como *recommended* termina em *-ed* e não vem precedido de auxiliar (*have/has/had/be*), trata-se de *Simple Past Tense*.',
    tags: ['Língua Inglesa', 'tempos verbais', 'Simple Past', 'gramática'],
  },
  {
    id: 'ufms-2022-q28',
    examId: 'ufms-2022-gps',
    number: 28,
    sectionTitle: 'Língua Inglesa',
    mappedDiscipline: 'ING',
    weight: 1,
    editalRelevance: 'direct',
    relatedChecklistIds: ['ing-04'],
    passageId: 'ufms-2022-txt-ing',
    statement:
      'Assinale a frase cujas palavras sublinhadas sejam apenas conjunções.',
    options: [
      {
        key: 'A',
        text: 'If a job pays **a lot of** money but requires **so many** working hours that the worker cannot enjoy any of the money earned, that is a poor quality **of** life.',
        explanation:
          'Incorreta. Os termos destacados são quantificadores (*a lot of*, *so many* — com o advérbio intensificador *so*) e preposição (*of*), e não conjunções.',
      },
      {
        key: 'B',
        text: 'Financial decisions can **often** involve a tradeoff **wherein** quality of life is decreased to save money **or** earn more money.',
        explanation:
          'Incorreta. Apenas *or* é conjunção coordenativa; *often* é advérbio de frequência e *wherein* é advérbio relativo (equivalente a *in which*).',
      },
      {
        key: 'C',
        text: 'Today, it is common **to** weigh both salary and quality **of** life when considering how good or bad **a** job is.',
        explanation:
          'Incorreta. *To* atua como partícula de infinitivo (*to weigh*), *of* é preposição e *a* é artigo indefinido — nenhuma é conjunção.',
      },
      {
        key: 'D',
        text: 'Factors that play a role in the quality of life vary according to personal preferences, **but** they often include financial security, job satisfaction, family life, health, **and** safety.',
        explanation:
          'Correta! Tanto *but* ("mas", conjunção coordenativa adversativa) quanto *and* ("e", conjunção coordenativa aditiva) pertencem exclusivamente à classe das conjunções.',
      },
      {
        key: 'E',
        text: 'Quality **of** life is a non-financial component associated **with** job and life satisfaction.',
        explanation:
          'Incorreta. Tanto *of* quanto *with* são preposições, e não conjunções.',
      },
    ],
    correctOption: 'D',
    isAnnulled: false,
    commentary:
      'O mnemônico FANBOYS (*For, And, Nor, But, Or, Yet, So*) resolve rapidamente questões sobre conjunções coordenativas em inglês. Na alternativa D, ambos os termos sublinhados na prova (*but* e *and* — exibidos aqui em negrito) são conjunções clássicas.',
    tags: ['Língua Inglesa', 'conjunções', 'classes gramaticais', 'FANBOYS'],
  },
  {
    id: 'ufms-2022-q29',
    examId: 'ufms-2022-gps',
    number: 29,
    sectionTitle: 'Língua Inglesa',
    mappedDiscipline: 'ING',
    weight: 1,
    editalRelevance: 'direct',
    relatedChecklistIds: ['ing-03', 'ing-04'],
    passageId: 'ufms-2022-txt-ing',
    statement:
      'Leia a frase: “**Factors** that play a role in the quality of life vary according to **personal** preferences, but they often include financial security, job satisfaction, family life, health, and safety”. Agora, responda: qual é a classe gramatical das palavras em destaque?',
    options: [
      {
        key: 'A',
        text: 'Noun; adjective.',
        explanation:
          'Correta! *Factors* ("fatores") é substantivo (*noun*, núcleo plural do sujeito) e *personal* ("pessoais") é adjetivo (*adjective*, caracterizando o substantivo *preferences*).',
      },
      {
        key: 'B',
        text: 'Verb; noun.',
        explanation:
          'Incorreta. *Factors* não atua como verbo aqui (o verbo da oração principal é *vary*), e *personal* modifica *preferences*, sendo adjetivo, não substantivo.',
      },
      {
        key: 'C',
        text: 'Adjective; adverb.',
        explanation:
          'Incorreta. *Factors* é substantivo plural (adjetivos em inglês não se flexionam no plural) e *personal* é adjetivo (o advérbio correspondente seria *personally*).',
      },
      {
        key: 'D',
        text: 'Adjective; verb.',
        explanation:
          'Incorreta. Incompatível com a função sintática e morfológica de ambos os vocábulos no contexto.',
      },
      {
        key: 'E',
        text: 'Noun; noun.',
        explanation:
          'Incorreta. Apenas *Factors* é substantivo; *personal* traz o sufixo adjetival *-al* e antepõe-se ao substantivo *preferences* para qualificá-lo.',
      },
    ],
    correctOption: 'A',
    isAnnulled: false,
    commentary:
      'Dica morfológica infalível em inglês: adjetivos são invariáveis (não recebem *-s* de plural) e antecedem o substantivo que qualificam (*personal preferences*). Sufixos como *-al* costumam marcar adjetivos, enquanto *-ly* marca advérbios (*personally*).',
    tags: [
      'Língua Inglesa',
      'classes gramaticais',
      'noun',
      'adjective',
      'morfologia',
    ],
  },
  {
    id: 'ufms-2022-q30',
    examId: 'ufms-2022-gps',
    number: 30,
    sectionTitle: 'Língua Inglesa',
    mappedDiscipline: 'ING',
    weight: 1,
    editalRelevance: 'direct',
    relatedChecklistIds: ['ing-02'],
    passageId: 'ufms-2022-txt-ing',
    statement:
      'Leia o Texto I e assinale a alternativa que contenha 5 (cinco) palavras cognatas.',
    options: [
      {
        key: 'A',
        text: 'Subjective; financial; decisions; factors; life.',
        explanation:
          'Incorreta. Há apenas 4 cognatas transparentes (*subjective*, *financial*, *decisions*, *factors*); *life* ("vida") não é cognata.',
      },
      {
        key: 'B',
        text: 'Quality; personal; include; health; family.',
        explanation:
          'Incorreta. Há apenas 4 cognatas (*quality*, *personal*, *include*, *family*); *health* ("saúde") não é cognata.',
      },
      {
        key: 'C',
        text: 'Involve; money; associated; used; ability.',
        explanation:
          'Incorreta. *Involve*, *associated*, *used* e *ability* são cognatas transparentes, mas *money* ("dinheiro") não apresenta semelhança formal com seu equivalente usual em português no critério de inglês instrumental.',
      },
      {
        key: 'D',
        text: 'Stressed; detriment; in addition; salary; considering.',
        explanation:
          'Incorreta. *In addition* é uma locução conectiva de duas palavras que significa "além disso" (não uma palavra cognata isolada de "em adição" nesse uso idiomático).',
      },
      {
        key: 'E',
        text: 'Essential; component; preferences; satisfaction; control.',
        explanation:
          'Correta! Todas as 5 palavras são cognatas verdadeiras e transparentes em relação ao português: *essential* (essencial), *component* (componente), *preferences* (preferências), *satisfaction* (satisfação) e *control* (controlar/controle).',
      },
    ],
    correctOption: 'E',
    isAnnulled: false,
    commentary:
      'Questões sobre palavras cognatas aparecem expressamente no conteúdo de Língua Inglesa do Edital UFMS 2026. Na eliminação, procure vocábulos germânicos sem transparência gráfica com o português (*life*, *health*) e expressões compostas/idiomáticas (*in addition*).',
    tags: ['Língua Inglesa', 'palavras cognatas', 'vocabulário', 'leitura instrumental'],
  },
];
