import type { PastExamPassage, PastExamQuestion } from '../../types/pastExams';

export const UFGD_2025_PART2_PASSAGES: PastExamPassage[] = [];

export const UFGD_2025_PART2_QUESTIONS: PastExamQuestion[] = [
  {
    id: 'ufgd-2025-q18',
    examId: 'ufgd-2025-infra',
    number: 18,
    sectionTitle: 'Informática',
    mappedDiscipline: null,
    weight: 1,
    editalRelevance: 'outside',
    editalRelevanceNote:
      'Conteúdo de Informática Básica (hardware/placa-mãe) — não consta no edital da UFMS 2026 para o Cargo 503 (Gestão de Projetos de Software).',
    relatedChecklistIds: [],
    statement:
      'Qual das opções abaixo descreve corretamente a função de uma placa-mãe em um computador?',
    options: [
      {
        key: 'A',
        text: 'Conectar e permitir a comunicação entre os componentes de hardware do computador.',
        explanation:
          'Correta! A placa-mãe (motherboard) é a placa de circuito impresso principal que interliga fisicamente e logicamente CPU, memória RAM, dispositivos de armazenamento, placas de expansão e periféricos, viabilizando a comunicação por meio de barramentos e do chipset.',
      },
      {
        key: 'B',
        text: 'Realizar cálculos matemáticos e processar instruções do sistema operacional.',
        explanation:
          'Incorreta. Essa é a função da Unidade Central de Processamento (CPU/processador), em especial da Unidade Lógica e Aritmética (ULA) e da Unidade de Controle (UC).',
      },
      {
        key: 'C',
        text: 'Armazenar os dados do sistema operacional e dos programas instalados.',
        explanation:
          'Incorreta. O armazenamento persistente do sistema operacional, aplicativos e arquivos cabe aos dispositivos de memória secundária (SSD, HD, NVMe).',
      },
      {
        key: 'D',
        text: 'Fornecer energia elétrica para os componentes do computador.',
        explanation:
          'Incorreta. Embora distribua energia por suas trilhas, o componente responsável por converter e fornecer energia elétrica ao computador é a fonte de alimentação (PSU).',
      },
      {
        key: 'E',
        text: 'Proteger o sistema contra falhas elétricas.',
        explanation:
          'Incorreta. A proteção contra surtos, oscilações e quedas de energia é papel de dispositivos externos como nobreak (UPS), filtro de linha com protetor contra surtos (DPS) e estabilizador.',
      },
    ],
    correctOption: 'A',
    isAnnulled: false,
    commentary:
      'Questão direta de Informática Básica no estilo típico da FAPEC, cobrando a distinção elementar entre os principais componentes de hardware (placa-mãe × CPU × armazenamento × fonte × nobreak).',
    legalOrNormativeRef:
      'Arquitetura e Organização de Computadores (Tanenbaum; Stallings)',
    tags: ['informática-básica', 'hardware', 'placa-mãe', 'componentes'],
  },
  {
    id: 'ufgd-2025-q19',
    examId: 'ufgd-2025-infra',
    number: 19,
    sectionTitle: 'Informática',
    mappedDiscipline: null,
    weight: 1,
    editalRelevance: 'outside',
    editalRelevanceNote:
      'Conteúdo de Informática Básica (segurança em navegadores) — não consta no edital da UFMS 2026 para o Cargo 503 (Gestão de Projetos de Software).',
    relatedChecklistIds: [],
    statement:
      'Você está navegando na web com o navegador Google Chrome e, ao visitar um site desconhecido, começa a perceber que a performance do seu computador está mais lenta, e você é redirecionado constantemente para páginas de anúncios. Além disso, um ícone aparece na barra de extensões do navegador que você não reconhece. A qual ameaça está exposto o navegador e que medida deve ser tomada imediatamente?',
    options: [
      {
        key: 'A',
        text: 'Spam; bloquear todos os anúncios, utilizando um bloqueador de anúncios no navegador.',
        explanation:
          'Incorreta. Spam refere-se ao envio em massa de mensagens eletrônicas não solicitadas (geralmente e-mail), e um bloqueador de anúncios apenas oculta propagandas sem remover a extensão maliciosa instalada.',
      },
      {
        key: 'B',
        text: 'Phishing; alterar todas as senhas de suas contas online e desativar cookies do navegador.',
        explanation:
          'Incorreta. Phishing é uma técnica de engenharia social para induzir o usuário a revelar credenciais ou dados sensíveis; não explica, por si só, o redirecionamento contínuo a anúncios nem a instalação de extensão desconhecida.',
      },
      {
        key: 'C',
        text: 'Malware; desativar o JavaScript do navegador, a fim de impedir a execução do código malicioso.',
        explanation:
          'Incorreta. Embora o gênero malware se aplique, apenas desativar o JavaScript não remove a extensão indesejada nem erradica eventual infecção local, além de comprometer o funcionamento normal da web.',
      },
      {
        key: 'D',
        text: 'Spyware; desinstalar qualquer extensão desconhecida e realizar uma varredura completa com um antivírus.',
        explanation:
          'Parcialmente defensável (motivo de recurso/anulação). As ações imediatas descritas (remover a extensão desconhecida e executar varredura completa com antivírus) são corretas e recomendadas; contudo, o sintoma de redirecionamento a anúncios caracteriza mais especificamente adware ou browser hijacker (frequentemente associados ao spyware em classificações amplas, como a da Cartilha CERT.br, que enquadra o adware como subtipo de spyware).',
      },
      {
        key: 'E',
        text: 'Malware; restaurar as configurações de fábrica do navegador e executar uma verificação de segurança no sistema.',
        explanation:
          'Parcialmente defensável (motivo de recurso/anulação). O termo "malware" abrange corretamente adware, hijacker e spyware, e restaurar as configurações do Chrome (que desativa todas as extensões e limpa definições alteradas) junto com uma verificação de segurança do sistema também constitui resposta técnica válida.',
      },
    ],
    correctOption: null,
    isAnnulled: true,
    annulmentNote:
      'Questão anulada no Gabarito Definitivo oficial (Edital CCP nº 04/UFGD, 18/02/2025).',
    commentary:
      'O cenário descreve tipicamente um adware / browser hijacker (subtipos de malware; na taxonomia do CERT.br, o adware também figura sob o guarda-chuva de spyware). Como as alternativas D e E apresentavam classificações e medidas corretivas tecnicamente válidas e sobrepostas — gerando duplicidade de gabarito —, a questão foi anulada no gabarito definitivo.',
    legalOrNormativeRef:
      'Cartilha de Segurança para Internet (CERT.br) — Códigos Maliciosos (Malware)',
    tags: ['informática-básica', 'malware', 'adware', 'spyware', 'anulada'],
  },
  {
    id: 'ufgd-2025-q20',
    examId: 'ufgd-2025-infra',
    number: 20,
    sectionTitle: 'Legislação Educacional e Normativas da UFGD',
    mappedDiscipline: 'LEG',
    weight: 2,
    editalRelevance: 'partial',
    editalRelevanceNote:
      'A LDB (Lei nº 9.394/1996) não é cobrada diretamente no edital da UFMS 2026 (Cargo 503), mas integra o contexto normativo das universidades federais (inclusive refletido nas regras de ano letivo do Estatuto/Regimento Geral da UFMS).',
    relatedChecklistIds: [],
    statement:
      'A Lei de Diretrizes e Bases da Educação Nacional (LDB n.º 9.394/1996) estabelece que excluído o período destinado aos exames finais, na Educação Superior, o ano letivo regular deve ter, no mínimo, a seguinte quantidade de dias de trabalho acadêmico efetivo:',
    options: [
      {
        key: 'A',
        text: '270 dias.',
        explanation:
          'Incorreta. A LDB não estabelece o mínimo de 270 dias letivos para a Educação Superior.',
      },
      {
        key: 'B',
        text: '230 dias.',
        explanation:
          'Incorreta. O mínimo legal fixado no art. 47 da LDB é de 200 dias, não 230.',
      },
      {
        key: 'C',
        text: '250 dias.',
        explanation:
          'Incorreta. Trata-se de distrator numérico sem respaldo no art. 47 da Lei nº 9.394/1996.',
      },
      {
        key: 'D',
        text: '200 dias.',
        explanation:
          'Correta! Segundo o art. 47, caput, da Lei nº 9.394/1996 (LDB), na educação superior, o ano letivo regular, independente do ano civil, tem, no mínimo, 200 (duzentos) dias de trabalho acadêmico efetivo, excluído o tempo reservado aos exames finais, quando houver.',
      },
      {
        key: 'E',
        text: '300 dias.',
        explanation:
          'Incorreta. Esse quantitativo excede o mínimo de 200 dias previsto na LDB.',
      },
    ],
    correctOption: 'D',
    isAnnulled: false,
    commentary:
      'Clássica cobrança literal de número/prazo pela FAPEC. Memorize: tanto na educação básica (art. 24, I) quanto na educação superior (art. 47, caput), o mínimo de dias efetivos na LDB é de 200 dias, excluído o tempo reservado aos exames finais, quando houver — regra replicada nos regimentos das IFES.',
    legalOrNormativeRef: 'Lei nº 9.394/1996 (LDB), art. 47, caput',
    tags: ['ldb', 'lei-9394', 'educação-superior', 'ano-letivo'],
  },
  {
    id: 'ufgd-2025-q21',
    examId: 'ufgd-2025-infra',
    number: 21,
    sectionTitle: 'Legislação Educacional e Normativas da UFGD',
    mappedDiscipline: 'LEG',
    weight: 2,
    editalRelevance: 'partial',
    editalRelevanceNote:
      'A Lei do SINAES (Lei nº 10.861/2004) não consta diretamente no edital da UFMS 2026 (Cargo 503), embora a CPA faça parte da estrutura institucional das universidades federais.',
    relatedChecklistIds: [],
    statement:
      'A Lei n.º 10.861/2004 instituiu o Sistema Nacional de Avaliação da Educação Superior (SINAES). Essa lei definiu a demanda para que cada instituição de ensino, pública ou privada, constitua uma Comissão Própria de Avaliação (CPA). Assim sendo, conforme o SINAES, consiste em uma das diretrizes exigidas para a realização das atribuições da CPA:',
    options: [
      {
        key: 'A',
        text: 'previsão no seu próprio estatuto da participação de todos os segmentos da comunidade universitária, obedecendo à proporção de 70% docentes, 15% técnicos administrativos e 15% discentes.',
        explanation:
          'Incorreta. O art. 11, I, da Lei nº 10.861/2004 exige a participação de todos os segmentos da comunidade universitária e da sociedade civil organizada, sendo expressamente VEDADA a composição que privilegie a maioria absoluta de um dos segmentos. A regra de 70% de docentes é da LDB (art. 56, parágrafo único) para órgãos colegiados deliberativos das IFES, não para a CPA.',
      },
      {
        key: 'B',
        text: 'atuação autônoma em relação a conselhos e aos demais órgãos colegiados existentes na instituição de Educação Superior.',
        explanation:
          'Correta! Reproduz fielmente a diretriz do art. 11, inciso II, da Lei nº 10.861/2004: a CPA deve ter atuação autônoma em relação a conselhos e demais órgãos colegiados existentes na instituição de educação superior.',
      },
      {
        key: 'C',
        text: 'atuação autônoma em relação aos conselhos pedagógicos da instituição de Educação Superior.',
        explanation:
          'Incorreta. Restringe indevidamente o alcance da norma legal: a autonomia da CPA aplica-se em relação a conselhos e demais órgãos colegiados existentes na IES, e não apenas aos "conselhos pedagógicos".',
      },
      {
        key: 'D',
        text: 'constituição por ato do dirigente máximo da instituição de Ensino Superior da indicação dos membros dos segmentos da comunidade universitária, obedecendo à proporção de 70% docentes, 15% técnicos administrativos e 15% discentes.',
        explanation:
          'Incorreta. Repete a pegadinha da proporção de 70% docentes (que configuraria maioria absoluta de um segmento, expressamente proibida pelo art. 11, I, do SINAES) e ainda omite a participação da sociedade civil organizada.',
      },
      {
        key: 'E',
        text: 'atuação condicionada às deliberações do colegiado máximo da instituição de Educação Superior.',
        explanation:
          'Incorreta. Contraria frontalmente o art. 11, II, da Lei nº 10.861/2004, que garante atuação autônoma — e não subordinada ou condicionada — em relação aos conselhos e demais órgãos colegiados.',
      },
    ],
    correctOption: 'B',
    isAnnulled: false,
    commentary:
      'Excelente exemplo de pegadinha clássica da FAPEC em legislação de IFES: misturar a regra dos 70% de docentes da LDB (órgãos colegiados deliberativos) com a composição da CPA no SINAES, que proíbe maioria absoluta de qualquer segmento. Também note o distrator restritivo na letra C.',
    legalOrNormativeRef: 'Lei nº 10.861/2004 (SINAES), art. 11, incisos I e II',
    tags: ['sinaes', 'lei-10861', 'cpa', 'legislação-educacional'],
  },
  {
    id: 'ufgd-2025-q22',
    examId: 'ufgd-2025-infra',
    number: 22,
    sectionTitle: 'Legislação Educacional e Normativas da UFGD',
    mappedDiscipline: 'LEG',
    weight: 2,
    editalRelevance: 'outside',
    editalRelevanceNote:
      'Normativo interno da UFGD (Estatuto da UFGD/2012) — fora do edital da UFMS 2026, que cobra o Estatuto da UFMS (Resolução nº 93-Coun/UFMS/2021). Útil apenas para reconhecer o padrão de cobrança da FAPEC ("EXCETO" sobre órgãos da administração superior).',
    relatedChecklistIds: [],
    statement:
      'Conforme o Estatuto da Universidade Federal da Grande Dourados (UFGD, 2012), constituem a Administração Central da instituição, EXCETO:',
    options: [
      {
        key: 'A',
        text: 'Conselho Universitário.',
        explanation:
          'Incorreta (integra a Administração Central). O Conselho Universitário (COUNI) é o órgão máximo normativo, deliberativo e consultivo da UFGD, compondo sua Administração Central.',
      },
      {
        key: 'B',
        text: 'Conselho de Curadores.',
        explanation:
          'Incorreta (integra a Administração Central). O Conselho de Curadores (COC) integra a Administração Central da UFGD com funções de fiscalização econômico-financeira.',
      },
      {
        key: 'C',
        text: 'Reitoria.',
        explanation:
          'Incorreta (integra a Administração Central). A Reitoria é o órgão executivo superior da Administração Central da UFGD.',
      },
      {
        key: 'D',
        text: 'Conselho Social.',
        explanation:
          'Correta (é a exceção pedida)! De acordo com o Estatuto da UFGD (2012), o Conselho Social não faz parte do rol dos órgãos que constituem a Administração Central da universidade (COUNI, CEPEC, Conselho de Curadores e Reitoria).',
      },
      {
        key: 'E',
        text: 'Conselho de Ensino, Pesquisa, Extensão e Cultura.',
        explanation:
          'Incorreta (integra a Administração Central). O CEPEC compõe a Administração Central da UFGD como órgão deliberativo e normativo nas matérias acadêmicas.',
      },
    ],
    correctOption: 'D',
    isAnnulled: false,
    commentary:
      'Atenção ao padrão FAPEC: a banca adora questões de "EXCETO" listando os órgãos da Administração Central/Superior do estatuto universitário. Para a prova da UFMS 2026, domine o rol equivalente no Estatuto da UFMS (Resolução nº 93-Coun/2021: Conselhos Superiores e Reitoria).',
    legalOrNormativeRef: 'Estatuto da UFGD (2012) — Administração Central',
    tags: ['estatuto-ufgd', 'administração-central', 'órgãos-colegiados', 'exceto'],
  },
  {
    id: 'ufgd-2025-q23',
    examId: 'ufgd-2025-infra',
    number: 23,
    sectionTitle: 'Legislação Educacional e Normativas da UFGD',
    mappedDiscipline: 'LEG',
    weight: 2,
    editalRelevance: 'partial',
    editalRelevanceNote:
      'A Lei do PNE (Lei nº 13.005/2014) é legislação educacional federal não exigida no edital da UFMS 2026 para o Cargo 503, que cobra CF/88 (arts. 37–41), Lei nº 8.112/1990, Lei nº 9.784/1999, Decreto nº 9.283/2018 e normativos internos da UFMS.',
    relatedChecklistIds: [],
    statement:
      'A realização de Conferências Nacionais de Educação foi estabelecida pela Lei n.º 13.005/2014, com o intuito de avaliar a execução do Plano Nacional de Educação (PNE), bem como subsidiar a elaboração do PNE para o decênio subsequente. Considerando essa demanda, a referida lei definiu que a coordenação das Conferências Nacionais de Educação é de competência da/o:',
    options: [
      {
        key: 'A',
        text: 'Comissão de Educação da Câmara dos Deputados e Comissão de Educação, Cultura e Esporte do Senado Federal.',
        explanation:
          'Incorreta. Essas comissões parlamentares figuram no art. 5º, II, da Lei nº 13.005/2014 como uma das instâncias de monitoramento contínuo e avaliações periódicas do PNE, mas não coordenam as Conferências Nacionais de Educação.',
      },
      {
        key: 'B',
        text: 'Conselho Nacional de Educação (CNE).',
        explanation:
          'Incorreta. O CNE também é instância de monitoramento e avaliação do PNE (art. 5º, III), mas a articulação e coordenação das Conferências cabe ao FNE.',
      },
      {
        key: 'C',
        text: 'Fórum Nacional de Educação (FNE).',
        explanation:
          'Correta! Conforme o art. 6º, caput, da Lei nº 13.005/2014, as conferências nacionais de educação (no mínimo duas até o final do decênio) são articuladas e coordenadas pelo Fórum Nacional de Educação (FNE), instituído no âmbito do Ministério da Educação.',
      },
      {
        key: 'D',
        text: 'Instituto Nacional de Estudos e Pesquisas Educacionais Anísio Teixeira (INEP).',
        explanation:
          'Incorreta. Ao INEP incumbe publicar estudos a cada 2 (dois) anos ao longo do período de vigência do PNE para aferir a evolução no cumprimento das metas (art. 5º, § 2º), não coordenar as conferências.',
      },
      {
        key: 'E',
        text: 'Conselho Nacional de Secretários de Educação (CONSED).',
        explanation:
          'Incorreta. O CONSED é uma associação de secretários estaduais/distrital de educação e não detém a competência legal de coordenar as Conferências Nacionais de Educação prevista no art. 6º da Lei nº 13.005/2014.',
      },
    ],
    correctOption: 'C',
    isAnnulled: false,
    commentary:
      'Questão clássica de competência legal literal. A Lei nº 13.005/2014 separa bem as funções: monitoramento contínuo (art. 5º: MEC, Comissões de Educação da Câmara/Senado, CNE e FNE), estudos bienais (INEP, art. 5º, § 2º) e coordenação das conferências nacionais (FNE, art. 6º).',
    legalOrNormativeRef: 'Lei nº 13.005/2014 (PNE), art. 5º e art. 6º',
    tags: ['pne', 'lei-13005', 'fne', 'legislação-educacional'],
  },
  {
    id: 'ufgd-2025-q24',
    examId: 'ufgd-2025-infra',
    number: 24,
    sectionTitle: 'Conhecimentos Gerais sobre a Cidade de Dourados/MS',
    mappedDiscipline: null,
    weight: 1,
    editalRelevance: 'outside',
    editalRelevanceNote:
      'Conteúdo específico de conhecimentos regionais sobre Dourados/MS — não consta no edital da UFMS 2026 para o Cargo 503.',
    relatedChecklistIds: [],
    statement:
      'A Reserva Indígena de Dourados (RID) é considerada uma das maiores do estado de Mato Grosso do Sul. Nesse território, estão localizadas as aldeias Jaguapiru e Bororó, que juntas abrigam as seguintes etnias:',
    options: [
      {
        key: 'A',
        text: 'Guarani, Terena e Pataxó.',
        explanation:
          'Incorreta. Os Pataxó são tradicionalmente ligados ao sul da Bahia e a Minas Gerais, não compondo as três etnias históricas da Reserva Indígena de Dourados.',
      },
      {
        key: 'B',
        text: 'Guarani, Kaiowá e Xavante.',
        explanation:
          'Incorreta. Os Xavante habitam tradicionalmente o estado de Mato Grosso (região leste/Araguaia), e não a RID em Dourados/MS.',
      },
      {
        key: 'C',
        text: 'Guarani, Kaiowá e Terena.',
        explanation:
          'Correta! A Reserva Indígena de Dourados (criada em 1917), composta pelas aldeias Jaguapiru e Bororó, abriga historicamente três etnias: Guarani (Ñandeva), Kaiowá e Terena.',
      },
      {
        key: 'D',
        text: 'Kaiowá, Guajajara e Tupi-Guarani.',
        explanation:
          'Incorreta. Os Guajajara são originários do Maranhão, e "Tupi-Guarani" designa uma família linguística (do tronco Tupi), não a terceira etnia específica da RID.',
      },
      {
        key: 'E',
        text: 'Kaiowá, Terena e Xavante.',
        explanation:
          'Incorreta. Substitui os Guarani pelos Xavante (povo de Mato Grosso).',
      },
    ],
    correctOption: 'C',
    isAnnulled: false,
    commentary:
      'Item específico do conteúdo local exigido pela UFGD sobre Dourados/MS. Não é cobrado no concurso da UFMS 2026 para o Cargo 503, podendo ser pulado na priorização de estudos.',
    legalOrNormativeRef:
      'História e Geografia de Dourados/MS — Reserva Indígena de Dourados (RID)',
    tags: ['dourados-ms', 'conhecimentos-gerais', 'reserva-indígena', 'fora-do-edital'],
  },
  {
    id: 'ufgd-2025-q25',
    examId: 'ufgd-2025-infra',
    number: 25,
    sectionTitle: 'Conhecimentos Gerais sobre a Cidade de Dourados/MS',
    mappedDiscipline: null,
    weight: 1,
    editalRelevance: 'outside',
    editalRelevanceNote:
      'Conteúdo específico de conhecimentos regionais sobre Dourados/MS — não consta no edital da UFMS 2026 para o Cargo 503.',
    relatedChecklistIds: [],
    statement:
      'Dourados, ao longo de sua história, recebeu a influência de estrangeiros na sua economia e cultura. O simbolismo dessas influências se faz presente em diversos locais públicos da cidade, como praças e nomes de rua. Nessa direção, consideram-se como nacionalidades de imigrantes que fazem parte da história de Dourados:',
    options: [
      {
        key: 'A',
        text: 'colombianos e argentinos.',
        explanation:
          'Incorreta. Não representam as correntes imigratórias históricas marcantes na formação econômica e cultural de Dourados/MS.',
      },
      {
        key: 'B',
        text: 'paraguaios e japoneses.',
        explanation:
          'Correta! A história de Dourados é fortemente marcada pela imigração paraguaia (desde o pós-Guerra da Tríplice Aliança e o ciclo da erva-mate) e pela imigração japonesa (especialmente na agricultura e no contexto da Colônia Agrícola Nacional de Dourados — CAND), homenageadas em praças, associações e logradouros da cidade.',
      },
      {
        key: 'C',
        text: 'paraguaios e tailandeses.',
        explanation:
          'Incorreta. A imigração paraguaia é histórica na região, mas não houve fluxo imigratório tailandês expressivo na formação de Dourados.',
      },
      {
        key: 'D',
        text: 'chilenos e equatorianos.',
        explanation:
          'Incorreta. Não correspondem às principais comunidades estrangeiras históricas da cidade.',
      },
      {
        key: 'E',
        text: 'paraguaios e colombianos.',
        explanation:
          'Incorreta. Embora os paraguaios tenham papel central na história local, os colombianos não configuram corrente histórica tradicional de Dourados.',
      },
    ],
    correctOption: 'B',
    isAnnulled: false,
    commentary:
      'Segunda e última questão de conhecimentos regionais sobre Dourados/MS. Fora do conteúdo programático da UFMS 2026 (Cargo 503).',
    legalOrNormativeRef:
      'História de Dourados/MS — Imigração e Colônia Agrícola Nacional de Dourados (CAND)',
    tags: ['dourados-ms', 'conhecimentos-gerais', 'imigração', 'fora-do-edital'],
  },
  {
    id: 'ufgd-2025-q26',
    examId: 'ufgd-2025-infra',
    number: 26,
    sectionTitle: 'Conhecimentos Específicos — Infraestrutura, Segurança, Redes e Datacenter',
    mappedDiscipline: 'ESP',
    weight: 2,
    editalRelevance: 'outside',
    editalRelevanceNote:
      'Conteúdo específico da área de Infraestrutura/Redes (endereçamento IPv4 e sub-redes CIDR) — não consta no edital do Cargo 503 (Gestão de Projetos de Software).',
    relatedChecklistIds: [],
    statement:
      'Seja uma subrede com endereçamento IPv4 utilizando CIDR com intervalo 192.168.0.0/24. A fim de garantir que dois setores de uma empresa recebam endereços e exista uma segmentação entre eles, você utilizou 1 bit da máscara para garantir duas subredes diferentes de mesmo tamanho (quantidade de endereços IP disponíveis) no mesmo intervalo. Assinale a alternativa correta com relação às duas novas subredes criadas por essa modificação da máscara.',
    options: [
      {
        key: 'A',
        text: 'Subredes 192.168.0.0/25 e 192.168.0.0/26.',
        explanation:
          'Incorreta. Além de terem tamanhos diferentes (/25 possui 128 IPs e /26 possui 64 IPs), as duas faixas se sobrepõem a partir de 192.168.0.0.',
      },
      {
        key: 'B',
        text: 'Subredes 192.168.0.0/25 e 192.168.0.128/26.',
        explanation:
          'Incorreta. Não possuem o mesmo tamanho: 192.168.0.0/25 tem 128 endereços e 192.168.0.128/26 tem apenas 64 endereços (deixando 192.168.0.192 a .255 de fora).',
      },
      {
        key: 'C',
        text: 'Subredes 192.168.0.1/25 e 192.168.0.1/26.',
        explanation:
          'Incorreta. 192.168.0.1 é um endereço de host (não de rede), os prefixos têm tamanhos distintos e os blocos se sobrepõem.',
      },
      {
        key: 'D',
        text: 'Subredes 192.168.0.0/25 e 192.168.0.128/25.',
        explanation:
          'Correta! Ao emprestar 1 bit da porção de host de 192.168.0.0/24, o prefixo passa para /25 (24 + 1 = 25; máscara 255.255.255.128), gerando 2¹ = 2 sub-redes de 2⁷ = 128 endereços cada (126 válidos para hosts): 192.168.0.0/25 (.0 a .127) e 192.168.0.128/25 (.128 a .255).',
      },
      {
        key: 'E',
        text: 'Subredes 192.168.0.0/25 e 192.168.0.32/27.',
        explanation:
          'Incorreta. O bloco /27 (32 endereços: .32 a .63) está integralmente contido dentro de 192.168.0.0/25 e tem tamanho diferente.',
      },
    ],
    correctOption: 'D',
    isAnnulled: false,
    commentary:
      'Divisão clássica de bloco IPv4 em CIDR: emprestar k bits cria 2ᵏ sub-redes iguais. Com k = 1 sobre /24, obtêm-se duas sub-redes /25 de 128 endereços cada. Conteúdo exclusivo do cargo de Infraestrutura/Redes.',
    legalOrNormativeRef: 'RFC 4632 — Classless Inter-domain Routing (CIDR)',
    tags: ['redes', 'ipv4', 'cidr', 'sub-redes', 'infraestrutura'],
  },
  {
    id: 'ufgd-2025-q27',
    examId: 'ufgd-2025-infra',
    number: 27,
    sectionTitle: 'Conhecimentos Específicos — Infraestrutura, Segurança, Redes e Datacenter',
    mappedDiscipline: 'ESP',
    weight: 2,
    editalRelevance: 'partial',
    editalRelevanceNote:
      'Conceito fundamental de Segurança da Informação (tríade CID). Não é um tópico autônomo no edital do Cargo 503, mas dialoga de forma transversal com requisitos não funcionais de software e requisitos de segurança previstos na IN SGD/ME nº 94/2022.',
    relatedChecklistIds: [],
    statement: `Um usuário e um administrador de redes estão conversando. A transcrição da conversa está abaixo:

**Usuário:** Nós temos mecanismos de segurança rígidos na TI da empresa. Somos obrigados a trocar a senha do sistema no início de todo mês.

**Administrador de Segurança:** Então como você consegue lembrar a senha correta?

**Usuário:** Eu a escrevo em um papel e o fixo no monitor todo início de mês.

Essa passagem apresenta um problema em qual princípio da segurança da informação? Assinale a alternativa correta.`,
    options: [
      {
        key: 'A',
        text: 'Disponibilidade.',
        explanation:
          'Incorreta. Disponibilidade garante que a informação e os sistemas estejam acessíveis e utilizáveis sob demanda por entidades autorizadas — não é esse o pilar diretamente violado ao expor a senha no monitor.',
      },
      {
        key: 'B',
        text: 'Balanceabilidade.',
        explanation:
          'Incorreta. Não é um princípio da segurança da informação (distrator inventado pela banca).',
      },
      {
        key: 'C',
        text: 'Normalidade.',
        explanation:
          'Incorreta. Não integra os princípios clássicos da segurança da informação.',
      },
      {
        key: 'D',
        text: 'Integridade.',
        explanation:
          'Incorreta. Integridade diz respeito à exatidão e completude da informação, protegendo-a contra alterações indevidas. Embora um invasor possa futuramente alterar dados usando a senha exposta, a falha direta e imediata do ato retratado é a exposição de segredo (confidencialidade).',
      },
      {
        key: 'E',
        text: 'Confidencialidade.',
        explanation:
          'Correta! Confidencialidade é a propriedade de a informação não estar disponível nem ser revelada a indivíduos, entidades ou processos não autorizados. Colar a senha em um papel no monitor expõe uma credencial sigilosa a terceiros.',
      },
    ],
    correctOption: 'E',
    isAnnulled: false,
    commentary:
      'O diálogo ilustra também um ponto famoso de boas práticas atuais (ex.: NIST SP 800-63B): políticas rígidas de troca periódica obrigatória de senhas sem indício de comprometimento costumam incentivar comportamentos inseguros, como anotá-las em post-its, comprometendo a confidencialidade.',
    legalOrNormativeRef:
      'ABNT NBR ISO/IEC 27001 e ISO/IEC 27002 (Tríade CID — Segurança da Informação)',
    tags: ['segurança-da-informação', 'confidencialidade', 'tríade-cid', 'senhas'],
  },
  {
    id: 'ufgd-2025-q28',
    examId: 'ufgd-2025-infra',
    number: 28,
    sectionTitle: 'Conhecimentos Específicos — Infraestrutura, Segurança, Redes e Datacenter',
    mappedDiscipline: 'ESP',
    weight: 2,
    editalRelevance: 'partial',
    editalRelevanceNote:
      'Conceito geral de Segurança da Informação (autenticação multifator / OTP). Não há tópico dedicado no Cargo 503, mas o tema aparece de forma transversal em requisitos não funcionais de software e na IN SGD/ME nº 94/2022.',
    relatedChecklistIds: [],
    statement:
      'Senhas são um mecanismo importante para a validação e a garantia da confidencialidade ao acessar sistemas públicos (ou de intranet) por usuários. É sabido, hoje em dia, que computadores são capazes de processar dezenas de milhares de combinações em poucos segundos. O que explica um determinado sistema cujo acesso envolve senhas numéricas de 4 ou 6 dígitos e que não é facilmente invadido?',
    options: [
      {
        key: 'A',
        text: 'Uso de controle de acesso físico ao servidor, garantido o controle automático do acesso remoto.',
        explanation:
          'Incorreta. O controle de acesso físico ao servidor (trancas, biometria na sala-cofre) não impede nem controla automaticamente tentativas remotas de força bruta pela rede. (Obs.: "garantido" consta literalmente assim na prova oficial.)',
      },
      {
        key: 'B',
        text: 'Uso de mecanismos de OTP (*One Time Password*) ou de múltiplos fatores em conjunto com a senha.',
        explanation:
          'Correta! Senhas numéricas curtas (4 dígitos = 10.000 combinações; 6 dígitos = 1.000.000) só resistem bem quando combinadas com controles adicionais, como autenticação multifator (MFA) e senhas de uso único (OTP — tokens, apps autenticadores), além de bloqueio após tentativas incorretas e limitação de taxa.',
      },
      {
        key: 'C',
        text: 'Uso de serial hijacking para proteger os sistemas de tentativas anômalas.',
        explanation:
          'Incorreta. Distrator sem sentido defensivo (o termo *hijacking* designa sequestro/ataque, ex.: *session hijacking*, e não um mecanismo de proteção de senhas).',
      },
      {
        key: 'D',
        text: 'Uso de spear phishing reverso, muito comum em sistemas de grande porte para a proteção de senhas pequenas.',
        explanation:
          'Incorreta. *Spear phishing* é um ataque direcionado de engenharia social; "spear phishing reverso" é distrator criado pela banca.',
      },
      {
        key: 'E',
        text: 'Uso de kambam nominate, mecanismo robusto de detecção de robôs digitais que garante o funcionamento apenas por seres humanos.',
        explanation:
          'Incorreta. Termo fictício (distrator). O mecanismo clássico voltado à distinção entre humanos e robôs automatizados é o CAPTCHA.',
      },
    ],
    correctOption: 'B',
    isAnnulled: false,
    commentary:
      'Questão típica da FAPEC em que os distratores C, D e E empregam jargões invertidos ou inventados (*kambam nominate*, *spear phishing reverso*, *serial hijacking*). Na autenticação multifator (MFA), combinam-se categorias distintas: algo que você sabe (senha), algo que você tem (token/OTP) e/ou algo que você é (biometria).',
    legalOrNormativeRef:
      'NIST SP 800-63B / ABNT NBR ISO/IEC 27002 (Controle de Acesso e Autenticação)',
    tags: ['segurança-da-informação', 'autenticação', 'mfa', 'otp'],
  },
  {
    id: 'ufgd-2025-q29',
    examId: 'ufgd-2025-infra',
    number: 29,
    sectionTitle: 'Conhecimentos Específicos — Infraestrutura, Segurança, Redes e Datacenter',
    mappedDiscipline: 'ESP',
    weight: 2,
    editalRelevance: 'outside',
    editalRelevanceNote:
      'Conteúdo específico da área de Infraestrutura/Datacenter (armazenamento NAS e arranjos RAID) — não consta no edital do Cargo 503 (Gestão de Projetos de Software).',
    relatedChecklistIds: [],
    statement:
      'É comum em centros de dados modernos o uso de *Network Attached Storages* (NAS), que são dispositivos utilizados para armazenamento massivo e/ou seguro de dados. Um recurso comum em dispositivos como esse é o uso de mecanismos de replicação física dos dados, também conhecido como RAID. Existem vários esquemas de RAID, e cada um deles apresenta vantagens e desvantagens. Um tipo básico de RAID é o 5. Qual das alternativas a seguir descreve corretamente esse mecanismo de RAID?',
    options: [
      {
        key: 'A',
        text: 'São necessários apenas 2 discos, e todos os dados de um disco estarão no segundo, como garantia de redundância.',
        explanation:
          'Incorreta. Essa descrição corresponde ao RAID 1 (espelhamento / *mirroring*), que exige no mínimo 2 discos e duplica integralmente os dados.',
      },
      {
        key: 'B',
        text: 'São necessários apenas 2 discos, e todos os dados estarão espalhados em ambos os discos, como garantia de redundância.',
        explanation:
          'Incorreta. Espalhar dados em blocos sem paridade entre 2 discos é o RAID 0 (*striping*), que aumenta desempenho, mas NÃO oferece redundância nem tolerância a falhas.',
      },
      {
        key: 'C',
        text: 'São necessários 3 discos, e toda garantia de paridade estará em apenas um disco.',
        explanation:
          'Incorreta. Concentrar toda a informação de paridade em um único disco dedicado corresponde ao RAID 3 (nível de byte) ou RAID 4 (nível de bloco), o que cria gargalo de escrita no disco de paridade.',
      },
      {
        key: 'D',
        text: 'São necessários, pelo menos, 3 discos, e a paridade de garantia estará dividida entre todos os discos.',
        explanation:
          'Correta! O RAID 5 utiliza distribuição em faixas (*striping*) em nível de bloco com paridade distribuída entre todos os discos do arranjo. Requer no mínimo 3 discos, suporta a falha de até 1 disco sem perda de dados e entrega capacidade útil equivalente a (N − 1) × tamanho do menor disco.',
      },
      {
        key: 'E',
        text: 'São necessários, no mínimo, 4 discos, e eles estarão em redundância dois a dois e em um global com os quatro, representando uma única unidade com o espaço de dois discos com segurança.',
        explanation:
          'Incorreta. Mistura incorretamente características do RAID 10 (1+0, mínimo 4 discos, espelhamento em pares + *striping*, capacidade útil de 50%) com uma suposta redundância global inexistente no RAID 5.',
      },
    ],
    correctOption: 'D',
    isAnnulled: false,
    commentary:
      'Comparativo clássico de armazenamento: RAID 0 (striping, sem redundância), RAID 1 (espelhamento, mín. 2), RAID 3/4 (paridade dedicada, mín. 3), RAID 5 (paridade distribuída, mín. 3, tolera 1 falha) e RAID 6 (dupla paridade distribuída, mín. 4, tolera 2 falhas). Tema fora do Cargo 503.',
    legalOrNormativeRef:
      'SNIA / Patterson, Gibson & Katz — Redundant Arrays of Inexpensive Disks (RAID)',
    tags: ['datacenter', 'storage', 'nas', 'raid', 'infraestrutura'],
  },
  {
    id: 'ufgd-2025-q30',
    examId: 'ufgd-2025-infra',
    number: 30,
    sectionTitle: 'Conhecimentos Específicos — Infraestrutura, Segurança, Redes e Datacenter',
    mappedDiscipline: 'ESP',
    weight: 2,
    editalRelevance: 'outside',
    editalRelevanceNote:
      'Conteúdo específico da área de Infraestrutura/Redes e Segurança de Perímetro (firewalls) — não consta no edital do Cargo 503 (Gestão de Projetos de Software).',
    relatedChecklistIds: [],
    statement:
      'Existem várias formas de controlar a entrada e a saída de pacotes de rede de uma empresa. A mais comum e altamente utilizada é o firewall de pacotes. Geralmente esses firewalls agem até a camada 4 do modelo OSI, para evitar uma sobrecarga na análise de pacotes. Contudo, existem dois grandes modelos de firewalls: os que filtram por regra e os que filtram por estado de conexão. Qual é o termo utilizado para firewalls que filtram pelo estado da conexão, principalmente quando envolvem tráfego TCP? Assinale a alternativa correta.',
    options: [
      {
        key: 'A',
        text: 'Firewall Stateless.',
        explanation:
          'Incorreta. O firewall *stateless* (sem estado) avalia cada pacote de forma isolada, apenas comparando cabeçalhos (IPs, portas, protocolo) com regras estáticas/ACLs, sem manter tabela de estado das conexões.',
      },
      {
        key: 'B',
        text: 'Firewall DBS.',
        explanation:
          'Incorreta. Sigla usada como distrator; não designa modelo de firewall de inspeção de estado.',
      },
      {
        key: 'C',
        text: 'Firewall GRE.',
        explanation:
          'Incorreta. GRE (*Generic Routing Encapsulation*) é um protocolo de tunelamento de pacotes, não um modelo de firewall.',
      },
      {
        key: 'D',
        text: 'Firewall Statefull.',
        explanation:
          'Correta! O firewall *stateful* (grafado "Statefull" na prova oficial; *Stateful Packet Inspection — SPI*) mantém uma tabela dinâmica de estado das conexões ativas (como o *handshake* TCP, portas e números de sequência), filtrando pacotes com base no contexto da sessão.',
      },
      {
        key: 'E',
        text: 'Firewall Stagefull.',
        explanation:
          'Incorreta. Termo fictício (trocadilho fonético/ortográfico com *stateful*) utilizado como distrator.',
      },
    ],
    correctOption: 'D',
    isAnnulled: false,
    commentary:
      'Distinção essencial em segurança de redes: *stateless* (filtro de pacotes simples, sem memória de sessão) × *stateful* (inspeção com estado, acompanha o ciclo de vida das conexões TCP e fluxos pseudo-estaduais UDP/ICMP). (Nota: a grafia padrão em inglês é *stateful*, com apenas um "l".)',
    legalOrNormativeRef:
      'NIST SP 800-41 Rev. 1 — Guidelines on Firewalls and Firewall Policy',
    tags: ['redes', 'firewall', 'stateful', 'segurança-de-redes', 'infraestrutura'],
  },
  {
    id: 'ufgd-2025-q31',
    examId: 'ufgd-2025-infra',
    number: 31,
    sectionTitle: 'Conhecimentos Específicos — Infraestrutura, Segurança, Redes e Datacenter',
    mappedDiscipline: 'ESP',
    weight: 2,
    editalRelevance: 'outside',
    editalRelevanceNote:
      'Conteúdo específico da área de Infraestrutura/Redes (roteamento IPv4, CIDR e Longest Prefix Match) — não consta no edital do Cargo 503 (Gestão de Projetos de Software).',
    relatedChecklistIds: [],
    statement:
      'Você está analisando as redes que estão configuradas nas portas de um roteador. O roteador tem 5 portas configuradas com 5 subredes e que são apresentadas como alternativas nessa questão. Se você deseja alcançar o endereço IP 10.75.45.178, qual alternativa apresenta a subrede (porta) que o roteador vai utilizar para alcançar esse endereço?',
    options: [
      {
        key: 'A',
        text: '10.75.45.0/24.',
        explanation:
          'Incorreta. Embora o bloco 10.75.45.0/24 (10.75.45.0 a 10.75.45.255) contenha o IP 10.75.45.178, o roteador aplica a regra do casamento de prefixo mais longo (*Longest Prefix Match*), preferindo a rota mais específica (/28 da alternativa E) em vez da /24.',
      },
      {
        key: 'B',
        text: '10.75.45.0/25.',
        explanation:
          'Incorreta. Esse bloco compreende 128 endereços: de 10.75.45.0 a 10.75.45.127, não abrangendo .178.',
      },
      {
        key: 'C',
        text: '10.75.45.32/26.',
        explanation:
          'Incorreta. Além de .32 não ser endereço de rede válido em /26 (múltiplos de 64: .0, .64, .128, .192), a faixa correspondente (10.75.45.0 a .63) não contém o endereço .178.',
      },
      {
        key: 'D',
        text: '10.75.45.128/27.',
        explanation:
          'Incorreta. Um bloco /27 tem 2⁵ = 32 endereços: vai de 10.75.45.128 a 10.75.45.159, ficando abaixo de .178.',
      },
      {
        key: 'E',
        text: '10.75.45.176/28.',
        explanation:
          'Correta! Um bloco /28 tem 2⁴ = 16 endereços; como 176 = 11 × 16, o intervalo vai de 10.75.45.176 a 10.75.45.191 (hosts .177 a .190), contendo 10.75.45.178. Por ter o prefixo mais longo (28 bits > 24 bits da letra A), é a rota escolhida pelo roteador.',
      },
    ],
    correctOption: 'E',
    isAnnulled: false,
    commentary:
      'Pegadinha clássica de roteamento IP: o candidato apressado vê que .178 pertence à /24 (letra A) e para de ler, esquecendo o algoritmo *Longest Prefix Match* (LPM), segundo o qual a rota de máscara mais longa (mais específica) sempre prevalece na tabela de encaminhamento.',
    legalOrNormativeRef:
      'RFC 4632 / RFC 1812 — Encaminhamento IPv4 (Longest Prefix Match)',
    tags: ['redes', 'roteamento', 'cidr', 'longest-prefix-match', 'infraestrutura'],
  },
  {
    id: 'ufgd-2025-q32',
    examId: 'ufgd-2025-infra',
    number: 32,
    sectionTitle: 'Conhecimentos Específicos — Infraestrutura, Segurança, Redes e Datacenter',
    mappedDiscipline: 'ESP',
    weight: 2,
    editalRelevance: 'outside',
    editalRelevanceNote:
      'Conteúdo específico da área de Infraestrutura/Datacenter (políticas e tipos de backup) — não consta no edital do Cargo 503 (Gestão de Projetos de Software).',
    relatedChecklistIds: [],
    statement:
      'Sobre os tipos de backup (completo, incremental e diferencial), qual das alternativas está correta?',
    options: [
      {
        key: 'A',
        text: 'No backup incremental, todos os dados alterados desde o último backup completo são copiados.',
        explanation:
          'Incorreta. Essa é a definição de backup *diferencial*. O incremental copia apenas os dados alterados desde o último backup realizado (seja completo ou incremental).',
      },
      {
        key: 'B',
        text: 'No backup diferencial, apenas os dados alterados desde o último backup incremental são copiados.',
        explanation:
          'Incorreta. O backup diferencial copia todos os dados criados ou alterados desde o último backup *completo* (não desmarca o bit de arquivo).',
      },
      {
        key: 'C',
        text: 'O backup completo copia todos os dados selecionados e serve como base para os backups diferenciais e incrementais.',
        explanation:
          'Correta! O backup completo (*full*) realiza a cópia integral dos dados selecionados, limpa o indicador de modificação (*archive bit*) e funciona como ponto de partida (linha de base) para rotinas diferenciais e incrementais subsequentes.',
      },
      {
        key: 'D',
        text: 'O backup incremental é sempre mais lento para ser realizado do que o backup diferencial.',
        explanation:
          'Incorreta. Ocorre o oposto na execução (gravação): por copiar apenas as mudanças desde o último backup, o incremental é em regra mais rápido e consome menos armazenamento; em contrapartida, é mais lento na restauração.',
      },
      {
        key: 'E',
        text: 'O backup completo copia apenas os dados alterados desde o último backup completo.',
        explanation:
          'Incorreta. Essa definição corresponde ao backup diferencial; o backup completo copia todos os arquivos selecionados, independentemente de terem sido alterados ou não.',
      },
    ],
    correctOption: 'C',
    isAnnulled: false,
    commentary:
      'Resumo rápido: Completo (copia tudo; gravação lenta, restauração rápida), Incremental (copia desde o último completo ou incremental; gravação rápida, restauração mais lenta exigindo toda a cadeia) e Diferencial (copia desde o último completo; gravação intermediária, restauração exige apenas o último completo + último diferencial).',
    legalOrNormativeRef:
      'ABNT NBR ISO/IEC 27002 — Cópias de Segurança da Informação (Backup)',
    tags: ['datacenter', 'backup', 'continuidade', 'infraestrutura'],
  },
  {
    id: 'ufgd-2025-q33',
    examId: 'ufgd-2025-infra',
    number: 33,
    sectionTitle: 'Conhecimentos Específicos — Infraestrutura, Segurança, Redes e Datacenter',
    mappedDiscipline: 'ESP',
    weight: 2,
    editalRelevance: 'outside',
    editalRelevanceNote:
      'Conteúdo específico da área de Infraestrutura/Segurança de Redes (ataques TCP/SYN flood, spoofing e DoS/DDoS) — não consta no edital do Cargo 503 (Gestão de Projetos de Software).',
    relatedChecklistIds: [],
    statement:
      'Dispositivos conectados em redes estão sujeitos a inúmeros tipos de ataques efetuados por agentes maliciosos. Considerando o contexto de segurança de redes de computadores, assinale a alternativa correta.',
    options: [
      {
        key: 'A',
        text: 'Um ataque *SYN flood* se aproveita do procedimento de aperto de mão em três etapas (*three-way handshake*), utilizado para estabelecer conexões no protocolo TCP.',
        explanation:
          'Correta! No *SYN flood*, o atacante envia grande volume de pacotes TCP SYN (muitas vezes com IP de origem falsificado) e não conclui a terceira etapa (ACK) do *three-way handshake* (SYN → SYN-ACK → ACK), mantendo conexões semiabertas (*half-open*) até esgotar a fila de *backlog* e os recursos do servidor.',
      },
      {
        key: 'B',
        text: 'Ataques de SYN flood a algum serviço são totalmente evitados, limitando o número de conexões por minuto em um firewall, permitindo que clientes legítimos acessem normalmente o serviço em questão.',
        explanation:
          'Incorreta. A simples limitação de conexões por minuto não evita totalmente um *SYN flood* (especialmente distribuído) e acaba bloqueando também usuários legítimos quando o limite é atingido pelo tráfego malicioso. Mitigações adequadas incluem *SYN cookies*, ajuste de fila e filtragem anti-*spoofing*.',
      },
      {
        key: 'C',
        text: 'Ataques de *spoofing* sempre envolvem o envio de e-mails fraudulentos ou enganosos.',
        explanation:
          'Incorreta. *Spoofing* significa falsificação de identidade/origem em qualquer camada ou protocolo (IP *spoofing*, ARP *spoofing*, DNS *spoofing*, MAC *spoofing*, além de e-mail *spoofing*). Desconfie do advérbio absoluto "sempre".',
      },
      {
        key: 'D',
        text: 'O principal objetivo dos ataques de *spoofing* é causar negação de serviço.',
        explanation:
          'Incorreta. O objetivo principal do *spoofing* é falsificar uma identidade confiável para burlar controles de acesso, interceptar comunicações (*Man-in-the-Middle*) ou ocultar a origem do atacante — podendo apenas auxiliar ataques de DoS/DDoS por reflexão.',
      },
      {
        key: 'E',
        text: 'O tráfego em ataques de negação de serviço parte sempre de um único *host*.',
        explanation:
          'Incorreta. Em ataques distribuídos de negação de serviço (DDoS), o tráfego malicioso origina-se simultaneamente de múltiplos *hosts* (como *botnets*).',
      },
    ],
    correctOption: 'A',
    isAnnulled: false,
    commentary:
      'Observe o padrão de eliminação da FAPEC: termos absolutos como "totalmente evitados" (B) e "sempre" (C e E) denunciam os distratores. Tecnicamente, a questão explora o funcionamento clássico do TCP (*three-way handshake*) frente ao ataque de esgotamento de conexões.',
    legalOrNormativeRef:
      'RFC 4987 — TCP SYN Flooding Attacks and Common Mitigations; RFC 9293 (TCP)',
    tags: ['segurança-de-redes', 'syn-flood', 'tcp', 'spoofing', 'ddos'],
  },
  {
    id: 'ufgd-2025-q34',
    examId: 'ufgd-2025-infra',
    number: 34,
    sectionTitle: 'Conhecimentos Específicos — Infraestrutura, Segurança, Redes e Datacenter',
    mappedDiscipline: 'ESP',
    weight: 2,
    editalRelevance: 'outside',
    editalRelevanceNote:
      'Conteúdo específico da área de Infraestrutura/Redes (protocolo ICMP, cabeçalho IP e traceroute) — não consta no edital do Cargo 503 (Gestão de Projetos de Software).',
    relatedChecklistIds: [],
    statement:
      'Em redes de computadores, o protocolo ICMP pode desempenhar um papel importante no diagnóstico e no gerenciamento de redes, sendo utilizado em conjunto com outros protocolos em diferentes camadas do modelo OSI. Nesse contexto, qual das alternativas está correta?',
    options: [
      {
        key: 'A',
        text: 'Pacotes ICMP não dependem do protocolo IP para serem entregues.',
        explanation:
          'Incorreta. Mensagens ICMP são encapsuladas diretamente como carga útil dentro de datagramas IP (campo Protocol = 1 no IPv4) e dependem do IP para roteamento e entrega.',
      },
      {
        key: 'B',
        text: 'O protocolo ICMP é responsável por estabelecer conexões confiáveis entre dispositivos na rede, utilizando o número de hops como métrica principal para o controle de tráfego.',
        explanation:
          'Incorreta. O ICMP é um protocolo de controle, reporte de erros e diagnóstico da camada de rede, sem orientação à conexão nem garantia de entrega (confiabilidade orientada à conexão pertence ao TCP, na camada de transporte).',
      },
      {
        key: 'C',
        text: 'Os pacotes ICMP possuem no cabeçalho o campo TTL (Time-to-Live), que representa o tempo máximo, em milissegundos, que um pacote pode permanecer na rede antes de ser descartado.',
        explanation:
          'Incorreta. Há dois erros: o campo TTL pertence ao cabeçalho IPv4 (não ao cabeçalho ICMP), e na prática funciona como contador de saltos (decrementado em 1 por cada roteador), não como contagem em milissegundos.',
      },
      {
        key: 'D',
        text: 'No cabeçalho de um pacote ICMP, o campo HOPS representa o número de saltos realizados pelo pacote entre dispositivos de rede (como roteadores) pelos quais o pacote passou, sendo incrementado ao longo do trajeto.',
        explanation:
          'Incorreta. Não existe campo HOPS no cabeçalho ICMP (que traz *Type*, *Code*, *Checksum* e corpo específico da mensagem). Além disso, o TTL (IPv4) e o *Hop Limit* (IPv6) são decrementados — e não incrementados — a cada salto.',
      },
      {
        key: 'E',
        text: 'O protocolo ICMP pode ser utilizado para tentar identificar os roteadores ao longo do caminho até um destino, aproveitando o comportamento do TTL, pois espera-se que, ao expirar, seja devolvida uma resposta *Time Exceeded*.',
        explanation:
          'Correta! Esse é exatamente o princípio do comando `traceroute`/`tracert`: enviam-se pacotes com TTL crescente (1, 2, 3, ...); cada roteador que decrementa o TTL a zero descarta o datagrama e envia de volta uma mensagem ICMP *Time Exceeded* (Tipo 11, Código 0), revelando os saltos intermediários da rota.',
      },
    ],
    correctOption: 'E',
    isAnnulled: false,
    commentary:
      'Questão bem elaborada sobre o protocolo ICMP (RFC 792) e a mecânica do `traceroute`. Note que a banca diz "pode ser utilizado para tentar identificar" porque roteadores/firewalls podem filtrar respostas ICMP *Time Exceeded* por política de segurança.',
    legalOrNormativeRef:
      'RFC 792 — Internet Control Message Protocol (ICMP); RFC 791 (IPv4)',
    tags: ['redes', 'icmp', 'ttl', 'traceroute', 'infraestrutura'],
  },
];
