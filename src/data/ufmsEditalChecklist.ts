export type EditalDisciplineCode = 'ESP' | 'LEG' | 'RLM' | 'POR' | 'ING';

export interface EditalChecklistItem {
  id: string;
  disciplineCode: EditalDisciplineCode;
  groupCode: string;
  groupTitle: string;
  title: string;
  officialUrl?: string;
}

export interface EditalDisciplineSection {
  code: EditalDisciplineCode;
  name: string;
  questionCount: number;
  weight: number;
  maxPoints: number;
  colorHex: string;
}

export const EDITAL_DISCIPLINE_SECTIONS: EditalDisciplineSection[] = [
  {
    code: 'ESP',
    name: 'Conhecimentos Específicos (Cargo 503)',
    questionCount: 20,
    weight: 2,
    maxPoints: 40,
    colorHex: '#2563EB',
  },
  {
    code: 'LEG',
    name: 'Legislação',
    questionCount: 10,
    weight: 2,
    maxPoints: 20,
    colorHex: '#7C3AED',
  },
  {
    code: 'RLM',
    name: 'Raciocínio Lógico',
    questionCount: 10,
    weight: 2,
    maxPoints: 20,
    colorHex: '#0891B2',
  },
  {
    code: 'POR',
    name: 'Língua Portuguesa',
    questionCount: 15,
    weight: 1,
    maxPoints: 15,
    colorHex: '#059669',
  },
  {
    code: 'ING',
    name: 'Língua Inglesa',
    questionCount: 5,
    weight: 1,
    maxPoints: 5,
    colorHex: '#D97706',
  },
];

