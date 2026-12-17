import type { StudyVisualDiagram } from '../../types/studyVisuals';

export const ESP_BPM_MANAGEMENT_IN94_VISUALS: StudyVisualDiagram[] = [
  // 1. Notação Oficial BPMN 2.0 (esp-06-1) — SÍMBOLOS REAIS!
  {
    id: 'esp-bpmn-notation-guide',
    itemIds: ['esp-06-1'],
    topicMatchKeywords: ['bpmn', 'conceitos de bpmn', 'notacao'],
    discipline: 'ESP',
    badge: 'Notação Oficial BPMN 2.0',
    title: 'Guia Visual Completo dos Símbolos da Notação BPMN 2.0 (OMG)',
    subtitle:
      'Desenho fiel dos Eventos, Atividades, Gateways (XOR/AND/OR/Eventos) e Conectores mais cobrados em concursos.',
    takeaway:
      'Regra de ouro BPMN: Fluxo de Sequência (linha contínua) NUNCA cruza fronteiras de Pools diferentes — entre Pools distintos usa-se Fluxo de Mensagem (linha tracejada)!',
    renderSvg: () => (
      <svg viewBox="0 0 800 470" className="w-full h-auto" role="img" aria-label="Guia Visual de Símbolos BPMN 2.0">
        <defs>
          <marker id="bpmn-seq" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#0F172A" />
          </marker>
          <marker id="bpmn-msg" viewBox="0 0 12 12" refX="10" refY="6" markerWidth="8" markerHeight="8" orient="auto">
            <polygon points="1,1 10,6 1,11" fill="#FFFFFF" stroke="#2563EB" strokeWidth="1.8" />
          </marker>
        </defs>
        <rect width="800" height="470" rx="16" fill="#F8FAFC" />

        {/* BLOCO 1: EVENTOS */}
        <rect x="24" y="20" width="368" height="136" rx="12" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.8" />
        <text x="42" y="44" fill="#0F172A" fontSize="13" fontWeight="900">1. EVENTOS (Espessura da Borda)</text>

        {/* Evento Início */}
        <circle cx="88" cy="88" r="22" fill="#ECFDF5" stroke="#059669" strokeWidth="2" />
        <text x="88" y="128" textAnchor="middle" fill="#065F46" fontSize="11" fontWeight="800">Início</text>
        <text x="88" y="143" textAnchor="middle" fill="#64748B" fontSize="9.5">(Linha fina)</text>

        {/* Evento Intermediário */}
        <circle cx="204" cy="88" r="22" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
        <circle cx="204" cy="88" r="17" fill="none" stroke="#D97706" strokeWidth="1.8" />
        <circle cx="204" cy="88" r="9" fill="none" stroke="#B45309" strokeWidth="1.5" />
        <line x1="204" y1="88" x2="204" y2="82" stroke="#B45309" strokeWidth="1.5" />
        <line x1="204" y1="88" x2="209" y2="90" stroke="#B45309" strokeWidth="1.5" />
        <text x="204" y="128" textAnchor="middle" fill="#92400E" fontSize="11" fontWeight="800">Intermediário</text>
        <text x="204" y="143" textAnchor="middle" fill="#64748B" fontSize="9.5">(Linha dupla • Timer)</text>

        {/* Evento Fim */}
        <circle cx="324" cy="88" r="22" fill="#FFE4E6" stroke="#DC2626" strokeWidth="5" />
        <text x="324" y="128" textAnchor="middle" fill="#9F1239" fontSize="11" fontWeight="800">Fim</text>
        <text x="324" y="143" textAnchor="middle" fill="#64748B" fontSize="9.5">(Linha grossa)</text>

        {/* BLOCO 2: ATIVIDADES */}
        <rect x="408" y="20" width="368" height="136" rx="12" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.8" />
        <text x="426" y="44" fill="#0F172A" fontSize="13" fontWeight="900">2. ATIVIDADES (Retângulo Arredondado)</text>

        <rect x="432" y="64" width="142" height="58" rx="12" fill="#EFF6FF" stroke="#2563EB" strokeWidth="2.2" />
        <text x="503" y="97" textAnchor="middle" fill="#1E3A8A" fontSize="12" fontWeight="800">Tarefa (Task)</text>
        <text x="503" y="140" textAnchor="middle" fill="#64748B" fontSize="9.5">Trabalho atômico</text>

        <rect x="602" y="64" width="150" height="58" rx="12" fill="#EDE9FE" stroke="#7C3AED" strokeWidth="2.2" />
        <text x="677" y="90" textAnchor="middle" fill="#4C1D95" fontSize="12" fontWeight="800">Subprocesso</text>
        <rect x="669" y="102" width="16" height="15" rx="2" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="1.5" />
        <text x="677" y="114" textAnchor="middle" fill="#7C3AED" fontSize="13" fontWeight="900">+</text>
        <text x="677" y="140" textAnchor="middle" fill="#64748B" fontSize="9.5">Marcador [+] colapsado</text>

        {/* BLOCO 3: GATEWAYS (LOSANGOS) */}
        <rect x="24" y="172" width="752" height="148" rx="12" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.8" />
        <text x="42" y="196" fill="#0F172A" fontSize="13" fontWeight="900">
          3. GATEWAYS (Losangos de Divergência / Convergência)
        </text>

        {[
          { x: 115, sym: '×', name: 'Exclusivo (XOR)', desc: 'Apenas 1 caminho', bg: '#FEF3C7', bd: '#D97706' },
          { x: 305, sym: '+', name: 'Paralelo (AND)', desc: 'TODOS simultâneos', bg: '#DCFCE7', bd: '#059669' },
          { x: 495, sym: 'O', name: 'Inclusivo (OR)', desc: '1 ou mais caminhos', bg: '#DBEAFE', bd: '#2563EB' },
          { x: 685, sym: '⬠', name: 'Baseado em Eventos', desc: 'Quem ocorrer 1º vence', bg: '#EDE9FE', bd: '#7C3AED' },
        ].map((g) => (
          <g key={g.name}>
            <polygon
              points={`${g.x},208 ${g.x + 28},236 ${g.x},264 ${g.x - 28},236`}
              fill={g.bg}
              stroke={g.bd}
              strokeWidth="2.5"
            />
            <text x={g.x} y="244" textAnchor="middle" fill="#0F172A" fontSize="22" fontWeight="900">
              {g.sym}
            </text>
            <text x={g.x} y="286" textAnchor="middle" fill="#0F172A" fontSize="11.5" fontWeight="800">{g.name}</text>
            <text x={g.x} y="303" textAnchor="middle" fill="#475569" fontSize="10.5">{g.desc}</text>
          </g>
        ))}

        {/* BLOCO 4: CONECTORES E ARTEFATOS */}
        <rect x="24" y="336" width="752" height="114" rx="12" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.8" />
        <text x="42" y="360" fill="#0F172A" fontSize="13" fontWeight="900">
          4. CONECTORES (Atenção às Regras de Pool!) &amp; ARTEFATOS
        </text>

        {/* Fluxo de Sequência */}
        <line x1="48" y1="392" x2="188" y2="392" stroke="#0F172A" strokeWidth="2.5" markerEnd="url(#bpmn-seq)" />
        <text x="118" y="414" textAnchor="middle" fill="#0F172A" fontSize="11.5" fontWeight="800">Fluxo de Sequência</text>
        <text x="118" y="431" textAnchor="middle" fill="#475569" fontSize="10">Dentro da mesma Pool</text>

        {/* Fluxo de Mensagem */}
        <circle cx="242" cy="392" r="4.5" fill="#FFFFFF" stroke="#2563EB" strokeWidth="2" />
        <line x1="247" y1="392" x2="396" y2="392" stroke="#2563EB" strokeWidth="2.2" strokeDasharray="7 4" markerEnd="url(#bpmn-msg)" />
        <text x="320" y="414" textAnchor="middle" fill="#1D4ED8" fontSize="11.5" fontWeight="800">Fluxo de Mensagem</text>
        <text x="320" y="431" textAnchor="middle" fill="#475569" fontSize="10">ENTRE Pools diferentes!</text>

        {/* Associação */}
        <line x1="448" y1="392" x2="578" y2="392" stroke="#64748B" strokeWidth="2" strokeDasharray="2 4" />
        <text x="513" y="414" textAnchor="middle" fill="#334155" fontSize="11.5" fontWeight="800">Associação</text>
        <text x="513" y="431" textAnchor="middle" fill="#475569" fontSize="10">Liga artefatos/anotações</text>

        {/* Objeto de Dados + Anotação */}
        <path d="M 632 372 L 658 372 L 668 382 L 668 412 L 632 412 Z" fill="#EFF6FF" stroke="#2563EB" strokeWidth="1.8" />
        <path d="M 658 372 L 658 382 L 668 382" fill="none" stroke="#2563EB" strokeWidth="1.5" />
        <text x="650" y="431" textAnchor="middle" fill="#1E3A8A" fontSize="10" fontWeight="700">Objeto de Dados</text>

        <path d="M 720 374 L 708 374 L 708 410 L 720 410" fill="none" stroke="#475569" strokeWidth="2" />
        <text x="738" y="396" fill="#334155" fontSize="10" fontWeight="700">Nota</text>
        <text x="730" y="431" textAnchor="middle" fill="#475569" fontSize="10" fontWeight="700">Anotação</text>
      </svg>
    ),
  },

  // 2. Exemplo de Diagrama BPMN com Pools & Lanes + Ciclo AS-IS -> TO-BE (esp-06-2, esp-06-4)
  {
    id: 'esp-bpmn-pools-lanes-cycle',
    itemIds: ['esp-06-2', 'esp-06-4'],
    topicMatchKeywords: ['modelagem de processos', 'desenho de processos', 'as-is', 'to-be'],
    discipline: 'ESP',
    badge: 'Diagrama BPMN Real',
    title: 'Exemplo Prático BPMN com Pools & Lanes e Ciclo de Transformação AS-IS → TO-BE',
    subtitle:
      'Visualização prática de Pool (participante/organização), Lanes (papéis internos) e troca de mensagens entre Pools.',
    takeaway:
      'Pool representa um participante/processo autônomo; Lane subdivide a Pool por papel/setor. Fluxo de sequência cruza Lanes livremente, mas NUNCA cruza Pools!',
    renderSvg: () => (
      <svg viewBox="0 0 800 420" className="w-full h-auto" role="img" aria-label="Diagrama BPMN com Pools e Lanes">
        <defs>
          <marker id="pool-seq" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#0F172A" />
          </marker>
          <marker id="pool-msg" viewBox="0 0 12 12" refX="10" refY="6" markerWidth="8" markerHeight="8" orient="auto">
            <polygon points="1,1 10,6 1,11" fill="#FFFFFF" stroke="#2563EB" strokeWidth="1.8" />
          </marker>
        </defs>
        <rect width="800" height="420" rx="16" fill="#F8FAFC" />

        {/* POOL 1: Solicitante (Caixa Preta) */}
        <rect x="28" y="24" width="744" height="58" rx="10" fill="#EFF6FF" stroke="#2563EB" strokeWidth="2.2" />
        <rect x="28" y="24" width="44" height="58" rx="8" fill="#1D4ED8" />
        <text x="50" y="57" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="800" transform="rotate(-90 50 53)">
          POOL 1
        </text>
        <text x="420" y="58" textAnchor="middle" fill="#1E3A8A" fontSize="13.5" fontWeight="800">
          Área Requisitante / Servidor UFMS (Pool Caixa-Preta)
        </text>

        {/* POOL 2: AGETIC com 2 Lanes */}
        <rect x="28" y="114" width="744" height="196" rx="10" fill="#FFFFFF" stroke="#334155" strokeWidth="2.2" />
        <rect x="28" y="114" width="44" height="196" rx="8" fill="#0F172A" />
        <text x="50" y="216" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="800" transform="rotate(-90 50 212)">
          POOL 2 — AGETIC
        </text>

        {/* Divisória de Lanes */}
        <line x1="72" y1="212" x2="772" y2="212" stroke="#94A3B8" strokeWidth="1.8" />
        <rect x="72" y="114" width="36" height="98" fill="#F1F5F9" stroke="#CBD5E1" />
        <text x="90" y="166" textAnchor="middle" fill="#334155" fontSize="10" fontWeight="800" transform="rotate(-90 90 163)">
          Triagem
        </text>
        <rect x="72" y="212" width="36" height="98" fill="#F8FAFC" stroke="#CBD5E1" />
        <text x="90" y="264" textAnchor="middle" fill="#334155" fontSize="10" fontWeight="800" transform="rotate(-90 90 261)">
          Analista TI
        </text>

        {/* Evento Início Mensagem */}
        <circle cx="150" cy="162" r="18" fill="#ECFDF5" stroke="#059669" strokeWidth="2" />
        <rect x="141" y="156" width="18" height="12" fill="none" stroke="#059669" strokeWidth="1.5" />
        <polyline points="141,156 150,163 159,156" fill="none" stroke="#059669" strokeWidth="1.5" />

        {/* Fluxo de Mensagem Pool 1 -> Pool 2 */}
        <line x1="150" y1="84" x2="150" y2="140" stroke="#2563EB" strokeWidth="2.2" strokeDasharray="5 4" markerEnd="url(#pool-msg)" />
        <text x="210" y="103" fill="#1D4ED8" fontSize="10.5" fontWeight="800">Fluxo de Mensagem</text>

        {/* Tarefa 1 (Lane Triagem) */}
        <line x1="168" y1="162" x2="212" y2="162" stroke="#0F172A" strokeWidth="2" markerEnd="url(#pool-seq)" />
        <rect x="216" y="138" width="128" height="48" rx="10" fill="#EFF6FF" stroke="#2563EB" strokeWidth="2" />
        <text x="280" y="166" textAnchor="middle" fill="#1E3A8A" fontSize="11.5" fontWeight="800">Classificar Chamado</text>

        {/* Gateway XOR */}
        <line x1="344" y1="162" x2="384" y2="162" stroke="#0F172A" strokeWidth="2" markerEnd="url(#pool-seq)" />
        <polygon points="412,138 436,162 412,186 388,162" fill="#FEF3C7" stroke="#D97706" strokeWidth="2.2" />
        <text x="412" y="168" textAnchor="middle" fill="#92400E" fontSize="18" fontWeight="900">×</text>

        {/* Caminho Simples (na Lane 1) */}
        <line x1="436" y1="162" x2="500" y2="162" stroke="#0F172A" strokeWidth="2" markerEnd="url(#pool-seq)" />
        <text x="468" y="152" textAnchor="middle" fill="#059669" fontSize="10" fontWeight="800">Nível 1</text>
        <rect x="504" y="138" width="136" height="48" rx="10" fill="#DCFCE7" stroke="#059669" strokeWidth="2" />
        <text x="572" y="166" textAnchor="middle" fill="#065F46" fontSize="11.5" fontWeight="800">Resolver Direto</text>

        {/* Caminho Complexo (cruza Lane -> Lane 2 com Fluxo de Sequência!) */}
        <polyline points="412,186 412,262 500,262" fill="none" stroke="#0F172A" strokeWidth="2" markerEnd="url(#pool-seq)" />
        <text x="454" y="252" textAnchor="middle" fill="#7C3AED" fontSize="10" fontWeight="800">Nível 2</text>
        <rect x="504" y="238" width="136" height="48" rx="10" fill="#EDE9FE" stroke="#7C3AED" strokeWidth="2" />
        <text x="572" y="266" textAnchor="middle" fill="#4C1D95" fontSize="11.5" fontWeight="800">Atuar no Sistema</text>

        {/* Convergência para Fim */}
        <line x1="640" y1="162" x2="696" y2="162" stroke="#0F172A" strokeWidth="2" markerEnd="url(#pool-seq)" />
        <polyline points="640,262 716,262 716,184" fill="none" stroke="#0F172A" strokeWidth="2" markerEnd="url(#pool-seq)" />
        <circle cx="716" cy="162" r="17" fill="#FFE4E6" stroke="#DC2626" strokeWidth="4.5" />

        {/* Fluxo de Mensagem de retorno Pool 2 -> Pool 1 */}
        <line x1="572" y1="138" x2="572" y2="85" stroke="#2563EB" strokeWidth="2.2" strokeDasharray="5 4" markerEnd="url(#pool-msg)" />
        <text x="645" y="103" fill="#1D4ED8" fontSize="10.5" fontWeight="800">Notificação de Solução</text>

        {/* Rodapé Ciclo BPM CBOK */}
        <rect x="28" y="330" width="744" height="70" rx="12" fill="#0F172A" />
        <text x="400" y="354" textAnchor="middle" fill="#93C5FD" fontSize="12" fontWeight="800">
          Ciclo de Vida BPM (ABPMP CBOK):
        </text>
        <text x="400" y="378" textAnchor="middle" fill="#F8FAFC" fontSize="12" fontWeight="700">
          1. Planejamento  →  2. Análise (AS-IS)  →  3. Desenho (TO-BE)  →  4. Implementação  →  5. Monitoramento  →  6. Refinamento
        </text>
      </svg>
    ),
  },

  // 3. Análise de Processos: Ishikawa (Espinha de Peixe 6M) + Pareto 80/20 (esp-06-3)
  {
    id: 'esp-ishikawa-pareto',
    itemIds: ['esp-06-3'],
    topicMatchKeywords: ['analise de processos', 'ishikawa', 'pareto'],
    discipline: 'ESP',
    badge: 'Ferramentas da Qualidade',
    title: 'Diagrama de Ishikawa (Espinha de Peixe 6M) e Diagrama de Pareto (80/20)',
    subtitle:
      'Como investigar causas-raiz agrupadas nos 6M e priorizar os 20% de causas vitais que geram 80% dos problemas.',
    takeaway:
      'Ishikawa organiza CAUSAS-RAIZ (6M: Método, Mão de obra, Máquina, Material, Medição, Meio ambiente). Pareto combina barras decrescentes + linha de % acumulado (Regra 80/20)!',
    renderSvg: () => (
      <svg viewBox="0 0 800 410" className="w-full h-auto" role="img" aria-label="Diagrama de Ishikawa 6M e Pareto 80/20">
        <rect width="800" height="410" rx="16" fill="#F8FAFC" />

        {/* ESQUERDA: ISHIKAWA 6M */}
        <text x="230" y="32" textAnchor="middle" fill="#0F172A" fontSize="13.5" fontWeight="800">
          1. Diagrama de Ishikawa (Causa e Efeito — 6M)
        </text>

        {/* Espinha central */}
        <line x1="34" y1="205" x2="340" y2="205" stroke="#0F172A" strokeWidth="3.5" />
        <polygon points="340,198 354,205 340,212" fill="#0F172A" />

        {/* Cabeça do peixe (Efeito / Problema) */}
        <rect x="356" y="168" width="104" height="74" rx="14" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2.5" />
        <text x="408" y="198" textAnchor="middle" fill="#991B1B" fontSize="11.5" fontWeight="900">EFEITO</text>
        <text x="408" y="216" textAnchor="middle" fill="#B91C1C" fontSize="10.5">(Atraso na</text>
        <text x="408" y="230" textAnchor="middle" fill="#B91C1C" fontSize="10.5">Entrega)</text>

        {/* Espinhas superiores */}
        {[
          { x1: 72, x2: 120, label: 'Método', bg: '#DBEAFE', bd: '#2563EB' },
          { x1: 168, x2: 216, label: 'Mão de Obra', bg: '#EDE9FE', bd: '#7C3AED' },
          { x1: 264, x2: 312, label: 'Máquina', bg: '#ECFEFF', bd: '#0891B2' },
        ].map((b) => (
          <g key={b.label}>
            <line x1={b.x1} y1="96" x2={b.x2} y2="205" stroke={b.bd} strokeWidth="2.5" />
            <rect x={b.x1 - 40} y="66" width="84" height="28" rx="8" fill={b.bg} stroke={b.bd} strokeWidth="1.8" />
            <text x={b.x1 + 2} y="84" textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="800">{b.label}</text>
          </g>
        ))}

        {/* Espinhas inferiores */}
        {[
          { x1: 72, x2: 120, label: 'Material', bg: '#DCFCE7', bd: '#059669' },
          { x1: 168, x2: 216, label: 'Medição', bg: '#FEF3C7', bd: '#D97706' },
          { x1: 264, x2: 312, label: 'Meio Amb.', bg: '#FFE4E6', bd: '#E11D48' },
        ].map((b) => (
          <g key={b.label}>
            <line x1={b.x1} y1="314" x2={b.x2} y2="205" stroke={b.bd} strokeWidth="2.5" />
            <rect x={b.x1 - 40} y="316" width="84" height="28" rx="8" fill={b.bg} stroke={b.bd} strokeWidth="1.8" />
            <text x={b.x1 + 2} y="334" textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="800">{b.label}</text>
          </g>
        ))}

        {/* Divisor */}
        <line x1="478" y1="24" x2="478" y2="386" stroke="#CBD5E1" strokeDasharray="5 5" />

        {/* DIREITA: PARETO 80/20 */}
        <text x="636" y="32" textAnchor="middle" fill="#0F172A" fontSize="13.5" fontWeight="800">
          2. Gráfico de Pareto (Regra 80/20)
        </text>

        <line x1="510" y1="316" x2="762" y2="316" stroke="#334155" strokeWidth="2" />
        <line x1="510" y1="316" x2="510" y2="74" stroke="#334155" strokeWidth="2" />
        <line x1="762" y1="316" x2="762" y2="74" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="4 4" />

        {/* Linha horizontal 80% */}
        <line x1="510" y1="122" x2="762" y2="122" stroke="#DC2626" strokeWidth="1.5" strokeDasharray="6 4" />
        <text x="742" y="116" textAnchor="end" fill="#DC2626" fontSize="10.5" fontWeight="800">80%</text>

        {/* Barras decrescentes */}
        {[
          { x: 524, h: 170, lbl: 'C1', vital: true },
          { x: 572, h: 105, lbl: 'C2', vital: true },
          { x: 620, h: 48, lbl: 'C3', vital: false },
          { x: 668, h: 28, lbl: 'C4', vital: false },
          { x: 716, h: 16, lbl: 'C5', vital: false },
        ].map((bar) => (
          <g key={bar.lbl}>
            <rect
              x={bar.x}
              y={316 - bar.h}
              width="34"
              height={bar.h}
              rx="4"
              fill={bar.vital ? '#2563EB' : '#94A3B8'}
            />
            <text x={bar.x + 17} y="334" textAnchor="middle" fill="#334155" fontSize="11" fontWeight="700">
              {bar.lbl}
            </text>
          </g>
        ))}

        {/* Curva acumulada */}
        <polyline
          points="541,184 589,122 637,96 685,84 733,78"
          fill="none"
          stroke="#DC2626"
          strokeWidth="3"
        />
        {[
          [541, 184],
          [589, 122],
          [637, 96],
          [685, 84],
          [733, 78],
        ].map(([cx, cy], i) => (
          <circle key={i} cx={cx} cy={cy} r="4.5" fill="#DC2626" stroke="#FFFFFF" strokeWidth="1.5" />
        ))}

        <rect x="498" y="348" width="276" height="44" rx="10" fill="#EFF6FF" stroke="#3B82F6" />
        <text x="636" y="367" textAnchor="middle" fill="#1E3A8A" fontSize="11" fontWeight="800">
          Poucos Vitais (C1+C2) = 80% do impacto
        </text>
        <text x="636" y="383" textAnchor="middle" fill="#1D4ED8" fontSize="10">
          Priorize esforço onde o retorno é maior!
        </text>
      </svg>
    ),
  },

  // 4. Tecnologias de BPM: BPA -> BPMS -> iBPMS + BAM/BRMS/RPA (esp-06-5, esp-06-6, esp-06-7)
  {
    id: 'esp-bpm-tech-stack',
    itemIds: ['esp-06-5', 'esp-06-6', 'esp-06-7'],
    topicMatchKeywords: ['tecnologias de bpm', 'bpms', 'desempenho de processos', 'transformacao de processos'],
    discipline: 'ESP',
    badge: 'Arquitetura BPM',
    title: 'Ecossistema de Tecnologias BPM (BPA × BPMS × iBPMS + BAM, BRMS e RPA)',
    subtitle:
      'Evolução das plataformas de processos: da simples modelagem/análise até a orquestração inteligente em tempo real.',
    takeaway:
      'BPA apenas modela e analisa (não executa!). BPMS executa e orquestra processos ponta a ponta. iBPMS adiciona IA/ML, analytics em tempo real e CEP; BAM monitora SLAs ao vivo!',
    renderSvg: () => (
      <svg viewBox="0 0 800 390" className="w-full h-auto" role="img" aria-label="Arquitetura BPA, BPMS e iBPMS">
        <defs>
          <marker id="arr-bpmt" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563EB" />
          </marker>
        </defs>
        <rect width="800" height="390" rx="16" fill="#F8FAFC" />

        {/* 3 Níveis Evolutivos */}
        <rect x="28" y="32" width="220" height="196" rx="14" fill="#FFFFFF" stroke="#64748B" strokeWidth="2" />
        <rect x="28" y="32" width="220" height="38" rx="12" fill="#475569" />
        <text x="138" y="56" textAnchor="middle" fill="#FFFFFF" fontSize="13.5" fontWeight="900">1. BPA</text>
        <text x="138" y="92" textAnchor="middle" fill="#0F172A" fontSize="12" fontWeight="800">Modelagem &amp; Análise</text>
        <text x="44" y="118" fill="#334155" fontSize="11">• Desenho BPMN / EPC</text>
        <text x="44" y="138" fill="#334155" fontSize="11">• Repositório de processos</text>
        <text x="44" y="158" fill="#334155" fontSize="11">• Simulação what-if</text>
        <rect x="44" y="178" width="188" height="34" rx="8" fill="#FFE4E6" />
        <text x="138" y="199" textAnchor="middle" fill="#9F1239" fontSize="11" fontWeight="800">NÃO executa em produção</text>

        <line x1="250" y1="130" x2="282" y2="130" stroke="#2563EB" strokeWidth="3" markerEnd="url(#arr-bpmt)" />

        <rect x="288" y="32" width="224" height="196" rx="14" fill="#EFF6FF" stroke="#2563EB" strokeWidth="2.5" />
        <rect x="288" y="32" width="224" height="38" rx="12" fill="#2563EB" />
        <text x="400" y="56" textAnchor="middle" fill="#FFFFFF" fontSize="13.5" fontWeight="900">2. BPMS</text>
        <text x="400" y="92" textAnchor="middle" fill="#1E3A8A" fontSize="12" fontWeight="800">Execução &amp; Orquestração</text>
        <text x="304" y="118" fill="#1E293B" fontSize="11">• Motor de Workflow (BPMN)</text>
        <text x="304" y="138" fill="#1E293B" fontSize="11">• Formulários + Integração API/SOA</text>
        <text x="304" y="158" fill="#1E293B" fontSize="11">• Motor de regras (BRMS / DMN)</text>
        <rect x="304" y="178" width="192" height="34" rx="8" fill="#DBEAFE" />
        <text x="400" y="199" textAnchor="middle" fill="#1E40AF" fontSize="11" fontWeight="800">EXECUTA o processo real!</text>

        <line x1="514" y1="130" x2="546" y2="130" stroke="#2563EB" strokeWidth="3" markerEnd="url(#arr-bpmt)" />

        <rect x="552" y="32" width="220" height="196" rx="14" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="2.5" />
        <rect x="552" y="32" width="220" height="38" rx="12" fill="#7C3AED" />
        <text x="662" y="56" textAnchor="middle" fill="#FFFFFF" fontSize="13.5" fontWeight="900">3. iBPMS</text>
        <text x="662" y="92" textAnchor="middle" fill="#4C1D95" fontSize="12" fontWeight="800">Inteligência em Tempo Real</text>
        <text x="568" y="118" fill="#1E293B" fontSize="11">• Tudo do BPMS + IA / ML</text>
        <text x="568" y="138" fill="#1E293B" fontSize="11">• CEP (Eventos Complexos)</text>
        <text x="568" y="158" fill="#1E293B" fontSize="11">• Analytics preditivo ao vivo</text>
        <rect x="568" y="178" width="188" height="34" rx="8" fill="#EDE9FE" />
        <text x="662" y="199" textAnchor="middle" fill="#5B21B6" fontSize="11" fontWeight="800">Decisão adaptativa + BAM</text>

        {/* Tecnologias Complementares */}
        <text x="28" y="264" fill="#0F172A" fontSize="13" fontWeight="800">
          Componentes Complementares Frequentes em Provas:
        </text>
        {[
          { x: 28, t: 'BAM', d: 'Monitoramento em TEMPO REAL com alertas de SLA (≠ BI histórico)', bg: '#ECFDF5', bd: '#059669' },
          { x: 286, t: 'BRMS + DMN', d: 'Separa regras de negócio do código (mudança ágil sem recompilar)', bg: '#FEF3C7', bd: '#D97706' },
          { x: 544, t: 'RPA', d: 'Robôs de software para tarefas repetitivas em interfaces legadas', bg: '#E0F2FE', bd: '#0284C7' },
        ].map((c) => (
          <g key={c.t}>
            <rect x={c.x} y="278" width="228" height="86" rx="12" fill={c.bg} stroke={c.bd} strokeWidth="2" />
            <text x={c.x + 114} y="302" textAnchor="middle" fill="#0F172A" fontSize="13" fontWeight="900">{c.t}</text>
            <foreignObject x={c.x + 12} y="310" width="204" height="50">
              <div style={{ fontSize: '10.5px', lineHeight: 1.35, color: '#334155', textAlign: 'center', fontFamily: 'system-ui, sans-serif' }}>
                {c.d}
              </div>
            </foreignObject>
          </g>
        ))}
      </svg>
    ),
  },

  // 5. Escada MPS.BR (Níveis G -> A) com Destaque Nível F (esp-07-1)
  {
    id: 'esp-mpsbr-level-f',
    itemIds: ['esp-07-1'],
    topicMatchKeywords: ['mps.br', 'mr-mps-sw', 'nivel f'],
    discipline: 'ESP',
    badge: 'Escada de Maturidade',
    title: 'Escada dos 7 Níveis do MPS.BR (G → A) com Destaque no Nível F (MR-MPS-SW:2012)',
    subtitle:
      'Ordem CRESCENTE do G para o A (cumulativa!) — o Nível F soma 5 novos processos aos 2 do Nível G, totalizando 7 processos.',
    takeaway:
      'Pegadinha clássica: Nível G é o MAIS BAIXO e Nível A é o MAIS ALTO! Nível F = Nível G (GPR, GRE) + 5 novos (AQU, GCO, GQA, GPP, MED) + Atributos AP 1.1, AP 2.1 e AP 2.2 (G+F ≈ CMMI Nível 2)!',
    renderSvg: () => (
      <svg viewBox="0 0 800 430" className="w-full h-auto" role="img" aria-label="Escada de Maturidade MPS.BR com destaque no Nível F">
        <rect width="800" height="430" rx="16" fill="#F8FAFC" />

        <text x="32" y="32" fill="#0F172A" fontSize="14" fontWeight="800">
          Escada Cumulativa do MPS.BR (G = Inicial → A = Em Otimização)
        </text>

        {/* Degraus G -> A */}
        {[
          { lvl: 'G', x: 32, h: 66, name: 'Parcialmente\nGerenciado', bg: '#DBEAFE', bd: '#2563EB', hi: true },
          { lvl: 'F', x: 138, h: 112, name: 'Gerenciado\n(EDITAL!)', bg: '#2563EB', bd: '#1E3A8A', hi: true, dark: true },
          { lvl: 'E', x: 244, h: 152, name: 'Parcialmente\nDefinido', bg: '#EDE9FE', bd: '#7C3AED' },
          { lvl: 'D', x: 350, h: 192, name: 'Largamente\nDefinido', bg: '#E0E7FF', bd: '#4F46E5' },
          { lvl: 'C', x: 456, h: 232, name: 'Definido', bg: '#ECFEFF', bd: '#0891B2' },
          { lvl: 'B', x: 562, h: 272, name: 'Gerenciado\nQuantitat.', bg: '#ECFDF5', bd: '#059669' },
          { lvl: 'A', x: 668, h: 312, name: 'Em\nOtimização', bg: '#DCFCE7', bd: '#047857' },
        ].map((s) => {
          const y = 374 - s.h;
          const lines = s.name.split('\n');
          return (
            <g key={s.lvl}>
              <rect x={s.x} y={y} width="96" height={s.h} rx="10" fill={s.bg} stroke={s.bd} strokeWidth={s.dark ? 3 : 2} />
              <text
                x={s.x + 48}
                y={y + 26}
                textAnchor="middle"
                fill={s.dark ? '#FFFFFF' : '#0F172A'}
                fontSize="18"
                fontWeight="900"
              >
                Nível {s.lvl}
              </text>
              {lines.map((ln, idx) => (
                <text
                  key={ln}
                  x={s.x + 48}
                  y={y + 44 + idx * 14}
                  textAnchor="middle"
                  fill={s.dark ? '#DBEAFE' : '#334155'}
                  fontSize="10"
                  fontWeight={s.dark ? '800' : '700'}
                >
                  {ln}
                </text>
              ))}
            </g>
          );
        })}

        {/* Card de Zoom do Nível F no espaço livre superior esquerdo */}
        <rect x="32" y="48" width="408" height="162" rx="14" fill="#FFFFFF" stroke="#2563EB" strokeWidth="2.5" />
        <rect x="32" y="48" width="408" height="32" rx="12" fill="#1E3A8A" />
        <text x="236" y="69" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="900">
          FOCO DO EDITAL: NÍVEL F (7 Processos Acumulados)
        </text>
        <text x="48" y="102" fill="#1E40AF" fontSize="11.5" fontWeight="800">
          • Herdados do Nível G (2): GPR (Projetos) + GRE (Requisitos)
        </text>
        <text x="48" y="124" fill="#0F172A" fontSize="11.5" fontWeight="800">
          • Novos no Nível F (5):
        </text>
        <text x="60" y="142" fill="#334155" fontSize="11">
          AQU (Aquisição) • GCO (Configuração) • GQA (Garantia da Qualidade)
        </text>
        <text x="60" y="158" fill="#334155" fontSize="11">
          GPP (Portfólio de Projetos) • MED (Medição)
        </text>
        <rect x="48" y="170" width="376" height="28" rx="8" fill="#FEF3C7" stroke="#F59E0B" />
        <text x="236" y="188" textAnchor="middle" fill="#92400E" fontSize="11" fontWeight="800">
          Capacidade Nível F: AP 1.1 + AP 2.1 + AP 2.2  (≈ CMMI-DEV Nível 2)
        </text>

        {/* Seta ligando Card Zoom ao Degrau F */}
        <line x1="186" y1="210" x2="186" y2="258" stroke="#2563EB" strokeWidth="2.5" strokeDasharray="5 3" />

        {/* Rodapé */}
        <text x="400" y="408" textAnchor="middle" fill="#475569" fontSize="11.5" fontWeight="700">
          Coordenado pela SOFTEX • Compatível com ISO/IEC 12207, ISO/IEC 15504 (33000) e CMMI-DEV
        </text>
      </svg>
    ),
  },

  // 6. Gestão da Qualidade: PDCA + SDCA (Rampa) & DMAIC (esp-08-1)
  {
    id: 'esp-pdca-sdca-dmaic',
    itemIds: ['esp-08-1'],
    topicMatchKeywords: ['gestao da qualidade', 'pdca', 'dmaic'],
    discipline: 'ESP',
    badge: 'Ciclos da Qualidade',
    title: 'Rampa da Melhoria Contínua (PDCA + Calço SDCA) e Ciclo Six Sigma (DMAIC)',
    subtitle:
      'Como o PDCA eleva o patamar de qualidade e o SDCA atua como "calço" padronizador para impedir o retrocesso.',
    takeaway:
      'PDCA = melhorar e atingir novas metas (MASP é seu desdobramento em 8 etapas). SDCA = padronizar e manter resultados. DMAIC melhora processos existentes; DMADV cria novos!',
    renderSvg: () => (
      <svg viewBox="0 0 800 410" className="w-full h-auto" role="img" aria-label="Rampa PDCA SDCA e Ciclo DMAIC">
        <defs>
          <marker id="arr-dmaic" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#7C3AED" />
          </marker>
        </defs>
        <rect width="800" height="410" rx="16" fill="#F8FAFC" />

        {/* PARTE 1: RAMPA PDCA + SDCA */}
        <text x="32" y="32" fill="#0F172A" fontSize="14" fontWeight="800">
          1. Rampa da Melhoria Contínua — PDCA (Sobe) + SDCA (Trava o Padrão)
        </text>

        {/* Rampa inclinada */}
        <line x1="60" y1="240" x2="730" y2="96" stroke="#334155" strokeWidth="4" />
        <polygon points="60,240 730,240 730,96" fill="#E2E8F0" opacity="0.45" />

        {/* Roda SDCA 1 (Patamar atual) */}
        <circle cx="195" cy="176" r="36" fill="#DBEAFE" stroke="#2563EB" strokeWidth="3" />
        <text x="195" y="174" textAnchor="middle" fill="#1E3A8A" fontSize="13" fontWeight="900">SDCA</text>
        <text x="195" y="190" textAnchor="middle" fill="#1D4ED8" fontSize="9.5" fontWeight="700">Mantém</text>
        {/* Calço */}
        <polygon points="150,220 175,214 175,196" fill="#D97706" />

        {/* Roda PDCA (Subindo) */}
        <circle cx="385" cy="136" r="40" fill="#DCFCE7" stroke="#059669" strokeWidth="3.5" />
        <text x="385" y="132" textAnchor="middle" fill="#064E3B" fontSize="14" fontWeight="900">PDCA</text>
        <text x="385" y="149" textAnchor="middle" fill="#047857" fontSize="10" fontWeight="700">Melhora ↗</text>

        {/* Roda SDCA 2 (Novo patamar superior) */}
        <circle cx="585" cy="92" r="36" fill="#EDE9FE" stroke="#7C3AED" strokeWidth="3" />
        <text x="585" y="90" textAnchor="middle" fill="#4C1D95" fontSize="13" fontWeight="900">SDCA</text>
        <text x="585" y="106" textAnchor="middle" fill="#6D28D9" fontSize="9.5" fontWeight="700">Novo Padrão</text>
        <polygon points="538,136 565,130 565,112" fill="#D97706" />

        <text x="395" y="232" textAnchor="middle" fill="#475569" fontSize="11" fontWeight="700">
          Plan (Planejar) • Do (Executar) • Check (Verificar) • Act (Agir Corretivamente) | S = Standardize (Padronizar)
        </text>

        {/* PARTE 2: DMAIC SIX SIGMA */}
        <line x1="32" y1="262" x2="768" y2="262" stroke="#E2E8F0" strokeWidth="1.5" />
        <text x="32" y="288" fill="#0F172A" fontSize="14" fontWeight="800">
          2. Ciclo DMAIC (Six Sigma — 3,4 DPMO — Melhoria de Processos Existentes)
        </text>

        {[
          { x: 32, l: 'D', n: 'Define', d: 'Problema e metas', bg: '#EFF6FF', bd: '#2563EB' },
          { x: 184, l: 'M', n: 'Measure', d: 'Coleta e linha base', bg: '#EDE9FE', bd: '#7C3AED' },
          { x: 336, l: 'A', n: 'Analyze', d: 'Causas-raiz', bg: '#ECFEFF', bd: '#0891B2' },
          { x: 488, l: 'I', n: 'Improve', d: 'Soluções e piloto', bg: '#DCFCE7', bd: '#059669' },
          { x: 640, l: 'C', n: 'Control', d: 'CEP e sustentação', bg: '#FEF3C7', bd: '#D97706' },
        ].map((step, i) => (
          <g key={step.l}>
            <rect x={step.x} y="306" width="128" height="78" rx="12" fill={step.bg} stroke={step.bd} strokeWidth="2" />
            <circle cx={step.x + 64} cy="328" r="14" fill={step.bd} />
            <text x={step.x + 64} y="333" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="900">{step.l}</text>
            <text x={step.x + 64} y="356" textAnchor="middle" fill="#0F172A" fontSize="12" fontWeight="800">{step.n}</text>
            <text x={step.x + 64} y="373" textAnchor="middle" fill="#475569" fontSize="10">{step.d}</text>
            {i < 4 && (
              <line x1={step.x + 130} y1="345" x2={step.x + 150} y2="345" stroke="#7C3AED" strokeWidth="2.5" markerEnd="url(#arr-dmaic)" />
            )}
          </g>
        ))}
      </svg>
    ),
  },

  // 7. Gestão do Conhecimento: Espiral SECI + Pirâmide DIKW (esp-08-2)
  {
    id: 'esp-seci-dikw',
    itemIds: ['esp-08-2'],
    topicMatchKeywords: ['gestao do conhecimento', 'seci', 'dikw'],
    discipline: 'ESP',
    badge: 'Matriz SECI & Pirâmide',
    title: 'Espiral do Conhecimento SECI (Nonaka & Takeuchi) e Pirâmide DIKW',
    subtitle:
      'Os 4 modos de conversão entre conhecimento Tácito (pessoal/vivência) e Explícito (documentado) + hierarquia DIKW.',
    takeaway:
      'Decore o ciclo SECI: Socialização (Tácito→Tácito), Externalização (Tácito→Explícito), Combinação (Explícito→Explícito) e Internalização (Explícito→Tácito — aprender fazendo)!',
    renderSvg: () => (
      <svg viewBox="0 0 800 410" className="w-full h-auto" role="img" aria-label="Espiral SECI e Pirâmide DIKW">
        <rect width="800" height="410" rx="16" fill="#F8FAFC" />

        {/* ESQUERDA: MATRIZ SECI 2x2 */}
        <text x="230" y="32" textAnchor="middle" fill="#0F172A" fontSize="13.5" fontWeight="800">
          1. Modelo SECI (Nonaka &amp; Takeuchi)
        </text>
        <text x="152" y="58" textAnchor="middle" fill="#475569" fontSize="11" fontWeight="800">→ PARA TÁCITO</text>
        <text x="336" y="58" textAnchor="middle" fill="#475569" fontSize="11" fontWeight="800">→ PARA EXPLÍCITO</text>
        <text x="32" y="148" textAnchor="middle" fill="#475569" fontSize="11" fontWeight="800" transform="rotate(-90 32 148)">DE TÁCITO</text>
        <text x="32" y="290" textAnchor="middle" fill="#475569" fontSize="11" fontWeight="800" transform="rotate(-90 32 290)">DE EXPLÍCITO</text>

        {/* S */}
        <rect x="56" y="70" width="176" height="132" rx="14" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2" />
        <text x="144" y="100" textAnchor="middle" fill="#1E3A8A" fontSize="14" fontWeight="900">1. Socialização</text>
        <text x="144" y="122" textAnchor="middle" fill="#1D4ED8" fontSize="11" fontWeight="800">Tácito → Tácito</text>
        <text x="144" y="146" textAnchor="middle" fill="#334155" fontSize="10.5">Convivência, mentoria,</text>
        <text x="144" y="162" textAnchor="middle" fill="#334155" fontSize="10.5">pair programming, CoPs</text>

        {/* E */}
        <rect x="248" y="70" width="176" height="132" rx="14" fill="#EDE9FE" stroke="#7C3AED" strokeWidth="2" />
        <text x="336" y="100" textAnchor="middle" fill="#4C1D95" fontSize="14" fontWeight="900">2. Externalização</text>
        <text x="336" y="122" textAnchor="middle" fill="#6D28D9" fontSize="11" fontWeight="800">Tácito → Explícito</text>
        <text x="336" y="146" textAnchor="middle" fill="#334155" fontSize="10.5">Escrever manuais, wikis,</text>
        <text x="336" y="162" textAnchor="middle" fill="#334155" fontSize="10.5">lições aprendidas, modelos</text>

        {/* I */}
        <rect x="56" y="218" width="176" height="132" rx="14" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
        <text x="144" y="248" textAnchor="middle" fill="#78350F" fontSize="14" fontWeight="900">4. Internalização</text>
        <text x="144" y="270" textAnchor="middle" fill="#B45309" fontSize="11" fontWeight="800">Explícito → Tácito</text>
        <text x="144" y="294" textAnchor="middle" fill="#334155" fontSize="10.5">Aprender fazendo,</text>
        <text x="144" y="310" textAnchor="middle" fill="#334155" fontSize="10.5">prática e simulações</text>

        {/* C */}
        <rect x="248" y="218" width="176" height="132" rx="14" fill="#DCFCE7" stroke="#059669" strokeWidth="2" />
        <text x="336" y="248" textAnchor="middle" fill="#064E3B" fontSize="14" fontWeight="900">3. Combinação</text>
        <text x="336" y="270" textAnchor="middle" fill="#047857" fontSize="11" fontWeight="800">Explícito → Explícito</text>
        <text x="336" y="294" textAnchor="middle" fill="#334155" fontSize="10.5">Consolidar relatórios, BI,</text>
        <text x="336" y="310" textAnchor="middle" fill="#334155" fontSize="10.5">bases integradas e portais</text>

        {/* Seta circular central SECI */}
        <circle cx="240" cy="210" r="24" fill="#0F172A" stroke="#FFFFFF" strokeWidth="3" />
        <text x="240" y="215" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="900">SECI</text>

        {/* DIREITA: PIRÂMIDE DIKW */}
        <line x1="450" y1="24" x2="450" y2="386" stroke="#CBD5E1" strokeDasharray="5 5" />
        <text x="625" y="32" textAnchor="middle" fill="#0F172A" fontSize="13.5" fontWeight="800">
          2. Pirâmide DIKW (Hierarquia)
        </text>

        {/* Sabedoria */}
        <polygon points="625,68 675,134 575,134" fill="#7C3AED" stroke="#FFFFFF" strokeWidth="2" />
        <text x="625" y="118" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="900">Sabedoria</text>

        {/* Conhecimento */}
        <polygon points="575,138 675,138 712,208 538,208" fill="#2563EB" stroke="#FFFFFF" strokeWidth="2" />
        <text x="625" y="172" textAnchor="middle" fill="#FFFFFF" fontSize="12.5" fontWeight="900">Conhecimento (K)</text>
        <text x="625" y="191" textAnchor="middle" fill="#DBEAFE" fontSize="10">Aplicação, experiência e ação</text>

        {/* Informação */}
        <polygon points="538,212 712,212 748,282 502,282" fill="#0891B2" stroke="#FFFFFF" strokeWidth="2" />
        <text x="625" y="246" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="900">Informação (I)</text>
        <text x="625" y="265" textAnchor="middle" fill="#CFFAFE" fontSize="10.5">Dados organizados com contexto</text>

        {/* Dado */}
        <polygon points="502,286 748,286 782,354 468,354" fill="#475569" stroke="#FFFFFF" strokeWidth="2" />
        <text x="625" y="319" textAnchor="middle" fill="#FFFFFF" fontSize="13.5" fontWeight="900">Dado (D)</text>
        <text x="625" y="338" textAnchor="middle" fill="#CBD5E1" fontSize="10.5">Fatos brutos isolados (ex.: "38,5")</text>

        <text x="625" y="382" textAnchor="middle" fill="#475569" fontSize="11" fontWeight="700">
          ↑ Maior contexto, significado e valor estratégico
        </text>
      </svg>
    ),
  },

  // 8. Gestão por Processos (Horizontal vs Funcional) & Maturidade (esp-08-3, esp-08-4)
  {
    id: 'esp-functional-vs-process',
    itemIds: ['esp-08-3', 'esp-08-4'],
    topicMatchKeywords: ['gestao por processos', 'gestao de projetos', 'silos', 'maturidade'],
    discipline: 'ESP',
    badge: 'Comparativo Visual',
    title: 'Visão Funcional (Silos Verticais) × Gestão por Processos (Fluxo Horizontal)',
    subtitle:
      'Por que a visão orientada a processos ponta a ponta elimina barreiras entre departamentos e foca no cidadão/cliente.',
    takeaway:
      'Na estrutura funcional pura, cada setor otimiza apenas o próprio silo; na Gestão por Processos, a cadeia horizontal atravessa áreas sob coordenação de um Dono do Processo!',
    renderSvg: () => (
      <svg viewBox="0 0 800 370" className="w-full h-auto" role="img" aria-label="Silos Funcionais vs Gestão por Processos Horizontal">
        <defs>
          <marker id="arr-horiz" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#059669" />
          </marker>
        </defs>
        <rect width="800" height="370" rx="16" fill="#F8FAFC" />

        {/* ESQUERDA: SILOS VERTICAIS */}
        <rect x="24" y="24" width="356" height="320" rx="14" fill="#FFF1F2" stroke="#FDA4AF" strokeWidth="2" />
        <text x="202" y="52" textAnchor="middle" fill="#9F1239" fontSize="13.5" fontWeight="900">
          Visão Funcional Tradicional (Silos)
        </text>
        <rect x="132" y="70" width="140" height="34" rx="8" fill="#9F1239" />
        <text x="202" y="92" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="800">Diretoria / Reitoria</text>

        {[
          { x: 46, t: 'Compras' },
          { x: 154, t: 'TI / AGETIC' },
          { x: 262, t: 'Financeiro' },
        ].map((s) => (
          <g key={s.t}>
            <line x1="202" y1="104" x2={s.x + 48} y2="128" stroke="#9F1239" strokeWidth="2" />
            <rect x={s.x} y="128" width="96" height="148" rx="10" fill="#FFFFFF" stroke="#E11D48" strokeWidth="2" />
            <text x={s.x + 48} y="152" textAnchor="middle" fill="#881337" fontSize="11.5" fontWeight="800">{s.t}</text>
            <rect x={s.x + 12} y="168" width="72" height="24" rx="5" fill="#FFE4E6" />
            <rect x={s.x + 12} y="200" width="72" height="24" rx="5" fill="#FFE4E6" />
            <rect x={s.x + 12} y="232" width="72" height="24" rx="5" fill="#FFE4E6" />
          </g>
        ))}
        <text x="202" y="302" textAnchor="middle" fill="#9F1239" fontSize="11" fontWeight="700">
          Muros entre setores • Retrabalho e filas nas passagens
        </text>
        <text x="202" y="320" textAnchor="middle" fill="#BE123C" fontSize="10.5">
          "Meu setor já fez a parte dele" (perda da visão do cliente)
        </text>

        {/* DIREITA: GESTÃO POR PROCESSOS HORIZONTAL */}
        <rect x="404" y="24" width="372" height="320" rx="14" fill="#ECFDF5" stroke="#6EE7B7" strokeWidth="2" />
        <text x="590" y="52" textAnchor="middle" fill="#065F46" fontSize="13.5" fontWeight="900">
          Gestão por Processos (Horizontal Ponta a Ponta)
        </text>

        {/* Fundo dos departamentos integrados */}
        {[
          { x: 432, t: 'Compras' },
          { x: 540, t: 'TI / AGETIC' },
          { x: 648, t: 'Financeiro' },
        ].map((s) => (
          <g key={s.t}>
            <rect x={s.x} y="76" width="96" height="198" rx="10" fill="#FFFFFF" stroke="#A7F3D0" strokeWidth="1.8" strokeDasharray="5 4" />
            <text x={s.x + 48} y="98" textAnchor="middle" fill="#64748B" fontSize="11" fontWeight="700">{s.t}</text>
          </g>
        ))}

        {/* Fluxo Horizontal Atravessando os Setores */}
        <rect x="420" y="138" width="322" height="44" rx="22" fill="#059669" />
        <text x="581" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="900">
          Processo Ponta a Ponta → Valor ao Cidadão
        </text>
        <line x1="744" y1="160" x2="764" y2="160" stroke="#059669" strokeWidth="4" markerEnd="url(#arr-horiz)" />

        <rect x="420" y="206" width="322" height="38" rx="19" fill="#0891B2" />
        <text x="581" y="229" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="800">
          Dono do Processo • KPIs de Ponta a Ponta • SLA Único
        </text>

        <text x="590" y="302" textAnchor="middle" fill="#065F46" fontSize="11" fontWeight="700">
          Processos Primários (Finalísticos) + Apoio + Gerenciais
        </text>
        <text x="590" y="320" textAnchor="middle" fill="#047857" fontSize="10.5">
          Foco total no valor percebido pelo usuário/cidadão!
        </text>
      </svg>
    ),
  },

  // 9. Planejamento Estratégico: SWOT + BSC Público + Cadeia IFES (esp-08-5)
  {
    id: 'esp-swot-bsc-ifes',
    itemIds: ['esp-08-5'],
    topicMatchKeywords: ['planejamento estrategico', 'swot', 'bsc', 'pdi', 'pdtic'],
    discipline: 'ESP',
    badge: 'Estratégia & Governança',
    title: 'Matriz SWOT / FOFA, BSC no Setor Público e Cadeia Estratégica nas IFES',
    subtitle:
      'Separação exata entre Ambiente Interno (controlável) e Externo + adaptação do BSC público com Cidadão no topo.',
    takeaway:
      'Na SWOT, Forças e Fraquezas são INTERNAS (controláveis); Oportunidades e Ameaças são EXTERNAS. No BSC público, o topo é a Missão / Cidadão (e não o Lucro Financeiro)!',
    renderSvg: () => (
      <svg viewBox="0 0 800 440" className="w-full h-auto" role="img" aria-label="Matriz SWOT, BSC Público e Cadeia IFES">
        <defs>
          <marker id="arr-ifes" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563EB" />
          </marker>
        </defs>
        <rect width="800" height="440" rx="16" fill="#F8FAFC" />

        {/* ESQUERDA: SWOT 2x2 */}
        <text x="215" y="30" textAnchor="middle" fill="#0F172A" fontSize="13.5" fontWeight="800">
          1. Matriz SWOT / FOFA
        </text>
        <text x="136" y="54" textAnchor="middle" fill="#059669" fontSize="11" fontWeight="800">POSITIVO (+)</text>
        <text x="310" y="54" textAnchor="middle" fill="#DC2626" fontSize="11" fontWeight="800">NEGATIVO (−)</text>
        <text x="30" y="130" textAnchor="middle" fill="#1E40AF" fontSize="10.5" fontWeight="800" transform="rotate(-90 30 130)">INTERNO</text>
        <text x="30" y="250" textAnchor="middle" fill="#7C3AED" fontSize="10.5" fontWeight="800" transform="rotate(-90 30 250)">EXTERNO</text>

        <rect x="52" y="66" width="166" height="114" rx="12" fill="#DCFCE7" stroke="#059669" strokeWidth="2" />
        <text x="135" y="96" textAnchor="middle" fill="#064E3B" fontSize="13" fontWeight="900">S — Forças</text>
        <text x="135" y="116" textAnchor="middle" fill="#047857" fontSize="10.5">(Strengths)</text>
        <text x="135" y="140" textAnchor="middle" fill="#334155" fontSize="10">Controlável pela instituição</text>
        <text x="135" y="156" textAnchor="middle" fill="#334155" fontSize="10">Ex.: equipe TI qualificada</text>

        <rect x="228" y="66" width="166" height="114" rx="12" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
        <text x="311" y="96" textAnchor="middle" fill="#78350F" fontSize="13" fontWeight="900">W — Fraquezas</text>
        <text x="311" y="116" textAnchor="middle" fill="#B45309" fontSize="10.5">(Weaknesses)</text>
        <text x="311" y="140" textAnchor="middle" fill="#334155" fontSize="10">Controlável (melhorar)</text>
        <text x="311" y="156" textAnchor="middle" fill="#334155" fontSize="10">Ex.: sistemas legados</text>

        <rect x="52" y="190" width="166" height="114" rx="12" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2" />
        <text x="135" y="220" textAnchor="middle" fill="#1E3A8A" fontSize="13" fontWeight="900">O — Oportunidades</text>
        <text x="135" y="240" textAnchor="middle" fill="#1D4ED8" fontSize="10.5">(Opportunities)</text>
        <text x="135" y="264" textAnchor="middle" fill="#334155" fontSize="10">Ambiente externo favorável</text>
        <text x="135" y="280" textAnchor="middle" fill="#334155" fontSize="10">Ex.: verba Gov. Digital</text>

        <rect x="228" y="190" width="166" height="114" rx="12" fill="#FFE4E6" stroke="#E11D48" strokeWidth="2" />
        <text x="311" y="220" textAnchor="middle" fill="#881337" fontSize="13" fontWeight="900">T — Ameaças</text>
        <text x="311" y="240" textAnchor="middle" fill="#BE123C" fontSize="10.5">(Threats)</text>
        <text x="311" y="264" textAnchor="middle" fill="#334155" fontSize="10">Ambiente externo adverso</text>
        <text x="311" y="280" textAnchor="middle" fill="#334155" fontSize="10">Ex.: corte orçamentário</text>

        {/* DIREITA: BSC SETOR PÚBLICO */}
        <line x1="416" y1="20" x2="416" y2="314" stroke="#CBD5E1" strokeDasharray="5 5" />
        <text x="604" y="30" textAnchor="middle" fill="#0F172A" fontSize="13.5" fontWeight="800">
          2. Mapa BSC no Setor Público (Cidadão no Topo)
        </text>

        {[
          { y: 52, t: 'Cidadão / Sociedade & Missão Institucional', s: 'Topo no Setor Público (Valor Público!)', bg: '#059669', fg: '#FFFFFF', sub: '#D1FAE5' },
          { y: 118, t: 'Processos Internos', s: 'Eficiência, governança, transformação digital', bg: '#2563EB', fg: '#FFFFFF', sub: '#DBEAFE' },
          { y: 184, t: 'Aprendizado & Crescimento', s: 'Pessoas, capacitação TAE, sistemas e dados', bg: '#7C3AED', fg: '#FFFFFF', sub: '#EDE9FE' },
          { y: 250, t: 'Orçamentária / Financeira (Base / Restrição)', s: 'Meio viabilizador — não é o fim último!', bg: '#475569', fg: '#FFFFFF', sub: '#CBD5E1' },
        ].map((p) => (
          <g key={p.t}>
            <rect x="440" y={p.y} width="330" height="52" rx="10" fill={p.bg} />
            <text x="605" y={p.y + 23} textAnchor="middle" fill={p.fg} fontSize="12" fontWeight="800">{p.t}</text>
            <text x="605" y={p.y + 41} textAnchor="middle" fill={p.sub} fontSize="10.5">{p.s}</text>
          </g>
        ))}

        {/* RODAPÉ: CADEIA ESTRATÉGICA NAS IFES */}
        <line x1="28" y1="328" x2="772" y2="328" stroke="#E2E8F0" strokeWidth="1.5" />
        <text x="28" y="352" fill="#0F172A" fontSize="13" fontWeight="800">
          3. Cadeia de Alinhamento Estratégico nas IFES (UFMS):
        </text>

        {[
          { x: 28, t: 'EGD / Políticas', s: 'Governo Federal' },
          { x: 222, t: 'PDI (+ PPI)', s: 'Plano 5 anos UFMS' },
          { x: 416, t: 'PDTIC', s: 'Plano Diretor de TI' },
          { x: 610, t: 'PCA / IN 94', s: 'Contratações Anuais' },
        ].map((item, i) => (
          <g key={item.t}>
            <rect x={item.x} y="366" width="160" height="52" rx="10" fill="#EFF6FF" stroke="#2563EB" strokeWidth="2" />
            <text x={item.x + 80} y="388" textAnchor="middle" fill="#1E3A8A" fontSize="12" fontWeight="900">{item.t}</text>
            <text x={item.x + 80} y="406" textAnchor="middle" fill="#475569" fontSize="10.5">{item.s}</text>
            {i < 3 && (
              <line x1={item.x + 162} y1="392" x2={item.x + 190} y2="392" stroke="#2563EB" strokeWidth="2.5" markerEnd="url(#arr-ifes)" />
            )}
          </g>
        ))}
      </svg>
    ),
  },

  // 10. Administração de Conflitos: Matriz Thomas-Kilmann (TKI) (esp-08-6)
  {
    id: 'esp-thomas-kilmann-tki',
    itemIds: ['esp-08-6'],
    topicMatchKeywords: ['conflitos', 'thomas-kilmann', 'tki'],
    discipline: 'ESP',
    badge: 'Matriz 2D (TKI)',
    title: 'Matriz Thomas-Kilmann (TKI) — Os 5 Modos de Administração de Conflitos',
    subtitle:
      'Posicionamento exato de cada estratégia conforme Assertividade (meus interesses) × Cooperação (interesses do outro).',
    takeaway:
      'Colaborar (Alta Assertividade + Alta Cooperação = Ganha-Ganha) gera solução mais duradoura! Compromisso é o meio-termo (ambos cedem um pouco).',
    renderSvg: () => (
      <svg viewBox="0 0 800 410" className="w-full h-auto" role="img" aria-label="Matriz Thomas-Kilmann de Conflitos">
        <rect width="800" height="410" rx="16" fill="#F8FAFC" />

        {/* Eixos */}
        <line x1="110" y1="352" x2="740" y2="352" stroke="#334155" strokeWidth="2.5" />
        <line x1="110" y1="352" x2="110" y2="36" stroke="#334155" strokeWidth="2.5" />
        <polygon points="740,347 754,352 740,357" fill="#334155" />
        <polygon points="105,36 110,22 115,36" fill="#334155" />

        <text x="425" y="388" textAnchor="middle" fill="#0F172A" fontSize="13" fontWeight="800">
          COOPERAÇÃO (Satisfazer interesses do outro) →
        </text>
        <text x="42" y="194" textAnchor="middle" fill="#0F172A" fontSize="13" fontWeight="800" transform="rotate(-90 42 194)">
          ASSERTIVIDADE (Meus interesses) →
        </text>

        {/* Grade central */}
        <line x1="110" y1="194" x2="735" y2="194" stroke="#CBD5E1" strokeDasharray="5 5" />
        <line x1="425" y1="42" x2="425" y2="352" stroke="#CBD5E1" strokeDasharray="5 5" />

        {/* 1. Competir (Alto-Esquerda) */}
        <rect x="132" y="52" width="210" height="82" rx="14" fill="#FFE4E6" stroke="#E11D48" strokeWidth="2.2" />
        <text x="237" y="79" textAnchor="middle" fill="#9F1239" fontSize="13.5" fontWeight="900">COMPETIR / FORÇAR</text>
        <text x="237" y="99" textAnchor="middle" fill="#BE123C" fontSize="11" fontWeight="700">Ganha-Perde</text>
        <text x="237" y="118" textAnchor="middle" fill="#475569" fontSize="10.5">Útil em emergências / decisões críticas</text>

        {/* 2. Colaborar (Alto-Direita) */}
        <rect x="506" y="52" width="222" height="82" rx="14" fill="#DCFCE7" stroke="#059669" strokeWidth="2.8" />
        <text x="617" y="79" textAnchor="middle" fill="#064E3B" fontSize="13.5" fontWeight="900">COLABORAR / RESOLVER</text>
        <text x="617" y="99" textAnchor="middle" fill="#047857" fontSize="11.5" fontWeight="800">★ Ganha-Ganha (Consenso)</text>
        <text x="617" y="118" textAnchor="middle" fill="#065F46" fontSize="10.5">Melhor solução de longo prazo</text>

        {/* 3. Comprometer-se (Centro) */}
        <rect x="318" y="154" width="214" height="80" rx="14" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2.2" />
        <text x="425" y="180" textAnchor="middle" fill="#1E3A8A" fontSize="13" fontWeight="900">COMPROMISSO / CONCILIAR</text>
        <text x="425" y="200" textAnchor="middle" fill="#1D4ED8" fontSize="11" fontWeight="700">Meio-termo (Ceder um pouco)</text>
        <text x="425" y="218" textAnchor="middle" fill="#334155" fontSize="10.5">Solução rápida de satisfação parcial</text>

        {/* 4. Evitar (Baixo-Esquerda) */}
        <rect x="132" y="254" width="210" height="82" rx="14" fill="#F1F5F9" stroke="#64748B" strokeWidth="2" />
        <text x="237" y="280" textAnchor="middle" fill="#1E293B" fontSize="13.5" fontWeight="900">EVITAR / RETIRAR-SE</text>
        <text x="237" y="300" textAnchor="middle" fill="#475569" fontSize="11" fontWeight="700">Perde-Perde (Adia o conflito)</text>
        <text x="237" y="319" textAnchor="middle" fill="#64748B" fontSize="10.5">Útil se assunto trivial ou ânimos exaltados</text>

        {/* 5. Acomodar (Baixo-Direita) */}
        <rect x="506" y="254" width="222" height="82" rx="14" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
        <text x="617" y="280" textAnchor="middle" fill="#78350F" fontSize="13.5" fontWeight="900">ACOMODAR / SUAVIZAR</text>
        <text x="617" y="300" textAnchor="middle" fill="#B45309" fontSize="11" fontWeight="700">Perde-Ganha (Prioriza relação)</text>
        <text x="617" y="319" textAnchor="middle" fill="#78350F" fontSize="10.5">Enfatiza pontos em comum e cede</text>
      </svg>
    ),
  },

  // 11. Análise de Negócios: Hexágono BACCM do BABOK (esp-09-1)
  {
    id: 'esp-babok-baccm',
    itemIds: ['esp-09-1'],
    topicMatchKeywords: ['analise de negocios', 'babok', 'baccm'],
    discipline: 'ESP',
    badge: 'Modelo Conceitual',
    title: 'Modelo BACCM do BABOK v3 — Os 6 Conceitos Fundamentais Interligados',
    subtitle:
      'Todos os 6 conceitos têm o MESMO peso e se influenciam mutuamente em qualquer iniciativa de Análise de Negócios.',
    takeaway:
      'Decore os 6 vértices do BACCM: Mudança, Necessidade, Solução, Parte Interessada, Valor e Contexto. NENHUM conceito é hierarquicamente superior aos outros!',
    renderSvg: () => (
      <svg viewBox="0 0 800 400" className="w-full h-auto" role="img" aria-label="Modelo BACCM do BABOK">
        <rect width="800" height="400" rx="16" fill="#F8FAFC" />

        {/* Hexágono de conexões */}
        <polygon
          points="400,66 610,132 610,268 400,334 190,268 190,132"
          fill="#EFF6FF"
          stroke="#2563EB"
          strokeWidth="2.5"
        />
        {/* Diagonais suaves */}
        <line x1="400" y1="66" x2="400" y2="334" stroke="#93C5FD" strokeWidth="1.5" strokeDasharray="4 4" />
        <line x1="190" y1="132" x2="610" y2="268" stroke="#93C5FD" strokeWidth="1.5" strokeDasharray="4 4" />
        <line x1="610" y1="132" x2="190" y2="268" stroke="#93C5FD" strokeWidth="1.5" strokeDasharray="4 4" />

        {/* Centro */}
        <circle cx="400" cy="200" r="56" fill="#0F172A" stroke="#FFFFFF" strokeWidth="4" />
        <text x="400" y="194" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="900">BACCM</text>
        <text x="400" y="213" textAnchor="middle" fill="#93C5FD" fontSize="10.5" fontWeight="700">BABOK v3 (IIBA)</text>

        {/* 6 Vértices */}
        {[
          { x: 318, y: 24, t: '1. Mudança', d: 'Transformação em resposta a uma necessidade', bg: '#DBEAFE', bd: '#2563EB' },
          { x: 562, y: 98, t: '2. Necessidade', d: 'Problema ou oportunidade a resolver', bg: '#EDE9FE', bd: '#7C3AED' },
          { x: 562, y: 244, t: '3. Solução', d: 'Meio específico que atende à necessidade', bg: '#DCFCE7', bd: '#059669' },
          { x: 318, y: 318, t: '4. Valor', d: 'Benefício/importância percebida pelo cliente', bg: '#FEF3C7', bd: '#D97706' },
          { x: 36, y: 244, t: '5. Parte Interessada', d: 'Grupo/pessoa afetada pela mudança', bg: '#FFE4E6', bd: '#E11D48' },
          { x: 36, y: 98, t: '6. Contexto', d: 'Circunstâncias que influenciam a mudança', bg: '#ECFEFF', bd: '#0891B2' },
        ].map((v) => (
          <g key={v.t}>
            <rect x={v.x} y={v.y} width="202" height="58" rx="12" fill={v.bg} stroke={v.bd} strokeWidth="2.2" />
            <text x={v.x + 101} y={v.y + 24} textAnchor="middle" fill="#0F172A" fontSize="12.5" fontWeight="900">{v.t}</text>
            <text x={v.x + 101} y={v.y + 43} textAnchor="middle" fill="#334155" fontSize="10">{v.d}</text>
          </g>
        ))}
      </svg>
    ),
  },

  // 12. PMO (3 Tipos) & Hierarquia Portfólio -> Programa -> Projeto (esp-10-1, esp-11-1)
  {
    id: 'esp-pmo-portfolio-hierarchy',
    itemIds: ['esp-10-1', 'esp-11-1'],
    topicMatchKeywords: ['pmo', 'escritorio de projetos', 'portfolio'],
    discipline: 'ESP',
    badge: 'Governança OPM',
    title: 'Os 3 Tipos de PMO (Grau de Controle) e Hierarquia Portfólio → Programa → Projeto',
    subtitle:
      'Diferença entre fazer os projetos CERTOS (Portfólio) e fazer os projetos CERTO (Gestão de Projetos) + papéis do PMO.',
    takeaway:
      'PMO de Suporte (baixo controle — templates/boas práticas), de Controle (moderado — exige conformidade) e Diretivo (alto — assume gestão direta dos projetos)!',
    renderSvg: () => (
      <svg viewBox="0 0 800 420" className="w-full h-auto" role="img" aria-label="Tipos de PMO e Hierarquia de Portfólio">
        <rect width="800" height="420" rx="16" fill="#F8FAFC" />

        {/* ESQUERDA: 3 TIPOS DE PMO */}
        <text x="196" y="34" textAnchor="middle" fill="#0F172A" fontSize="13.5" fontWeight="800">
          1. Os 3 Tipos de PMO (PMBOK)
        </text>

        <rect x="28" y="54" width="336" height="94" rx="12" fill="#ECFDF5" stroke="#10B981" strokeWidth="2" />
        <text x="46" y="80" fill="#065F46" fontSize="13" fontWeight="900">Suporte (Controle BAIXO)</text>
        <text x="46" y="101" fill="#047857" fontSize="11">• Papel consultivo: modelos (templates),</text>
        <text x="46" y="118" fill="#047857" fontSize="11">  treinamentos e repositório de lições aprendidas.</text>
        <text x="46" y="136" fill="#065F46" fontSize="10.5" fontWeight="700">Não impõe metodologia obrigatoriamente.</text>

        <rect x="28" y="164" width="336" height="94" rx="12" fill="#EFF6FF" stroke="#2563EB" strokeWidth="2" />
        <text x="46" y="190" fill="#1E3A8A" fontSize="13" fontWeight="900">Controle (Controle MODERADO)</text>
        <text x="46" y="211" fill="#1D4ED8" fontSize="11">• Exige conformidade com metodologias,</text>
        <text x="46" y="228" fill="#1D4ED8" fontSize="11">  governança, auditorias e padrões de relato.</text>
        <text x="46" y="246" fill="#1E3A8A" fontSize="10.5" fontWeight="700">Dá suporte, mas COBRA aderência.</text>

        <rect x="28" y="274" width="336" height="94" rx="12" fill="#EDE9FE" stroke="#7C3AED" strokeWidth="2.5" />
        <text x="46" y="300" fill="#4C1D95" fontSize="13" fontWeight="900">Diretivo (Controle ALTO)</text>
        <text x="46" y="321" fill="#5B21B6" fontSize="11">• Assume o controle DIRETO dos projetos,</text>
        <text x="46" y="338" fill="#5B21B6" fontSize="11">  alocando GPs que se reportam ao PMO.</text>
        <text x="46" y="356" fill="#4C1D95" fontSize="10.5" fontWeight="700">Maior poder decisório sobre os projetos.</text>

        {/* Divisor */}
        <line x1="392" y1="24" x2="392" y2="394" stroke="#CBD5E1" strokeDasharray="5 5" />

        {/* DIREITA: HIERARQUIA OPM */}
        <text x="596" y="34" textAnchor="middle" fill="#0F172A" fontSize="13.5" fontWeight="800">
          2. Hierarquia Estratégica (OPM)
        </text>

        {/* Estratégia */}
        <rect x="448" y="54" width="296" height="44" rx="10" fill="#0F172A" />
        <text x="596" y="81" textAnchor="middle" fill="#FFFFFF" fontSize="12.5" fontWeight="900">
          ESTRATÉGIA ORGANIZACIONAL (PDI)
        </text>

        {/* Portfólio */}
        <line x1="596" y1="98" x2="596" y2="118" stroke="#475569" strokeWidth="2.5" />
        <rect x="424" y="118" width="344" height="62" rx="12" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2.5" />
        <text x="596" y="142" textAnchor="middle" fill="#1E3A8A" fontSize="13" fontWeight="900">PORTFÓLIO (Alinhamento + Valor)</text>
        <text x="596" y="162" textAnchor="middle" fill="#1D4ED8" fontSize="11">
          "Fazer os projetos CERTOS" • Seleção e balanceamento
        </text>

        {/* Ramificações para Programas e Projetos */}
        <line x1="596" y1="180" x2="596" y2="200" stroke="#475569" strokeWidth="2" />
        <line x1="504" y1="200" x2="688" y2="200" stroke="#475569" strokeWidth="2" />
        <line x1="504" y1="200" x2="504" y2="218" stroke="#475569" strokeWidth="2" />
        <line x1="688" y1="200" x2="688" y2="218" stroke="#475569" strokeWidth="2" />

        {/* Programa */}
        <rect x="424" y="218" width="164" height="64" rx="10" fill="#EDE9FE" stroke="#7C3AED" strokeWidth="2" />
        <text x="506" y="242" textAnchor="middle" fill="#4C1D95" fontSize="12" fontWeight="900">PROGRAMA</text>
        <text x="506" y="258" textAnchor="middle" fill="#5B21B6" fontSize="10">Projetos RELACIONADOS</text>
        <text x="506" y="272" textAnchor="middle" fill="#5B21B6" fontSize="10">(benefício sinérgico)</text>

        {/* Projeto Direto */}
        <rect x="608" y="218" width="160" height="64" rx="10" fill="#DCFCE7" stroke="#059669" strokeWidth="2" />
        <text x="688" y="242" textAnchor="middle" fill="#064E3B" fontSize="12" fontWeight="900">PROJETO ISOLADO</text>
        <text x="688" y="258" textAnchor="middle" fill="#047857" fontSize="10">Entrega única e</text>
        <text x="688" y="272" textAnchor="middle" fill="#047857" fontSize="10">temporária</text>

        {/* Subprojetos do Programa */}
        <line x1="504" y1="282" x2="504" y2="300" stroke="#7C3AED" strokeWidth="2" />
        <line x1="458" y1="300" x2="550" y2="300" stroke="#7C3AED" strokeWidth="2" />
        <line x1="458" y1="300" x2="458" y2="314" stroke="#7C3AED" strokeWidth="2" />
        <line x1="550" y1="300" x2="550" y2="314" stroke="#7C3AED" strokeWidth="2" />

        <rect x="424" y="314" width="76" height="38" rx="8" fill="#DCFCE7" stroke="#059669" strokeWidth="1.8" />
        <text x="462" y="337" textAnchor="middle" fill="#064E3B" fontSize="10.5" fontWeight="800">Projeto A</text>

        <rect x="512" y="314" width="76" height="38" rx="8" fill="#DCFCE7" stroke="#059669" strokeWidth="1.8" />
        <text x="550" y="337" textAnchor="middle" fill="#064E3B" fontSize="10.5" fontWeight="800">Projeto B</text>

        {/* Operações */}
        <rect x="608" y="314" width="160" height="38" rx="8" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.8" />
        <text x="688" y="337" textAnchor="middle" fill="#92400E" fontSize="10.5" fontWeight="800">Operações Contínuas</text>

        <text x="596" y="384" textAnchor="middle" fill="#475569" fontSize="10.5" fontWeight="700">
          Componentes do Portfólio NÃO precisam ser interdependentes entre si!
        </text>
      </svg>
    ),
  },

  // 13. Fluxograma Completo da IN SGD/ME nº 94/2022 (esp-12-1) — SUPER COBRADO!
  {
    id: 'esp-in94-flow',
    itemIds: ['esp-12-1'],
    topicMatchKeywords: ['94/2022', 'contratacao', 'pctic', 'sgd/me'],
    discipline: 'ESP',
    badge: 'Fluxograma Normativo',
    title: 'Fluxograma Completo da IN SGD/ME nº 94/2022 (Contratação de Soluções de TIC)',
    subtitle:
      'As 3 Fases (PCTIC → SFT → GCT), os papéis obrigatórios, os artefatos em ordem e o MGR contínuo.',
    takeaway:
      'Ordem de ouro na IN 94/2022: Área Requisitante emite DOD → Instituição da EPC (IR + IT + IA) → ETP → TR/PB → SFT → GCT (OS/OFB → Fiscal Técnico emite TRP → Gestor + Fiscal Requisitante emitem TRD). O MGR acompanha TODAS as 3 fases!',
    renderSvg: () => (
      <svg viewBox="0 0 800 450" className="w-full h-auto" role="img" aria-label="Fluxograma IN SGD/ME nº 94/2022">
        <defs>
          <marker id="arr-in94" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#1E293B" />
          </marker>
        </defs>
        <rect width="800" height="450" rx="16" fill="#F8FAFC" />

        {/* FASE 1: PCTIC */}
        <rect x="20" y="22" width="268" height="334" rx="14" fill="#EFF6FF" stroke="#2563EB" strokeWidth="2.5" />
        <rect x="20" y="22" width="268" height="42" rx="12" fill="#2563EB" />
        <text x="154" y="48" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="900">
          FASE 1: PCTIC (Planejamento)
        </text>

        {[
          { y: 76, t: '1. DOD (Área Requisitante)', s: 'Oficializa demanda e indica IR' },
          { y: 132, t: '2. Instituição da EPC', s: 'IR (Req.) + IT (TIC) + IA (Adm.)' },
          { y: 188, t: '3. ETP da Contratação', s: 'Viabilidade, mercado, TCO, PDTIC' },
          { y: 244, t: '4. Termo de Referência (TR)', s: 'Especificação, NMS/SLA e gestão' },
        ].map((box, i) => (
          <g key={box.t}>
            <rect x="36" y={box.y} width="236" height="44" rx="8" fill="#FFFFFF" stroke="#60A5FA" strokeWidth="1.8" />
            <text x="154" y={box.y + 18} textAnchor="middle" fill="#1E3A8A" fontSize="11.5" fontWeight="800">{box.t}</text>
            <text x="154" y={box.y + 34} textAnchor="middle" fill="#475569" fontSize="10">{box.s}</text>
            {i < 3 && (
              <line x1="154" y1={box.y + 44} x2="154" y2={box.y + 54} stroke="#2563EB" strokeWidth="2" markerEnd="url(#arr-in94)" />
            )}
          </g>
        ))}

        <rect x="36" y="302" width="236" height="40" rx="8" fill="#DBEAFE" />
        <text x="154" y="319" textAnchor="middle" fill="#1E40AF" fontSize="10.5" fontWeight="800">
          Alinhamento obrigatório:
        </text>
        <text x="154" y="334" textAnchor="middle" fill="#1D4ED8" fontSize="10.5" fontWeight="700">
          PDI → PDTIC → PCA (Lei 14.133/2021)
        </text>

        {/* Seta Fase 1 -> Fase 2 */}
        <line x1="290" y1="185" x2="310" y2="185" stroke="#1E293B" strokeWidth="3" markerEnd="url(#arr-in94)" />

        {/* FASE 2: SFT */}
        <rect x="314" y="22" width="184" height="334" rx="14" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="2.5" />
        <rect x="314" y="22" width="184" height="42" rx="12" fill="#7C3AED" />
        <text x="406" y="48" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="900">
          FASE 2: SFT
        </text>

        <rect x="328" y="84" width="156" height="58" rx="8" fill="#FFFFFF" stroke="#A78BFA" strokeWidth="1.8" />
        <text x="406" y="106" textAnchor="middle" fill="#4C1D95" fontSize="11.5" fontWeight="800">Edital &amp; Análise</text>
        <text x="406" y="123" textAnchor="middle" fill="#475569" fontSize="10">Jurídica + Publicação</text>
        <text x="406" y="135" textAnchor="middle" fill="#475569" fontSize="10">no PNCP</text>

        <line x1="406" y1="142" x2="406" y2="162" stroke="#7C3AED" strokeWidth="2" markerEnd="url(#arr-in94)" />

        <rect x="328" y="166" width="156" height="66" rx="8" fill="#FFFFFF" stroke="#A78BFA" strokeWidth="1.8" />
        <text x="406" y="188" textAnchor="middle" fill="#4C1D95" fontSize="11.5" fontWeight="800">Julgamento</text>
        <text x="406" y="205" textAnchor="middle" fill="#475569" fontSize="10">Agente de Contratação</text>
        <text x="406" y="219" textAnchor="middle" fill="#475569" fontSize="10">/ Pregoeiro + Apoio EPC</text>

        <line x1="406" y1="232" x2="406" y2="252" stroke="#7C3AED" strokeWidth="2" markerEnd="url(#arr-in94)" />

        <rect x="328" y="256" width="156" height="64" rx="8" fill="#EDE9FE" stroke="#7C3AED" strokeWidth="1.8" />
        <text x="406" y="280" textAnchor="middle" fill="#4C1D95" fontSize="11.5" fontWeight="800">Homologação &amp;</text>
        <text x="406" y="297" textAnchor="middle" fill="#5B21B6" fontSize="11" fontWeight="700">Assinatura do</text>
        <text x="406" y="312" textAnchor="middle" fill="#5B21B6" fontSize="11" fontWeight="700">Contrato</text>

        {/* Seta Fase 2 -> Fase 3 */}
        <line x1="500" y1="185" x2="520" y2="185" stroke="#1E293B" strokeWidth="3" markerEnd="url(#arr-in94)" />

        {/* FASE 3: GCT */}
        <rect x="524" y="22" width="256" height="334" rx="14" fill="#ECFDF5" stroke="#059669" strokeWidth="2.5" />
        <rect x="524" y="22" width="256" height="42" rx="12" fill="#059669" />
        <text x="652" y="48" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="900">
          FASE 3: GCT (Gestão do Contrato)
        </text>

        {[
          { y: 76, t: '1. Início & Reunião Inicial', s: 'Plano de Inserção + Termo de Sigilo' },
          { y: 132, t: '2. Abertura de Demandas', s: 'OS (Serviços) / OFB (Bens) pelo Gestor' },
          { y: 188, t: '3. TRP (Provisório)', s: 'Emitido pelo Fiscal Técnico (conf. técnica)' },
          { y: 244, t: '4. TRD (Definitivo) + Pagto', s: 'Gestor + Fiscal Requisitante (NMS/SLA)' },
        ].map((box, i) => (
          <g key={box.t}>
            <rect x="538" y={box.y} width="228" height="44" rx="8" fill="#FFFFFF" stroke="#34D399" strokeWidth="1.8" />
            <text x="652" y={box.y + 18} textAnchor="middle" fill="#064E3B" fontSize="11.5" fontWeight="800">{box.t}</text>
            <text x="652" y={box.y + 34} textAnchor="middle" fill="#475569" fontSize="10">{box.s}</text>
            {i < 3 && (
              <line x1="652" y1={box.y + 44} x2="652" y2={box.y + 54} stroke="#059669" strokeWidth="2" markerEnd="url(#arr-in94)" />
            )}
          </g>
        ))}

        <rect x="538" y="302" width="228" height="40" rx="8" fill="#D1FAE5" />
        <text x="652" y="319" textAnchor="middle" fill="#065F46" fontSize="10.5" fontWeight="800">
          4 Papéis na GCT: Gestor + Fiscais
        </text>
        <text x="652" y="334" textAnchor="middle" fill="#047857" fontSize="10.5" fontWeight="700">
          Técnico, Requisitante e Administrativo
        </text>

        {/* BARRA TRANSVERSAL: MAPA DE GERENCIAMENTO DE RISCOS (MGR) */}
        <rect x="20" y="374" width="760" height="54" rx="12" fill="#FEF3C7" stroke="#D97706" strokeWidth="2.5" />
        <text x="400" y="397" textAnchor="middle" fill="#92400E" fontSize="13" fontWeight="900">
          MAPA DE GERENCIAMENTO DE RISCOS (MGR) — CONTÍNUO NAS 3 FASES!
        </text>
        <text x="400" y="417" textAnchor="middle" fill="#78350F" fontSize="11" fontWeight="700">
          Atualizado no fim do ETP, no fim do TR, após eventos relevantes e na Gestão do Contrato (GCT)
        </text>
      </svg>
    ),
  },
];
