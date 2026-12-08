import type { PastExamPassage, PastExamQuestion } from '../../types/pastExams';

export const UFGD_2025_PART3_PASSAGES: PastExamPassage[] = [];

export const UFGD_2025_PART3_QUESTIONS: PastExamQuestion[] = [
  {
    id: 'ufgd-2025-q35',
    examId: 'ufgd-2025-infra',
    number: 35,
    sectionTitle: 'Conhecimentos Específicos — Infraestrutura, Segurança, Redes e Datacenter',
    mappedDiscipline: 'ESP',
    weight: 2,
    editalRelevance: 'outside',
    editalRelevanceNote:
      'Fora do edital de Cargo 503 (UFMS 2026): cobra ferramentas de segurança de redes (IDS/IPS e sniffers). No Cargo 503, segurança aparece apenas de modo indireto em requisitos não funcionais e contratações de TIC.',
    relatedChecklistIds: [],
    statement:
      'Em um mundo cada vez mais conectado, cibercriminosos dispõem de um vasto arsenal para realizar ataques cibernéticos. Dessa forma, especialmente em redes corporativas, pode-se dizer que ferramentas para detectar, bloquear e analisar atividades suspeitas desempenham um importante papel na segurança de redes. Nesse contexto, assinale a alternativa INCORRETA.',
    options: [
      {
        key: 'A',
        text: 'Sistemas de Detecção de Intrusão (IDS) são capazes de identificar atividades maliciosas em redes, mas, ao contrário dos Sistemas de Prevenção de Intrusão (IPS), não têm capacidade de bloquear ataques automaticamente.',
        explanation:
          'Incorreta. (Afirmação verdadeira — o enunciado pede a INCORRETA.) O IDS atua de forma passiva, monitorando o tráfego e gerando alertas, enquanto o IPS atua em linha (inline) e pode bloquear ou descartar pacotes maliciosos automaticamente.',
      },
      {
        key: 'B',
        text: 'Um sniffer é uma ferramenta que pode ser usada tanto para análise legítima quanto para fins maliciosos, como roubo de informações confidenciais.',
        explanation:
          'Incorreta. (Afirmação verdadeira — o enunciado pede a INCORRETA.) Analisadores de pacotes (sniffers), como Wireshark e tcpdump, têm uso dual: servem para diagnóstico e auditoria legítima de rede, mas também podem ser explorados para interceptar tráfego não criptografado.',
      },
      {
        key: 'C',
        text: 'Ferramentas de segurança que utilizam criptografia forte, como o protocolo HTTPS e VPNs, ajudam a proteger os dados contra sniffers e ataques do tipo *Man-in-the-Middle*.',
        explanation:
          'Incorreta. (Afirmação verdadeira — o enunciado pede a INCORRETA.) A criptografia em trânsito (TLS/HTTPS e túneis VPN) protege a confidencialidade e a integridade dos dados mesmo que o tráfego seja capturado por sniffers ou interceptado.',
      },
      {
        key: 'D',
        text: 'Sniffers funcionam exclusivamente em redes sem fio, sendo incapazes de capturar dados em redes cabeadas.',
        explanation:
          'Correta! (Gabarito — afirmação falsa.) Sniffers funcionam tanto em redes sem fio (Wi-Fi, em modo monitor) quanto em redes cabeadas (Ethernet, em modo promíscuo, via hubs, port mirroring/SPAN em switches ou técnicas como ARP spoofing). A restrição "exclusivamente" torna o item falso.',
      },
      {
        key: 'E',
        text: 'Ferramentas de monitoramento contínuo ajudam a identificar comportamentos anômalos em redes corporativas, reduzindo o tempo de resposta a incidentes.',
        explanation:
          'Incorreta. (Afirmação verdadeira — o enunciado pede a INCORRETA.) O monitoramento contínuo (como SIEM e soluções de telemetria) antecipa a detecção de anomalias (MTTD) e acelera a contenção e resposta a incidentes (MTTR).',
      },
    ],
    correctOption: 'D',
    isAnnulled: false,
    commentary:
      'Questão clássica da FAPEC pedindo a alternativa INCORRETA com termo restritivo extremo ("exclusivamente"). Na segurança de redes, sniffers nasceram justamente no ambiente cabeado (Ethernet) e operam em ambos os meios; lembre também da diferença central entre IDS (passivo/detecta) e IPS (ativo/bloqueia).',
    legalOrNormativeRef: 'Conceitos de Segurança de Redes (NIST SP 800-94 — IDPS; Kurose & Ross)',
    tags: ['segurança-de-redes', 'sniffer', 'ids-ips', 'criptografia', 'fapec-incorreta'],
  },
  {
    id: 'ufgd-2025-q36',
    examId: 'ufgd-2025-infra',
    number: 36,
    sectionTitle: 'Conhecimentos Específicos — Infraestrutura, Segurança, Redes e Datacenter',
    mappedDiscipline: 'ESP',
    weight: 2,
    editalRelevance: 'partial',
    editalRelevanceNote:
      'Relevância parcial para o Cargo 503 (UFMS 2026): a LGPD não consta como tópico autônomo do edital, mas dialoga diretamente com requisitos não funcionais, gestão de riscos e exigências de privacidade nas contratações de TIC (IN SGD/ME nº 94/2022).',
    relatedChecklistIds: ['esp-04-5', 'esp-12-1'],
    statement:
      'O que a LGPD determina que o controlador faça em caso de incidentes de segurança que causem danos a um titular de dados? Assinale a alternativa correta.',
    options: [
      {
        key: 'A',
        text: 'Comunique a ANPD em até 72 horas e o titular em até 30 dias.',
        explanation:
          'Não atende à LGPD. O prazo de 72 horas é referência do regulamento europeu (GDPR), não do art. 48 da LGPD. No Brasil, a Resolução CD/ANPD nº 15/2024 estabeleceu o prazo de 3 dias úteis tanto para a ANPD quanto para o titular (em dobro para agentes de pequeno porte).',
      },
      {
        key: 'B',
        text: 'Comunique o titular imediatamente e a ANPD em até 7 dias úteis.',
        explanation:
          'Não atende à LGPD nem à regulamentação da ANPD. O art. 48, § 1º, não determina comunicação imediata ao titular, nem fixa prazo de 7 dias úteis para a ANPD.',
      },
      {
        key: 'C',
        text: 'Comunique o titular imediatamente e a ANPD em um prazo razoável.',
        explanation:
          'Também é falha e motivou a anulação: segundo o art. 48, caput e § 1º, da LGPD, a comunicação à ANPD e ao titular deve ocorrer em "prazo razoável" (conforme definido pela autoridade nacional) — a lei não impõe a palavra "imediatamente" para o titular, e a Res. CD/ANPD nº 15/2024 já fixava 3 dias úteis à época da prova.',
      },
      {
        key: 'D',
        text: 'Não é obrigado a comunicar o titular, apenas a ANPD.',
        explanation:
          'Errada. O art. 48, caput, da LGPD obriga o controlador a comunicar tanto à autoridade nacional (ANPD) quanto ao titular quando o incidente puder acarretar risco ou dano relevante.',
      },
      {
        key: 'E',
        text: 'Precisa comunicar o titular somente se ele solicitar em um formulário prévio.',
        explanation:
          'Errada. O dever de comunicação do controlador em caso de incidente com risco ou dano relevante é legal e independe de requerimento prévio do titular.',
      },
    ],
    correctOption: null,
    isAnnulled: true,
    annulmentNote:
      'Questão anulada no Gabarito Definitivo oficial (Edital CCP nº 04/UFGD, 18/02/2025).',
    commentary:
      'A questão foi anulada por não apresentar nenhuma alternativa fiel ao art. 48 da LGPD (Lei nº 13.709/2018) nem à Resolução CD/ANPD nº 15/2024 (publicada em abril de 2024, anterior à prova). O texto legal exige comunicação à ANPD e ao titular em "prazo razoável" quando houver risco ou dano relevante, regulamentado pela ANPD em 3 dias úteis (6 dias úteis para agentes de pequeno porte).',
    legalOrNormativeRef:
      'Lei nº 13.709/2018 (LGPD), art. 48, caput e § 1º; Resolução CD/ANPD nº 15/2024, art. 6º',
    tags: ['lgpd', 'incidente-de-segurança', 'anpd', 'anulada', 'privacidade'],
  },
  {
    id: 'ufgd-2025-q37',
    examId: 'ufgd-2025-infra',
    number: 37,
    sectionTitle: 'Conhecimentos Específicos — Infraestrutura, Segurança, Redes e Datacenter',
    mappedDiscipline: 'ESP',
    weight: 2,
    editalRelevance: 'outside',
    editalRelevanceNote:
      'Fora do edital de Cargo 503 (UFMS 2026): trata de ataques à infraestrutura de internet (DDoS). Aproxima-se apenas do conceito geral de disponibilidade como requisito não funcional.',
    relatedChecklistIds: [],
    statement:
      'Existem diversos tipos de ataques à infraestrutura na internet. Alguns deles são muito elaborados e exploram vulnerabilidades em aplicações. Outros usam apenas a “força bruta”, enviando pacotes para derrubar serviços ou sistemas, tornando-os indisponíveis. Um tipo de ataque clássico acontece quando vários computadores, controlados por um único atacante, agem em conjunto para sobrecarregar um único site na internet. Qual é o nome desse tipo de ataque? Assinale a alternativa correta.',
    options: [
      {
        key: 'A',
        text: 'DumpOS.',
        explanation:
          'Incorreta. Não designa um ataque distribuído de negação de serviço; trata-se de termo distrator.',
      },
      {
        key: 'B',
        text: 'ScriptKid.',
        explanation:
          'Incorreta. "Script kiddie" refere-se ao perfil de atacante iniciante que utiliza ferramentas ou scripts prontos de terceiros sem compreender profundamente seu funcionamento, e não ao tipo de ataque descrito.',
      },
      {
        key: 'C',
        text: 'Distributed Denial-of-Service.',
        explanation:
          'Correta! No ataque DDoS (Distributed Denial-of-Service — Negação de Serviço Distribuída), múltiplos hosts comprometidos (geralmente formando uma botnet sob comando de um atacante) enviam tráfego coordenado para exaurir os recursos de um alvo e afetar sua disponibilidade.',
      },
      {
        key: 'D',
        text: 'IP Spoofing.',
        explanation:
          'Incorreta. IP Spoofing é a falsificação do endereço IP de origem em pacotes de rede para mascarar a identidade do remetente ou explorar relações de confiança (pode auxiliar um DDoS, mas não é o ataque distribuído em si).',
      },
      {
        key: 'E',
        text: 'IP Poisoning.',
        explanation:
          'Incorreta. Não corresponde ao ataque descrito; técnicas de "poisoning" mais conhecidas são ARP poisoning e DNS cache poisoning, voltadas ao envenenamento de tabelas/caches para redirecionamento ou interceptação de tráfego.',
      },
    ],
    correctOption: 'C',
    isAnnulled: false,
    commentary:
      'A palavra-chave "vários computadores, controlados por um único atacante, agem em conjunto" diferencia o ataque distribuído (DDoS) do ataque simples de negação de serviço (DoS). O pilar de segurança da informação diretamente atingido é a disponibilidade.',
    legalOrNormativeRef: 'Cartilha de Segurança para Internet (CERT.br) — Ataques na Internet',
    tags: ['ddos', 'disponibilidade', 'ataques-cibernéticos', 'botnet', 'segurança-de-redes'],
  },
  {
    id: 'ufgd-2025-q38',
    examId: 'ufgd-2025-infra',
    number: 38,
    sectionTitle: 'Conhecimentos Específicos — Infraestrutura, Segurança, Redes e Datacenter',
    mappedDiscipline: 'ESP',
    weight: 2,
    editalRelevance: 'partial',
    editalRelevanceNote:
      'Relevância parcial (baixa prioridade) para o Cargo 503 (UFMS 2026): segurança da informação não é disciplina explícita do edital, mas phishing/engenharia social é conceito geral útil em gestão de riscos e cultura de segurança.',
    relatedChecklistIds: ['esp-04-5'],
    statement:
      'Um ataque que se tornou comum e cujo objetivo é causar danos por falta de informações ou falta de cuidado dos usuários é aquele que, geralmente, vem com mensagens apelativas, ou erros propositais como: “Você trocou sua senha? Se não foi você, clique aqui para corrigir o problema”. Esse tipo de e-mail costuma induzir os usuários a erros, levando-os a conceder acesso aos seus dispositivos ou a fornecer nomes de usuário e senhas de acesso a serviços. Esse tipo de ataque é conhecido por qual termo? Assinale a alternativa correta.',
    options: [
      {
        key: 'A',
        text: 'Ramsonware.',
        explanation:
          'Incorreta. Além da grafia original da prova ("Ramsonware", sendo a correta "ransomware"), esse código malicioso sequestra dados ou bloqueia o sistema por criptografia mediante exigência de resgate, não consistindo no e-mail enganoso de captura de credenciais.',
      },
      {
        key: 'B',
        text: 'SPAM.',
        explanation:
          'Incorreta. Spam é o envio em massa de mensagens eletrônicas não solicitadas (geralmente publicitárias). Embora o phishing possa se valer de envio em massa, o ataque direcionado a enganar o usuário para obter credenciais tem nome específico.',
      },
      {
        key: 'C',
        text: 'Spyware.',
        explanation:
          'Incorreta. Spyware é um programa espião instalado no dispositivo para monitorar atividades e coletar informações sem o consentimento do usuário, não o golpe de mensagem apelativa em si.',
      },
      {
        key: 'D',
        text: 'Spoofing.',
        explanation:
          'Incorreta. Spoofing é a técnica de falsificação de identidade (como endereço IP, remetente de e-mail ou DNS). Pode ser usada como meio auxiliar em mensagens fraudulentas, mas não define integralmente o golpe descrito.',
      },
      {
        key: 'E',
        text: 'Phishing.',
        explanation:
          'Correta! Phishing é um golpe de engenharia social que usa mensagens fraudulentas (comumente e-mails com senso de urgência ou apelo emocional) para induzir a vítima a clicar em links maliciosos, conceder acesso ou revelar credenciais e dados sensíveis.',
      },
    ],
    correctOption: 'E',
    isAnnulled: false,
    commentary:
      'Questão direta sobre conceitos clássicos de golpes virtuais: mensagens com senso de urgência pedindo clique em link para "corrigir" troca de senha definem phishing. Note que o caderno original trouxe a grafia "Ramsonware" na letra A (mantida literalmente na transcrição).',
    legalOrNormativeRef: 'Cartilha de Segurança para Internet (CERT.br) — Golpes na Internet',
    tags: ['phishing', 'engenharia-social', 'segurança-da-informação', 'credenciais'],
  },
  {
    id: 'ufgd-2025-q39',
    examId: 'ufgd-2025-infra',
    number: 39,
    sectionTitle: 'Conhecimentos Específicos — Infraestrutura, Segurança, Redes e Datacenter',
    mappedDiscipline: 'ESP',
    weight: 2,
    editalRelevance: 'outside',
    editalRelevanceNote:
      'Fora do edital de Cargo 503 (UFMS 2026): trata de autenticação em redes sem fio corporativas (Wi-Fi, WPA2-Enterprise e padrão IEEE 802.1X).',
    relatedChecklistIds: [],
    statement:
      'Quando estamos configurando redes sem fio em empresas, é comum termos a distinção entre a rede sem fio corporativa e a rede sem fio para visitantes. Para evitar problemas associados ao uso de senhas compartilhadas nessas redes, é possível implementar uma tecnologia de redes sem fio que permite a criação de usuários de autenticação individualizados para acesso à rede. Assinale a alternativa que apresenta essa tecnologia.',
    options: [
      {
        key: 'A',
        text: 'WAP.',
        explanation:
          'Incorreta. WAP (Wireless Application Protocol) era um protocolo antigo para acesso à web em celulares básicos (ou, em outra acepção, sigla de Wireless Access Point), não uma tecnologia de autenticação individualizada de usuários.',
      },
      {
        key: 'B',
        text: 'WPA2-Enterprise.',
        explanation:
          'Atende ao enunciado (uma das duas opções defensáveis que geraram a anulação). O WPA2-Enterprise é o modo corporativo do WPA2 (IEEE 802.11i) que substitui a senha pré-compartilhada (PSK) por credenciais individuais validadas por servidor RADIUS/EAP.',
      },
      {
        key: 'C',
        text: '802.1X.',
        explanation:
          'Também defensável (motivo da anulação por duplicidade com a letra B). O padrão IEEE 802.1X define o controle de acesso à rede baseado em porta (usado tanto em Ethernet quanto pelo próprio WPA2-Enterprise) para autenticar usuários e dispositivos individualmente via EAP/RADIUS.',
      },
      {
        key: 'D',
        text: '802.1K.',
        explanation:
          'Incorreta. A emenda IEEE 802.11k (e não 802.1K) trata de medição de recursos de rádio (Radio Resource Measurement) para auxiliar o roaming em redes Wi-Fi, não de autenticação individualizada.',
      },
      {
        key: 'E',
        text: '802.1R.',
        explanation:
          'Incorreta. A emenda IEEE 802.11r (e não 802.1R) trata de transição rápida de BSS (Fast BSS Transition) para otimizar o roaming entre pontos de acesso, não da substituição de senhas compartilhadas por usuários individuais.',
      },
    ],
    correctOption: null,
    isAnnulled: true,
    annulmentNote:
      'Questão anulada no Gabarito Definitivo oficial (Edital CCP nº 04/UFGD, 18/02/2025).',
    commentary:
      'A anulação decorreu da duplicidade técnica entre WPA2-Enterprise (letra B) e IEEE 802.1X (letra C): o WPA2-Enterprise implementa exatamente o padrão 802.1X/EAP integrado a um servidor de autenticação (como RADIUS) para eliminar senhas compartilhadas (PSK) em redes Wi-Fi corporativas.',
    legalOrNormativeRef: 'IEEE 802.1X; IEEE 802.11i (WPA2-Enterprise)',
    tags: ['redes-sem-fio', 'wpa2-enterprise', '802.1x', 'autenticação', 'anulada'],
  },
  {
    id: 'ufgd-2025-q40',
    examId: 'ufgd-2025-infra',
    number: 40,
    sectionTitle: 'Conhecimentos Específicos — Infraestrutura, Segurança, Redes e Datacenter',
    mappedDiscipline: 'ESP',
    weight: 2,
    editalRelevance: 'partial',
    editalRelevanceNote:
      'Relevância parcial para o Cargo 503 (UFMS 2026): a ISO/IEC 27001 não está expressamente no edital, mas dialoga com gestão da qualidade, gestão de riscos e governança/segurança da informação em projetos e contratações de TIC.',
    relatedChecklistIds: ['esp-04-5', 'esp-08-1'],
    statement:
      'A ISO27001:2013 é um arcabouço da ISO que traz vários artefatos que podem ser utilizados para melhorar a segurança geral ou pontual de aspectos de uma rede corporativa. Qual das seguintes opções representa a prática recomendada pela norma ISO/IEC 27001:2013 para garantir a confidencialidade dos dados? Assinale a alternativa correta.',
    options: [
      {
        key: 'A',
        text: 'Armazenar todos os dados em nuvem, pois os provedores de nuvem possuem alta segurança.',
        explanation:
          'Incorreta. A ISO/IEC 27001 não impõe o armazenamento em nuvem nem assume segurança automática do provedor; em nuvem vigora o modelo de responsabilidade compartilhada, exigindo gestão de riscos e controles adequados.',
      },
      {
        key: 'B',
        text: 'Criptografar apenas os dados em repouso, pois os dados em trânsito já são protegidos por protocolos seguros.',
        explanation:
          'Incorreta. Dados em trânsito não são protegidos automaticamente — exigem uso explícito de protocolos criptográficos seguros (como TLS, IPsec ou SSH), além da proteção dos dados em repouso.',
      },
      {
        key: 'C',
        text: 'Implementar um sistema de gerenciamento de acesso que permita a todos os funcionários acesso a todos os dados da organização.',
        explanation:
          'Incorreta. Isso viola diretamente o princípio do menor privilégio e a necessidade de conhecer (need-to-know), essenciais para a confidencialidade no controle de acesso da ISO/IEC 27001.',
      },
      {
        key: 'D',
        text: 'Realizar backups regulares dos dados, mas não criptografá-los, pois isso dificultaria a recuperação em caso de necessidade.',
        explanation:
          'Incorreta. Backups sem criptografia representam grave risco de vazamento e violação da confidencialidade em caso de furto, perda de mídia ou acesso indevido.',
      },
      {
        key: 'E',
        text: 'Implementar controles de acesso baseados em papéis (DAC), criptografar dados sensíveis e realizar backups regulares.',
        explanation:
          'Correta! (Gabarito oficial.) É a única alternativa alinhada às boas práticas da ISO/IEC 27001:2013 (controles de acesso, criptografia e backup). Observação técnica: a banca grafou "(DAC)" por deslize — controle baseado em papéis corresponde a RBAC (Role-Based Access Control), enquanto DAC é Discretionary Access Control; além disso, backups protegem prioritariamente a disponibilidade.',
      },
    ],
    correctOption: 'E',
    isAnnulled: false,
    commentary:
      'Em questões da FAPEC com quatro distratores claramente absurdos, marque a alternativa mais aderente às boas práticas mesmo quando houver pequena imprecisão terminológica (aqui, a sigla DAC no lugar de RBAC, mantida literalmente da prova). Vale lembrar também que a revisão vigente da norma é a ABNT NBR ISO/IEC 27001:2022.',
    legalOrNormativeRef:
      'ABNT NBR ISO/IEC 27001:2013 (Anexo A — controles A.9, A.10 e A.12.3; atualizada pela edição 2022)',
    tags: ['iso-27001', 'confidencialidade', 'controle-de-acesso', 'criptografia', 'segurança-da-informação'],
  },
  {
    id: 'ufgd-2025-q41',
    examId: 'ufgd-2025-infra',
    number: 41,
    sectionTitle: 'Conhecimentos Específicos — Infraestrutura, Segurança, Redes e Datacenter',
    mappedDiscipline: 'ESP',
    weight: 2,
    editalRelevance: 'outside',
    editalRelevanceNote:
      'Fora do edital de Cargo 503 (UFMS 2026): conteúdo básico de arquitetura e organização de computadores (hierarquia de memórias).',
    relatedChecklistIds: [],
    statement:
      'Computadores modernos frequentemente dispõem de diversos tipos de memória para finalidades distintas. Assinale a alternativa que corresponde a um tipo de memória que é volátil.',
    options: [
      {
        key: 'A',
        text: 'Flash.',
        explanation:
          'Incorreta. A memória Flash (usada em SSDs, pendrives e cartões SD) é não volátil, mantendo os dados mesmo sem energia elétrica.',
      },
      {
        key: 'B',
        text: 'NVMe.',
        explanation:
          'Incorreta. NVMe (Non-Volatile Memory Express) é um protocolo/interface de acesso de alto desempenho voltado justamente a unidades de armazenamento não voláteis (como SSDs PCIe).',
      },
      {
        key: 'C',
        text: 'ROM.',
        explanation:
          'Incorreta. ROM (Read-Only Memory) é uma memória não volátil, utilizada tradicionalmente para armazenar firmware e instruções de inicialização.',
      },
      {
        key: 'D',
        text: 'Cache L1.',
        explanation:
          'Correta! A memória cache L1 (nível 1), implementada com SRAM integrada ao processador, é volátil: perde todo o seu conteúdo quando o fornecimento de energia é interrompido.',
      },
      {
        key: 'E',
        text: 'EPROM.',
        explanation:
          'Incorreta. EPROM (Erasable Programmable Read-Only Memory) é uma memória não volátil apagável por exposição à luz ultravioleta.',
      },
    ],
    correctOption: 'D',
    isAnnulled: false,
    commentary:
      'Na hierarquia de memórias, registradores, caches (L1, L2, L3 — SRAM) e memória principal (RAM — DRAM) são voláteis. Já ROM, PROM, EPROM, EEPROM, Flash, HDs e SSDs (incluindo NVMe) são não voláteis.',
    legalOrNormativeRef: 'Organização e Arquitetura de Computadores (Stallings; Tanenbaum)',
    tags: ['arquitetura-de-computadores', 'memória-volátil', 'cache-l1', 'hardware'],
  },
  {
    id: 'ufgd-2025-q42',
    examId: 'ufgd-2025-infra',
    number: 42,
    sectionTitle: 'Conhecimentos Específicos — Infraestrutura, Segurança, Redes e Datacenter',
    mappedDiscipline: 'ESP',
    weight: 2,
    editalRelevance: 'outside',
    editalRelevanceNote:
      'Fora do edital de Cargo 503 (UFMS 2026): aborda desempenho e latência de memória RAM (arquitetura de computadores/hardware).',
    relatedChecklistIds: [],
    statement:
      'A latência é um fator crucial no desempenho de alguns tipos de memória em um sistema de computador. Qual das alternativas está correta em relação à latência na memória RAM?',
    options: [
      {
        key: 'A',
        text: 'Quanto maior a latência, mais dados podem ser armazenados na memória RAM.',
        explanation:
          'Incorreta. Latência é uma medida de tempo de atraso (como a latência CAS), não de capacidade de armazenamento (medida em GB/TB).',
      },
      {
        key: 'B',
        text: 'A alta latência na memória RAM aumenta a velocidade de acesso aos dados.',
        explanation:
          'Incorreta. É o oposto: alta latência significa maior tempo de espera entre a solicitação do dado pela CPU e sua efetiva disponibilização, degradando o desempenho.',
      },
      {
        key: 'C',
        text: 'A baixa latência reduz o tempo necessário para a CPU acessar os dados armazenados na RAM.',
        explanation:
          'Correta! Quanto menor a latência da memória RAM, menor é o atraso entre o envio do comando de leitura/escrita e a resposta da memória, reduzindo o tempo de espera da CPU.',
      },
      {
        key: 'D',
        text: 'O desempenho da memória RAM em operações de leitura não é afetado pela latência.',
        explanation:
          'Incorreta. Operações de leitura são diretamente impactadas pela latência (por exemplo, CAS Latency — CL), pois a CPU frequentemente aguarda o dado para prosseguir a execução.',
      },
      {
        key: 'E',
        text: 'Memórias de baixa latência são cruciais para armazenar firmwares na memória RAM.',
        explanation:
          'Incorreta. Firmwares são armazenados de forma persistente em memórias não voláteis (ROM/Flash/EEPROM), e não na RAM (que é volátil).',
      },
    ],
    correctOption: 'C',
    isAnnulled: false,
    commentary:
      'Conceito fundamental de desempenho computacional: latência representa atraso (menor = melhor), enquanto largura de banda/vazão (throughput) representa volume transferido por unidade de tempo (maior = melhor).',
    legalOrNormativeRef: 'Organização e Arquitetura de Computadores (Hennessy & Patterson; Stallings)',
    tags: ['arquitetura-de-computadores', 'memória-ram', 'latência', 'desempenho'],
  },
  {
    id: 'ufgd-2025-q43',
    examId: 'ufgd-2025-infra',
    number: 43,
    sectionTitle: 'Conhecimentos Específicos — Infraestrutura, Segurança, Redes e Datacenter',
    mappedDiscipline: 'ESP',
    weight: 2,
    editalRelevance: 'outside',
    editalRelevanceNote:
      'Fora do conteúdo específico de Cargo 503 (UFMS 2026): conversão de bases numéricas pertence a arquitetura de computadores, embora o raciocínio posicional ajude a exercitar problemas lógico-matemáticos (RLM).',
    relatedChecklistIds: ['rlm-09'],
    statement:
      'Suponha que uma CPU fictícia utilize um sistema de numeração quintário (base 5). Nesse sistema, os números são compostos apenas pelos dígitos de 0 a 4, no qual 0 representa o menor valor possível de um dígito, 1 representa o segundo menor valor e assim por diante. Esse sistema segue a mesma lógica posicional de outros sistemas, como o sistema octal (base 8) ou decimal (base 10), no qual cada posição do número é associada a uma potência da base. Agora, considere o número 1342 na base 5. Qual alternativa corresponde ao seu valor convertido para o sistema decimal (base 10)?',
    options: [
      {
        key: 'A',
        text: '121.',
        explanation:
          'Incorreta. O valor posicional de 1342 na base 5 é 1 × 5³ + 3 × 5² + 4 × 5¹ + 2 × 5⁰ = 125 + 75 + 20 + 2 = 222, e não 121 (repare que apenas o primeiro dígito, 1 × 125, já supera 121).',
      },
      {
        key: 'B',
        text: '222.',
        explanation:
          'Correta! Aplicando a decomposição polinomial na base 5: 1 × 5³ + 3 × 5² + 4 × 5¹ + 2 × 5⁰ = 1 × 125 + 3 × 25 + 4 × 5 + 2 × 1 = 125 + 75 + 20 + 2 = 222 na base 10.',
      },
      {
        key: 'C',
        text: '671.',
        explanation:
          'Incorreta. 671 equivale a 1342 ÷ 2 (pegadinha aritmética na base 10), e não à conversão da base 5 para a base 10.',
      },
      {
        key: 'D',
        text: '1337.',
        explanation:
          'Incorreta. 1337 equivale simplesmente a 1342 − 5 na base 10, sem aplicar potências da base 5.',
      },
      {
        key: 'E',
        text: '2684.',
        explanation:
          'Incorreta. 2684 equivale a 1342 × 2 na base 10; ao converter um numeral de base menor (5) para base maior (10), sua representação numérica diminui (222 < 1342), nunca aumenta.',
      },
    ],
    correctOption: 'B',
    isAnnulled: false,
    commentary:
      'Para converter qualquer número de uma base b para a base 10, multiplique cada dígito por b elevado à sua posição (contando da direita para a esquerda a partir de 0): 1 × 5³ + 3 × 5² + 4 × 5¹ + 2 × 5⁰ = 125 + 75 + 20 + 2 = 222. Dica de conferência rápida: de base menor para base maior, o resultado escrito em decimal é sempre menor que o número original.',
    legalOrNormativeRef: 'Sistemas de Numeração Posicional (Arquitetura de Computadores)',
    tags: ['sistemas-de-numeração', 'base-5', 'conversão-de-bases', 'raciocínio-matemático'],
  },
  {
    id: 'ufgd-2025-q44',
    examId: 'ufgd-2025-infra',
    number: 44,
    sectionTitle: 'Conhecimentos Específicos — Infraestrutura, Segurança, Redes e Datacenter',
    mappedDiscipline: 'ESP',
    weight: 2,
    editalRelevance: 'direct',
    editalRelevanceNote:
      'Aderência direta ao Cargo 503 (UFMS 2026): o PDTI/PDTIC é o instrumento central de planejamento estratégico de TI alinhado ao PDI, exigido expressamente pela IN SGD/ME nº 94/2022 (art. 2º, XXIII, e art. 6º, I) e vinculado ao alinhamento do portfólio de projetos.',
    relatedChecklistIds: ['esp-08-5', 'esp-11-1', 'esp-12-1'],
    statement:
      'Qual é a sigla comumente utilizada no documento que deve ser desenvolvido e deve estar alinhado ao Plano Diretor da Instituição, mas cujo foco é a área de tecnologia da informação? Assinale a alternativa correta.',
    options: [
      {
        key: 'A',
        text: 'PCI.',
        explanation:
          'Incorreta. PCI refere-se usualmente ao barramento de hardware Peripheral Component Interconnect ou ao padrão de segurança da indústria de cartões (PCI DSS), não ao plano diretor de TI.',
      },
      {
        key: 'B',
        text: 'PDTI.',
        explanation:
          'Correta! PDTI significa Plano Diretor de Tecnologia da Informação (também adotado como PDTIC — incluindo "Comunicação"), instrumento de diagnóstico, planejamento e gestão dos recursos e processos de TIC, alinhado ao planejamento estratégico/PDI da instituição.',
      },
      {
        key: 'C',
        text: 'PKG.',
        explanation:
          'Incorreta. PKG é abreviação/extensão comum para pacotes de instalação de software (package), sem relação com planejamento estratégico de TI.',
      },
      {
        key: 'D',
        text: 'SGPD.',
        explanation:
          'Incorreta. Sigla distratora que remete à proteção de dados (como LGPD), não ao plano diretor de TI.',
      },
      {
        key: 'E',
        text: 'PDCA.',
        explanation:
          'Incorreta. PDCA (Plan, Do, Check, Act) é o ciclo iterativo de melhoria contínua de processos e gestão da qualidade (ciclo de Deming/Shewhart), e não o documento de planejamento diretor de TI.',
      },
    ],
    correctOption: 'B',
    isAnnulled: false,
    commentary:
      'Questão de alta relevância para o Cargo 503 da UFMS! Na IN SGD/ME nº 94/2022, toda contratação de solução de TIC deve estar prevista e alinhada ao PDTIC (art. 6º, I) e ao Plano de Contratações Anual (PCA), conectando o planejamento estratégico institucional (PDI nas IFES) ao portfólio de projetos de TI.',
    legalOrNormativeRef:
      'IN SGD/ME nº 94/2022, art. 2º, XXIII, e art. 6º, I (PDTIC); Guia de Elaboração de PDTIC do SISP',
    tags: ['pdti', 'pdtic', 'planejamento-estratégico', 'in-94-2022', 'governança-de-ti'],
  },
  {
    id: 'ufgd-2025-q45',
    examId: 'ufgd-2025-infra',
    number: 45,
    sectionTitle: 'Conhecimentos Específicos — Infraestrutura, Segurança, Redes e Datacenter',
    mappedDiscipline: 'ESP',
    weight: 2,
    editalRelevance: 'outside',
    editalRelevanceNote:
      'Fora do edital de Cargo 503 (UFMS 2026): trata de funções e papéis básicos de sistemas operacionais.',
    relatedChecklistIds: [],
    statement:
      'Qual das alternativas a seguir NÃO apresenta a função básica de um sistema operacional e seus papéis?',
    options: [
      {
        key: 'A',
        text: 'Gerenciar a consistência dos dados para que o usuário possa ter sempre acesso confiável e seguro de dados.',
        explanation:
          'Incorreta. (Função válida — o enunciado pede a que NÃO é função do SO.) O sistema operacional, por meio do sistema de arquivos e mecanismos de proteção/journaling, zela pela consistência, confiabilidade e segurança dos dados armazenados.',
      },
      {
        key: 'B',
        text: 'Controlar o correto acesso aos recursos compartilhados do sistema como, por exemplo, memória e CPU.',
        explanation:
          'Incorreta. (Função válida — o enunciado pede a que NÃO é função do SO.) Como gerenciador de recursos, o SO escalona a CPU, aloca e protege a memória e arbitra o acesso concorrente a dispositivos.',
      },
      {
        key: 'C',
        text: 'Garantir a disponibilidade de acesso a dados compartilhados na rede em até três saltos além do gateway padrão.',
        explanation:
          'Correta! (Gabarito — NÃO é função básica de um SO.) O sistema operacional fornece a pilha de rede local, mas não garante disponibilidade de dados remotos nem impõe regra fixa de "até três saltos além do gateway padrão"; o roteamento e a disponibilidade externa dependem da infraestrutura de rede, roteadores e servidores de destino.',
      },
      {
        key: 'D',
        text: 'Permitir a reprodução de arquivos de tipos conhecidos e gerenciar estruturas hierárquicas de dados armazenados em mecanismos de disco.',
        explanation:
          'Incorreta. (Função considerada válida pela banca — o enunciado pede a que NÃO é função do SO.) O gerenciamento de sistemas de arquivos hierárquicos (diretórios/pastas e arquivos) e a interface com aplicativos para acesso/leitura de arquivos integram o ecossistema do SO.',
      },
      {
        key: 'E',
        text: 'Controlar o uso de disco, fornecendo informações de limites de armazenamento e controle de acesso a usuários e administradores de sistemas.',
        explanation:
          'Incorreta. (Função válida — o enunciado pede a que NÃO é função do SO.) Controle de espaço, cotas de disco e permissões de acesso (ACLs/proprietários) são papéis clássicos de um SO multiusuário.',
      },
    ],
    correctOption: 'C',
    isAnnulled: false,
    commentary:
      'Os dois papéis clássicos de um sistema operacional (Tanenbaum) são: atuar como máquina estendida (abstração do hardware) e como gerenciador de recursos (CPU, memória, E/S e armazenamento). Quando a FAPEC insere um detalhe numérico arbitrário ("em até três saltos além do gateway padrão"), acende-se o alerta clássico de alternativa incorreta.',
    legalOrNormativeRef: 'Sistemas Operacionais Modernos (Tanenbaum); Fundamentos de SO (Silberschatz)',
    tags: ['sistemas-operacionais', 'gerenciamento-de-recursos', 'fapec-incorreta'],
  },
  {
    id: 'ufgd-2025-q46',
    examId: 'ufgd-2025-infra',
    number: 46,
    sectionTitle: 'Conhecimentos Específicos — Infraestrutura, Segurança, Redes e Datacenter',
    mappedDiscipline: 'ESP',
    weight: 2,
    editalRelevance: 'outside',
    editalRelevanceNote:
      'Fora do edital de Cargo 503 (UFMS 2026): cobra normativo interno exclusivo da UFGD (Norma de Utilização dos Recursos de TIC da UFGD).',
    relatedChecklistIds: [],
    statement:
      'Referente a requisitos de nomes de usuários e senhas determinados pela Norma de Utilização dos Recursos de Tecnologia da Informação e Comunicação da Universidade Federal da Grande Dourados, é correto afirmar que:',
    options: [
      {
        key: 'A',
        text: 'alunos terão seu nome de usuário formado pelo nome e sobrenome.',
        explanation:
          'Incorreta. A banca inverteu os perfis: na norma da UFGD, o padrão de nome e último sobrenome aplica-se a servidores (e vínculos equiparados), enquanto para alunos utiliza-se o CPF (sem pontuação).',
      },
      {
        key: 'B',
        text: 'servidores terão seu nome de usuário formado pelos números do CPF.',
        explanation:
          'Incorreta. Inversão direta com a regra dos alunos: servidores têm seu nome de usuário formado por nome e último sobrenome (com sobrenome adicional em caso de homonímia), e não pelos números do CPF.',
      },
      {
        key: 'C',
        text: 'o usuário deverá evitar qualquer senha com menos de 9 caracteres.',
        explanation:
          'Correta! A Norma de Utilização dos Recursos de TIC da UFGD determina expressamente que o usuário deve evitar qualquer senha com menos de 9 (nove) caracteres, visando reduzir a exposição a ataques de força bruta.',
      },
      {
        key: 'D',
        text: 'alunos terão seu nome de usuário formado pelos números do RGA (número de matrícula).',
        explanation:
          'Incorreta. Conforme a norma da UFGD, o login dos alunos é formado pelos números do CPF (sem pontuação), e não pelo RGA.',
      },
      {
        key: 'E',
        text: 'o usuário deverá definir uma senha com apenas letras e números.',
        explanation:
          'Incorreta. A norma não restringe senhas a "apenas letras e números"; ao contrário, recomenda complexidade com combinação de diferentes tipos de caracteres (incluindo símbolos/especiais).',
      },
    ],
    correctOption: 'C',
    isAnnulled: false,
    commentary:
      'Padrão típico da FAPEC em normativos internos de universidades federais: literalidade de números/prazos (mínimo de 9 caracteres) e inversão de regras entre públicos (alunos × servidores). Para a prova da UFMS 2026, aplique a mesma atenção minuciosa ao Estatuto, Regimento Geral e Código de Ética da UFMS (Res. nº 496/2026).',
    legalOrNormativeRef:
      'Norma de Utilização dos Recursos de Tecnologia da Informação e Comunicação da UFGD',
    tags: ['normativo-ufgd', 'política-de-senhas', 'segurança-da-informação', 'literalidade-fapec'],
  },
  {
    id: 'ufgd-2025-q47',
    examId: 'ufgd-2025-infra',
    number: 47,
    sectionTitle: 'Conhecimentos Específicos — Infraestrutura, Segurança, Redes e Datacenter',
    mappedDiscipline: 'ESP',
    weight: 2,
    editalRelevance: 'outside',
    editalRelevanceNote:
      'Fora do edital de Cargo 503 (UFMS 2026): conteúdo básico de hardware/arquitetura de computadores (memória RAM × armazenamento não volátil).',
    relatedChecklistIds: [],
    statement:
      'Que componente no computador é utilizado para armazenamento volátil de informações (os dados só existem enquanto o sistema está ligado e são perdidos quando o sistema é iniciado) e é mais rápido do ponto de vista de transferência de dados em relação a dispositivos de armazenamento não voláteis? Assinale a alternativa correta.',
    options: [
      {
        key: 'A',
        text: 'ROM.',
        explanation:
          'Incorreta. A ROM (Read-Only Memory) é memória não volátil, mantendo as informações gravadas mesmo após o desligamento.',
      },
      {
        key: 'B',
        text: 'RAM.',
        explanation:
          'Correta! A memória RAM (Random Access Memory) é a memória principal volátil do computador, com taxas de transferência muito superiores e latência muito inferior às de HDs e SSDs.',
      },
      {
        key: 'C',
        text: 'PROM.',
        explanation:
          'Incorreta. PROM (Programmable Read-Only Memory) é uma memória não volátil programável uma única vez.',
      },
      {
        key: 'D',
        text: 'HD.',
        explanation:
          'Incorreta. O disco rígido (HD — Hard Disk) é um dispositivo de armazenamento secundário não volátil (magnético), muito mais lento que a RAM.',
      },
      {
        key: 'E',
        text: 'SSD.',
        explanation:
          'Incorreta. O SSD (Solid-State Drive) é um dispositivo de armazenamento secundário não volátil (baseado em memória Flash NAND); embora mais rápido que o HD, ainda é mais lento que a RAM.',
      },
    ],
    correctOption: 'B',
    isAnnulled: false,
    commentary:
      'Questão elementar sobre memória principal volátil (RAM). Note o pequeno lapso redacional no enunciado original ("são perdidos quando o sistema é iniciado", em vez de "desligado/reiniciado"), preservado literalmente na transcrição, mas que não prejudicou a identificação inequívoca da RAM.',
    legalOrNormativeRef: 'Organização e Arquitetura de Computadores (Stallings; Tanenbaum)',
    tags: ['arquitetura-de-computadores', 'memória-ram', 'memória-volátil', 'hardware'],
  },
  {
    id: 'ufgd-2025-q48',
    examId: 'ufgd-2025-infra',
    number: 48,
    sectionTitle: 'Conhecimentos Específicos — Infraestrutura, Segurança, Redes e Datacenter',
    mappedDiscipline: 'ESP',
    weight: 2,
    editalRelevance: 'outside',
    editalRelevanceNote:
      'Fora do edital de Cargo 503 (UFMS 2026): cobra diretriz específica de normativo interno da UFGD (Política de Segurança da Informação e Comunicações — POSIC/UFGD).',
    relatedChecklistIds: [],
    statement:
      'A Política de Segurança da Informação e Comunicações na Universidade Federal da Grande Dourados estabelece diretrizes para o tratamento da informação. Assinale a alternativa que descreve um procedimento explicitamente abordado nessas diretrizes.',
    options: [
      {
        key: 'A',
        text: 'Descarte de informações sensíveis.',
        explanation:
          'Correta! Nas diretrizes de tratamento da informação da POSIC/UFGD (que abrangem o ciclo de vida da informação, do manuseio ao arquivamento e eliminação), consta expressamente o descarte seguro de informações sensíveis e mídias, evitando recuperação ou vazamento indevido.',
      },
      {
        key: 'B',
        text: 'Envio de e-mails criptografados.',
        explanation:
          'Incorreta. Embora seja uma boa prática técnica, não corresponde ao item explicitamente listado nas diretrizes gerais de tratamento da informação da POSIC/UFGD cobradas pela questão.',
      },
      {
        key: 'C',
        text: 'Uso de certificados digitais.',
        explanation:
          'Incorreta. O uso de certificados digitais é controle técnico de autenticação/criptografia tratado em normas complementares específicas, não o procedimento indicado nas diretrizes gerais de tratamento da informação referidas no enunciado.',
      },
      {
        key: 'D',
        text: 'Política de senhas.',
        explanation:
          'Incorreta. Os requisitos operacionais de senhas na UFGD são disciplinados na norma complementar de utilização dos recursos de TIC e controle de acesso, não constituindo o procedimento específico da seção de tratamento da informação da POSIC.',
      },
      {
        key: 'E',
        text: 'Regras de uso de VPNs.',
        explanation:
          'Incorreta. Regras detalhadas de acesso remoto/VPN pertencem a normas operacionais de rede e comunicações, e não às diretrizes gerais de tratamento da informação da POSIC/UFGD.',
      },
    ],
    correctOption: 'A',
    isAnnulled: false,
    commentary:
      'Em políticas de alto nível (POSIC/POSIN), o texto traz princípios e diretrizes macro — como o ciclo de tratamento da informação (classificação, manuseio, guarda e descarte seguro) —, delegando controles técnicos específicos (senhas, VPNs, certificados) a normas complementares. Essa distinção hierárquica de documentos ajuda muito a eliminar distratores em provas da FAPEC.',
    legalOrNormativeRef:
      'Política de Segurança da Informação e Comunicações (POSIC) da UFGD',
    tags: ['normativo-ufgd', 'posic', 'tratamento-da-informação', 'descarte-seguro'],
  },
  {
    id: 'ufgd-2025-q49',
    examId: 'ufgd-2025-infra',
    number: 49,
    sectionTitle: 'Conhecimentos Específicos — Infraestrutura, Segurança, Redes e Datacenter',
    mappedDiscipline: 'ESP',
    weight: 2,
    editalRelevance: 'outside',
    editalRelevanceNote:
      'Fora do edital de Cargo 503 (UFMS 2026): trata de conceitos e arquitetura do sistema operacional Linux.',
    relatedChecklistIds: [],
    statement:
      'O Linux é um sistema operacional baseado em código aberto que se destaca por sua flexibilidade, segurança robusta e ampla comunidade de desenvolvedores. Assinale a alternativa que contém a afirmação INCORRETA sobre o Linux.',
    options: [
      {
        key: 'A',
        text: 'O Linux é um sistema interativo concebido para oferecer suporte a múltiplos usuários. Desenvolvido por programadores e direcionado a programadores, ele foi pensado para um ambiente onde a maioria dos usuários está envolvida em projetos de desenvolvimento de software, frequentemente de alta complexidade.',
        explanation:
          'Incorreta. (Afirmação verdadeira segundo a literatura clássica — o enunciado pede a INCORRETA.) O trecho reproduz fielmente a caracterização de Tanenbaum (Sistemas Operacionais Modernos) sobre a herança UNIX/Linux: sistema interativo, multiusuário e historicamente concebido por e para desenvolvedores.',
      },
      {
        key: 'B',
        text: 'Uma GUI (Graphical User Interface) para Linux cria um ambiente com janelas, ícones, pastas e ferramentas que auxiliam na manipulação do sistema operacional de forma gráfica. Gnome, KDE e Shell são exemplos de GUIs para Linux.',
        explanation:
          'Correta! (Gabarito — afirmação falsa.) GNOME e KDE são ambientes gráficos (GUIs/desktop environments), mas o Shell (como bash, sh, zsh) é um interpretador de linha de comando (CLI — Command-Line Interface), e NÃO uma interface gráfica (GUI).',
      },
      {
        key: 'C',
        text: 'Os comandos cp, head, ls, sort e grep são exemplos de programas utilitários comuns que podem ser executados por interpretadores de comandos do Linux.',
        explanation:
          'Incorreta. (Afirmação verdadeira — o enunciado pede a INCORRETA.) Todos são utilitários padrão POSIX/Linux: cp (copiar), head (primeiras linhas), ls (listar arquivos), sort (ordenar linhas) e grep (buscar padrões em texto).',
      },
      {
        key: 'D',
        text: 'As principais entidades ativas em um sistema Linux são os processos. Um usuário Linux pode ter vários processos ativos ao mesmo tempo e é possível criar e gerenciar esses processos utilizando chamadas de sistemas.',
        explanation:
          'Incorreta. (Afirmação verdadeira — o enunciado pede a INCORRETA.) No Linux, processos são as entidades ativas e podem ser criados e gerenciados via chamadas de sistema (syscalls), como fork(), exec(), wait() e kill().',
      },
      {
        key: 'E',
        text: 'Um daemon do Linux é um processo executado em segundo plano, que costuma ficar ativo mesmo quando o usuário está ausente.',
        explanation:
          'Incorreta. (Afirmação verdadeira — o enunciado pede a INCORRETA.) Daemons (como sshd, cron, systemd-journald) são processos de serviço que rodam em background, desvinculados de terminal interativo.',
      },
    ],
    correctOption: 'B',
    isAnnulled: false,
    commentary:
      'FAPEC adaptou diretamente o capítulo de Linux de Tanenbaum (*Sistemas Operacionais Modernos*) e inseriu um único intruso em uma lista correta ("Gnome, KDE e **Shell**"). Esse é um truque recorrente da banca: leia até o último item de toda enumeração!',
    legalOrNormativeRef: 'Sistemas Operacionais Modernos (Andrew S. Tanenbaum — cap. Linux)',
    tags: ['linux', 'sistemas-operacionais', 'gui-cli', 'shell', 'fapec-incorreta'],
  },
  {
    id: 'ufgd-2025-q50',
    examId: 'ufgd-2025-infra',
    number: 50,
    sectionTitle: 'Conhecimentos Específicos — Infraestrutura, Segurança, Redes e Datacenter',
    mappedDiscipline: 'ESP',
    weight: 2,
    editalRelevance: 'outside',
    editalRelevanceNote:
      'Fora do edital de Cargo 503 (UFMS 2026): trata de arquitetura e recursos internos do sistema operacional Windows.',
    relatedChecklistIds: [],
    statement:
      'O Windows é um sistema operacional proprietário desenvolvido pela Microsoft. Ele é conhecido por sua interface gráfica intuitiva e possui boa compatibilidade com softwares comerciais, sendo assim uma boa opção tanto em ambientes domésticos quanto em ambientes corporativos. Assinale a alternativa que apresenta uma informação INCORRETA sobre o Windows.',
    options: [
      {
        key: 'A',
        text: 'O Windows adota conceitos de memória virtual, permitindo então que um dispositivo de armazenamento secundário seja utilizado para auxiliar no uso e no gerenciamento da memória principal (memória RAM).',
        explanation:
          'Incorreta. (Afirmação verdadeira — o enunciado pede a INCORRETA.) O Windows implementa memória virtual com paginação, utilizando o arquivo de paginação (pagefile.sys) em disco/SSD para estender o gerenciamento da RAM.',
      },
      {
        key: 'B',
        text: 'Um dos objetivos do gerenciador de E/S do Windows é prover uma estrutura de lide de maneira eficiente, com uma grande variedade de dispositivos. O Windows preza pelo suporte à descoberta automática de dispositivos (plug-and-play).',
        explanation:
          'Incorreta. (Afirmação verdadeira — o enunciado pede a INCORRETA.) Apesar do deslize de digitação original ("de lide" em vez de "que lide"), o gerenciador de E/S e o gerenciador Plug and Play (PnP) do Windows visam lidar de forma uniforme e eficiente com grande diversidade de hardware.',
      },
      {
        key: 'C',
        text: 'O Windows dá suporte a diferentes sistemas de arquivos, dentre eles, o FAT-16, FAT-32 e o NTFS. Dentre esses sistemas de arquivos, o NTFS é um sistema de arquivos que foi desenvolvido para o Windows NT e, desde então, se tornou um sistema-padrão instalado por fabricantes de computadores.',
        explanation:
          'Incorreta. (Afirmação verdadeira — o enunciado pede a INCORRETA.) O NTFS (New Technology File System) foi introduzido no Windows NT (com suporte a ACLs, journaling, compressão e criptografia EFS) e tornou-se o sistema de arquivos padrão das instalações modernas do Windows, mantendo suporte a FAT-16/FAT-32 (e exFAT).',
      },
      {
        key: 'D',
        text: 'A rotina de hibernação é implementada em ambientes Windows. Essa rotina copia a memória física para a memória cache da máquina, reduzindo assim o consumo de energia para o mínimo.',
        explanation:
          'Correta! (Gabarito — afirmação falsa.) Na hibernação, o Windows copia o conteúdo da memória física (RAM) para o armazenamento secundário não volátil (HD/SSD, no arquivo hiberfil.sys), permitindo desligar a alimentação sem perder o estado da sessão. A memória cache é minúscula e volátil — perderia os dados ao desligar.',
      },
      {
        key: 'E',
        text: 'O Windows Update provê reparos para vulnerabilidades de segurança. As atualizações de segurança impõem um risco significativo a computadores que não efetuarem esses reparos, dado que a engenharia reversa nas atualizações de segurança permite com que hackers descubram vulnerabilidades no sistema.',
        explanation:
          'Incorreta. (Afirmação verdadeira — o enunciado pede a INCORRETA.) A prática de "patch diffing" (engenharia reversa comparativa de atualizações de segurança) permite que atacantes identifiquem rapidamente falhas corrigidas e explorem sistemas ainda não atualizados (ataques N-day).',
      },
    ],
    correctOption: 'D',
    isAnnulled: false,
    commentary:
      'Diferencie os estados de energia no Windows: **Suspender** (Sleep) mantém o estado na memória RAM com baixo consumo; **Hibernar** grava o conteúdo da RAM em disco/SSD (`hiberfil.sys`) e desliga praticamente todo o hardware. Nunca se grava hibernação na memória cache da CPU (volátil e de poucos megabytes).',
    legalOrNormativeRef:
      'Sistemas Operacionais Modernos (Tanenbaum — cap. Windows); Windows Internals (Russinovich)',
    tags: ['windows', 'sistemas-operacionais', 'hibernação', 'memória-virtual', 'fapec-incorreta'],
  },
];