export const UFMS_EDITAL_CHECKLIST_ITEMS: EditalChecklistItem[] = [
  // =========================================================================
  // CONHECIMENTOS ESPECÍFICOS — CARGO 503 (Itens 1 a 12 do Edital)
  // =========================================================================
  // 1. Conceitos de Engenharia de Software
  {
    id: 'esp-01-1',
    disciplineCode: 'ESP',
    groupCode: '1',
    groupTitle: '1. Conceitos de Engenharia de Software',
    title: 'Técnicas de coleta de dados',
  },
  {
    id: 'esp-01-2',
    disciplineCode: 'ESP',
    groupCode: '1',
    groupTitle: '1. Conceitos de Engenharia de Software',
    title: 'Técnicas de reunião',
  },
  {
    id: 'esp-01-3',
    disciplineCode: 'ESP',
    groupCode: '1',
    groupTitle: '1. Conceitos de Engenharia de Software',
    title: 'Engenharia de requisitos (fundamentos)',
  },

  // 2. Engenharia de Requisitos
  {
    id: 'esp-02-1',
    disciplineCode: 'ESP',
    groupCode: '2',
    groupTitle: '2. Engenharia de Requisitos',
    title: 'Conceitos de Engenharia de Requisitos',
  },
  {
    id: 'esp-02-2',
    disciplineCode: 'ESP',
    groupCode: '2',
    groupTitle: '2. Engenharia de Requisitos',
    title: 'Técnicas de especificação de requisitos',
  },
  {
    id: 'esp-02-3',
    disciplineCode: 'ESP',
    groupCode: '2',
    groupTitle: '2. Engenharia de Requisitos',
    title: 'Gerenciamento de requisitos',
  },
  {
    id: 'esp-02-4',
    disciplineCode: 'ESP',
    groupCode: '2',
    groupTitle: '2. Engenharia de Requisitos',
    title: 'Técnicas de validação de requisitos',
  },
  {
    id: 'esp-02-5',
    disciplineCode: 'ESP',
    groupCode: '2',
    groupTitle: '2. Engenharia de Requisitos',
    title: 'Prototipação',
  },
  {
    id: 'esp-02-6',
    disciplineCode: 'ESP',
    groupCode: '2',
    groupTitle: '2. Engenharia de Requisitos',
    title: 'Casos de uso e padrões de casos de uso (use case patterns)',
  },

  // 3. Qualidade de Software
  {
    id: 'esp-03-1',
    disciplineCode: 'ESP',
    groupCode: '3',
    groupTitle: '3. Qualidade de Software',
    title: 'Teste de software (funcional e de unidade)',
  },
  {
    id: 'esp-03-2',
    disciplineCode: 'ESP',
    groupCode: '3',
    groupTitle: '3. Qualidade de Software',
    title: 'Estratégias de testes',
  },
  {
    id: 'esp-03-3',
    disciplineCode: 'ESP',
    groupCode: '3',
    groupTitle: '3. Qualidade de Software',
    title: 'Ambiente de testes',
  },
  {
    id: 'esp-03-4',
    disciplineCode: 'ESP',
    groupCode: '3',
    groupTitle: '3. Qualidade de Software',
    title: 'Planejamento de testes',
  },
  {
    id: 'esp-03-5',
    disciplineCode: 'ESP',
    groupCode: '3',
    groupTitle: '3. Qualidade de Software',
    title: 'Execução de testes',
  },
  {
    id: 'esp-03-6',
    disciplineCode: 'ESP',
    groupCode: '3',
    groupTitle: '3. Qualidade de Software',
    title: 'Integração contínua',
  },
  {
    id: 'esp-03-7',
    disciplineCode: 'ESP',
    groupCode: '3',
    groupTitle: '3. Qualidade de Software',
    title: 'Test-Driven Development (TDD)',
  },
  {
    id: 'esp-03-8',
    disciplineCode: 'ESP',
    groupCode: '3',
    groupTitle: '3. Qualidade de Software',
    title: 'Refactoring',
  },

  // 4. Gerenciamento de Projetos
  {
    id: 'esp-04-1',
    disciplineCode: 'ESP',
    groupCode: '4',
    groupTitle: '4. Gerenciamento de Projetos',
    title: 'Fundamentos de gerência de projetos e PMBOK 6ª Edição',
  },
  {
    id: 'esp-04-2',
    disciplineCode: 'ESP',
    groupCode: '4',
    groupTitle: '4. Gerenciamento de Projetos',
    title: 'Conceito de projeto e conceito de gerenciamento de projeto',
  },
  {
    id: 'esp-04-3',
    disciplineCode: 'ESP',
    groupCode: '4',
    groupTitle: '4. Gerenciamento de Projetos',
    title: 'Gerenciamento de escopo',
  },
  {
    id: 'esp-04-4',
    disciplineCode: 'ESP',
    groupCode: '4',
    groupTitle: '4. Gerenciamento de Projetos',
    title: 'Gerenciamento de tempo (cronograma)',
  },
  {
    id: 'esp-04-5',
    disciplineCode: 'ESP',
    groupCode: '4',
    groupTitle: '4. Gerenciamento de Projetos',
    title: 'Gerenciamento de riscos',
  },

  // 5. Metodologia Scrum
  {
    id: 'esp-05-1',
    disciplineCode: 'ESP',
    groupCode: '5',
    groupTitle: '5. Metodologia Scrum',
    title: 'Fases da metodologia Scrum',
  },
  {
    id: 'esp-05-2',
    disciplineCode: 'ESP',
    groupCode: '5',
    groupTitle: '5. Metodologia Scrum',
    title: 'Funções e papéis no desenvolvimento de projetos segundo métodos ágeis',
  },
  {
    id: 'esp-05-3',
    disciplineCode: 'ESP',
    groupCode: '5',
    groupTitle: '5. Metodologia Scrum',
    title: 'Requisitos e estimativa de esforços do projeto segundo Scrum',
  },
  {
    id: 'esp-05-4',
    disciplineCode: 'ESP',
    groupCode: '5',
    groupTitle: '5. Metodologia Scrum',
    title: 'Operação de projeto segundo metodologia Scrum e gerenciamento de tarefas',
  },

  // 6. Notação BPMN
  {
    id: 'esp-06-1',
    disciplineCode: 'ESP',
    groupCode: '6',
    groupTitle: '6. Notação BPMN',
    title: 'Conceitos de BPMN',
  },
  {
    id: 'esp-06-2',
    disciplineCode: 'ESP',
    groupCode: '6',
    groupTitle: '6. Notação BPMN',
    title: 'Modelagem de processos',
  },
  {
    id: 'esp-06-3',
    disciplineCode: 'ESP',
    groupCode: '6',
    groupTitle: '6. Notação BPMN',
    title: 'Análise de processos',
  },
  {
    id: 'esp-06-4',
    disciplineCode: 'ESP',
    groupCode: '6',
    groupTitle: '6. Notação BPMN',
    title: 'Desenho de processos',
  },
  {
    id: 'esp-06-5',
    disciplineCode: 'ESP',
    groupCode: '6',
    groupTitle: '6. Notação BPMN',
    title: 'Gerenciamento de desempenho de processos',
  },
  {
    id: 'esp-06-6',
    disciplineCode: 'ESP',
    groupCode: '6',
    groupTitle: '6. Notação BPMN',
    title: 'Transformação de processos',
  },
  {
    id: 'esp-06-7',
    disciplineCode: 'ESP',
    groupCode: '6',
    groupTitle: '6. Notação BPMN',
    title: 'Tecnologias de BPM',
  },

  // 7. MPS.BR
  {
    id: 'esp-07-1',
    disciplineCode: 'ESP',
    groupCode: '7',
    groupTitle: '7. MPS.BR — Melhoria de Processo do Software Brasileiro',
    title: 'Guia de Implementação nível F do MR-MPS-SW:2012',
  },

  // 8. Modelos de Gestão
  {
    id: 'esp-08-1',
    disciplineCode: 'ESP',
    groupCode: '8',
    groupTitle: '8. Modelos de Gestão',
    title: 'Gestão da qualidade',
  },
  {
    id: 'esp-08-2',
    disciplineCode: 'ESP',
    groupCode: '8',
    groupTitle: '8. Modelos de Gestão',
    title: 'Gestão do conhecimento',
  },
  {
    id: 'esp-08-3',
    disciplineCode: 'ESP',
    groupCode: '8',
    groupTitle: '8. Modelos de Gestão',
    title: 'Gestão por processos',
  },
  {
    id: 'esp-08-4',
    disciplineCode: 'ESP',
    groupCode: '8',
    groupTitle: '8. Modelos de Gestão',
    title: 'Gestão de projetos',
  },
  {
    id: 'esp-08-5',
    disciplineCode: 'ESP',
    groupCode: '8',
    groupTitle: '8. Modelos de Gestão',
    title: 'Planejamento estratégico',
  },
  {
    id: 'esp-08-6',
    disciplineCode: 'ESP',
    groupCode: '8',
    groupTitle: '8. Modelos de Gestão',
    title: 'Administração de conflitos',
  },

  // 9. Análise de Negócios
  {
    id: 'esp-09-1',
    disciplineCode: 'ESP',
    groupCode: '9',
    groupTitle: '9. Análise de Negócios',
    title: 'Análise de Negócios (fundamentos, técnicas e práticas)',
  },

  // 10. Escritório de Projetos (PMO)
  {
    id: 'esp-10-1',
    disciplineCode: 'ESP',
    groupCode: '10',
    groupTitle: '10. Escritório de Projetos (PMO)',
    title: 'Escritório de Projetos (PMO): papéis, tipos, estrutura e governança',
  },

  // 11. Gestão de Portfólio de Projetos
  {
    id: 'esp-11-1',
    disciplineCode: 'ESP',
    groupCode: '11',
    groupTitle: '11. Gestão de Portfólio de Projetos',
    title: 'Gestão de Portfólio de Projetos: seleção, priorização e alinhamento estratégico',
  },

  // 12. Contratação de Serviços de TI
  {
    id: 'esp-12-1',
    disciplineCode: 'ESP',
    groupCode: '12',
    groupTitle: '12. Contratação de Serviços de TI',
    title: 'Instrução Normativa SGD/ME nº 94, de 23 de dezembro de 2022',
  },

  // =========================================================================
  // LEGISLAÇÃO (Peso 2 — 10 questões / 20 pontos)
  // =========================================================================
  {
    id: 'leg-01',
    disciplineCode: 'LEG',
    groupCode: 'L1',
    groupTitle: 'Legislação Federal',
    title: 'Constituição Federal de 1988: Administração Pública (arts. 37 a 41)',
  },
  {
    id: 'leg-02',
    disciplineCode: 'LEG',
    groupCode: 'L1',
    groupTitle: 'Legislação Federal',
    title:
      'Regime Jurídico dos Servidores Públicos Civis da União, das Autarquias e das Fundações Públicas Federais (Lei nº 8.112/1990 e alterações)',
  },
  {
    id: 'leg-03',
    disciplineCode: 'LEG',
    groupCode: 'L1',
    groupTitle: 'Legislação Federal',
    title:
      'Processo Administrativo no âmbito da Administração Pública Federal (Lei nº 9.784/1999 e alterações)',
  },
  {
    id: 'leg-04',
    disciplineCode: 'LEG',
    groupCode: 'L1',
    groupTitle: 'Legislação Federal',
    title:
      'Marco Legal de Ciência, Tecnologia e Inovação (Decreto nº 9.283, de 7 de fevereiro de 2018, e alterações)',
  },
  {
    id: 'leg-05',
    disciplineCode: 'LEG',
    groupCode: 'L2',
    groupTitle: 'Normativos Internos da UFMS',
    title: 'Estatuto da UFMS (Resolução nº 93-Coun/UFMS, de 28 de maio de 2021)',
    officialUrl: 'https://boletimoficial.ufms.br/ato-conteudo-normativo?pid=426373',
  },
  {
    id: 'leg-06',
    disciplineCode: 'LEG',
    groupCode: 'L2',
    groupTitle: 'Normativos Internos da UFMS',
    title: 'Regimento Geral da UFMS (Resolução nº 137-Coun/UFMS, de 29 de outubro de 2021)',
    officialUrl: 'https://boletimoficial.ufms.br/ato-conteudo-normativo?pid=441904',
  },
  {
    id: 'leg-07',
    disciplineCode: 'LEG',
    groupCode: 'L2',
    groupTitle: 'Normativos Internos da UFMS',
    title:
      'Código de Ética Profissional dos Servidores da UFMS (Resolução nº 426-Coun/UFMS, de 1º de abril de 2026)',
    officialUrl: 'https://boletimoficial.ufms.br/ato-conteudo-normativo?pid=593987',
  },
  {
    id: 'leg-08',
    disciplineCode: 'LEG',
    groupCode: 'L2',
    groupTitle: 'Normativos Internos da UFMS',
    title:
      'Código de Conduta Ética dos Servidores da Fundação UFMS (Resolução nº 496-COUN/UFMS, de 1º de abril de 2026)',
    officialUrl: 'https://boletimoficial.ufms.br/ato-conteudo-normativo?pid=593987',
  },

  // =========================================================================
  // RACIOCÍNIO LÓGICO (Peso 2 — 10 questões / 20 pontos)
  // =========================================================================
  {
    id: 'rlm-01',
    disciplineCode: 'RLM',
    groupCode: 'R1',
    groupTitle: 'Lógica Formal e Argumentação',
    title:
      'Lógica proposicional: proposições, valores lógicos, sentenças abertas, conectivos lógicos, tabelas-verdade, tautologia, contradição e contingência',
  },
  {
    id: 'rlm-02',
    disciplineCode: 'RLM',
    groupCode: 'R1',
    groupTitle: 'Lógica Formal e Argumentação',
    title: 'Negação de proposições',
  },
  {
    id: 'rlm-03',
    disciplineCode: 'RLM',
    groupCode: 'R1',
    groupTitle: 'Lógica Formal e Argumentação',
    title: 'Equivalências e implicações lógicas',
  },
  {
    id: 'rlm-04',
    disciplineCode: 'RLM',
    groupCode: 'R1',
    groupTitle: 'Lógica Formal e Argumentação',
    title: 'Argumentação lógica: validade de argumentos, inferências e conclusões',
  },
  {
    id: 'rlm-05',
    disciplineCode: 'RLM',
    groupCode: 'R1',
    groupTitle: 'Lógica Formal e Argumentação',
    title: 'Diagramas lógicos e operações com conjuntos',
  },
  {
    id: 'rlm-06',
    disciplineCode: 'RLM',
    groupCode: 'R2',
    groupTitle: 'Sequências, Problemas Lógicos e Dedutivos',
    title: 'Raciocínio sequencial: sequências numéricas, alfabéticas e figurais',
  },
  {
    id: 'rlm-07',
    disciplineCode: 'RLM',
    groupCode: 'R2',
    groupTitle: 'Sequências, Problemas Lógicos e Dedutivos',
    title: 'Orientação espacial e temporal',
  },
  {
    id: 'rlm-08',
    disciplineCode: 'RLM',
    groupCode: 'R2',
    groupTitle: 'Sequências, Problemas Lógicos e Dedutivos',
    title:
      'Resolução de problemas envolvendo relações entre pessoas, objetos, lugares e situações hipotéticas',
  },
  {
    id: 'rlm-09',
    disciplineCode: 'RLM',
    groupCode: 'R2',
    groupTitle: 'Sequências, Problemas Lógicos e Dedutivos',
    title:
      'Resolução de problemas lógico-matemáticos e processos dedutivos a partir de hipóteses',
  },
  {
    id: 'rlm-10',
    disciplineCode: 'RLM',
    groupCode: 'R3',
    groupTitle: 'Contagem, Probabilidade e Matemática Aplicada',
    title: 'Princípio fundamental da contagem',
  },
  {
    id: 'rlm-11',
    disciplineCode: 'RLM',
    groupCode: 'R3',
    groupTitle: 'Contagem, Probabilidade e Matemática Aplicada',
    title: 'Análise combinatória: arranjos, permutações e combinações',
  },
  {
    id: 'rlm-12',
    disciplineCode: 'RLM',
    groupCode: 'R3',
    groupTitle: 'Contagem, Probabilidade e Matemática Aplicada',
    title: 'Probabilidade',
  },
  {
    id: 'rlm-13',
    disciplineCode: 'RLM',
    groupCode: 'R3',
    groupTitle: 'Contagem, Probabilidade e Matemática Aplicada',
    title: 'Razões, proporções e porcentagem',
  },

  // =========================================================================
  // LÍNGUA PORTUGUESA (Peso 1 — 15 questões / 15 pontos)
  // =========================================================================
  {
    id: 'por-01',
    disciplineCode: 'POR',
    groupCode: 'P1',
    groupTitle: 'Interpretação, Texto e Semântica',
    title: 'Compreensão e interpretação de textos',
  },
  {
    id: 'por-02',
    disciplineCode: 'POR',
    groupCode: 'P1',
    groupTitle: 'Interpretação, Texto e Semântica',
    title: 'Gêneros e tipos textuais',
  },
  {
    id: 'por-03',
    disciplineCode: 'POR',
    groupCode: 'P1',
    groupTitle: 'Interpretação, Texto e Semântica',
    title: 'Funções da linguagem',
  },
  {
    id: 'por-04',
    disciplineCode: 'POR',
    groupCode: 'P1',
    groupTitle: 'Interpretação, Texto e Semântica',
    title: 'Coesão e coerência textual',
  },
  {
    id: 'por-05',
    disciplineCode: 'POR',
    groupCode: 'P1',
    groupTitle: 'Interpretação, Texto e Semântica',
    title:
      'Significação de palavras e expressões: sinonímia, antonímia, polissemia, paronímia, homonímia e formas variantes',
  },
  {
    id: 'por-06',
    disciplineCode: 'POR',
    groupCode: 'P1',
    groupTitle: 'Interpretação, Texto e Semântica',
    title: 'Sentido próprio e figurado das palavras',
  },
  {
    id: 'por-07',
    disciplineCode: 'POR',
    groupCode: 'P2',
    groupTitle: 'Ortografia e Morfologia',
    title:
      'Ortografia oficial: emprego das letras, do hífen e de letras maiúsculas e minúsculas (Acordo Ortográfico)',
  },
  {
    id: 'por-08',
    disciplineCode: 'POR',
    groupCode: 'P2',
    groupTitle: 'Ortografia e Morfologia',
    title: 'Acentuação gráfica',
  },
  {
    id: 'por-09',
    disciplineCode: 'POR',
    groupCode: 'P2',
    groupTitle: 'Ortografia e Morfologia',
    title: 'Classes de palavras: identificação, classificação, flexão e emprego',
  },
  {
    id: 'por-10',
    disciplineCode: 'POR',
    groupCode: 'P2',
    groupTitle: 'Ortografia e Morfologia',
    title: 'Estrutura e formação de palavras',
  },
  {
    id: 'por-11',
    disciplineCode: 'POR',
    groupCode: 'P2',
    groupTitle: 'Ortografia e Morfologia',
    title: 'Emprego dos tempos e modos verbais',
  },
  {
    id: 'por-12',
    disciplineCode: 'POR',
    groupCode: 'P3',
    groupTitle: 'Sintaxe, Concordância, Regência e Pontuação',
    title: 'Sintaxe da oração e do período: termos essenciais, integrantes e acessórios da oração',
  },
  {
    id: 'por-13',
    disciplineCode: 'POR',
    groupCode: 'P3',
    groupTitle: 'Sintaxe, Concordância, Regência e Pontuação',
    title: 'Período composto por coordenação e subordinação',
  },
  {
    id: 'por-14',
    disciplineCode: 'POR',
    groupCode: 'P3',
    groupTitle: 'Sintaxe, Concordância, Regência e Pontuação',
    title: 'Orações reduzidas',
  },
  {
    id: 'por-15',
    disciplineCode: 'POR',
    groupCode: 'P3',
    groupTitle: 'Sintaxe, Concordância, Regência e Pontuação',
    title: 'Concordância verbal e nominal',
  },
  {
    id: 'por-16',
    disciplineCode: 'POR',
    groupCode: 'P3',
    groupTitle: 'Sintaxe, Concordância, Regência e Pontuação',
    title: 'Regência verbal e nominal',
  },
  {
    id: 'por-17',
    disciplineCode: 'POR',
    groupCode: 'P3',
    groupTitle: 'Sintaxe, Concordância, Regência e Pontuação',
    title: 'Emprego do sinal indicativo de crase',
  },
  {
    id: 'por-18',
    disciplineCode: 'POR',
    groupCode: 'P3',
    groupTitle: 'Sintaxe, Concordância, Regência e Pontuação',
    title: 'Colocação pronominal',
  },
  {
    id: 'por-19',
    disciplineCode: 'POR',
    groupCode: 'P3',
    groupTitle: 'Sintaxe, Concordância, Regência e Pontuação',
    title: 'Pontuação',
  },

  // =========================================================================
  // LÍNGUA INGLESA (Peso 1 — 5 questões / 5 pontos)
  // =========================================================================
  {
    id: 'ing-01',
    disciplineCode: 'ING',
    groupCode: 'I1',
    groupTitle: 'Leitura e Compreensão em Língua Inglesa',
    title: 'Compreensão e interpretação de texto: sentido global do texto',
  },
  {
    id: 'ing-02',
    disciplineCode: 'ING',
    groupCode: 'I1',
    groupTitle: 'Leitura e Compreensão em Língua Inglesa',
    title: 'Localização de determinada ideia e palavras cognatas',
  },
  {
    id: 'ing-03',
    disciplineCode: 'ING',
    groupCode: 'I1',
    groupTitle: 'Leitura e Compreensão em Língua Inglesa',
    title: 'Conhecimento de vocabulário fundamental',
  },
  {
    id: 'ing-04',
    disciplineCode: 'ING',
    groupCode: 'I1',
    groupTitle: 'Leitura e Compreensão em Língua Inglesa',
    title: 'Aspectos gramaticais em nível funcional (acessório à compreensão do texto)',
  },
];
