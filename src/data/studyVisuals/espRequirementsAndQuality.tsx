import type { StudyVisualDiagram } from '../../types/studyVisuals';

export const ESP_REQUIREMENTS_QUALITY_VISUALS: StudyVisualDiagram[] = [
  // 1. Técnicas de Coleta & Reunião (esp-01-1, esp-01-2)
  {
    id: 'esp-elicitation-matrix',
    itemIds: ['esp-01-1', 'esp-01-2'],
    topicMatchKeywords: ['coleta de dados', 'reuniao', 'elicitacao'],
    discipline: 'ESP',
    badge: 'Mapa Comparativo',
    title: 'Mapa de Técnicas de Coleta de Dados & Reuniões (Alcance × Profundidade)',
    subtitle:
      'Escolha da técnica certa conforme volume de usuários, necessidade de consenso e conhecimento tácito.',
    takeaway:
      'Questionários alcançam milhares (baixo custo, pouca profundidade); JAD gera consenso rápido; Etnografia revela conhecimento tácito invisível em entrevistas.',
    renderSvg: () => (
      <svg viewBox="0 0 800 420" className="w-full h-auto" role="img" aria-label="Mapa de Técnicas de Coleta de Dados e Reuniões">
        <rect width="800" height="420" rx="16" fill="#F8FAFC" />
        {/* Eixos */}
        <line x1="90" y1="360" x2="755" y2="360" stroke="#475569" strokeWidth="2.5" />
        <line x1="90" y1="360" x2="90" y2="36" stroke="#475569" strokeWidth="2.5" />
        <polygon points="755,355 768,360 755,365" fill="#475569" />
        <polygon points="85,36 90,23 95,36" fill="#475569" />

        {/* Grade suave */}
        <line x1="90" y1="198" x2="750" y2="198" stroke="#CBD5E1" strokeDasharray="6 6" />
        <line x1="420" y1="40" x2="420" y2="360" stroke="#CBD5E1" strokeDasharray="6 6" />

        {/* Labels dos eixos */}
        <text x="425" y="398" textAnchor="middle" fill="#1E293B" fontSize="13" fontWeight="700">
          ALCANCE (Quantidade de Stakeholders / Usuários) →
        </text>
        <text
          x="34"
          y="200"
          textAnchor="middle"
          fill="#1E293B"
          fontSize="13"
          fontWeight="700"
          transform="rotate(-90 34 200)"
        >
          PROFUNDIDADE &amp; CONHECIMENTO TÁCITO →
        </text>

        {/* Rótulos dos quadrantes */}
        <text x="108" y="60" fill="#64748B" fontSize="11" fontWeight="700">ALTA PROFUNDIDADE • FOCO INDIVIDUAL</text>
        <text x="438" y="60" fill="#64748B" fontSize="11" fontWeight="700">ALTA PROFUNDIDADE • CONSENSO EM GRUPO</text>
        <text x="108" y="220" fill="#64748B" fontSize="11" fontWeight="700">DIAGNÓSTICO DOCUMENTAL</text>
        <text x="438" y="220" fill="#64748B" fontSize="11" fontWeight="700">GRANDE ESCALA • DADOS QUANTITATIVOS</text>

        {/* Bolha: Etnografia */}
        <rect x="115" y="78" width="245" height="62" rx="12" fill="#EDE9FE" stroke="#7C3AED" strokeWidth="2" />
        <text x="237" y="102" textAnchor="middle" fill="#4C1D95" fontSize="13" fontWeight="800">Etnografia / Observação</text>
        <text x="237" y="122" textAnchor="middle" fill="#5B21B6" fontSize="11">Captura trabalho real e requisitos tácitos</text>

        {/* Bolha: Entrevista */}
        <rect x="145" y="148" width="235" height="44" rx="10" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2" />
        <text x="262" y="167" textAnchor="middle" fill="#1E3A8A" fontSize="12" fontWeight="800">Entrevistas (Aberta / Estruturada)</text>
        <text x="262" y="183" textAnchor="middle" fill="#1D4ED8" fontSize="10.5">Explora visões individuais e regras detalhadas</text>

        {/* Bolha: JAD / Workshop */}
        <rect x="442" y="78" width="295" height="64" rx="12" fill="#DCFCE7" stroke="#059669" strokeWidth="2" />
        <text x="589" y="101" textAnchor="middle" fill="#064E3B" fontSize="13" fontWeight="800">Workshop JAD (Facilitado)</text>
        <text x="589" y="119" textAnchor="middle" fill="#047857" fontSize="11">Alinhamento multifuncional • Resolve conflitos</text>
        <text x="589" y="133" textAnchor="middle" fill="#065F46" fontSize="10">Papéis: Facilitador neutro + Escriba + Negócio + TI</text>

        {/* Bolha: Brainstorming */}
        <rect x="470" y="150" width="255" height="42" rx="10" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
        <text x="597" y="168" textAnchor="middle" fill="#78350F" fontSize="12" fontWeight="800">Brainstorming (2 fases)</text>
        <text x="597" y="183" textAnchor="middle" fill="#92400E" fontSize="10.5">1º Geração sem críticas → 2º Filtragem/Priorização</text>

        {/* Bolha: Análise Documental */}
        <rect x="120" y="252" width="250" height="64" rx="12" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2" />
        <text x="245" y="276" textAnchor="middle" fill="#0C4A6E" fontSize="13" fontWeight="800">Análise Documental &amp; Legado</text>
        <text x="245" y="294" textAnchor="middle" fill="#0369A1" fontSize="11">Leis, normas, formulários e sistemas antigos</text>
        <text x="245" y="308" textAnchor="middle" fill="#075985" fontSize="10">Ótimo ponto de partida antes das entrevistas</text>

        {/* Bolha: Questionário / Survey */}
        <rect x="470" y="252" width="265" height="64" rx="12" fill="#FFE4E6" stroke="#E11D48" strokeWidth="2" />
        <text x="602" y="276" textAnchor="middle" fill="#881337" fontSize="13" fontWeight="800">Questionário / Survey</text>
        <text x="602" y="294" textAnchor="middle" fill="#9F1239" fontSize="11">Milhares de usuários distribuídos (ex.: 15 mil alunos)</text>
        <text x="602" y="308" textAnchor="middle" fill="#BE123C" fontSize="10">Baixo custo • Não permite explorar respostas ambíguas</text>
      </svg>
    ),
  },

  // 2. Curva de Boehm & Ciclo da Engenharia de Requisitos (esp-01-3, esp-02-1)
  {
    id: 'esp-boehm-curve-re',
    itemIds: ['esp-01-3', 'esp-02-1'],
    topicMatchKeywords: ['engenharia de requisitos', 'curva de boehm'],
    discipline: 'ESP',
    badge: 'Curva & Fluxo',
    title: 'Curva de Boehm (Custo de Correção de Defeitos) e Processo de Requisitos',
    subtitle:
      'Por que defeitos de requisitos são os mais caros do ciclo de vida e como as 4 atividades centrais previnem retrabalho.',
    takeaway:
      'Um defeito nascido em Requisitos que só é descoberto em Produção custa até 100× mais caro do que corrigido na própria especificação.',
    renderSvg: () => (
      <svg viewBox="0 0 800 440" className="w-full h-auto" role="img" aria-label="Curva de Boehm e Processo de Engenharia de Requisitos">
        <defs>
          <linearGradient id="boehmArea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#EF4444" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#EF4444" stopOpacity="0.02" />
          </linearGradient>
          <marker id="arr-re-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563EB" />
          </marker>
        </defs>
        <rect width="800" height="440" rx="16" fill="#F8FAFC" />

        {/* Parte Superior: Curva de Boehm */}
        <text x="40" y="34" fill="#0F172A" fontSize="14" fontWeight="800">
          1. Curva de Boehm — Custo Relativo de Correção de um Defeito por Fase
        </text>
        <line x1="70" y1="235" x2="755" y2="235" stroke="#475569" strokeWidth="2" />
        <line x1="70" y1="235" x2="70" y2="52" stroke="#475569" strokeWidth="2" />

        {/* Área sob a curva */}
        <path
          d="M 135 224 C 245 220, 355 206, 465 178 C 565 152, 635 110, 695 62 L 695 235 L 135 235 Z"
          fill="url(#boehmArea)"
        />
        {/* Linha exponencial */}
        <path
          d="M 135 224 C 245 220, 355 206, 465 178 C 565 152, 635 110, 695 62"
          fill="none"
          stroke="#DC2626"
          strokeWidth="3.5"
          strokeLinecap="round"
        />

        {/* Barras + Pontos */}
        {[
          { x: 135, y: 224, mult: '1×', label: 'Requisitos', fill: '#10B981' },
          { x: 275, y: 214, mult: '3–6×', label: 'Projeto / Design', fill: '#3B82F6' },
          { x: 415, y: 192, mult: '10×', label: 'Codificação', fill: '#F59E0B' },
          { x: 555, y: 145, mult: '15–40×', label: 'Testes', fill: '#F97316' },
          { x: 695, y: 62, mult: '40–100×', label: 'Produção', fill: '#DC2626' },
        ].map((pt) => (
          <g key={pt.label}>
            <line x1={pt.x} y1={pt.y} x2={pt.x} y2="235" stroke={pt.fill} strokeWidth="2" strokeDasharray="4 3" />
            <circle cx={pt.x} cy={pt.y} r="7" fill={pt.fill} stroke="#FFFFFF" strokeWidth="2.5" />
            <rect x={pt.x - 34} y={pt.y - 30} width="68" height="20" rx="6" fill={pt.fill} />
            <text x={pt.x} y={pt.y - 16} textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="800">
              {pt.mult}
            </text>
            <text x={pt.x} y="254" textAnchor="middle" fill="#334155" fontSize="12" fontWeight="700">
              {pt.label}
            </text>
          </g>
        ))}

        {/* Parte Inferior: 4 Atividades + Gestão Transversal */}
        <line x1="36" y1="278" x2="764" y2="278" stroke="#E2E8F0" strokeWidth="1.5" />
        <text x="40" y="302" fill="#0F172A" fontSize="14" fontWeight="800">
          2. Fluxo Iterativo da Engenharia de Requisitos (Sommerville / Pressman)
        </text>

        {[
          { x: 40, t: '1. Elicitação', sub: 'Coleta com stakeholders', bg: '#EFF6FF', bd: '#2563EB', tc: '#1E3A8A' },
          { x: 225, t: '2. Análise', sub: 'Negociação e conflitos', bg: '#F5F3FF', bd: '#7C3AED', tc: '#4C1D95' },
          { x: 410, t: '3. Especificação', sub: 'SRS / Modelos / Histórias', bg: '#ECFEFF', bd: '#0891B2', tc: '#164E63' },
          { x: 595, t: '4. Validação', sub: 'Revisão e Protótipo', bg: '#ECFDF5', bd: '#059669', tc: '#064E3B' },
        ].map((step, i) => (
          <g key={step.t}>
            <rect x={step.x} y="316" width="160" height="54" rx="10" fill={step.bg} stroke={step.bd} strokeWidth="2" />
            <text x={step.x + 80} y="339" textAnchor="middle" fill={step.tc} fontSize="12.5" fontWeight="800">
              {step.t}
            </text>
            <text x={step.x + 80} y="357" textAnchor="middle" fill="#475569" fontSize="10.5">
              {step.sub}
            </text>
            {i < 3 && (
              <line
                x1={step.x + 162}
                y1="343"
                x2={step.x + 183}
                y2="343"
                stroke="#2563EB"
                strokeWidth="2.5"
                markerEnd="url(#arr-re-blue)"
              />
            )}
          </g>
        ))}

        {/* Barra transversal de Gerenciamento */}
        <rect x="40" y="384" width="715" height="36" rx="10" fill="#1E293B" />
        <text x="397" y="407" textAnchor="middle" fill="#F8FAFC" fontSize="12" fontWeight="700">
          GERENCIAMENTO DE REQUISITOS (Transversal: Baseline • Controle de Mudanças CCB • Rastreabilidade RTM)
        </text>
      </svg>
    ),
  },

  // 3. Especificação e Validação de Requisitos (esp-02-2, esp-02-4)
  {
    id: 'esp-spec-validation',
    itemIds: ['esp-02-2', 'esp-02-4'],
    topicMatchKeywords: ['especificacao de requisitos', 'validacao de requisitos'],
    discipline: 'ESP',
    badge: 'Espectro & Comparativo',
    title: 'Espectro de Formalismo na Especificação e Diferença Verificação × Validação',
    subtitle:
      'Da linguagem natural (alta legibilidade) aos métodos formais Z/VDM (máxima precisão matemática) + regra de Barry Boehm.',
    takeaway:
      'Validação = "Construímos o produto CERTO?" (atende o cliente). Verificação = "Construímos o produto CORRETAMENTE?" (segue a especificação).',
    renderSvg: () => (
      <svg viewBox="0 0 800 410" className="w-full h-auto" role="img" aria-label="Espectro de Formalismo e Verificação vs Validação">
        <defs>
          <linearGradient id="formalBar" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#10B981" />
            <stop offset="50%" stopColor="#2563EB" />
            <stop offset="100%" stopColor="#7C3AED" />
          </linearGradient>
        </defs>
        <rect width="800" height="410" rx="16" fill="#F8FAFC" />

        <text x="40" y="34" fill="#0F172A" fontSize="14" fontWeight="800">
          1. Espectro de Formalismo na Especificação (ISO/IEC/IEEE 29148)
        </text>
        <rect x="40" y="50" width="720" height="12" rx="6" fill="url(#formalBar)" />
        <text x="40" y="80" fill="#047857" fontSize="11" fontWeight="700">← Maior legibilidade p/ negócio</text>
        <text x="760" y="80" textAnchor="end" fill="#5B21B6" fontSize="11" fontWeight="700">Maior precisão matemática (menor ambiguidade) →</text>

        {[
          { x: 40, t: 'Linguagem Natural', s1: 'Prosa livre', s2: 'Alta ambiguidade', bg: '#ECFDF5', bd: '#10B981' },
          { x: 225, t: 'Estruturada / BDD', s1: 'User Stories + Gherkin', s2: 'Dado / Quando / Então', bg: '#EFF6FF', bd: '#3B82F6' },
          { x: 410, t: 'Modelos Gráficos', s1: 'UML, BPMN, DER', s2: 'Visão estrutural/fluxo', bg: '#EEF2FF', bd: '#4F46E5' },
          { x: 595, t: 'Métodos Formais', s1: 'Notação Z, VDM, B', s2: 'Sistemas críticos (alto custo)', bg: '#F5F3FF', bd: '#7C3AED' },
        ].map((c) => (
          <g key={c.t}>
            <rect x={c.x} y="94" width="165" height="78" rx="12" fill={c.bg} stroke={c.bd} strokeWidth="2" />
            <text x={c.x + 82} y="119" textAnchor="middle" fill="#0F172A" fontSize="12" fontWeight="800">{c.t}</text>
            <text x={c.x + 82} y="139" textAnchor="middle" fill="#334155" fontSize="11">{c.s1}</text>
            <text x={c.x + 82} y="157" textAnchor="middle" fill="#475569" fontSize="10.5">{c.s2}</text>
          </g>
        ))}

        {/* Verificação vs Validação */}
        <line x1="40" y1="196" x2="760" y2="196" stroke="#E2E8F0" strokeWidth="1.5" />
        <text x="40" y="222" fill="#0F172A" fontSize="14" fontWeight="800">
          2. Verificação × Validação (Clássico de Prova FAPEC)
        </text>

        <rect x="40" y="238" width="348" height="148" rx="14" fill="#EFF6FF" stroke="#2563EB" strokeWidth="2" />
        <rect x="40" y="238" width="348" height="34" rx="14" fill="#2563EB" />
        <text x="214" y="260" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="800">
          VERIFICAÇÃO ("Construir corretamente?")
        </text>
        <text x="58" y="294" fill="#1E3A8A" fontSize="12" fontWeight="700">• Foco: conformidade com especificações/normas</text>
        <text x="58" y="316" fill="#334155" fontSize="11.5">• Checa consistência interna, sintaxe e rastreabilidade</text>
        <text x="58" y="338" fill="#334155" fontSize="11.5">• Ex.: Inspeção técnica, walkthrough, análise estática</text>
        <text x="58" y="364" fill="#1D4ED8" fontSize="11" fontWeight="700">Dica: "VErificação = VEr se seguiu o especificado"</text>

        <rect x="412" y="238" width="348" height="148" rx="14" fill="#ECFDF5" stroke="#059669" strokeWidth="2" />
        <rect x="412" y="238" width="348" height="34" rx="14" fill="#059669" />
        <text x="586" y="260" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="800">
          VALIDAÇÃO ("Construir o produto certo?")
        </text>
        <text x="430" y="294" fill="#064E3B" fontSize="12" fontWeight="700">• Foco: necessidades reais do cliente / negócio</text>
        <text x="430" y="316" fill="#334155" fontSize="11.5">• Garante que o sistema resolve o problema correto</text>
        <text x="430" y="338" fill="#334155" fontSize="11.5">• Ex.: Prototipação com usuário, UAT, casos de teste</text>
        <text x="430" y="364" fill="#047857" fontSize="11" fontWeight="700">Dica: "VALidação = entrega VALor real ao usuário"</text>
      </svg>
    ),
  },

  // 4. Gerenciamento de Requisitos: Controle de Mudanças (CCB) + RTM (esp-02-3)
  {
    id: 'esp-change-control-rtm',
    itemIds: ['esp-02-3'],
    topicMatchKeywords: ['gerenciamento de requisitos', 'rastreabilidade'],
    discipline: 'ESP',
    badge: 'Fluxograma + Matriz',
    title: 'Controle de Mudanças (CR → CCB → Baseline) e Rastreabilidade Bidirecional (RTM)',
    subtitle:
      'Como mudanças em requisitos sob baseline são governadas e como a rastreabilidade liga origem ao teste.',
    takeaway:
      'Baseline NÃO proíbe mudanças: exige que toda alteração passe por solicitação formal (CR), análise de impacto e decisão do CCB.',
    renderSvg: () => (
      <svg viewBox="0 0 800 420" className="w-full h-auto" role="img" aria-label="Controle de Mudanças e Rastreabilidade Bidirecional">
        <defs>
          <marker id="arr-ccb" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155" />
          </marker>
          <marker id="arr-rtm-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563EB" />
          </marker>
          <marker id="arr-rtm-l" viewBox="0 0 10 10" refX="2" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 10 1 L 0 5 L 10 9 z" fill="#7C3AED" />
          </marker>
        </defs>
        <rect width="800" height="420" rx="16" fill="#F8FAFC" />

        {/* Fluxo CCB */}
        <text x="36" y="34" fill="#0F172A" fontSize="14" fontWeight="800">
          1. Fluxo Formal de Controle de Mudanças (Após Estabelecer a Baseline)
        </text>

        <rect x="36" y="58" width="130" height="68" rx="12" fill="#EFF6FF" stroke="#2563EB" strokeWidth="2" />
        <text x="101" y="86" textAnchor="middle" fill="#1E3A8A" fontSize="12" fontWeight="800">1. Solicitação</text>
        <text x="101" y="106" textAnchor="middle" fill="#1D4ED8" fontSize="11">Change Request (CR)</text>

        <line x1="168" y1="92" x2="196" y2="92" stroke="#334155" strokeWidth="2" markerEnd="url(#arr-ccb)" />

        <rect x="200" y="58" width="150" height="68" rx="12" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
        <text x="275" y="84" textAnchor="middle" fill="#78350F" fontSize="12" fontWeight="800">2. Análise de Impacto</text>
        <text x="275" y="102" textAnchor="middle" fill="#92400E" fontSize="10.5">Custo, Prazo, Risco</text>
        <text x="275" y="116" textAnchor="middle" fill="#92400E" fontSize="10.5">e Artefatos (via RTM)</text>

        <line x1="352" y1="92" x2="386" y2="92" stroke="#334155" strokeWidth="2" markerEnd="url(#arr-ccb)" />

        {/* Losango CCB */}
        <polygon points="455,46 522,92 455,138 388,92" fill="#EDE9FE" stroke="#7C3AED" strokeWidth="2.5" />
        <text x="455" y="88" textAnchor="middle" fill="#4C1D95" fontSize="12.5" fontWeight="800">CCB</text>
        <text x="455" y="104" textAnchor="middle" fill="#5B21B6" fontSize="10">Decide</text>

        {/* Aprovada */}
        <line x1="524" y1="92" x2="572" y2="92" stroke="#059669" strokeWidth="2.5" markerEnd="url(#arr-ccb)" />
        <text x="546" y="82" textAnchor="middle" fill="#059669" fontSize="10.5" fontWeight="800">SIM</text>

        <rect x="576" y="54" width="188" height="76" rx="12" fill="#DCFCE7" stroke="#059669" strokeWidth="2" />
        <text x="670" y="80" textAnchor="middle" fill="#064E3B" fontSize="12" fontWeight="800">3. Nova Baseline (v2.0)</text>
        <text x="670" y="98" textAnchor="middle" fill="#047857" fontSize="10.5">Atualiza SRS, código, testes</text>
        <text x="670" y="114" textAnchor="middle" fill="#047857" fontSize="10.5">e comunica stakeholders</text>

        {/* Rejeitada / Adiada */}
        <line x1="455" y1="138" x2="455" y2="162" stroke="#E11D48" strokeWidth="2" markerEnd="url(#arr-ccb)" />
        <rect x="352" y="166" width="206" height="30" rx="8" fill="#FFE4E6" stroke="#E11D48" strokeWidth="1.5" />
        <text x="455" y="185" textAnchor="middle" fill="#9F1239" fontSize="11" fontWeight="700">Rejeitada / Adiada (Log histórico)</text>

        {/* Parte 2: Rastreabilidade Bidirecional */}
        <line x1="36" y1="216" x2="764" y2="216" stroke="#E2E8F0" strokeWidth="1.5" />
        <text x="36" y="242" fill="#0F172A" fontSize="14" fontWeight="800">
          2. Rastreabilidade Bidirecional na Matriz RTM (Para Trás × Para Frente)
        </text>

        {/* Seta Para Frente */}
        <line x1="120" y1="272" x2="680" y2="272" stroke="#2563EB" strokeWidth="2.5" markerEnd="url(#arr-rtm-r)" />
        <rect x="260" y="258" width="280" height="24" rx="12" fill="#DBEAFE" />
        <text x="400" y="274" textAnchor="middle" fill="#1E40AF" fontSize="11.5" fontWeight="800">
          Para Frente (Forward): Impacto e Cobertura →
        </text>

        {[
          { x: 40, t: 'Origem / Lei', s: 'Meta / Regra', bg: '#F1F5F9', bd: '#64748B' },
          { x: 190, t: 'Requisito (RF)', s: 'ID único RF-01', bg: '#DBEAFE', bd: '#2563EB' },
          { x: 340, t: 'Arquitetura', s: 'Módulo / BD', bg: '#EDE9FE', bd: '#7C3AED' },
          { x: 490, t: 'Código-Fonte', s: 'Commit / Classe', bg: '#FEF3C7', bd: '#D97706' },
          { x: 640, t: 'Caso de Teste', s: 'CT-01 (Aceite)', bg: '#DCFCE7', bd: '#059669' },
        ].map((n) => (
          <g key={n.t}>
            <rect x={n.x} y="294" width="124" height="58" rx="10" fill={n.bg} stroke={n.bd} strokeWidth="2" />
            <text x={n.x + 62} y="320" textAnchor="middle" fill="#0F172A" fontSize="12" fontWeight="800">{n.t}</text>
            <text x={n.x + 62} y="338" textAnchor="middle" fill="#475569" fontSize="10.5">{n.s}</text>
          </g>
        ))}

        {/* Seta Para Trás */}
        <line x1="680" y1="376" x2="120" y2="376" stroke="#7C3AED" strokeWidth="2.5" markerEnd="url(#arr-rtm-l)" />
        <rect x="242" y="364" width="316" height="24" rx="12" fill="#EDE9FE" />
        <text x="400" y="380" textAnchor="middle" fill="#5B21B6" fontSize="11.5" fontWeight="800">
          ← Para Trás (Backward): Justificativa (Evita Gold Plating)
        </text>
      </svg>
    ),
  },

  // 5. Prototipação: Wireframe -> Mockup -> Protótipo (esp-02-5)
  {
    id: 'esp-prototyping-fidelity',
    itemIds: ['esp-02-5'],
    topicMatchKeywords: ['prototipacao', 'wireframe', 'mockup'],
    discipline: 'ESP',
    badge: 'Ilustração UI/UX',
    title: 'Evolução de Fidelidade: Wireframe → Mockup → Protótipo Interativo',
    subtitle:
      'Diferença visual exata entre estrutura esquelética, layout estético estático e fluxo clicável validado com usuários.',
    takeaway:
      'Wireframe = estrutura (baixa fidelidade); Mockup = estética estática (alta fidelidade visual); Protótipo = interativo/clicável. Protótipo descartável NÃO vira código de produção!',
    renderSvg: () => (
      <svg viewBox="0 0 800 410" className="w-full h-auto" role="img" aria-label="Comparativo Wireframe, Mockup e Protótipo">
        <defs>
          <marker id="arr-proto" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569" />
          </marker>
        </defs>
        <rect width="800" height="410" rx="16" fill="#F8FAFC" />

        {/* CARD 1: WIREFRAME */}
        <rect x="28" y="28" width="222" height="290" rx="14" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="2" strokeDasharray="6 4" />
        <rect x="44" y="42" width="96" height="22" rx="6" fill="#E2E8F0" />
        <text x="92" y="57" textAnchor="middle" fill="#334155" fontSize="11" fontWeight="800">BAIXA FIDELIDADE</text>
        <text x="44" y="84" fill="#0F172A" fontSize="15" fontWeight="800">1. Wireframe</text>
        <text x="44" y="100" fill="#64748B" fontSize="11">Esqueleto / Arquitetura</text>

        {/* Desenho de tela wireframe */}
        <rect x="44" y="114" width="190" height="142" rx="8" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="1.5" />
        <rect x="52" y="122" width="174" height="18" rx="3" fill="#CBD5E1" />
        <rect x="52" y="148" width="74" height="52" rx="3" fill="#E2E8F0" stroke="#94A3B8" />
        <line x1="52" y1="148" x2="126" y2="200" stroke="#94A3B8" strokeWidth="1" />
        <line x1="126" y1="148" x2="52" y2="200" stroke="#94A3B8" strokeWidth="1" />
        <rect x="136" y="150" width="88" height="8" rx="2" fill="#CBD5E1" />
        <rect x="136" y="164" width="76" height="8" rx="2" fill="#CBD5E1" />
        <rect x="136" y="178" width="60" height="8" rx="2" fill="#CBD5E1" />
        <rect x="52" y="212" width="174" height="34" rx="4" fill="#E2E8F0" stroke="#94A3B8" strokeDasharray="3 3" />
        <text x="139" y="233" textAnchor="middle" fill="#475569" fontSize="10" fontWeight="700">[ Botão Ação ]</text>

        <text x="44" y="276" fill="#334155" fontSize="11">• Sem cores nem tipografia final</text>
        <text x="44" y="294" fill="#334155" fontSize="11">• Estático • Barato e rápido</text>

        <line x1="254" y1="173" x2="282" y2="173" stroke="#475569" strokeWidth="2.5" markerEnd="url(#arr-proto)" />

        {/* CARD 2: MOCKUP */}
        <rect x="288" y="28" width="222" height="290" rx="14" fill="#FFFFFF" stroke="#3B82F6" strokeWidth="2" />
        <rect x="304" y="42" width="122" height="22" rx="6" fill="#DBEAFE" />
        <text x="365" y="57" textAnchor="middle" fill="#1E40AF" fontSize="11" fontWeight="800">ESTÉTICA ESTÁTICA</text>
        <text x="304" y="84" fill="#0F172A" fontSize="15" fontWeight="800">2. Mockup</text>
        <text x="304" y="100" fill="#64748B" fontSize="11">Visual Final • Sem cliques</text>

        {/* Desenho de tela mockup */}
        <rect x="304" y="114" width="190" height="142" rx="8" fill="#EFF6FF" stroke="#93C5FD" strokeWidth="1.5" />
        <rect x="304" y="114" width="190" height="26" rx="8" fill="#1D4ED8" />
        <text x="320" y="131" fill="#FFFFFF" fontSize="10" fontWeight="800">Portal UFMS</text>
        <rect x="314" y="148" width="70" height="52" rx="6" fill="#60A5FA" />
        <circle cx="349" cy="170" r="11" fill="#EFF6FF" />
        <path d="M 332 194 Q 349 180 366 194" fill="#EFF6FF" />
        <text x="394" y="164" fill="#1E3A8A" fontSize="11" fontWeight="800">Inscrição</text>
        <text x="394" y="179" fill="#3B82F6" fontSize="9.5">Cores &amp; fontes</text>
        <text x="394" y="192" fill="#3B82F6" fontSize="9.5">oficiais da marca</text>
        <rect x="314" y="212" width="170" height="32" rx="8" fill="#2563EB" />
        <text x="399" y="232" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="800">Confirmar</text>

        <text x="304" y="276" fill="#334155" fontSize="11">• Cores, ícones e identidade visual</text>
        <text x="304" y="294" fill="#334155" fontSize="11">• Imagem estática (não navegável)</text>

        <line x1="514" y1="173" x2="542" y2="173" stroke="#475569" strokeWidth="2.5" markerEnd="url(#arr-proto)" />

        {/* CARD 3: PROTÓTIPO */}
        <rect x="548" y="28" width="224" height="290" rx="14" fill="#FFFFFF" stroke="#059669" strokeWidth="2.5" />
        <rect x="564" y="42" width="138" height="22" rx="6" fill="#DCFCE7" />
        <text x="633" y="57" textAnchor="middle" fill="#065F46" fontSize="11" fontWeight="800">INTERATIVO / CLICÁVEL</text>
        <text x="564" y="84" fill="#0F172A" fontSize="15" fontWeight="800">3. Protótipo</text>
        <text x="564" y="100" fill="#64748B" fontSize="11">Simula fluxo real (IKIWISI)</text>

        {/* Desenho de tela protótipo com 2 telas conectadas */}
        <rect x="564" y="114" width="90" height="118" rx="8" fill="#ECFDF5" stroke="#10B981" strokeWidth="1.5" />
        <rect x="564" y="114" width="90" height="20" rx="8" fill="#059669" />
        <rect x="572" y="142" width="74" height="30" rx="4" fill="#A7F3D0" />
        <rect x="572" y="182" width="74" height="24" rx="6" fill="#059669" />
        <text x="609" y="198" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="800">Clique →</text>

        <rect x="668" y="138" width="88" height="118" rx="8" fill="#ECFDF5" stroke="#10B981" strokeWidth="1.5" />
        <rect x="668" y="138" width="88" height="20" rx="8" fill="#047857" />
        <circle cx="712" cy="190" r="16" fill="#10B981" />
        <path d="M 704 190 L 710 196 L 722 184" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
        <text x="712" y="224" textAnchor="middle" fill="#065F46" fontSize="9.5" fontWeight="800">Validado!</text>

        {/* Seta interativa entre telas */}
        <path d="M 646 194 C 658 194, 658 175, 666 175" fill="none" stroke="#D97706" strokeWidth="2.5" />
        <circle cx="646" cy="194" r="4" fill="#D97706" />

        <text x="564" y="276" fill="#334155" fontSize="11">• Simula navegação e usabilidade</text>
        <text x="564" y="294" fill="#334155" fontSize="11">• Tipos: Descartável vs. Evolutivo</text>

        {/* Rodapé Descartável vs Evolutivo */}
        <rect x="28" y="334" width="362" height="58" rx="12" fill="#FFFBEB" stroke="#F59E0B" strokeWidth="1.5" />
        <text x="44" y="356" fill="#92400E" fontSize="12" fontWeight="800">Protótipo Descartável (Throwaway)</text>
        <text x="44" y="376" fill="#78350F" fontSize="11">Foco em requisitos obscuros → depois é DESCARTADO.</text>

        <rect x="410" y="334" width="362" height="58" rx="12" fill="#ECFDF5" stroke="#10B981" strokeWidth="1.5" />
        <text x="426" y="356" fill="#065F46" fontSize="12" fontWeight="800">Protótipo Evolutivo</text>
        <text x="426" y="376" fill="#047857" fontSize="11">Construído com qualidade para evoluir até o sistema final.</text>
      </svg>
    ),
  },

  // 6. Diagrama de Casos de Uso UML (esp-02-6)
  {
    id: 'esp-uml-use-case',
    itemIds: ['esp-02-6'],
    topicMatchKeywords: ['casos de uso', 'use case'],
    discipline: 'ESP',
    badge: 'Diagrama UML 2.5',
    title: 'Diagrama de Casos de Uso UML: <<include>>, <<extend>> e Generalização',
    subtitle:
      'Atenção máxima à direção das setas tracejadas — uma das pegadinhas mais cobradas em provas de TI!',
    takeaway:
      '<<include>> (obrigatório): seta vai do CASO BASE para o INCLUÍDO. <<extend>> (opcional/condicional): seta vai da EXTENSÃO para o CASO BASE!',
    renderSvg: () => (
      <svg viewBox="0 0 800 440" className="w-full h-auto" role="img" aria-label="Diagrama de Casos de Uso UML com include e extend">
        <defs>
          <marker id="arr-uml-open" viewBox="0 0 12 12" refX="10" refY="6" markerWidth="9" markerHeight="9" orient="auto">
            <path d="M 1 1 L 10 6 L 1 11" fill="none" stroke="#1E293B" strokeWidth="1.8" />
          </marker>
          <marker id="arr-uml-inc" viewBox="0 0 12 12" refX="10" refY="6" markerWidth="9" markerHeight="9" orient="auto">
            <path d="M 1 1 L 10 6 L 1 11" fill="none" stroke="#2563EB" strokeWidth="2" />
          </marker>
          <marker id="arr-uml-ext" viewBox="0 0 12 12" refX="10" refY="6" markerWidth="9" markerHeight="9" orient="auto">
            <path d="M 1 1 L 10 6 L 1 11" fill="none" stroke="#D97706" strokeWidth="2" />
          </marker>
          <marker id="arr-uml-gen" viewBox="0 0 14 14" refX="12" refY="7" markerWidth="11" markerHeight="11" orient="auto">
            <polygon points="1,1 12,7 1,13" fill="#FFFFFF" stroke="#059669" strokeWidth="2" />
          </marker>
        </defs>
        <rect width="800" height="440" rx="16" fill="#F8FAFC" />

        {/* Fronteira do Sistema */}
        <rect x="175" y="28" width="465" height="330" rx="14" fill="#FFFFFF" stroke="#334155" strokeWidth="2.5" />
        <rect x="175" y="28" width="465" height="34" rx="12" fill="#1E293B" />
        <text x="407" y="50" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="800">
          «System Boundary» Portal Acadêmico UFMS
        </text>

        {/* Ator Principal (Esquerda): Estudante */}
        <g transform="translate(80, 145)">
          <circle cx="0" cy="-26" r="14" fill="#DBEAFE" stroke="#1E40AF" strokeWidth="2.5" />
          <line x1="0" y1="-12" x2="0" y2="24" stroke="#1E40AF" strokeWidth="2.5" />
          <line x1="-22" y1="2" x2="22" y2="2" stroke="#1E40AF" strokeWidth="2.5" />
          <line x1="0" y1="24" x2="-18" y2="52" stroke="#1E40AF" strokeWidth="2.5" />
          <line x1="0" y1="24" x2="18" y2="52" stroke="#1E40AF" strokeWidth="2.5" />
          <text x="0" y="72" textAnchor="middle" fill="#0F172A" fontSize="12" fontWeight="800">Discente</text>
          <text x="0" y="86" textAnchor="middle" fill="#64748B" fontSize="10">(Ator Primário)</text>
        </g>

        {/* Ator Especializado: Bolsista (Generalização) */}
        <g transform="translate(80, 305)">
          <circle cx="0" cy="-20" r="11" fill="#DCFCE7" stroke="#047857" strokeWidth="2.2" />
          <line x1="0" y1="-9" x2="0" y2="18" stroke="#047857" strokeWidth="2.2" />
          <line x1="-16" y1="2" x2="16" y2="2" stroke="#047857" strokeWidth="2.2" />
          <line x1="0" y1="18" x2="-14" y2="38" stroke="#047857" strokeWidth="2.2" />
          <line x1="0" y1="18" x2="14" y2="38" stroke="#047857" strokeWidth="2.2" />
          <text x="0" y="54" textAnchor="middle" fill="#065F46" fontSize="11.5" fontWeight="800">Bolsista</text>
        </g>
        {/* Seta Generalização (Bolsista -> Discente) */}
        <line x1="80" y1="270" x2="80" y2="238" stroke="#059669" strokeWidth="2.2" markerEnd="url(#arr-uml-gen)" />
        <text x="128" y="256" textAnchor="middle" fill="#047857" fontSize="10" fontWeight="700">herda</text>

        {/* Ator Secundário (Direita): PagTesouro / SIAFI */}
        <rect x="668" y="135" width="110" height="58" rx="10" fill="#F1F5F9" stroke="#475569" strokeWidth="2" />
        <text x="723" y="158" textAnchor="middle" fill="#475569" fontSize="10" fontWeight="700">«actor»</text>
        <text x="723" y="176" textAnchor="middle" fill="#0F172A" fontSize="12" fontWeight="800">Sistema Gov.br</text>
        <text x="723" y="208" textAnchor="middle" fill="#64748B" fontSize="10">(Ator Secundário)</text>

        {/* Caso de Uso Base */}
        <ellipse cx="305" cy="175" rx="95" ry="38" fill="#EFF6FF" stroke="#2563EB" strokeWidth="2.5" />
        <text x="305" y="171" textAnchor="middle" fill="#1E3A8A" fontSize="12.5" fontWeight="800">Solicitar Matrícula</text>
        <text x="305" y="188" textAnchor="middle" fill="#3B82F6" fontSize="10.5">(Caso de Uso Base)</text>

        {/* Caso de Uso Incluído */}
        <ellipse cx="535" cy="115" rx="85" ry="32" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="2" />
        <text x="535" y="112" textAnchor="middle" fill="#1E3A8A" fontSize="12" fontWeight="800">Autenticar Usuário</text>
        <text x="535" y="127" textAnchor="middle" fill="#1D4ED8" fontSize="10">(Sempre obrigatório)</text>

        {/* Caso de Uso Extensão */}
        <ellipse cx="535" cy="262" rx="88" ry="34" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
        <text x="535" y="259" textAnchor="middle" fill="#78350F" fontSize="11.5" fontWeight="800">Solicitar Quebra</text>
        <text x="535" y="274" textAnchor="middle" fill="#92400E" fontSize="10.5">de Pré-Requisito (opcional)</text>

        {/* Associação Ator -> Base */}
        <line x1="106" y1="158" x2="208" y2="173" stroke="#1E293B" strokeWidth="2" />
        {/* Associação Incluído -> Ator Secundário */}
        <line x1="620" y1="125" x2="668" y2="155" stroke="#475569" strokeWidth="2" />

        {/* Seta <<include>> : BASE ---> INCLUÍDO */}
        <line
          x1="382"
          y1="152"
          x2="454"
          y2="128"
          stroke="#2563EB"
          strokeWidth="2.5"
          strokeDasharray="6 4"
          markerEnd="url(#arr-uml-inc)"
        />
        <rect x="372" y="108" width="84" height="20" rx="6" fill="#DBEAFE" />
        <text x="414" y="122" textAnchor="middle" fill="#1D4ED8" fontSize="11" fontWeight="800">«include»</text>

        {/* Seta <<extend>> : EXTENSÃO ---> BASE (DIREÇÃO OPOSTA!) */}
        <line
          x1="462"
          y1="242"
          x2="375"
          y2="205"
          stroke="#D97706"
          strokeWidth="2.5"
          strokeDasharray="6 4"
          markerEnd="url(#arr-uml-ext)"
        />
        <rect x="382" y="232" width="82" height="20" rx="6" fill="#FEF3C7" />
        <text x="423" y="246" textAnchor="middle" fill="#B45309" fontSize="11" fontWeight="800">«extend»</text>

        {/* Legenda de memorização rápida */}
        <rect x="28" y="374" width="744" height="50" rx="12" fill="#0F172A" />
        <text x="50" y="395" fill="#93C5FD" fontSize="11.5" fontWeight="800">«include» (Base → Incluído):</text>
        <text x="218" y="395" fill="#E2E8F0" fontSize="11">Obrigatório, executa SEMPRE.</text>
        <text x="415" y="395" fill="#FCD34D" fontSize="11.5" fontWeight="800">«extend» (Extensão → Base):</text>
        <text x="588" y="395" fill="#E2E8F0" fontSize="11">Opcional / condicional.</text>
        <text x="50" y="414" fill="#6EE7B7" fontSize="11" fontWeight="700">
          Generalização (triângulo vazado): herança entre atores ou entre casos de uso (filho → pai).
        </text>
      </svg>
    ),
  },

  // 7. Teste Funcional (Caixa-Preta: PE e AVL 2/3 valores) vs Caixa-Branca (esp-03-1)
  {
    id: 'esp-blackbox-pe-avl',
    itemIds: ['esp-03-1'],
    topicMatchKeywords: ['teste de software', 'funcional', 'unidade', 'caixa-preta'],
    discipline: 'ESP',
    badge: 'Diagrama Técnico',
    title: 'Caixa-Preta × Caixa-Branca e Régua Visual de PE + AVL (2 e 3 Valores)',
    subtitle:
      'Exemplo prático de campo numérico válido de 1 a 10: como particionar classes e escolher exatamente os valores de fronteira.',
    takeaway:
      'Na AVL de 2 valores (ISTQB padrão), testa-se {min−1, min, max, max+1} = 4 casos. Na AVL de 3 valores, acrescenta-se {min+1, max−1} = 6 casos.',
    renderSvg: () => (
      <svg viewBox="0 0 800 420" className="w-full h-auto" role="img" aria-label="Caixa-Preta, Caixa-Branca, PE e AVL">
        <rect width="800" height="420" rx="16" fill="#F8FAFC" />

        {/* Topo: Caixa Preta vs Caixa Branca */}
        <rect x="32" y="24" width="356" height="122" rx="14" fill="#0F172A" />
        <text x="52" y="50" fill="#38BDF8" fontSize="13.5" fontWeight="800">CAIXA-PRETA (Funcional)</text>
        <text x="52" y="72" fill="#E2E8F0" fontSize="11.5">• Ignora o código interno — foca em Entradas → Saídas</text>
        <text x="52" y="92" fill="#E2E8F0" fontSize="11.5">• Técnicas: PE, AVL, Tabela de Decisão, Transição de Estados</text>
        <text x="52" y="114" fill="#94A3B8" fontSize="11">Derivada diretamente dos requisitos (SRS / Histórias)</text>

        <rect x="412" y="24" width="356" height="122" rx="14" fill="#FFFFFF" stroke="#2563EB" strokeWidth="2.5" />
        <text x="432" y="50" fill="#1D4ED8" fontSize="13.5" fontWeight="800">CAIXA-BRANCA (Estrutural)</text>
        <text x="432" y="72" fill="#1E293B" fontSize="11.5">• Inspeciona código, desvios e caminhos internos</text>
        <text x="432" y="92" fill="#1E293B" fontSize="11.5">• Cobertura: Instrução ⊂ Decisão (Ramo) ⊂ MC/DC</text>
        <text x="432" y="114" fill="#475569" fontSize="11">Complexidade Ciclomática de McCabe: V(G) = E − N + 2 = D + 1</text>

        {/* Régua PE + AVL */}
        <text x="32" y="178" fill="#0F172A" fontSize="14" fontWeight="800">
          Particionamento de Equivalência (PE) &amp; Análise de Valor Limite (AVL) — Regra: 1 ≤ x ≤ 10
        </text>

        {/* 3 Faixas de classes */}
        <rect x="40" y="200" width="190" height="58" rx="10" fill="#FFE4E6" stroke="#E11D48" strokeWidth="2" />
        <text x="135" y="224" textAnchor="middle" fill="#9F1239" fontSize="12" fontWeight="800">Classe Inválida Inferior</text>
        <text x="135" y="244" textAnchor="middle" fill="#BE123C" fontSize="11">x ≤ 0 (ex.: 0, −5)</text>

        <rect x="245" y="200" width="310" height="58" rx="10" fill="#DCFCE7" stroke="#059669" strokeWidth="2.5" />
        <text x="400" y="224" textAnchor="middle" fill="#064E3B" fontSize="12.5" fontWeight="800">Classe Válida (1 a 10)</text>
        <text x="400" y="244" textAnchor="middle" fill="#047857" fontSize="11">PE: basta 1 representante (ex.: 5)</text>

        <rect x="570" y="200" width="190" height="58" rx="10" fill="#FFE4E6" stroke="#E11D48" strokeWidth="2" />
        <text x="665" y="224" textAnchor="middle" fill="#9F1239" fontSize="12" fontWeight="800">Classe Inválida Superior</text>
        <text x="665" y="244" textAnchor="middle" fill="#BE123C" fontSize="11">x ≥ 11 (ex.: 11, 20)</text>

        {/* Linha numérica com pontos de fronteira */}
        <line x1="60" y1="305" x2="740" y2="305" stroke="#334155" strokeWidth="3" />
        {[
          { x: 205, val: '0', tag: 'min−1', color: '#E11D48', type: 'AVL 2v' },
          { x: 265, val: '1', tag: 'min', color: '#059669', type: 'AVL 2v' },
          { x: 325, val: '2', tag: 'min+1', color: '#2563EB', type: 'AVL 3v' },
          { x: 475, val: '9', tag: 'max−1', color: '#2563EB', type: 'AVL 3v' },
          { x: 535, val: '10', tag: 'max', color: '#059669', type: 'AVL 2v' },
          { x: 595, val: '11', tag: 'max+1', color: '#E11D48', type: 'AVL 2v' },
        ].map((p) => (
          <g key={p.val}>
            <circle cx={p.x} cy="305" r="14" fill={p.color} stroke="#FFFFFF" strokeWidth="2.5" />
            <text x={p.x} y="310" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="800">{p.val}</text>
            <text x={p.x} y="284" textAnchor="middle" fill="#334155" fontSize="10.5" fontWeight="700">{p.tag}</text>
            <text x={p.x} y="336" textAnchor="middle" fill={p.color} fontSize="10" fontWeight="800">{p.type}</text>
          </g>
        ))}

        {/* Caixa resumo */}
        <rect x="40" y="354" width="720" height="46" rx="10" fill="#EFF6FF" stroke="#BFDBFE" strokeWidth="1.5" />
        <text x="400" y="374" textAnchor="middle" fill="#1E3A8A" fontSize="11.5" fontWeight="800">
          Resumo de Casos de Teste: PE = 3 casos (0, 5, 11) • AVL 2 valores = 4 casos (0, 1, 10, 11) • AVL 3 valores = 6 casos (0, 1, 2, 9, 10, 11)
        </text>
        <text x="400" y="391" textAnchor="middle" fill="#3B82F6" fontSize="10.5">
          Defeitos de lógica (&lt; em vez de ≤) concentram-se exatamente nas fronteiras!
        </text>
      </svg>
    ),
  },

  // 8. Pirâmide de Testes & Modelo V (esp-03-2, esp-03-4, esp-03-5)
  {
    id: 'esp-test-pyramid-vmodel',
    itemIds: ['esp-03-2', 'esp-03-4', 'esp-03-5'],
    topicMatchKeywords: ['estrategias de testes', 'planejamento de testes', 'execucao de testes', 'piramide'],
    discipline: 'ESP',
    badge: 'Pirâmide & Modelo V',
    title: 'Pirâmide de Testes (Mike Cohn) e Modelo V (Correspondência Fase ↔ Teste)',
    subtitle:
      'Equilíbrio entre velocidade/custo na base da pirâmide e rastreamento de cada nível de teste no Modelo V.',
    takeaway:
      'Evite o antipadrão "Casquinha de Sorvete" (muitos testes E2E lentos e poucos unitários). No Modelo V, o planejamento dos testes ocorre já nas fases iniciais!',
    renderSvg: () => (
      <svg viewBox="0 0 800 420" className="w-full h-auto" role="img" aria-label="Pirâmide de Testes e Modelo V">
        <rect width="800" height="420" rx="16" fill="#F8FAFC" />

        {/* ESQUERDA: PIRÂMIDE DE TESTES */}
        <text x="200" y="34" textAnchor="middle" fill="#0F172A" fontSize="14" fontWeight="800">
          1. Pirâmide de Testes (Mike Cohn)
        </text>

        {/* Topo: UI / E2E */}
        <polygon points="200,66 258,150 142,150" fill="#FB7185" stroke="#BE123C" strokeWidth="2" />
        <text x="200" y="122" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="800">E2E / UI</text>
        <text x="200" y="138" textAnchor="middle" fill="#FFE4E6" fontSize="10">Poucos • Lentos</text>

        {/* Meio: Integração / Serviço */}
        <polygon points="142,156 258,156 312,244 88,244" fill="#F59E0B" stroke="#B45309" strokeWidth="2" />
        <text x="200" y="198" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="800">Integração / API</text>
        <text x="200" y="218" textAnchor="middle" fill="#FEF3C7" fontSize="10.5">Contratos, BD e Serviços</text>

        {/* Base: Unitários */}
        <polygon points="88,250 312,250 368,342 32,342" fill="#10B981" stroke="#047857" strokeWidth="2" />
        <text x="200" y="294" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="800">Testes de Unidade (Base Larga)</text>
        <text x="200" y="316" textAnchor="middle" fill="#D1FAE5" fontSize="11">Muitos • Rápidos (ms) • Isolados • Baratos</text>

        <text x="200" y="368" textAnchor="middle" fill="#475569" fontSize="11" fontWeight="700">
          ↑ Mais lentos, frágeis e caros | ↓ Mais rápidos e baratos
        </text>

        {/* Divisor vertical */}
        <line x1="402" y1="24" x2="402" y2="396" stroke="#CBD5E1" strokeDasharray="5 5" />

        {/* DIREITA: MODELO V */}
        <text x="600" y="34" textAnchor="middle" fill="#0F172A" fontSize="14" fontWeight="800">
          2. Modelo V (Verificação ↔ Validação)
        </text>

        {/* Linhas tracejadas horizontais ligando os níveis */}
        {[92, 162, 232].map((y) => (
          <line key={y} x1="505" y1={y} x2="680" y2={y} stroke="#94A3B8" strokeWidth="1.8" strokeDasharray="4 4" />
        ))}

        {/* Braço Esquerdo (Especificação) */}
        <rect x="424" y="70" width="125" height="44" rx="10" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2" />
        <text x="486" y="96" textAnchor="middle" fill="#1E3A8A" fontSize="11.5" fontWeight="800">Requisitos</text>

        <rect x="448" y="140" width="125" height="44" rx="10" fill="#E0E7FF" stroke="#4F46E5" strokeWidth="2" />
        <text x="510" y="166" textAnchor="middle" fill="#312E81" fontSize="11.5" fontWeight="800">Arquitetura</text>

        <rect x="472" y="210" width="125" height="44" rx="10" fill="#EDE9FE" stroke="#7C3AED" strokeWidth="2" />
        <text x="534" y="236" textAnchor="middle" fill="#4C1D95" fontSize="11.5" fontWeight="800">Design Detalhado</text>

        {/* Base do V: Código */}
        <rect x="536" y="286" width="132" height="44" rx="10" fill="#0F172A" />
        <text x="602" y="313" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="800">Codificação</text>

        {/* Braço Direito (Níveis de Teste) */}
        <rect x="652" y="70" width="126" height="44" rx="10" fill="#DCFCE7" stroke="#059669" strokeWidth="2" />
        <text x="715" y="90" textAnchor="middle" fill="#064E3B" fontSize="11" fontWeight="800">Teste de Aceite</text>
        <text x="715" y="105" textAnchor="middle" fill="#047857" fontSize="10">(UAT / Negócio)</text>

        <rect x="628" y="140" width="126" height="44" rx="10" fill="#ECFDF5" stroke="#10B981" strokeWidth="2" />
        <text x="691" y="160" textAnchor="middle" fill="#064E3B" fontSize="11" fontWeight="800">Teste de Sistema</text>
        <text x="691" y="175" textAnchor="middle" fill="#047857" fontSize="10">(RF + RNF)</text>

        <rect x="606" y="210" width="136" height="44" rx="10" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
        <text x="674" y="230" textAnchor="middle" fill="#78350F" fontSize="11" fontWeight="800">Integração &amp; Unidade</text>
        <text x="674" y="245" textAnchor="middle" fill="#92400E" fontSize="10">(Módulos / Funções)</text>

        {/* Conectores em V */}
        <line x1="486" y1="114" x2="500" y2="140" stroke="#334155" strokeWidth="2" />
        <line x1="510" y1="184" x2="524" y2="210" stroke="#334155" strokeWidth="2" />
        <line x1="546" y1="254" x2="574" y2="286" stroke="#334155" strokeWidth="2" />
        <line x1="630" y1="286" x2="656" y2="254" stroke="#334155" strokeWidth="2" />
        <line x1="680" y1="210" x2="692" y2="184" stroke="#334155" strokeWidth="2" />
        <line x1="702" y1="140" x2="714" y2="114" stroke="#334155" strokeWidth="2" />

        <text x="602" y="368" textAnchor="middle" fill="#475569" fontSize="11" fontWeight="700">
          Cada fase da esquerda já projeta os testes da direita!
        </text>
      </svg>
    ),
  },

  // 9. Ambiente de Testes: Pipeline de Ambientes + Containers vs VM (esp-03-3)
  {
    id: 'esp-test-envs-docker-vm',
    itemIds: ['esp-03-3'],
    topicMatchKeywords: ['ambiente de testes', 'container', 'homologacao'],
    discipline: 'ESP',
    badge: 'Arquitetura',
    title: 'Pipeline de Ambientes (DEV → SIT → HML → PROD) e Containers × VMs',
    subtitle:
      'Isolamento progressivo de ambientes até a produção e diferença arquitetural entre Docker (kernel compartilhado) e Máquina Virtual.',
    takeaway:
      'Homologação (HML / UAT) espelha Produção para aceite formal do PO/negócio. Containers compartilham o kernel do SO host (leves e rápidos); VMs emulam um SO convidado completo.',
    renderSvg: () => (
      <svg viewBox="0 0 800 420" className="w-full h-auto" role="img" aria-label="Ambientes de Teste e Containers vs VM">
        <defs>
          <marker id="arr-env" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569" />
          </marker>
        </defs>
        <rect width="800" height="420" rx="16" fill="#F8FAFC" />

        <text x="36" y="34" fill="#0F172A" fontSize="14" fontWeight="800">
          1. Promoção de Artefatos pelos Ambientes
        </text>

        {[
          { x: 36, code: 'DEV', name: 'Desenvolvimento', who: 'Devs • Testes unitários', bg: '#EFF6FF', bd: '#3B82F6' },
          { x: 222, code: 'TEST / SIT', name: 'Testes / QA', who: 'QA • Integração e carga', bg: '#F5F3FF', bd: '#7C3AED' },
          { x: 408, code: 'HML / UAT', name: 'Homologação', who: 'PO / Cliente • Aceite', bg: '#FEF3C7', bd: '#D97706' },
          { x: 594, code: 'PROD', name: 'Produção', who: 'Usuários finais (dados reais)', bg: '#DCFCE7', bd: '#059669' },
        ].map((env, i) => (
          <g key={env.code}>
            <rect x={env.x} y="50" width="164" height="82" rx="12" fill={env.bg} stroke={env.bd} strokeWidth="2" />
            <text x={env.x + 82} y="75" textAnchor="middle" fill="#0F172A" fontSize="13" fontWeight="900">{env.code}</text>
            <text x={env.x + 82} y="95" textAnchor="middle" fill="#334155" fontSize="11.5" fontWeight="700">{env.name}</text>
            <text x={env.x + 82} y="116" textAnchor="middle" fill="#475569" fontSize="10">{env.who}</text>
            {i < 3 && (
              <line x1={env.x + 166} y1="91" x2={env.x + 183} y2="91" stroke="#475569" strokeWidth="2.5" markerEnd="url(#arr-env)" />
            )}
          </g>
        ))}

        {/* Containers vs VM */}
        <line x1="36" y1="154" x2="764" y2="154" stroke="#E2E8F0" strokeWidth="1.5" />
        <text x="36" y="180" fill="#0F172A" fontSize="14" fontWeight="800">
          2. Máquinas Virtuais (VM) × Containers (Docker / OCI)
        </text>

        {/* VM Stack */}
        <rect x="36" y="198" width="346" height="196" rx="14" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="2" />
        <text x="209" y="220" textAnchor="middle" fill="#334155" fontSize="13" fontWeight="800">Máquinas Virtuais (Mais pesadas)</text>
        <rect x="54" y="232" width="148" height="28" rx="6" fill="#DBEAFE" stroke="#2563EB" />
        <text x="128" y="250" textAnchor="middle" fill="#1E3A8A" fontSize="11" fontWeight="700">App A + Libs</text>
        <rect x="216" y="232" width="148" height="28" rx="6" fill="#EDE9FE" stroke="#7C3AED" />
        <text x="290" y="250" textAnchor="middle" fill="#4C1D95" fontSize="11" fontWeight="700">App B + Libs</text>

        <rect x="54" y="266" width="148" height="28" rx="6" fill="#FEE2E2" stroke="#EF4444" />
        <text x="128" y="284" textAnchor="middle" fill="#991B1B" fontSize="11" fontWeight="800">SO Convidado Completo</text>
        <rect x="216" y="266" width="148" height="28" rx="6" fill="#FEE2E2" stroke="#EF4444" />
        <text x="290" y="284" textAnchor="middle" fill="#991B1B" fontSize="11" fontWeight="800">SO Convidado Completo</text>

        <rect x="54" y="302" width="310" height="28" rx="6" fill="#F59E0B" />
        <text x="209" y="320" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="800">Hypervisor (VMware / KVM / Hyper-V)</text>

        <rect x="54" y="336" width="310" height="24" rx="6" fill="#334155" />
        <text x="209" y="352" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">SO Host + Hardware Físico</text>
        <text x="209" y="382" textAnchor="middle" fill="#64748B" fontSize="10.5">Boot em minutos • Maior consumo de RAM/disco</text>

        {/* Container Stack */}
        <rect x="418" y="198" width="346" height="196" rx="14" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2.5" />
        <text x="591" y="220" textAnchor="middle" fill="#0369A1" fontSize="13" fontWeight="800">Containers / Docker (Leves e Efêmeros)</text>
        <rect x="436" y="248" width="148" height="44" rx="6" fill="#DBEAFE" stroke="#2563EB" />
        <text x="510" y="268" textAnchor="middle" fill="#1E3A8A" fontSize="11.5" fontWeight="800">Container A</text>
        <text x="510" y="283" textAnchor="middle" fill="#1D4ED8" fontSize="10">App + Dependências</text>

        <rect x="598" y="248" width="148" height="44" rx="6" fill="#DCFCE7" stroke="#059669" />
        <text x="672" y="268" textAnchor="middle" fill="#064E3B" fontSize="11.5" fontWeight="800">Container B</text>
        <text x="672" y="283" textAnchor="middle" fill="#047857" fontSize="10">App + Dependências</text>

        <rect x="436" y="302" width="310" height="28" rx="6" fill="#0284C7" />
        <text x="591" y="320" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="800">Container Engine (Docker / containerd)</text>

        <rect x="436" y="336" width="310" height="24" rx="6" fill="#0F172A" />
        <text x="591" y="352" textAnchor="middle" fill="#38BDF8" fontSize="11" fontWeight="800">Kernel do SO Host COMPARTILHADO</text>
        <text x="591" y="382" textAnchor="middle" fill="#0369A1" fontSize="10.5">Boot em segundos • Ideal para pipelines CI/CD e IaC</text>
      </svg>
    ),
  },

  // 10. Pipeline CI/CD + DevSecOps (esp-03-6)
  {
    id: 'esp-cicd-devsecops',
    itemIds: ['esp-03-6'],
    topicMatchKeywords: ['integracao continua', 'ci/cd', 'devops'],
    discipline: 'ESP',
    badge: 'Pipeline DevSecOps',
    title: 'Pipeline CI/CD + DevSecOps (SAST, SCA, DAST | Delivery × Deployment)',
    subtitle:
      'Fluxo completo do commit à produção com gates de segurança automatizados e a diferença exata entre os dois "CD".',
    takeaway:
      'SAST = código estático (parado); SCA = bibliotecas/CVEs; DAST = app rodando. Continuous Delivery tem aprovação MANUAL para produção; Continuous Deployment vai AUTOMÁTICO!',
    renderSvg: () => (
      <svg viewBox="0 0 800 390" className="w-full h-auto" role="img" aria-label="Pipeline CI/CD e DevSecOps">
        <defs>
          <marker id="arr-ci" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155" />
          </marker>
        </defs>
        <rect width="800" height="390" rx="16" fill="#F8FAFC" />

        {/* Faixa CI */}
        <rect x="24" y="24" width="490" height="190" rx="14" fill="#EFF6FF" stroke="#3B82F6" strokeWidth="2" />
        <text x="42" y="48" fill="#1D4ED8" fontSize="13" fontWeight="900">
          INTEGRAÇÃO CONTÍNUA (CI) — Feedback Rápido a Cada Commit
        </text>

        {[
          { x: 40, t: 'Commit', s: 'Git Push', bg: '#FFFFFF', bd: '#2563EB' },
          { x: 158, t: 'Build + Unit', s: 'Compila e testa', bg: '#FFFFFF', bd: '#2563EB' },
          { x: 276, t: 'SAST + SCA', s: 'Código + CVEs', bg: '#FEF3C7', bd: '#D97706' },
          { x: 394, t: 'Artefato', s: 'Imagem Docker', bg: '#DCFCE7', bd: '#059669' },
        ].map((st, i) => (
          <g key={st.t}>
            <rect x={st.x} y="74" width="102" height="66" rx="10" fill={st.bg} stroke={st.bd} strokeWidth="2" />
            <text x={st.x + 51} y="102" textAnchor="middle" fill="#0F172A" fontSize="11.5" fontWeight="800">{st.t}</text>
            <text x={st.x + 51} y="120" textAnchor="middle" fill="#475569" fontSize="10">{st.s}</text>
            {i < 3 && (
              <line x1={st.x + 104} y1="107" x2={st.x + 116} y2="107" stroke="#334155" strokeWidth="2" markerEnd="url(#arr-ci)" />
            )}
          </g>
        ))}

        <rect x="40" y="156" width="456" height="42" rx="8" fill="#DBEAFE" />
        <text x="268" y="175" textAnchor="middle" fill="#1E3A8A" fontSize="11" fontWeight="700">
          SAST = Static (SonarQube no código parado) • SCA = Composition (dependências/CVEs)
        </text>
        <text x="268" y="191" textAnchor="middle" fill="#1D4ED8" fontSize="10.5">
          Quebrou o build? Prioridade zero do time é corrigir imediatamente!
        </text>

        {/* Seta CI -> Staging/CD */}
        <line x1="516" y1="107" x2="538" y2="107" stroke="#334155" strokeWidth="2.5" markerEnd="url(#arr-ci)" />

        {/* Faixa CD */}
        <rect x="542" y="24" width="234" height="190" rx="14" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="2" />
        <text x="659" y="48" textAnchor="middle" fill="#5B21B6" fontSize="13" fontWeight="900">
          ENTREGA / DEPLOY (CD)
        </text>

        <rect x="562" y="74" width="194" height="66" rx="10" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="2" />
        <text x="659" y="100" textAnchor="middle" fill="#4C1D95" fontSize="12" fontWeight="800">Homologação + DAST</text>
        <text x="659" y="118" textAnchor="middle" fill="#6D28D9" fontSize="10.5">Testes E2E + OWASP ZAP</text>
        <text x="659" y="131" textAnchor="middle" fill="#64748B" fontSize="9.5">(Aplicação em execução)</text>

        <rect x="562" y="156" width="194" height="42" rx="8" fill="#EDE9FE" />
        <text x="659" y="174" textAnchor="middle" fill="#4C1D95" fontSize="11" fontWeight="800">
          Pronto para Produção!
        </text>
        <text x="659" y="190" textAnchor="middle" fill="#6D28D9" fontSize="10">
          Blue-Green / Canary Deploy
        </text>

        {/* Comparativo Delivery vs Deployment */}
        <rect x="24" y="236" width="366" height="130" rx="14" fill="#FFFBEB" stroke="#D97706" strokeWidth="2" />
        <text x="44" y="264" fill="#92400E" fontSize="13.5" fontWeight="900">Continuous Delivery (Entrega Contínua)</text>
        <text x="44" y="288" fill="#78350F" fontSize="12">• Todo build aprovado fica SEMPRE implantável.</text>
        <text x="44" y="310" fill="#78350F" fontSize="12">• Deploy em produção depende de</text>
        <rect x="44" y="322" width="212" height="28" rx="8" fill="#F59E0B" />
        <text x="150" y="340" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="800">APROVAÇÃO MANUAL (Negócio)</text>

        <rect x="410" y="236" width="366" height="130" rx="14" fill="#ECFDF5" stroke="#059669" strokeWidth="2" />
        <text x="430" y="264" fill="#064E3B" fontSize="13.5" fontWeight="900">Continuous Deployment (Implantação Contínua)</text>
        <text x="430" y="288" fill="#047857" fontSize="12">• Vai um passo além do Delivery.</text>
        <text x="430" y="310" fill="#047857" fontSize="12">• Passou em todos os testes? Sobe para produção:</text>
        <rect x="430" y="322" width="234" height="28" rx="8" fill="#059669" />
        <text x="547" y="340" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="800">100% AUTOMÁTICO (Sem botão manual)</text>
      </svg>
    ),
  },

  // 11. Ciclo TDD (Red -> Green -> Refactor) + Refactoring (esp-03-7, esp-03-8)
  {
    id: 'esp-tdd-cycle',
    itemIds: ['esp-03-7', 'esp-03-8'],
    topicMatchKeywords: ['tdd', 'test-driven', 'refactoring', 'refatoracao'],
    discipline: 'ESP',
    badge: 'Ciclo Visual',
    title: 'Ciclo TDD (Red → Green → Refactor) e Regra de Ouro do Refactoring',
    subtitle:
      'Os 3 passos curtos e obrigatórios de Kent Beck + definição exata de Martin Fowler para refatoração.',
    takeaway:
      'No TDD, o teste nasce ANTES do código de produção. Na Refatoração (Refactor), melhora-se a estrutura INTERNA sem alterar o comportamento EXTERNO observável!',
    renderSvg: () => (
      <svg viewBox="0 0 800 390" className="w-full h-auto" role="img" aria-label="Ciclo TDD Red Green Refactor">
        <defs>
          <marker id="arr-tdd-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#059669" />
          </marker>
          <marker id="arr-tdd-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563EB" />
          </marker>
          <marker id="arr-tdd-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#DC2626" />
          </marker>
        </defs>
        <rect width="800" height="390" rx="16" fill="#F8FAFC" />

        {/* ESQUERDA: CICLO CIRCULAR TDD */}
        <circle cx="240" cy="198" r="112" fill="none" stroke="#E2E8F0" strokeWidth="18" />

        {/* Arcos direcionais */}
        <path d="M 290 96 A 112 112 0 0 1 344 236" fill="none" stroke="#059669" strokeWidth="4" markerEnd="url(#arr-tdd-g)" />
        <path d="M 310 290 A 112 112 0 0 1 144 264" fill="none" stroke="#2563EB" strokeWidth="4" markerEnd="url(#arr-tdd-b)" />
        <path d="M 134 166 A 112 112 0 0 1 200 94" fill="none" stroke="#DC2626" strokeWidth="4" markerEnd="url(#arr-tdd-r)" />

        {/* Centro */}
        <circle cx="240" cy="198" r="46" fill="#0F172A" />
        <text x="240" y="194" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="900">TDD</text>
        <text x="240" y="212" textAnchor="middle" fill="#94A3B8" fontSize="10">Baby Steps</text>

        {/* Nó 1: RED */}
        <rect x="160" y="34" width="160" height="62" rx="14" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2.5" />
        <text x="240" y="59" textAnchor="middle" fill="#991B1B" fontSize="13.5" fontWeight="900">1. RED (Falha)</text>
        <text x="240" y="79" textAnchor="middle" fill="#B91C1C" fontSize="10.5">Escreva um teste que FALHA</text>

        {/* Nó 2: GREEN */}
        <rect x="268" y="246" width="174" height="64" rx="14" fill="#DCFCE7" stroke="#059669" strokeWidth="2.5" />
        <text x="355" y="272" textAnchor="middle" fill="#064E3B" fontSize="13.5" fontWeight="900">2. GREEN (Passa)</text>
        <text x="355" y="292" textAnchor="middle" fill="#047857" fontSize="10.5">Código mínimo para passar</text>

        {/* Nó 3: REFACTOR */}
        <rect x="34" y="246" width="178" height="64" rx="14" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2.5" />
        <text x="123" y="272" textAnchor="middle" fill="#1E3A8A" fontSize="13.5" fontWeight="900">3. REFACTOR</text>
        <text x="123" y="292" textAnchor="middle" fill="#1D4ED8" fontSize="10.5">Limpa código (testes verdes!)</text>

        {/* DIREITA: REGRAS DE REFACTORING */}
        <rect x="468" y="36" width="302" height="316" rx="16" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
        <rect x="468" y="36" width="302" height="40" rx="14" fill="#1E293B" />
        <text x="619" y="61" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="800">
          Regra de Ouro da Refatoração
        </text>

        <rect x="488" y="94" width="262" height="68" rx="10" fill="#ECFDF5" stroke="#10B981" strokeWidth="1.5" />
        <text x="502" y="116" fill="#065F46" fontSize="12" fontWeight="800">✓ O QUE MUDA: Estrutura Interna</text>
        <text x="502" y="135" fill="#047857" fontSize="11">Legibilidade, eliminação de Code Smells,</text>
        <text x="502" y="150" fill="#047857" fontSize="11">extração de métodos e redução de acoplamento.</text>

        <rect x="488" y="176" width="262" height="68" rx="10" fill="#FFF1F2" stroke="#F43F5E" strokeWidth="1.5" />
        <text x="502" y="198" fill="#9F1239" fontSize="12" fontWeight="800">✗ O QUE NÃO MUDA: Comportamento</text>
        <text x="502" y="217" fill="#BE123C" fontSize="11">NÃO adiciona nova funcionalidade nem</text>
        <text x="502" y="232" fill="#BE123C" fontSize="11">altera saídas observáveis pelos testes!</text>

        <rect x="488" y="260" width="262" height="74" rx="10" fill="#EFF6FF" stroke="#3B82F6" strokeWidth="1.5" />
        <text x="502" y="282" fill="#1E3A8A" fontSize="12" fontWeight="800">Rede de Segurança (Testes Verdes)</text>
        <text x="502" y="301" fill="#1D4ED8" fontSize="11">Refatore em passos pequenos rodando os</text>
        <text x="502" y="317" fill="#1D4ED8" fontSize="11">testes automatizados após cada ajuste.</text>
      </svg>
    ),
  },
];
