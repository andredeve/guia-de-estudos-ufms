import type { StudyVisualDiagram } from '../../types/studyVisuals';

export const ESP_PROJECTS_SCRUM_VISUALS: StudyVisualDiagram[] = [
  // 1. Estruturas Organizacionais + 5 Grupos de Processos PMBOK (esp-04-1, esp-04-2)
  {
    id: 'esp-pmbok-structures-groups',
    itemIds: ['esp-04-1', 'esp-04-2'],
    topicMatchKeywords: ['pmbok', 'gerencia de projetos', 'conceito de projeto'],
    discipline: 'ESP',
    badge: 'Espectro & Curva',
    title: 'Estruturas Organizacionais (Autoridade do GP) e 5 Grupos de Processos PMBOK',
    subtitle:
      'Como o poder do Gerente de Projetos cresce da estrutura Funcional até a Projetizada + sobreposição dos 5 grupos no ciclo de vida.',
    takeaway:
      'Na Funcional o GP quase não tem autoridade (coordenador/expedidor); na Matricial Balanceada divide autoridade; na Projetizada o GP manda e a equipe é dedicada!',
    renderSvg: () => (
      <svg viewBox="0 0 800 440" className="w-full h-auto" role="img" aria-label="Estruturas Organizacionais e Grupos de Processos PMBOK">
        <defs>
          <linearGradient id="gpAuthGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#94A3B8" />
            <stop offset="50%" stopColor="#3B82F6" />
            <stop offset="100%" stopColor="#059669" />
          </linearGradient>
        </defs>
        <rect width="800" height="440" rx="16" fill="#F8FAFC" />

        <text x="36" y="34" fill="#0F172A" fontSize="14" fontWeight="800">
          1. Espectro de Autoridade do Gerente de Projetos (GP) por Estrutura Organizacional
        </text>

        <rect x="36" y="50" width="728" height="12" rx="6" fill="url(#gpAuthGrad)" />
        <text x="36" y="78" fill="#475569" fontSize="11" fontWeight="700">← Poder no Gerente Funcional</text>
        <text x="764" y="78" textAnchor="end" fill="#047857" fontSize="11" fontWeight="700">Poder Máximo no Gerente de Projetos (GP) →</text>

        {[
          { x: 36, name: 'Funcional', auth: 'Nenhuma / Baixa', bud: 'Ger. Funcional', bg: '#F1F5F9', bd: '#64748B' },
          { x: 184, name: 'Matricial Fraca', auth: 'Baixa (Coord.)', bud: 'Ger. Funcional', bg: '#EFF6FF', bd: '#60A5FA' },
          { x: 332, name: 'Matr. Balanceada', auth: 'Baixa a Moderada', bud: 'Compartilhado', bg: '#DBEAFE', bd: '#2563EB' },
          { x: 480, name: 'Matricial Forte', auth: 'Moderada a Alta', bud: 'Ger. Projeto', bg: '#EDE9FE', bd: '#7C3AED' },
          { x: 628, name: 'Projetizada', auth: 'Alta / Total', bud: 'Ger. Projeto', bg: '#DCFCE7', bd: '#059669' },
        ].map((s) => (
          <g key={s.name}>
            <rect x={s.x} y="92" width="136" height="90" rx="12" fill={s.bg} stroke={s.bd} strokeWidth="2" />
            <text x={s.x + 68} y="116" textAnchor="middle" fill="#0F172A" fontSize="12" fontWeight="800">{s.name}</text>
            <text x={s.x + 68} y="138" textAnchor="middle" fill="#334155" fontSize="10.5" fontWeight="700">GP: {s.auth}</text>
            <text x={s.x + 68} y="158" textAnchor="middle" fill="#475569" fontSize="10">Orçamento:</text>
            <text x={s.x + 68} y="172" textAnchor="middle" fill="#0F172A" fontSize="10" fontWeight="700">{s.bud}</text>
          </g>
        ))}

        {/* Parte 2: 5 Grupos de Processos */}
        <line x1="36" y1="204" x2="764" y2="204" stroke="#E2E8F0" strokeWidth="1.5" />
        <text x="36" y="230" fill="#0F172A" fontSize="14" fontWeight="800">
          2. Os 5 Grupos de Processos PMBOK (NÃO são fases sequenciais — eles se sobrepõem!)
        </text>

        {/* Eixos da curva */}
        <line x1="66" y1="392" x2="755" y2="392" stroke="#475569" strokeWidth="2" />
        <line x1="66" y1="392" x2="66" y2="250" stroke="#475569" strokeWidth="2" />
        <text x="410" y="416" textAnchor="middle" fill="#475569" fontSize="11.5" fontWeight="700">
          Tempo do Projeto (Início → Fim) →
        </text>
        <text
          x="38"
          y="322"
          textAnchor="middle"
          fill="#475569"
          fontSize="11"
          fontWeight="700"
          transform="rotate(-90 38 322)"
        >
          Nível de Esforço
        </text>

        {/* Curvas sobrepostas */}
        {/* Iniciação */}
        <path d="M 70 390 Q 125 300 205 390" fill="none" stroke="#2563EB" strokeWidth="3" />
        <text x="128" y="330" textAnchor="middle" fill="#1D4ED8" fontSize="11" fontWeight="800">Iniciação</text>

        {/* Planejamento */}
        <path d="M 115 390 C 195 270, 315 270, 560 390" fill="none" stroke="#7C3AED" strokeWidth="3" />
        <text x="275" y="290" textAnchor="middle" fill="#5B21B6" fontSize="11.5" fontWeight="800">Planejamento</text>

        {/* Execução (pico mais alto) */}
        <path d="M 185 390 C 310 242, 535 242, 665 390" fill="none" stroke="#059669" strokeWidth="3.5" />
        <text x="435" y="274" textAnchor="middle" fill="#047857" fontSize="12" fontWeight="900">Execução (maior esforço/custo)</text>

        {/* Monitoramento e Controle (de ponta a ponta) */}
        <path d="M 75 384 C 190 322, 600 322, 740 384" fill="none" stroke="#D97706" strokeWidth="2.8" strokeDasharray="7 4" />
        <rect x="330" y="332" width="215" height="22" rx="6" fill="#FEF3C7" stroke="#D97706" />
        <text x="437" y="347" textAnchor="middle" fill="#92400E" fontSize="10.5" fontWeight="800">
          Monitoramento e Controle (ponta a ponta)
        </text>

        {/* Encerramento */}
        <path d="M 595 390 Q 675 302 745 390" fill="none" stroke="#E11D48" strokeWidth="3" />
        <text x="688" y="330" textAnchor="middle" fill="#BE123C" fontSize="11" fontWeight="800">Encerramento</text>
      </svg>
    ),
  },

  // 2. EAP / WBS — Estrutura Analítica do Projeto (esp-04-3)
  {
    id: 'esp-eap-wbs-tree',
    itemIds: ['esp-04-3'],
    topicMatchKeywords: ['escopo', 'eap', 'wbs'],
    discipline: 'ESP',
    badge: 'Árvore Hierárquica',
    title: 'EAP / WBS (Estrutura Analítica do Projeto) — Regra dos 100%',
    subtitle:
      'Decomposição orientada a ENTREGAS (substantivos), nunca a tarefas/verbos; folha = Pacote de Trabalho.',
    takeaway:
      'Regra dos 100%: a soma dos níveis filhos deve representar EXATAMENTE 100% do escopo do pai — nada a menos, nada fora do escopo (sem Gold Plating)!',
    renderSvg: () => (
      <svg viewBox="0 0 800 410" className="w-full h-auto" role="img" aria-label="Árvore EAP WBS com Regra dos 100%">
        <rect width="800" height="410" rx="16" fill="#F8FAFC" />

        {/* Nível 1: Projeto */}
        <rect x="240" y="24" width="320" height="54" rx="12" fill="#0F172A" />
        <text x="400" y="47" textAnchor="middle" fill="#93C5FD" fontSize="11" fontWeight="700">NÍVEL 1 — PROJETO (100%)</text>
        <text x="400" y="66" textAnchor="middle" fill="#FFFFFF" fontSize="13.5" fontWeight="800">1.0 Novo Portal Acadêmico UFMS</text>

        {/* Linhas Nível 1 -> Nível 2 */}
        <line x1="400" y1="78" x2="400" y2="104" stroke="#475569" strokeWidth="2.2" />
        <line x1="145" y1="104" x2="655" y2="104" stroke="#475569" strokeWidth="2.2" />
        <line x1="145" y1="104" x2="145" y2="124" stroke="#475569" strokeWidth="2.2" />
        <line x1="400" y1="104" x2="400" y2="124" stroke="#475569" strokeWidth="2.2" />
        <line x1="655" y1="104" x2="655" y2="124" stroke="#475569" strokeWidth="2.2" />

        {/* Nível 2: Entregas / Contas de Controle */}
        {[
          { x: 40, code: '1.1 Gerenciamento', sub: 'Conta de Controle', bg: '#EDE9FE', bd: '#7C3AED' },
          { x: 295, code: '1.2 Módulo Matrícula', sub: 'Conta de Controle', bg: '#DBEAFE', bd: '#2563EB' },
          { x: 550, code: '1.3 Implantação', sub: 'Conta de Controle', bg: '#DCFCE7', bd: '#059669' },
        ].map((n) => (
          <g key={n.code}>
            <rect x={n.x} y="124" width="210" height="54" rx="10" fill={n.bg} stroke={n.bd} strokeWidth="2" />
            <text x={n.x + 105} y="148" textAnchor="middle" fill="#0F172A" fontSize="12.5" fontWeight="800">{n.code}</text>
            <text x={n.x + 105} y="166" textAnchor="middle" fill="#475569" fontSize="10.5">{n.sub}</text>
          </g>
        ))}

        {/* Linhas Nível 2 -> Nível 3 (Pacotes de Trabalho) */}
        {[
          { px: 145, c1: 85, c2: 205 },
          { px: 400, c1: 340, c2: 460 },
          { px: 655, c1: 595, c2: 715 },
        ].map((g) => (
          <g key={g.px}>
            <line x1={g.px} y1="178" x2={g.px} y2="202" stroke="#64748B" strokeWidth="1.8" />
            <line x1={g.c1} y1="202" x2={g.c2} y2="202" stroke="#64748B" strokeWidth="1.8" />
            <line x1={g.c1} y1="202" x2={g.c1} y2="222" stroke="#64748B" strokeWidth="1.8" />
            <line x1={g.c2} y1="202" x2={g.c2} y2="222" stroke="#64748B" strokeWidth="1.8" />
          </g>
        ))}

        {/* Nível 3: Pacotes de Trabalho */}
        {[
          { x: 28, code: '1.1.1', name: 'TAP & Plano', bd: '#7C3AED' },
          { x: 148, code: '1.1.2', name: 'Relatórios', bd: '#7C3AED' },
          { x: 283, code: '1.2.1', name: 'API Matrícula', bd: '#2563EB' },
          { x: 403, code: '1.2.2', name: 'Portal Web', bd: '#2563EB' },
          { x: 538, code: '1.3.1', name: 'Migração BD', bd: '#059669' },
          { x: 658, code: '1.3.2', name: 'Treinamento', bd: '#059669' },
        ].map((wp) => (
          <g key={wp.code}>
            <rect x={wp.x} y="222" width="114" height="58" rx="10" fill="#FFFFFF" stroke={wp.bd} strokeWidth="2" />
            <text x={wp.x + 57} y="244" textAnchor="middle" fill={wp.bd} fontSize="11" fontWeight="900">{wp.code}</text>
            <text x={wp.x + 57} y="263" textAnchor="middle" fill="#1E293B" fontSize="11" fontWeight="700">{wp.name}</text>
          </g>
        ))}

        {/* Destaque Folha = Pacote de Trabalho */}
        <rect x="28" y="294" width="744" height="30" rx="8" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="1.5" />
        <text x="400" y="313" textAnchor="middle" fill="#92400E" fontSize="11.5" fontWeight="800">
          ↑ Nível mais baixo da EAP = PACOTE DE TRABALHO (onde se estimam custo e duração; acompanhado pelo Dicionário da EAP)
        </text>

        {/* Linha de Base do Escopo */}
        <rect x="28" y="338" width="744" height="52" rx="12" fill="#EFF6FF" stroke="#2563EB" strokeWidth="2" />
        <text x="400" y="360" textAnchor="middle" fill="#1E3A8A" fontSize="12.5" fontWeight="900">
          LINHA DE BASE DO ESCOPO (3 Componentes Obrigatórios no PMBOK):
        </text>
        <text x="400" y="379" textAnchor="middle" fill="#1D4ED8" fontSize="11.5" fontWeight="700">
          1. Declaração do Escopo do Projeto   +   2. EAP (WBS)   +   3. Dicionário da EAP
        </text>
      </svg>
    ),
  },

  // 3. Cronograma: Rede CPM / PDM + 4 Relações + Curva EVM (esp-04-4)
  {
    id: 'esp-cpm-pdm-evm',
    itemIds: ['esp-04-4'],
    topicMatchKeywords: ['tempo', 'cronograma', 'cpm', 'evm', 'caminho critico'],
    discipline: 'ESP',
    badge: 'Rede CPM & EVM',
    title: 'Diagrama de Rede CPM (Caminho Crítico), 4 Relações PDM e Curva EVM',
    subtitle:
      'Como ler um nó CPM (ES/EF/LS/LF/FT), identificar o caminho mais longo (FT = 0) e interpretar SPI/CPI.',
    takeaway:
      'Caminho Crítico = caminho MAIS LONGO da rede, com Folga Total (FT) = 0. Na EVM: SPI = EV ÷ PV (Prazo) e CPI = EV ÷ AC (Custo) — ambos ideais quando ≥ 1,0!',
    renderSvg: () => (
      <svg viewBox="0 0 800 450" className="w-full h-auto" role="img" aria-label="Diagrama CPM, Relações PDM e EVM">
        <defs>
          <marker id="arr-cpm-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#DC2626" />
          </marker>
          <marker id="arr-cpm-gray" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748B" />
          </marker>
        </defs>
        <rect width="800" height="450" rx="16" fill="#F8FAFC" />

        <text x="32" y="30" fill="#0F172A" fontSize="13.5" fontWeight="800">
          1. Rede CPM — Caminho Crítico em Vermelho (A → D → E → F = 15 dias | FT = 0)
        </text>

        {/* Legenda do nó */}
        <rect x="612" y="14" width="160" height="50" rx="8" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.5" />
        <text x="692" y="32" textAnchor="middle" fill="#1E293B" fontSize="10" fontWeight="800">ES | Dur | EF</text>
        <line x1="616" y1="38" x2="768" y2="38" stroke="#CBD5E1" />
        <text x="692" y="54" textAnchor="middle" fill="#64748B" fontSize="10" fontWeight="700">LS | FT | LF</text>

        {/* Nó A (Crítico) */}
        <g transform="translate(36, 114)">
          <rect width="108" height="58" rx="10" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2.5" />
          <text x="54" y="18" textAnchor="middle" fill="#991B1B" fontSize="10.5" fontWeight="800">0 | 3d | 3</text>
          <text x="54" y="35" textAnchor="middle" fill="#7F1D1D" fontSize="12" fontWeight="900">Ativ. A</text>
          <text x="54" y="51" textAnchor="middle" fill="#DC2626" fontSize="10" fontWeight="800">0 | FT=0 | 3</text>
        </g>

        {/* Caminho Superior (Não Crítico: B e C = 12 dias, FT=3) */}
        <g transform="translate(216, 62)">
          <rect width="114" height="58" rx="10" fill="#FFFFFF" stroke="#64748B" strokeWidth="2" />
          <text x="57" y="18" textAnchor="middle" fill="#334155" fontSize="10.5" fontWeight="700">3 | 4d | 7</text>
          <text x="57" y="35" textAnchor="middle" fill="#0F172A" fontSize="12" fontWeight="800">Ativ. B</text>
          <text x="57" y="51" textAnchor="middle" fill="#2563EB" fontSize="10" fontWeight="700">6 | FT=3 | 10</text>
        </g>

        <g transform="translate(410, 62)">
          <rect width="114" height="58" rx="10" fill="#FFFFFF" stroke="#64748B" strokeWidth="2" />
          <text x="57" y="18" textAnchor="middle" fill="#334155" fontSize="10.5" fontWeight="700">7 | 2d | 9</text>
          <text x="57" y="35" textAnchor="middle" fill="#0F172A" fontSize="12" fontWeight="800">Ativ. C</text>
          <text x="57" y="51" textAnchor="middle" fill="#2563EB" fontSize="10" fontWeight="700">10 | FT=3 | 12</text>
        </g>

        {/* Caminho Inferior (CRÍTICO: D e E = 15 dias, FT=0) */}
        <g transform="translate(216, 168)">
          <rect width="114" height="58" rx="10" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2.5" />
          <text x="57" y="18" textAnchor="middle" fill="#991B1B" fontSize="10.5" fontWeight="800">3 | 5d | 8</text>
          <text x="57" y="35" textAnchor="middle" fill="#7F1D1D" fontSize="12" fontWeight="900">Ativ. D</text>
          <text x="57" y="51" textAnchor="middle" fill="#DC2626" fontSize="10" fontWeight="800">3 | FT=0 | 8</text>
        </g>

        <g transform="translate(410, 168)">
          <rect width="114" height="58" rx="10" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2.5" />
          <text x="57" y="18" textAnchor="middle" fill="#991B1B" fontSize="10.5" fontWeight="800">8 | 4d | 12</text>
          <text x="57" y="35" textAnchor="middle" fill="#7F1D1D" fontSize="12" fontWeight="900">Ativ. E</text>
          <text x="57" y="51" textAnchor="middle" fill="#DC2626" fontSize="10" fontWeight="800">8 | FT=0 | 12</text>
        </g>

        {/* Nó F (Crítico) */}
        <g transform="translate(612, 114)">
          <rect width="114" height="58" rx="10" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2.5" />
          <text x="57" y="18" textAnchor="middle" fill="#991B1B" fontSize="10.5" fontWeight="800">12 | 3d | 15</text>
          <text x="57" y="35" textAnchor="middle" fill="#7F1D1D" fontSize="12" fontWeight="900">Ativ. F</text>
          <text x="57" y="51" textAnchor="middle" fill="#DC2626" fontSize="10" fontWeight="800">12 | FT=0 | 15</text>
        </g>

        {/* Setas da Rede */}
        <line x1="146" y1="130" x2="212" y2="95" stroke="#64748B" strokeWidth="2" markerEnd="url(#arr-cpm-gray)" />
        <line x1="332" y1="91" x2="406" y2="91" stroke="#64748B" strokeWidth="2" markerEnd="url(#arr-cpm-gray)" />
        <line x1="526" y1="95" x2="608" y2="132" stroke="#64748B" strokeWidth="2" markerEnd="url(#arr-cpm-gray)" />

        <line x1="146" y1="156" x2="212" y2="195" stroke="#DC2626" strokeWidth="3" markerEnd="url(#arr-cpm-red)" />
        <line x1="332" y1="197" x2="406" y2="197" stroke="#DC2626" strokeWidth="3" markerEnd="url(#arr-cpm-red)" />
        <line x1="526" y1="195" x2="608" y2="156" stroke="#DC2626" strokeWidth="3" markerEnd="url(#arr-cpm-red)" />

        {/* Parte Inferior: 4 Relações PDM + EVM */}
        <line x1="32" y1="246" x2="768" y2="246" stroke="#E2E8F0" strokeWidth="1.5" />

        {/* Esquerda: 4 Relações PDM */}
        <text x="32" y="272" fill="#0F172A" fontSize="13.5" fontWeight="800">
          2. As 4 Relações Lógicas do PDM
        </text>
        {[
          { y: 286, tag: 'TI (FS)', desc: 'Término-Início (Padrão): B inicia após A terminar', bg: '#DBEAFE', c: '#1E40AF' },
          { y: 322, tag: 'II (SS)', desc: 'Início-Início: B inicia quando A inicia (paralelo)', bg: '#EDE9FE', c: '#5B21B6' },
          { y: 358, tag: 'TT (FF)', desc: 'Término-Término: B só termina quando A terminar', bg: '#ECFDF5', c: '#065F46' },
          { y: 394, tag: 'IT (SF)', desc: 'Início-Término (Mais rara): B termina quando A inicia', bg: '#FEF3C7', c: '#92400E' },
        ].map((r) => (
          <g key={r.tag}>
            <rect x="32" y={r.y} width="70" height="28" rx="6" fill={r.bg} />
            <text x="67" y={r.y + 18} textAnchor="middle" fill={r.c} fontSize="11" fontWeight="900">{r.tag}</text>
            <text x="112" y={r.y + 18} fill="#334155" fontSize="11.5" fontWeight="600">{r.desc}</text>
          </g>
        ))}

        {/* Direita: Gráfico EVM */}
        <line x1="436" y1="256" x2="436" y2="432" stroke="#CBD5E1" strokeDasharray="4 4" />
        <text x="454" y="272" fill="#0F172A" fontSize="13.5" fontWeight="800">
          3. Gráfico EVM (Projeto Atrasado e Caro)
        </text>

        <line x1="472" y1="396" x2="758" y2="396" stroke="#475569" strokeWidth="2" />
        <line x1="472" y1="396" x2="472" y2="288" stroke="#475569" strokeWidth="2" />

        {/* PV (Planejado) */}
        <path d="M 472 394 C 530 385, 610 340, 745 294" fill="none" stroke="#2563EB" strokeWidth="2.5" strokeDasharray="5 4" />
        <text x="748" y="294" fill="#1D4ED8" fontSize="11" fontWeight="800">PV</text>

        {/* AC (Custo Real - Acima!) */}
        <path d="M 472 394 C 525 370, 580 330, 645 304" fill="none" stroke="#DC2626" strokeWidth="3" />
        <text x="652" y="302" fill="#DC2626" fontSize="11" fontWeight="800">AC (Custo)</text>

        {/* EV (Valor Agregado - Abaixo!) */}
        <path d="M 472 394 C 530 388, 585 372, 645 356" fill="none" stroke="#059669" strokeWidth="3" />
        <text x="652" y="360" fill="#059669" fontSize="11" fontWeight="800">EV (Agregado)</text>

        {/* Linha de Data de Status */}
        <line x1="645" y1="292" x2="645" y2="396" stroke="#94A3B8" strokeDasharray="3 3" />
        <text x="610" y="418" textAnchor="middle" fill="#334155" fontSize="10.5" fontWeight="800">
          EV &lt; PV (SPI &lt; 1: Atrasado)  •  EV &lt; AC (CPI &lt; 1: Estouro)
        </text>
      </svg>
    ),
  },

  // 4. Matriz de Riscos 5x5 + Respostas a Ameaças vs Oportunidades (esp-04-5)
  {
    id: 'esp-risk-matrix-responses',
    itemIds: ['esp-04-5'],
    topicMatchKeywords: ['riscos', 'probabilidade', 'ameacas'],
    discipline: 'ESP',
    badge: 'Matriz 5×5 & Tabela',
    title: 'Matriz de Probabilidade × Impacto (5×5) e Estratégias de Resposta a Riscos',
    subtitle:
      'Mapa de calor para priorização qualitativa + simetria exata das respostas para Ameaças (negativos) e Oportunidades (positivos).',
    takeaway:
      'Risco no PMBOK pode ser NEGATIVO (Ameaça) ou POSITIVO (Oportunidade)! Transferir é para ameaças (ex.: seguro); Compartilhar é o par simétrico para oportunidades (ex.: consórcio).',
    renderSvg: () => {
      const colors = [
        ['#FEF08A', '#FDBA74', '#FCA5A5', '#EF4444', '#DC2626'],
        ['#D9F99D', '#FEF08A', '#FDBA74', '#FCA5A5', '#EF4444'],
        ['#BBF7D0', '#D9F99D', '#FEF08A', '#FDBA74', '#FCA5A5'],
        ['#86EFAC', '#BBF7D0', '#D9F99D', '#FEF08A', '#FDBA74'],
        ['#4ADE80', '#86EFAC', '#BBF7D0', '#D9F99D', '#FEF08A'],
      ];
      return (
        <svg viewBox="0 0 800 410" className="w-full h-auto" role="img" aria-label="Matriz de Riscos 5x5 e Estratégias de Resposta">
          <rect width="800" height="410" rx="16" fill="#F8FAFC" />

          {/* ESQUERDA: MATRIZ 5x5 */}
          <text x="195" y="34" textAnchor="middle" fill="#0F172A" fontSize="13.5" fontWeight="800">
            1. Matriz Probabilidade × Impacto
          </text>

          <text
            x="30"
            y="205"
            textAnchor="middle"
            fill="#334155"
            fontSize="11.5"
            fontWeight="800"
            transform="rotate(-90 30 205)"
          >
            PROBABILIDADE ↑
          </text>

          {colors.map((row, r) =>
            row.map((hex, c) => {
              const x = 66 + c * 52;
              const y = 56 + r * 52;
              const score = (5 - r) * (c + 1);
              return (
                <g key={`${r}-${c}`}>
                  <rect x={x} y={y} width="48" height="48" rx="6" fill={hex} stroke="#FFFFFF" strokeWidth="2" />
                  <text
                    x={x + 24}
                    y={y + 29}
                    textAnchor="middle"
                    fill={score >= 16 ? '#FFFFFF' : '#1E293B'}
                    fontSize="12"
                    fontWeight="800"
                  >
                    {score}
                  </text>
                </g>
              );
            }),
          )}

          {['1', '2', '3', '4', '5'].map((n, i) => (
            <text key={`x-${n}`} x={90 + i * 52} y="334" textAnchor="middle" fill="#475569" fontSize="11" fontWeight="700">
              {n}
            </text>
          ))}
          {['5', '4', '3', '2', '1'].map((n, i) => (
            <text key={`y-${n}`} x="52" y={84 + i * 52} textAnchor="middle" fill="#475569" fontSize="11" fontWeight="700">
              {n}
            </text>
          ))}
          <text x="195" y="356" textAnchor="middle" fill="#334155" fontSize="11.5" fontWeight="800">
            IMPACTO →
          </text>
          <text x="195" y="384" textAnchor="middle" fill="#64748B" fontSize="10.5">
            Verde: Baixo • Amarelo: Médio • Vermelho: Crítico (Ação Imediata)
          </text>

          {/* DIREITA: RESPOSTAS SIMÉTRICAS */}
          <text x="570" y="34" textAnchor="middle" fill="#0F172A" fontSize="13.5" fontWeight="800">
            2. Respostas Simétricas (PMBOK 6ª Ed.)
          </text>

          {/* Cabeçalhos */}
          <rect x="372" y="52" width="190" height="32" rx="8" fill="#DC2626" />
          <text x="467" y="73" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="800">AMEAÇAS (Negativos)</text>

          <rect x="578" y="52" width="194" height="32" rx="8" fill="#059669" />
          <text x="675" y="73" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="800">OPORTUNIDADES (Positivos)</text>

          {[
            { y: 94, a: 'Prevenir (Eliminar)', ad: 'Zera prob. ou impacto', o: 'Explorar (Garantir)', od: 'Garante 100% ocorrência' },
            { y: 150, a: 'Transferir', ad: 'Passa a 3º (seguro/multa)', o: 'Compartilhar', od: 'Parceria / joint venture' },
            { y: 206, a: 'Mitigar', ad: 'Reduz prob. ou impacto', o: 'Melhorar (Aumentar)', od: 'Eleva prob. ou impacto' },
            { y: 262, a: 'Aceitar', ad: 'Passiva ou ativa (reserva)', o: 'Aceitar', od: 'Aproveitar se acontecer' },
            { y: 318, a: 'Escalar', ad: 'Fora da alçada do GP', o: 'Escalar', od: 'Levar ao programa/portfólio' },
          ].map((pair) => (
            <g key={pair.a}>
              <rect x="372" y={pair.y} width="190" height="46" rx="10" fill="#FFF1F2" stroke="#FDA4AF" strokeWidth="1.5" />
              <text x="467" y={pair.y + 19} textAnchor="middle" fill="#9F1239" fontSize="12" fontWeight="800">{pair.a}</text>
              <text x="467" y={pair.y + 36} textAnchor="middle" fill="#BE123C" fontSize="10.5">{pair.ad}</text>

              <text x="570" y={pair.y + 27} textAnchor="middle" fill="#64748B" fontSize="13" fontWeight="800">↔</text>

              <rect x="578" y={pair.y} width="194" height="46" rx="10" fill="#ECFDF5" stroke="#6EE7B7" strokeWidth="1.5" />
              <text x="675" y={pair.y + 19} textAnchor="middle" fill="#065F46" fontSize="12" fontWeight="800">{pair.o}</text>
              <text x="675" y={pair.y + 36} textAnchor="middle" fill="#047857" fontSize="10.5">{pair.od}</text>
            </g>
          ))}
        </svg>
      );
    },
  },

  // 5. Framework Scrum Completo — Guia 2020 (esp-05-1, esp-05-2)
  {
    id: 'esp-scrum-framework-2020',
    itemIds: ['esp-05-1', 'esp-05-2'],
    topicMatchKeywords: ['scrum', 'papeis', 'sprint'],
    discipline: 'ESP',
    badge: 'Framework Oficial',
    title: 'Framework Scrum Completo (Guia 2020) — 3 Papéis, 3 Artefatos e 5 Eventos',
    subtitle:
      'Fluxo visual completo da Sprint com compromissos dos artefatos e timeboxes máximos para Sprints de 1 mês.',
    takeaway:
      'Regra 3-3-5 do Scrum 2020: 3 Responsabilidades (PO, SM, Developers), 3 Artefatos + Compromissos (Product Backlog→Meta do Produto, Sprint Backlog→Meta da Sprint, Incremento→DoD) e 5 Eventos (Sprint + 4 internos)!',
    renderSvg: () => (
      <svg viewBox="0 0 800 440" className="w-full h-auto" role="img" aria-label="Framework Scrum Guia 2020">
        <defs>
          <marker id="arr-scrum" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563EB" />
          </marker>
          <marker id="arr-scrum-em" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#059669" />
          </marker>
        </defs>
        <rect width="800" height="440" rx="16" fill="#F8FAFC" />

        {/* Topo: 3 Pilares + Scrum Team */}
        <rect x="24" y="18" width="752" height="52" rx="12" fill="#0F172A" />
        <text x="400" y="39" textAnchor="middle" fill="#93C5FD" fontSize="11.5" fontWeight="800">
          3 PILARES DO EMPIRISMO: TRANSPARÊNCIA • INSPEÇÃO • ADAPTAÇÃO
        </text>
        <text x="400" y="59" textAnchor="middle" fill="#F8FAFC" fontSize="11.5" fontWeight="700">
          Scrum Team (≤ 10 pessoas, multifuncional e autogerenciável):  Product Owner (1)  •  Scrum Master (1)  •  Developers
        </text>

        {/* Product Backlog */}
        <rect x="24" y="128" width="132" height="162" rx="12" fill="#EFF6FF" stroke="#2563EB" strokeWidth="2.5" />
        <text x="90" y="152" textAnchor="middle" fill="#1E3A8A" fontSize="12" fontWeight="900">Product Backlog</text>
        <rect x="38" y="164" width="104" height="18" rx="4" fill="#2563EB" />
        <rect x="38" y="188" width="104" height="18" rx="4" fill="#60A5FA" />
        <rect x="38" y="212" width="104" height="18" rx="4" fill="#93C5FD" />
        <text x="90" y="252" textAnchor="middle" fill="#1D4ED8" fontSize="10" fontWeight="800">Compromisso:</text>
        <text x="90" y="267" textAnchor="middle" fill="#1E3A8A" fontSize="10.5" fontWeight="700">Meta do Produto</text>
        <text x="90" y="282" textAnchor="middle" fill="#64748B" fontSize="9.5">Dono: PO</text>

        {/* Seta -> Planning */}
        <line x1="158" y1="208" x2="184" y2="208" stroke="#2563EB" strokeWidth="2.5" markerEnd="url(#arr-scrum)" />

        {/* Sprint Planning */}
        <rect x="188" y="154" width="112" height="108" rx="12" fill="#EDE9FE" stroke="#7C3AED" strokeWidth="2" />
        <text x="244" y="182" textAnchor="middle" fill="#4C1D95" fontSize="12" fontWeight="800">Sprint</text>
        <text x="244" y="198" textAnchor="middle" fill="#4C1D95" fontSize="12" fontWeight="800">Planning</text>
        <text x="244" y="220" textAnchor="middle" fill="#6D28D9" fontSize="10.5" fontWeight="700">Máx. 8h</text>
        <text x="244" y="236" textAnchor="middle" fill="#5B21B6" fontSize="9.5">Por quê? O quê?</text>
        <text x="244" y="249" textAnchor="middle" fill="#5B21B6" fontSize="9.5">Como?</text>

        {/* Seta -> Sprint Backlog */}
        <line x1="302" y1="208" x2="326" y2="208" stroke="#2563EB" strokeWidth="2.5" markerEnd="url(#arr-scrum)" />

        {/* Sprint Backlog */}
        <rect x="330" y="148" width="114" height="120" rx="12" fill="#ECFEFF" stroke="#0891B2" strokeWidth="2" />
        <text x="387" y="172" textAnchor="middle" fill="#164E63" fontSize="12" fontWeight="900">Sprint Backlog</text>
        <text x="387" y="196" textAnchor="middle" fill="#0E7490" fontSize="10">Itens selecionados</text>
        <text x="387" y="211" textAnchor="middle" fill="#0E7490" fontSize="10">+ Plano de entrega</text>
        <text x="387" y="234" textAnchor="middle" fill="#155E75" fontSize="10" fontWeight="800">Compromisso:</text>
        <text x="387" y="249" textAnchor="middle" fill="#164E63" fontSize="10.5" fontWeight="700">Meta da Sprint</text>
        <text x="387" y="262" textAnchor="middle" fill="#64748B" fontSize="9.5">Dono: Developers</text>

        {/* Grande Ciclo da Sprint */}
        <circle cx="534" cy="208" r="66" fill="#FFFFFF" stroke="#2563EB" strokeWidth="4" />
        <text x="534" y="198" textAnchor="middle" fill="#1E3A8A" fontSize="14.5" fontWeight="900">SPRINT</text>
        <text x="534" y="217" textAnchor="middle" fill="#2563EB" fontSize="11.5" fontWeight="700">≤ 1 mês</text>
        <text x="534" y="234" textAnchor="middle" fill="#64748B" fontSize="10">(1 a 4 sem.)</text>

        {/* Daily Scrum (loop no topo da Sprint) */}
        <circle cx="534" cy="112" r="30" fill="#FEF3C7" stroke="#D97706" strokeWidth="2.5" />
        <text x="534" y="108" textAnchor="middle" fill="#92400E" fontSize="10.5" fontWeight="900">Daily</text>
        <text x="534" y="122" textAnchor="middle" fill="#B45309" fontSize="10" fontWeight="800">15 min</text>

        {/* Seta Sprint Backlog -> Sprint */}
        <line x1="446" y1="208" x2="464" y2="208" stroke="#2563EB" strokeWidth="2.5" markerEnd="url(#arr-scrum)" />

        {/* Seta Sprint -> Incremento */}
        <line x1="602" y1="208" x2="634" y2="208" stroke="#059669" strokeWidth="3" markerEnd="url(#arr-scrum-em)" />

        {/* Incremento */}
        <rect x="638" y="142" width="138" height="132" rx="12" fill="#DCFCE7" stroke="#059669" strokeWidth="2.5" />
        <text x="707" y="168" textAnchor="middle" fill="#064E3B" fontSize="13" fontWeight="900">Incremento</text>
        <text x="707" y="188" textAnchor="middle" fill="#047857" fontSize="10.5">Utilizável e pronto</text>
        <text x="707" y="203" textAnchor="middle" fill="#047857" fontSize="10.5">para entrega!</text>
        <rect x="652" y="218" width="110" height="42" rx="8" fill="#059669" />
        <text x="707" y="235" textAnchor="middle" fill="#D1FAE5" fontSize="9.5" fontWeight="700">Compromisso:</text>
        <text x="707" y="250" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="900">Def. of Done (DoD)</text>

        {/* Eventos de Fechamento (Review + Retrospective) */}
        <rect x="330" y="308" width="210" height="62" rx="12" fill="#EFF6FF" stroke="#3B82F6" strokeWidth="2" />
        <text x="435" y="331" textAnchor="middle" fill="#1E3A8A" fontSize="12" fontWeight="800">Sprint Review (Máx. 4h)</text>
        <text x="435" y="349" textAnchor="middle" fill="#1D4ED8" fontSize="10.5">Inspeciona o PRODUTO com</text>
        <text x="435" y="362" textAnchor="middle" fill="#1D4ED8" fontSize="10.5">stakeholders • Adapta Product Backlog</text>

        <rect x="562" y="308" width="214" height="62" rx="12" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="2" />
        <text x="669" y="331" textAnchor="middle" fill="#4C1D95" fontSize="12" fontWeight="800">Sprint Retrospective (Máx. 3h)</text>
        <text x="669" y="349" textAnchor="middle" fill="#6D28D9" fontSize="10.5">Inspeciona o PROCESSO e o time</text>
        <text x="669" y="362" textAnchor="middle" fill="#6D28D9" fontSize="10.5">Foco em qualidade e melhoria contínua</text>

        {/* Rodapé */}
        <rect x="24" y="388" width="752" height="34" rx="8" fill="#FEF3C7" stroke="#F59E0B" />
        <text x="400" y="409" textAnchor="middle" fill="#92400E" fontSize="11" fontWeight="800">
          Pegadinha clássica: Somente o PO tem autoridade para cancelar uma Sprint (se a Meta da Sprint se tornar obsoleta)!
        </text>
      </svg>
    ),
  },

  // 6. Requisitos, INVEST & Planning Poker (esp-05-3)
  {
    id: 'esp-invest-planning-poker',
    itemIds: ['esp-05-3'],
    topicMatchKeywords: ['estimativa', 'story points', 'invest'],
    discipline: 'ESP',
    badge: 'Cartão Visual Ágil',
    title: 'Acrônimo INVEST para Histórias de Usuário e Planning Poker (Fibonacci)',
    subtitle:
      'Estrutura padrão de User Story + os 6 critérios de qualidade de Bill Wake e escala relativa em Story Points.',
    takeaway:
      'Story Points medem esforço RELATIVO (complexidade + incerteza + volume), NÃO horas exatas! No INVEST, "N" = Negociável (nunca "Não-negociável").',
    renderSvg: () => (
      <svg viewBox="0 0 800 390" className="w-full h-auto" role="img" aria-label="Critérios INVEST e Planning Poker">
        <rect width="800" height="390" rx="16" fill="#F8FAFC" />

        {/* Bloco 1: INVEST */}
        <text x="32" y="34" fill="#0F172A" fontSize="14" fontWeight="800">
          1. Critérios INVEST (Bill Wake) para Boas Histórias de Usuário
        </text>

        {[
          { x: 32, l: 'I', t: 'Independent', d: 'Baixo acoplamento', bg: '#DBEAFE', c: '#1E40AF' },
          { x: 158, l: 'N', t: 'Negotiable', d: 'Conversa aberta', bg: '#EDE9FE', c: '#5B21B6' },
          { x: 284, l: 'V', t: 'Valuable', d: 'Valor ao usuário', bg: '#DCFCE7', c: '#065F46' },
          { x: 410, l: 'E', t: 'Estimable', d: 'Pode ser estimada', bg: '#FEF3C7', c: '#92400E' },
          { x: 536, l: 'S', t: 'Small', d: 'Cabe na Sprint', bg: '#FFE4E6', c: '#9F1239' },
          { x: 662, l: 'T', t: 'Testable', d: 'Critérios claros', bg: '#ECFEFF', c: '#155E75' },
        ].map((item) => (
          <g key={item.l}>
            <rect x={item.x} y="50" width="114" height="114" rx="12" fill={item.bg} stroke={item.c} strokeWidth="2" />
            <circle cx={item.x + 57} cy="82" r="19" fill={item.c} />
            <text x={item.x + 57} y="88" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="900">{item.l}</text>
            <text x={item.x + 57} y="122" textAnchor="middle" fill="#0F172A" fontSize="12" fontWeight="800">{item.t}</text>
            <text x={item.x + 57} y="142" textAnchor="middle" fill="#334155" fontSize="10.5">{item.d}</text>
          </g>
        ))}

        {/* Bloco 2: Planning Poker (Cartas Fibonacci) */}
        <line x1="32" y1="188" x2="768" y2="188" stroke="#E2E8F0" strokeWidth="1.5" />
        <text x="32" y="216" fill="#0F172A" fontSize="14" fontWeight="800">
          2. Planning Poker — Escala Fibonacci Modificada (Estimativa Relativa em Consenso)
        </text>

        {['1', '2', '3', '5', '8', '13', '20', '40', '?'].map((card, i) => {
          const x = 44 + i * 80;
          const isBig = card === '20' || card === '40' || card === '?';
          return (
            <g key={card}>
              <rect
                x={x}
                y="234"
                width="64"
                height="86"
                rx="10"
                fill={isBig ? '#FFF1F2' : '#FFFFFF'}
                stroke={isBig ? '#E11D48' : '#2563EB'}
                strokeWidth="2.5"
              />
              <text
                x={x + 32}
                y="286"
                textAnchor="middle"
                fill={isBig ? '#BE123C' : '#1E3A8A'}
                fontSize="24"
                fontWeight="900"
              >
                {card}
              </text>
            </g>
          );
        })}

        <rect x="32" y="336" width="736" height="36" rx="10" fill="#0F172A" />
        <text x="400" y="358" textAnchor="middle" fill="#E2E8F0" fontSize="11.5" fontWeight="700">
          Cartas viradas SIMULTANEAMENTE (evita viés de ancoragem) • Divergência alta? Menor e maior justificam e revotam!
        </text>
      </svg>
    ),
  },

  // 7. Quadro Kanban + Limite WIP + CFD / Lei de Little (esp-05-4)
  {
    id: 'esp-kanban-cfd-burndown',
    itemIds: ['esp-05-4'],
    topicMatchKeywords: ['kanban', 'wip', 'burndown', 'tarefas', 'cfd'],
    discipline: 'ESP',
    badge: 'Kanban & Gráficos',
    title: 'Quadro Kanban (Sistema Puxado + WIP) e Diagrama de Fluxo Cumulativo (CFD)',
    subtitle:
      'Visualização do fluxo, limite de trabalho em progresso (WIP) e leitura direta da Lei de Little no CFD.',
    takeaway:
      'No CFD: Altura vertical = WIP; Largura horizontal = Cycle Time (CT); Inclinação = Throughput (TH). Pela Lei de Little (CT = WIP ÷ TH), reduzir WIP acelera as entregas!',
    renderSvg: () => (
      <svg viewBox="0 0 800 420" className="w-full h-auto" role="img" aria-label="Quadro Kanban e Diagrama CFD">
        <rect width="800" height="420" rx="16" fill="#F8FAFC" />

        {/* ESQUERDA: QUADRO KANBAN */}
        <text x="208" y="32" textAnchor="middle" fill="#0F172A" fontSize="13.5" fontWeight="800">
          1. Quadro Kanban (Sistema Puxado)
        </text>

        {[
          { x: 24, t: 'A Fazer', wip: '∞', cards: ['US-12', 'US-14', 'US-15'], bg: '#F1F5F9', bd: '#94A3B8', c: '#334155' },
          { x: 148, t: 'Fazendo', wip: 'WIP: 2', cards: ['US-10', 'US-11'], bg: '#EFF6FF', bd: '#2563EB', c: '#1E40AF' },
          { x: 272, t: 'Revisão', wip: 'WIP: 2', cards: ['US-09'], bg: '#FEF3C7', bd: '#D97706', c: '#92400E' },
        ].map((col) => (
          <g key={col.t}>
            <rect x={col.x} y="48" width="114" height="270" rx="12" fill={col.bg} stroke={col.bd} strokeWidth="2" />
            <text x={col.x + 57} y="70" textAnchor="middle" fill={col.c} fontSize="12" fontWeight="900">{col.t}</text>
            <rect x={col.x + 22} y="78" width="70" height="20" rx="6" fill={col.bd} />
            <text x={col.x + 57} y="92" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="800">{col.wip}</text>
            {col.cards.map((card, ci) => (
              <g key={card}>
                <rect x={col.x + 12} y={112 + ci * 56} width="90" height="44" rx="8" fill="#FFFFFF" stroke={col.bd} strokeWidth="1.5" />
                <text x={col.x + 57} y={138 + ci * 56} textAnchor="middle" fill="#0F172A" fontSize="11.5" fontWeight="800">{card}</text>
              </g>
            ))}
          </g>
        ))}

        <rect x="24" y="334" width="362" height="62" rx="10" fill="#DBEAFE" stroke="#3B82F6" />
        <text x="205" y="356" textAnchor="middle" fill="#1E3A8A" fontSize="11.5" fontWeight="800">
          Limite de WIP atingido? PARE de iniciar e AJUDE a terminar!
        </text>
        <text x="205" y="376" textAnchor="middle" fill="#1D4ED8" fontSize="10.5">
          Evita gargalos, reduz troca de contexto e diminui o Cycle Time.
        </text>

        {/* DIREITA: CFD (DIAGRAMA DE FLUXO CUMULATIVO) */}
        <line x1="406" y1="24" x2="406" y2="396" stroke="#CBD5E1" strokeDasharray="5 5" />
        <text x="600" y="32" textAnchor="middle" fill="#0F172A" fontSize="13.5" fontWeight="800">
          2. CFD (Lei de Little: CT = WIP ÷ TH)
        </text>

        {/* Eixos CFD */}
        <line x1="450" y1="310" x2="768" y2="310" stroke="#334155" strokeWidth="2" />
        <line x1="450" y1="310" x2="450" y2="62" stroke="#334155" strokeWidth="2" />

        {/* Faixa A Fazer */}
        <polygon points="452,308 452,210 755,80 755,308" fill="#CBD5E1" opacity="0.55" />
        {/* Faixa Em Progresso (WIP) */}
        <polygon points="452,308 490,260 755,140 755,308" fill="#60A5FA" opacity="0.6" />
        {/* Faixa Concluído (Done) */}
        <polygon points="452,308 545,308 755,200 755,308" fill="#10B981" opacity="0.75" />

        {/* Medição vertical = WIP */}
        <line x1="650" y1="188" x2="650" y2="254" stroke="#DC2626" strokeWidth="3" />
        <circle cx="650" cy="188" r="4" fill="#DC2626" />
        <circle cx="650" cy="254" r="4" fill="#DC2626" />
        <rect x="656" y="206" width="54" height="22" rx="5" fill="#DC2626" />
        <text x="683" y="221" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="900">WIP</text>

        {/* Medição horizontal = Cycle Time */}
        <line x1="560" y1="228" x2="650" y2="228" stroke="#7C3AED" strokeWidth="3" />
        <circle cx="560" cy="228" r="4" fill="#7C3AED" />
        <rect x="524" y="196" width="84" height="22" rx="5" fill="#7C3AED" />
        <text x="566" y="211" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="800">Cycle Time</text>

        {/* Rótulos das faixas */}
        <text x="515" y="160" fill="#475569" fontSize="11" fontWeight="800">Backlog</text>
        <text x="680" y="286" fill="#064E3B" fontSize="11.5" fontWeight="900">Done (Throughput ↗)</text>

        <rect x="424" y="334" width="352" height="62" rx="10" fill="#ECFDF5" stroke="#10B981" />
        <text x="600" y="356" textAnchor="middle" fill="#064E3B" fontSize="11.5" fontWeight="800">
          Faixas paralelas = fluxo estável!
        </text>
        <text x="600" y="376" textAnchor="middle" fill="#047857" fontSize="10.5">
          Se a faixa azul (WIP) alargar, há gargalo acumulando trabalho.
        </text>
      </svg>
    ),
  },
];
