import type { StudyVisualDiagram } from '../../types/studyVisuals';

export const RLM_VISUALS: StudyVisualDiagram[] = [
  // 1. Painel Visual dos 5 Conectivos Lógicos (rlm-01)
  {
    id: 'rlm-connectives-truth-rules',
    itemIds: ['rlm-01'],
    topicMatchKeywords: ['logica proposicional', 'conectivos', 'tabela-verdade'],
    discipline: 'RLM',
    badge: 'Tabela Visual',
    title: 'Os 5 Conectivos Lógicos e a "Regra de Ouro" da Tabela-Verdade',
    subtitle:
      'Em vez de decorar 20 linhas, memorize o caso especial (único V ou único F) de cada conectivo!',
    takeaway:
      'Condicional (p → q) SÓ é FALSA na "Vera Fischer" (V → F = F)! Em n proposições simples, o total de linhas da tabela-verdade é sempre 2ⁿ.',
    renderSvg: () => (
      <svg viewBox="0 0 800 390" className="w-full h-auto" role="img" aria-label="Os 5 Conectivos Lógicos e Regra de Ouro">
        <rect width="800" height="390" rx="16" fill="#F8FAFC" />

        {[
          {
            x: 24,
            sym: '∧',
            name: 'Conjunção',
            word: '"e"',
            rule: 'Só é V se\nAMBOS forem V',
            key: 'V ∧ V = V',
            bg: '#DBEAFE',
            bd: '#2563EB',
            chip: '#1D4ED8',
          },
          {
            x: 176,
            sym: '∨',
            name: 'Disjunção',
            word: '"ou"',
            rule: 'Só é F se\nAMBOS forem F',
            key: 'F ∨ F = F',
            bg: '#ECFEFF',
            bd: '#0891B2',
            chip: '#0E7490',
          },
          {
            x: 328,
            sym: '⊻',
            name: 'Disj. Exclusiva',
            word: '"ou... ou..."',
            rule: 'É V quando\nforem DIFERENTES',
            key: 'V ⊻ F = V',
            bg: '#EDE9FE',
            bd: '#7C3AED',
            chip: '#6D28D9',
          },
          {
            x: 480,
            sym: '→',
            name: 'Condicional',
            word: '"se... então"',
            rule: 'Só é F na\nVera Fischer!',
            key: 'V → F = F',
            bg: '#FFE4E6',
            bd: '#E11D48',
            chip: '#BE123C',
          },
          {
            x: 632,
            sym: '↔',
            name: 'Bicondicional',
            word: '"se e som. se"',
            rule: 'É V quando\nforem IGUAIS',
            key: 'V↔V | F↔F = V',
            bg: '#DCFCE7',
            bd: '#059669',
            chip: '#047857',
          },
        ].map((c) => {
          const lines = c.rule.split('\n');
          return (
            <g key={c.sym}>
              <rect x={c.x} y="24" width="142" height="248" rx="14" fill={c.bg} stroke={c.bd} strokeWidth="2.2" />
              <circle cx={c.x + 71} cy="68" r="26" fill={c.chip} />
              <text x={c.x + 71} y="78" textAnchor="middle" fill="#FFFFFF" fontSize="28" fontWeight="900">{c.sym}</text>
              <text x={c.x + 71} y="118" textAnchor="middle" fill="#0F172A" fontSize="13" fontWeight="900">{c.name}</text>
              <text x={c.x + 71} y="136" textAnchor="middle" fill="#475569" fontSize="11.5" fontWeight="700">{c.word}</text>
              <text x={c.x + 71} y="172" textAnchor="middle" fill="#1E293B" fontSize="11.5" fontWeight="700">{lines[0]}</text>
              <text x={c.x + 71} y="189" textAnchor="middle" fill="#1E293B" fontSize="11.5" fontWeight="800">{lines[1]}</text>
              <rect x={c.x + 14} y="216" width="114" height="34" rx="8" fill="#FFFFFF" stroke={c.bd} strokeWidth="1.5" />
              <text x={c.x + 71} y="238" textAnchor="middle" fill={c.chip} fontSize="12" fontWeight="900">{c.key}</text>
            </g>
          );
        })}

        {/* Rodapé: Tautologia, Contradição e Contingência */}
        <rect x="24" y="294" width="242" height="72" rx="12" fill="#ECFDF5" stroke="#059669" strokeWidth="2" />
        <text x="145" y="320" textAnchor="middle" fill="#064E3B" fontSize="13" fontWeight="900">TAUTOLOGIA</text>
        <text x="145" y="342" textAnchor="middle" fill="#047857" fontSize="11">Última coluna: 100% V (V, V, V, V)</text>

        <rect x="279" y="294" width="242" height="72" rx="12" fill="#FFF1F2" stroke="#E11D48" strokeWidth="2" />
        <text x="400" y="320" textAnchor="middle" fill="#9F1239" fontSize="13" fontWeight="900">CONTRADIÇÃO</text>
        <text x="400" y="342" textAnchor="middle" fill="#BE123C" fontSize="11">Última coluna: 100% F (F, F, F, F)</text>

        <rect x="534" y="294" width="242" height="72" rx="12" fill="#EFF6FF" stroke="#2563EB" strokeWidth="2" />
        <text x="655" y="320" textAnchor="middle" fill="#1E3A8A" fontSize="13" fontWeight="900">CONTINGÊNCIA</text>
        <text x="655" y="342" textAnchor="middle" fill="#1D4ED8" fontSize="11">Mistura de V e F na última coluna</text>
      </svg>
    ),
  },

  // 2. Negações & Equivalências + Quadrado dos Quantificadores (rlm-02, rlm-03)
  {
    id: 'rlm-negations-equivalences',
    itemIds: ['rlm-02', 'rlm-03'],
    topicMatchKeywords: ['negacao', 'equivalencias', 'de morgan', 'quantificadores'],
    discipline: 'RLM',
    badge: 'Mapa de Fórmulas',
    title: 'Mapa Mestre de Negações (De Morgan + MANÉ), Equivalências (NEYMAR) e Quantificadores',
    subtitle:
      'As transformações mais cobradas pela FAPEC lado a lado — nunca mais confunda NEGAÇÃO com EQUIVALÊNCIA de p → q!',
    takeaway:
      'Para NEGAR p → q, use MANÉ (MAntém 1ª, E, NEga 2ª: p ∧ ¬q — NUNCA outro "se... então"!). Para EQUIVALER p → q, use Contrapositiva (¬q → ¬p) ou NEYMAR (¬p ∨ q)!',
    renderSvg: () => (
      <svg viewBox="0 0 800 430" className="w-full h-auto" role="img" aria-label="Mapa de Negações, Equivalências e Quantificadores">
        <rect width="800" height="430" rx="16" fill="#F8FAFC" />

        {/* ESQUERDA: NEGAÇÕES */}
        <rect x="24" y="22" width="370" height="234" rx="14" fill="#FFF1F2" stroke="#E11D48" strokeWidth="2.2" />
        <rect x="24" y="22" width="370" height="36" rx="12" fill="#E11D48" />
        <text x="209" y="45" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="900">
          NEGAÇÃO (Muda o Valor Lógico!)
        </text>

        {[
          { y: 72, expr: '¬(p ∧ q)  ≡  ¬p ∨ ¬q', tag: 'De Morgan (E → OU)' },
          { y: 116, expr: '¬(p ∨ q)  ≡  ¬p ∧ ¬q', tag: 'De Morgan (OU → E)' },
          { y: 160, expr: '¬(p → q)  ≡  p ∧ ¬q', tag: '★ MANÉ (Mantém + E + Nega)' },
          { y: 204, expr: '¬(p ↔ q)  ≡  p ⊻ q', tag: 'Bicondicional ↔ Disj. Exclusiva' },
        ].map((r) => (
          <g key={r.expr}>
            <rect x="38" y={r.y} width="342" height="36" rx="8" fill="#FFFFFF" stroke="#FDA4AF" />
            <text x="50" y={r.y + 23} fill="#9F1239" fontSize="12.5" fontWeight="900">{r.expr}</text>
            <text x="370" y={r.y + 22} textAnchor="end" fill="#64748B" fontSize="10" fontWeight="700">{r.tag}</text>
          </g>
        ))}

        {/* DIREITA: EQUIVALÊNCIAS */}
        <rect x="406" y="22" width="370" height="234" rx="14" fill="#EFF6FF" stroke="#2563EB" strokeWidth="2.2" />
        <rect x="406" y="22" width="370" height="36" rx="12" fill="#2563EB" />
        <text x="591" y="45" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="900">
          EQUIVALÊNCIA (Mantém a Mesma Tabela!)
        </text>

        {[
          { y: 72, expr: 'p → q  ≡  ¬q → ¬p', tag: '★ Contrapositiva (Volta negando)' },
          { y: 116, expr: 'p → q  ≡  ¬p ∨ q', tag: '★ NEYMAR (Nega 1ª, OU, Mantém 2ª)' },
          { y: 160, expr: 'p ∨ q  ≡  ¬p → q', tag: 'Disjunção para Condicional' },
          { y: 204, expr: 'p ↔ q  ≡  (p→q) ∧ (q→p)', tag: 'Ida e volta simultâneas' },
        ].map((r) => (
          <g key={r.expr}>
            <rect x="420" y={r.y} width="342" height="36" rx="8" fill="#FFFFFF" stroke="#93C5FD" />
            <text x="432" y={r.y + 23} fill="#1E3A8A" fontSize="12.5" fontWeight="900">{r.expr}</text>
            <text x="752" y={r.y + 22} textAnchor="end" fill="#64748B" fontSize="10" fontWeight="700">{r.tag}</text>
          </g>
        ))}

        {/* BASE: QUADRADO DE NEGAÇÃO DE QUANTIFICADORES (PEA) */}
        <rect x="24" y="274" width="752" height="134" rx="14" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="2.2" />
        <text x="400" y="298" textAnchor="middle" fill="#4C1D95" fontSize="13.5" fontWeight="900">
          Negação de Quantificadores (Regra do PEA: Pelo menos um / Existe algum / Algum)
        </text>

        {/* Todo <-> Algum não */}
        <rect x="44" y="314" width="166" height="42" rx="10" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2" />
        <text x="127" y="340" textAnchor="middle" fill="#1E3A8A" fontSize="13" fontWeight="900">TODO A é B</text>

        <text x="246" y="332" textAnchor="middle" fill="#E11D48" fontSize="11" fontWeight="900">NEGAÇÃO</text>
        <text x="246" y="348" textAnchor="middle" fill="#E11D48" fontSize="16" fontWeight="900">⇄</text>

        <rect x="282" y="314" width="194" height="42" rx="10" fill="#FFE4E6" stroke="#E11D48" strokeWidth="2" />
        <text x="379" y="340" textAnchor="middle" fill="#9F1239" fontSize="12.5" fontWeight="900">ALGUM A NÃO é B</text>

        {/* Nenhum <-> Algum é */}
        <rect x="498" y="314" width="128" height="42" rx="10" fill="#EDE9FE" stroke="#7C3AED" strokeWidth="2" />
        <text x="562" y="340" textAnchor="middle" fill="#4C1D95" fontSize="12" fontWeight="900">NENHUM A é B</text>

        <text x="642" y="340" textAnchor="middle" fill="#059669" fontSize="16" fontWeight="900">⇄</text>

        <rect x="658" y="314" width="102" height="42" rx="10" fill="#DCFCE7" stroke="#059669" strokeWidth="2" />
        <text x="709" y="340" textAnchor="middle" fill="#064E3B" fontSize="11.5" fontWeight="900">ALGUM A é B</text>

        <text x="400" y="388" textAnchor="middle" fill="#BE123C" fontSize="11.5" fontWeight="800">
          ✗ PEGADINHA FATAL: A negação de "Todo A é B" NÃO é "Nenhum A é B"! (Basta 1 contraexemplo: PEA + não!)
        </text>
      </svg>
    ),
  },

  // 3. Regras de Inferência Válidas vs Falácias (rlm-04)
  {
    id: 'rlm-inference-rules',
    itemIds: ['rlm-04'],
    topicMatchKeywords: ['argumentacao', 'inferencia', 'validade', 'modus ponens'],
    discipline: 'RLM',
    badge: 'Lógica Dedutiva',
    title: 'Argumentos Válidos (MP, MT, SD, SH) × Falácias Clássicas da Condicional',
    subtitle:
      'Como reconhecer instantaneamente se uma conclusão decorre necessariamente das premissas.',
    takeaway:
      'De p → q: afirmar p conclui q (Modus Ponens — VÁLIDO); negar q conclui ¬p (Modus Tollens — VÁLIDO). Negar p ou afirmar q são FALÁCIAS clássicas!',
    renderSvg: () => (
      <svg viewBox="0 0 800 370" className="w-full h-auto" role="img" aria-label="Regras de Inferência Válidas vs Falácias">
        <rect width="800" height="370" rx="16" fill="#F8FAFC" />

        <text x="32" y="32" fill="#065F46" fontSize="14" fontWeight="900">
          ✓ 4 REGRAS DE INFERÊNCIA VÁLIDAS (Conclusão Obrigatória)
        </text>

        {[
          { x: 24, name: 'Modus Ponens (MP)', p1: 'p → q', p2: 'p', c: '∴ q' },
          { x: 214, name: 'Modus Tollens (MT)', p1: 'p → q', p2: '¬q', c: '∴ ¬p' },
          { x: 404, name: 'Silog. Disjuntivo (SD)', p1: 'p ∨ q', p2: '¬p', c: '∴ q' },
          { x: 594, name: 'Silog. Hipotético (SH)', p1: 'p → q', p2: 'q → r', c: '∴ p → r' },
        ].map((r) => (
          <g key={r.name}>
            <rect x={r.x} y="46" width="180" height="148" rx="12" fill="#ECFDF5" stroke="#059669" strokeWidth="2" />
            <text x={r.x + 90} y="70" textAnchor="middle" fill="#064E3B" fontSize="11.5" fontWeight="900">{r.name}</text>
            <text x={r.x + 90} y="102" textAnchor="middle" fill="#1E293B" fontSize="14" fontWeight="700">{r.p1}</text>
            <text x={r.x + 90} y="124" textAnchor="middle" fill="#1E293B" fontSize="14" fontWeight="700">{r.p2}</text>
            <line x1={r.x + 36} y1="138" x2={r.x + 144} y2="138" stroke="#059669" strokeWidth="2.5" />
            <text x={r.x + 90} y="166" textAnchor="middle" fill="#047857" fontSize="16" fontWeight="900">{r.c}</text>
          </g>
        ))}

        {/* Falácias */}
        <text x="32" y="232" fill="#9F1239" fontSize="14" fontWeight="900">
          ✗ 2 FALÁCIAS CLÁSSICAS (Argumentos INVÁLIDOS que Derrubam Candidatos!)
        </text>

        <rect x="24" y="246" width="370" height="102" rx="12" fill="#FFF1F2" stroke="#E11D48" strokeWidth="2" />
        <text x="209" y="272" textAnchor="middle" fill="#9F1239" fontSize="13" fontWeight="900">
          Falácia da Afirmação do Consequente
        </text>
        <text x="209" y="298" textAnchor="middle" fill="#1E293B" fontSize="13" fontWeight="800">
          p → q  ;  q   ✗ NÃO conclui p!
        </text>
        <text x="209" y="324" textAnchor="middle" fill="#BE123C" fontSize="11">
          Ex.: "Se chove, a rua molha. A rua está molhada" ≠ choveu (pode ter lavado!).
        </text>

        <rect x="406" y="246" width="370" height="102" rx="12" fill="#FFF1F2" stroke="#E11D48" strokeWidth="2" />
        <text x="591" y="272" textAnchor="middle" fill="#9F1239" fontSize="13" fontWeight="900">
          Falácia da Negação do Antecedente
        </text>
        <text x="591" y="298" textAnchor="middle" fill="#1E293B" fontSize="13" fontWeight="800">
          p → q  ;  ¬p   ✗ NÃO conclui ¬q!
        </text>
        <text x="591" y="324" textAnchor="middle" fill="#BE123C" fontSize="11">
          Ex.: "Se chove, a rua molha. Não choveu" ≠ rua seca!
        </text>
      </svg>
    ),
  },

  // 4. Diagramas de Venn-Euler & Operações com Conjuntos (rlm-05) — ESSENCIAL!
  {
    id: 'rlm-venn-diagrams-sets',
    itemIds: ['rlm-05'],
    topicMatchKeywords: ['diagramas logicos', 'conjuntos', 'venn'],
    discipline: 'RLM',
    badge: 'Diagramas de Venn',
    title: 'Diagramas Lógicos (Proposições Categóricas) e Operações com Conjuntos',
    subtitle:
      'Representação gráfica oficial das 4 proposições categóricas e regiões hachuradas de União, Interseção e Diferença.',
    takeaway:
      'Princípio da Inclusão-Exclusão: n(A ∪ B) = n(A) + n(B) − n(A ∩ B). Para 3 conjuntos, SEMPRE comece preenchendo o diagrama de DENTRO para FORA (comece pela interseção tripla A ∩ B ∩ C)!',
    renderSvg: () => (
      <svg viewBox="0 0 800 450" className="w-full h-auto" role="img" aria-label="Diagramas de Venn e Operações com Conjuntos">
        <defs>
          <clipPath id="clip-inter-a">
            <circle cx="294" cy="306" r="40" />
          </clipPath>
          <mask id="mask-diff-b">
            <rect x="400" y="240" width="180" height="140" fill="white" />
            <circle cx="514" cy="306" r="40" fill="black" />
          </mask>
        </defs>
        <rect width="800" height="450" rx="16" fill="#F8FAFC" />

        {/* LINHA 1: 4 PROPOSIÇÕES CATEGÓRICAS */}
        <text x="32" y="32" fill="#0F172A" fontSize="14" fontWeight="800">
          1. Diagramas Lógicos das 4 Proposições Categóricas
        </text>

        {/* Todo A é B */}
        <rect x="24" y="46" width="176" height="156" rx="12" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.8" />
        <circle cx="112" cy="112" r="46" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2.2" />
        <circle cx="112" cy="122" r="24" fill="#93C5FD" stroke="#1E3A8A" strokeWidth="2.2" />
        <text x="112" y="127" textAnchor="middle" fill="#1E3A8A" fontSize="13" fontWeight="900">A</text>
        <text x="112" y="84" textAnchor="middle" fill="#1D4ED8" fontSize="13" fontWeight="900">B</text>
        <text x="112" y="178" textAnchor="middle" fill="#0F172A" fontSize="12" fontWeight="800">Todo A é B</text>
        <text x="112" y="193" textAnchor="middle" fill="#64748B" fontSize="10">(A ⊂ B • NÃO vale recíproca)</text>

        {/* Nenhum A é B */}
        <rect x="216" y="46" width="176" height="156" rx="12" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.8" />
        <circle cx="270" cy="114" r="32" fill="#FFE4E6" stroke="#E11D48" strokeWidth="2.2" />
        <circle cx="342" cy="114" r="32" fill="#EDE9FE" stroke="#7C3AED" strokeWidth="2.2" />
        <text x="270" y="119" textAnchor="middle" fill="#9F1239" fontSize="14" fontWeight="900">A</text>
        <text x="342" y="119" textAnchor="middle" fill="#5B21B6" fontSize="14" fontWeight="900">B</text>
        <text x="304" y="178" textAnchor="middle" fill="#0F172A" fontSize="12" fontWeight="800">Nenhum A é B</text>
        <text x="304" y="193" textAnchor="middle" fill="#64748B" fontSize="10">(Disjuntos: A ∩ B = ∅)</text>

        {/* Algum A é B */}
        <rect x="408" y="46" width="176" height="156" rx="12" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.8" />
        <circle cx="474" cy="114" r="36" fill="#DCFCE7" fillOpacity="0.7" stroke="#059669" strokeWidth="2.2" />
        <circle cx="518" cy="114" r="36" fill="#DBEAFE" fillOpacity="0.7" stroke="#2563EB" strokeWidth="2.2" />
        <text x="458" y="119" textAnchor="middle" fill="#065F46" fontSize="13" fontWeight="900">A</text>
        <text x="534" y="119" textAnchor="middle" fill="#1E40AF" fontSize="13" fontWeight="900">B</text>
        <text x="496" y="119" textAnchor="middle" fill="#DC2626" fontSize="16" fontWeight="900">×</text>
        <text x="496" y="178" textAnchor="middle" fill="#0F172A" fontSize="12" fontWeight="800">Algum A é B</text>
        <text x="496" y="193" textAnchor="middle" fill="#64748B" fontSize="10">(Existe x ∈ A ∩ B)</text>

        {/* Algum A não é B */}
        <rect x="600" y="46" width="176" height="156" rx="12" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.8" />
        <circle cx="666" cy="114" r="36" fill="#FEF3C7" fillOpacity="0.75" stroke="#D97706" strokeWidth="2.2" />
        <circle cx="710" cy="114" r="36" fill="#E2E8F0" fillOpacity="0.65" stroke="#475569" strokeWidth="2.2" />
        <text x="650" y="119" textAnchor="middle" fill="#DC2626" fontSize="16" fontWeight="900">×</text>
        <text x="724" y="119" textAnchor="middle" fill="#334155" fontSize="13" fontWeight="900">B</text>
        <text x="688" y="178" textAnchor="middle" fill="#0F172A" fontSize="12" fontWeight="800">Algum A não é B</text>
        <text x="688" y="193" textAnchor="middle" fill="#64748B" fontSize="10">(Existe x ∈ A − B)</text>

        {/* LINHA 2: OPERAÇÕES COM CONJUNTOS */}
        <line x1="24" y1="222" x2="776" y2="222" stroke="#E2E8F0" strokeWidth="1.5" />
        <text x="32" y="246" fill="#0F172A" fontSize="14" fontWeight="800">
          2. Operações com Conjuntos (Região Pintada = Resultado)
        </text>

        {/* União A U B */}
        <rect x="24" y="258" width="176" height="132" rx="12" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.8" />
        <circle cx="90" cy="306" r="40" fill="#60A5FA" fillOpacity="0.85" stroke="#1E40AF" strokeWidth="2" />
        <circle cx="134" cy="306" r="40" fill="#60A5FA" fillOpacity="0.85" stroke="#1E40AF" strokeWidth="2" />
        <text x="76" y="311" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="900">A</text>
        <text x="148" y="311" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="900">B</text>
        <text x="112" y="370" textAnchor="middle" fill="#1E3A8A" fontSize="12.5" fontWeight="900">A ∪ B (União: "OU")</text>

        {/* Interseção A ∩ B */}
        <rect x="216" y="258" width="176" height="132" rx="12" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.8" />
        <circle cx="294" cy="306" r="40" fill="#F1F5F9" stroke="#64748B" strokeWidth="2" />
        <circle cx="334" cy="306" r="40" fill="#F1F5F9" stroke="#64748B" strokeWidth="2" />
        <circle cx="334" cy="306" r="40" fill="#7C3AED" clipPath="url(#clip-inter-a)" />
        <circle cx="294" cy="306" r="40" fill="none" stroke="#475569" strokeWidth="2" />
        <circle cx="334" cy="306" r="40" fill="none" stroke="#475569" strokeWidth="2" />
        <text x="304" y="370" textAnchor="middle" fill="#5B21B6" fontSize="12.5" fontWeight="900">A ∩ B (Interseção: "E")</text>

        {/* Diferença A - B */}
        <rect x="408" y="258" width="176" height="132" rx="12" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.8" />
        <circle cx="474" cy="306" r="40" fill="#10B981" mask="url(#mask-diff-b)" />
        <circle cx="474" cy="306" r="40" fill="none" stroke="#065F46" strokeWidth="2" />
        <circle cx="514" cy="306" r="40" fill="none" stroke="#64748B" strokeWidth="2" />
        <text x="458" y="311" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="900">A</text>
        <text x="530" y="311" textAnchor="middle" fill="#64748B" fontSize="13" fontWeight="800">B</text>
        <text x="496" y="370" textAnchor="middle" fill="#065F46" fontSize="12.5" fontWeight="900">A − B (Apenas A)</text>

        {/* 3 Conjuntos: Dica de preenchimento */}
        <rect x="600" y="258" width="176" height="132" rx="12" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
        <circle cx="688" cy="292" r="24" fill="#3B82F6" fillOpacity="0.35" stroke="#2563EB" strokeWidth="1.8" />
        <circle cx="670" cy="322" r="24" fill="#10B981" fillOpacity="0.35" stroke="#059669" strokeWidth="1.8" />
        <circle cx="706" cy="322" r="24" fill="#F43F5E" fillOpacity="0.35" stroke="#E11D48" strokeWidth="1.8" />
        <circle cx="688" cy="311" r="6" fill="#DC2626" />
        <text x="688" y="366" textAnchor="middle" fill="#92400E" fontSize="11.5" fontWeight="900">3 Conjuntos:</text>
        <text x="688" y="381" textAnchor="middle" fill="#78350F" fontSize="10.5" fontWeight="700">Comece pelo CENTRO!</text>

        {/* Fórmula rodapé */}
        <rect x="24" y="402" width="752" height="32" rx="8" fill="#0F172A" />
        <text x="400" y="422" textAnchor="middle" fill="#93C5FD" fontSize="12" fontWeight="800">
          Inclusão-Exclusão:  n(A ∪ B) = n(A) + n(B) − n(A ∩ B)   |   Subconjuntos de um conjunto com k elementos = 2ᵏ
        </text>
      </svg>
    ),
  },

  // 5. Sequências Lógicas (rlm-06)
  {
    id: 'rlm-sequences-patterns',
    itemIds: ['rlm-06'],
    topicMatchKeywords: ['sequencial', 'sequencias'],
    discipline: 'RLM',
    badge: 'Protocolo Visual',
    title: 'Protocolo Visual para Decifrar Sequências (PA, PG, 2ª Ordem e Alternadas)',
    subtitle:
      'Ordem sistemática de testes visuais para matar qualquer sequência numérica, alfabética ou figural em segundos.',
    takeaway:
      'Teste nesta ordem: 1º Diferenças de 1ª ordem (PA); 2º Diferenças das diferenças (2ª ordem); 3º Razões multiplicativas (PG); 4º Subsequências alternadas (posições ímpares × pares)!',
    renderSvg: () => (
      <svg viewBox="0 0 800 370" className="w-full h-auto" role="img" aria-label="Padrões de Sequências Lógicas">
        <rect width="800" height="370" rx="16" fill="#F8FAFC" />

        {/* 1. Diferença de 2a Ordem */}
        <rect x="24" y="24" width="366" height="156" rx="14" fill="#FFFFFF" stroke="#2563EB" strokeWidth="2" />
        <text x="207" y="48" textAnchor="middle" fill="#1E3A8A" fontSize="13" fontWeight="900">1. PA de 2ª Ordem (Diferenças Crescentes)</text>

        {[3, 6, 11, 18, 27].map((n, i) => (
          <g key={n}>
            <circle cx={66 + i * 70} cy="86" r="18" fill={i === 4 ? '#2563EB' : '#DBEAFE'} stroke="#2563EB" strokeWidth="2" />
            <text x={66 + i * 70} y="91" textAnchor="middle" fill={i === 4 ? '#FFFFFF' : '#1E3A8A'} fontSize="13" fontWeight="900">{n}</text>
          </g>
        ))}
        {['+3', '+5', '+7', '+9'].map((d, i) => (
          <text key={d} x={101 + i * 70} y="124" textAnchor="middle" fill="#059669" fontSize="11.5" fontWeight="900">{d}</text>
        ))}
        {['+2', '+2', '+2'].map((d, i) => (
          <text key={i} x={136 + i * 70} y="148" textAnchor="middle" fill="#7C3AED" fontSize="11" fontWeight="900">{d} (constante!)</text>
        ))}

        {/* 2. PG */}
        <rect x="410" y="24" width="366" height="156" rx="14" fill="#FFFFFF" stroke="#0891B2" strokeWidth="2" />
        <text x="593" y="48" textAnchor="middle" fill="#164E63" fontSize="13" fontWeight="900">2. Progressão Geométrica (PG: ×q)</text>

        {[2, 6, 18, 54, 162].map((n, i) => (
          <g key={n}>
            <circle cx={452 + i * 70} cy="86" r="20" fill={i === 4 ? '#0891B2' : '#CFFAFE'} stroke="#0891B2" strokeWidth="2" />
            <text x={452 + i * 70} y="91" textAnchor="middle" fill={i === 4 ? '#FFFFFF' : '#164E63'} fontSize="12" fontWeight="900">{n}</text>
          </g>
        ))}
        {['×3', '×3', '×3', '×3'].map((d, i) => (
          <text key={i} x={487 + i * 70} y="128" textAnchor="middle" fill="#0E7490" fontSize="12" fontWeight="900">{d}</text>
        ))}
        <text x="593" y="156" textAnchor="middle" fill="#475569" fontSize="11" fontWeight="700">
          Fórmula: aₙ = a₁ · qⁿ⁻¹  |  PA: aₙ = a₁ + (n−1)·r
        </text>

        {/* 3. Sequência Alternada (Intercalada) */}
        <rect x="24" y="198" width="752" height="148" rx="14" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="2" />
        <text x="400" y="224" textAnchor="middle" fill="#4C1D95" fontSize="13.5" fontWeight="900">
          3. Sequência Intercalada / Alternada (A Favorita quando os números sobem e descem!)
        </text>

        {[
          { n: 10, odd: true },
          { n: 50, odd: false },
          { n: 15, odd: true },
          { n: 45, odd: false },
          { n: 20, odd: true },
          { n: 40, odd: false },
          { n: 25, odd: true },
          { n: 35, odd: false },
        ].map((item, i) => (
          <g key={i}>
            <rect
              x={64 + i * 86}
              y="260"
              width="58"
              height="38"
              rx="10"
              fill={item.odd ? '#DBEAFE' : '#FEF3C7'}
              stroke={item.odd ? '#2563EB' : '#D97706'}
              strokeWidth="2"
            />
            <text
              x={93 + i * 86}
              y="284"
              textAnchor="middle"
              fill={item.odd ? '#1E3A8A' : '#92400E'}
              fontSize="14"
              fontWeight="900"
            >
              {item.n}
            </text>
          </g>
        ))}

        {/* Arcos superiores (+5) */}
        <path d="M 93 258 Q 179 232 265 258" fill="none" stroke="#2563EB" strokeWidth="2" />
        <path d="M 265 258 Q 351 232 437 258" fill="none" stroke="#2563EB" strokeWidth="2" />
        <path d="M 437 258 Q 523 232 609 258" fill="none" stroke="#2563EB" strokeWidth="2" />
        <text x="351" y="242" textAnchor="middle" fill="#1D4ED8" fontSize="11" fontWeight="900">Posições Ímpares: +5</text>

        {/* Arcos inferiores (-5) */}
        <path d="M 179 300 Q 265 326 351 300" fill="none" stroke="#D97706" strokeWidth="2" />
        <path d="M 351 300 Q 437 326 523 300" fill="none" stroke="#D97706" strokeWidth="2" />
        <path d="M 523 300 Q 609 326 695 300" fill="none" stroke="#D97706" strokeWidth="2" />
        <text x="437" y="334" textAnchor="middle" fill="#B45309" fontSize="11" fontWeight="900">Posições Pares: −5</text>
      </svg>
    ),
  },

  // 6. Rosa dos Ventos + Giros + Ciclo Semanal (rlm-07) — ESSENCIAL!
  {
    id: 'rlm-compass-rose-calendar',
    itemIds: ['rlm-07'],
    topicMatchKeywords: ['orientacao espacial', 'temporal', 'rosa dos ventos'],
    discipline: 'RLM',
    badge: 'Rosa dos Ventos & Ciclo',
    title: 'Rosa dos Ventos (8 Direções & Azimutes), Giros e Calendário Modular (÷ 7)',
    subtitle:
      'Referência visual completa de pontos cardeais, colaterais, deslocamento em plano cartesiano e aritmética de dias da semana.',
    takeaway:
      'Cada ponto adjacente da rosa de 8 pontos dista 45° (90° = 2 passos; 180° = oposto exato). Para descobrir o dia da semana após N dias, divida N por 7 e avance apenas o RESTO!',
    renderSvg: () => (
      <svg viewBox="0 0 800 420" className="w-full h-auto" role="img" aria-label="Rosa dos Ventos e Calendário Modular">
        <rect width="800" height="420" rx="16" fill="#F8FAFC" />

        {/* ESQUERDA: ROSA DOS VENTOS */}
        <text x="215" y="32" textAnchor="middle" fill="#0F172A" fontSize="14" fontWeight="800">
          1. Rosa dos Ventos (8 Direções • 45° cada)
        </text>

        <circle cx="215" cy="215" r="134" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
        <circle cx="215" cy="215" r="106" fill="none" stroke="#E2E8F0" strokeDasharray="4 4" />

        {/* Pontas Colaterais (NE, SE, SO, NO) */}
        <polygon points="215,215 288,142 232,198" fill="#93C5FD" stroke="#2563EB" strokeWidth="1.2" />
        <polygon points="215,215 288,288 232,232" fill="#93C5FD" stroke="#2563EB" strokeWidth="1.2" />
        <polygon points="215,215 142,288 198,232" fill="#93C5FD" stroke="#2563EB" strokeWidth="1.2" />
        <polygon points="215,215 142,142 198,198" fill="#93C5FD" stroke="#2563EB" strokeWidth="1.2" />

        {/* Pontas Cardeais (N, L, S, O) */}
        <polygon points="215,96 232,198 215,215 198,198" fill="#DC2626" />
        <polygon points="334,215 232,232 215,215 232,198" fill="#1E3A8A" />
        <polygon points="215,334 198,232 215,215 232,232" fill="#1E3A8A" />
        <polygon points="96,215 198,198 215,215 198,232" fill="#1E3A8A" />
        <circle cx="215" cy="215" r="9" fill="#0F172A" stroke="#FFFFFF" strokeWidth="2.5" />

        {/* Rótulos Cardeais + Ângulos */}
        <text x="215" y="72" textAnchor="middle" fill="#DC2626" fontSize="14" fontWeight="900">N (0° / 360°)</text>
        <text x="364" y="219" textAnchor="middle" fill="#1E3A8A" fontSize="13.5" fontWeight="900">L (90°)</text>
        <text x="215" y="368" textAnchor="middle" fill="#1E3A8A" fontSize="13.5" fontWeight="900">S (180°)</text>
        <text x="64" y="219" textAnchor="middle" fill="#1E3A8A" fontSize="13.5" fontWeight="900">O (270°)</text>

        {/* Rótulos Colaterais */}
        <text x="312" y="132" textAnchor="middle" fill="#2563EB" fontSize="12" fontWeight="800">NE (45°)</text>
        <text x="314" y="308" textAnchor="middle" fill="#2563EB" fontSize="12" fontWeight="800">SE (135°)</text>
        <text x="116" y="308" textAnchor="middle" fill="#2563EB" fontSize="12" fontWeight="800">SO (225°)</text>
        <text x="116" y="132" textAnchor="middle" fill="#2563EB" fontSize="12" fontWeight="800">NO (315°)</text>

        {/* DIREITA: GIROS + ARITMÉTICA MODULAR (÷ 7) */}
        <line x1="416" y1="24" x2="416" y2="396" stroke="#CBD5E1" strokeDasharray="5 5" />

        <text x="606" y="32" textAnchor="middle" fill="#0F172A" fontSize="14" fontWeight="800">
          2. Deslocamento &amp; Calendário (Mod 7)
        </text>

        <rect x="440" y="52" width="332" height="122" rx="14" fill="#EFF6FF" stroke="#2563EB" strokeWidth="2" />
        <text x="606" y="76" textAnchor="middle" fill="#1E3A8A" fontSize="12.5" fontWeight="900">
          Regras de Giro &amp; Distância (Pitágoras)
        </text>
        <text x="456" y="100" fill="#1E293B" fontSize="11.5">• Sentido HORÁRIO = girar à DIREITA (+ângulo)</text>
        <text x="456" y="122" fill="#1E293B" fontSize="11.5">• Sentido ANTI-HORÁRIO = girar à ESQUERDA (−ângulo)</text>
        <text x="456" y="144" fill="#1E293B" fontSize="11.5">• Distância em linha reta: d = √(Δx² + Δy²)</text>
        <text x="456" y="164" fill="#1D4ED8" fontSize="10.5" fontWeight="700">Triângulo clássico FAPEC: 3-4-5 (ou 6-8-10)</text>

        {/* Relógio / Ciclo de 7 dias */}
        <rect x="440" y="192" width="332" height="198" rx="14" fill="#ECFDF5" stroke="#059669" strokeWidth="2" />
        <text x="606" y="218" textAnchor="middle" fill="#064E3B" fontSize="12.5" fontWeight="900">
          Ciclo Semanal (Divisão por 7)
        </text>

        {['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'].map((d, i) => (
          <g key={d}>
            <rect x={454 + i * 44} y="236" width="38" height="36" rx="8" fill={i === 0 ? '#059669' : '#FFFFFF'} stroke="#059669" strokeWidth="1.5" />
            <text x={473 + i * 44} y="254" textAnchor="middle" fill={i === 0 ? '#FFFFFF' : '#065F46'} fontSize="10.5" fontWeight="900">{d}</text>
            <text x={473 + i * 44} y="267" textAnchor="middle" fill={i === 0 ? '#D1FAE5' : '#64748B'} fontSize="9">+{i}</text>
          </g>
        ))}

        <text x="606" y="298" textAnchor="middle" fill="#065F46" fontSize="11.5" fontWeight="800">
          Exemplo: Hoje é Domingo. Daqui a 100 dias?
        </text>
        <text x="606" y="320" textAnchor="middle" fill="#1E293B" fontSize="12" fontWeight="700">
          100 ÷ 7 = 14 semanas completas + RESTO 2
        </text>
        <text x="606" y="342" textAnchor="middle" fill="#047857" fontSize="12" fontWeight="900">
          Domingo + 2 dias = TERÇA-FEIRA!
        </text>
        <text x="606" y="372" textAnchor="middle" fill="#475569" fontSize="10.5">
          Ano normal = 365d (resto 1) • Ano bissexto = 366d (resto 2)
        </text>
      </svg>
    ),
  },

  // 7. Árvore de Decisão da Análise Combinatória (rlm-10, rlm-11) — ALTÍSSIMO IMPACTO!
  {
    id: 'rlm-combinatorics-decision-tree',
    itemIds: ['rlm-10', 'rlm-11'],
    topicMatchKeywords: ['combinatoria', 'contagem', 'arranjo', 'permutacao', 'combinacao'],
    discipline: 'RLM',
    badge: 'Árvore de Decisão',
    title: 'Árvore de Decisão Infalível da Análise Combinatória (Qual Fórmula Usar?)',
    subtitle:
      'Responda apenas 2 perguntas ("Usa todos?" e "A ordem importa?") para nunca mais errar Arranjo × Combinação × Permutação!',
    takeaway:
      'A ordem IMPORTA (pódio, senha, presidente/vice)? → Arranjo ou Permutação! A ordem NÃO importa (comissão, equipe, aperto de mão)? → Combinação (divide por p!)!',
    renderSvg: () => (
      <svg viewBox="0 0 800 430" className="w-full h-auto" role="img" aria-label="Árvore de Decisão da Análise Combinatória">
        <defs>
          <marker id="arr-comb" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569" />
          </marker>
        </defs>
        <rect width="800" height="430" rx="16" fill="#F8FAFC" />

        {/* Pergunta Raiz */}
        <rect x="210" y="20" width="380" height="54" rx="14" fill="#0F172A" />
        <text x="400" y="43" textAnchor="middle" fill="#93C5FD" fontSize="11" fontWeight="700">PERGUNTA 1</text>
        <text x="400" y="62" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="900">
          Vai usar TODOS os n elementos disponíveis?
        </text>

        {/* Ramos SIM / NÃO */}
        <polyline points="300,74 300,98 205,98 205,122" fill="none" stroke="#059669" strokeWidth="2.5" markerEnd="url(#arr-comb)" />
        <rect x="218" y="85" width="76" height="22" rx="11" fill="#DCFCE7" stroke="#059669" />
        <text x="256" y="100" textAnchor="middle" fill="#065F46" fontSize="11" fontWeight="900">SIM (n = p)</text>

        <polyline points="500,74 500,98 595,98 595,122" fill="none" stroke="#2563EB" strokeWidth="2.5" markerEnd="url(#arr-comb)" />
        <rect x="506" y="85" width="78" height="22" rx="11" fill="#DBEAFE" stroke="#2563EB" />
        <text x="545" y="100" textAnchor="middle" fill="#1E40AF" fontSize="11" fontWeight="900">NÃO (p &lt; n)</text>

        {/* Esquerda: PERMUTAÇÃO */}
        <rect x="70" y="126" width="270" height="46" rx="12" fill="#DCFCE7" stroke="#059669" strokeWidth="2.2" />
        <text x="205" y="148" textAnchor="middle" fill="#064E3B" fontSize="13.5" fontWeight="900">PERMUTAÇÃO (Ordem importa)</text>
        <text x="205" y="164" textAnchor="middle" fill="#047857" fontSize="10.5">Fila, anagramas, roda/mesa circular</text>

        <line x1="205" y1="172" x2="205" y2="196" stroke="#059669" strokeWidth="2" />
        <line x1="78" y1="196" x2="332" y2="196" stroke="#059669" strokeWidth="2" />

        {[
          { x: 24, t: 'Simples', f: 'P(n) = n!', ex: 'Ex.: 5 pessoas\nem fila = 5!' },
          { x: 150, t: 'c/ Repetição', f: 'n! ÷ (a!·b!)', ex: 'Ex.: BANANA\n6! ÷ (3!·2!)' },
          { x: 276, t: 'Circular (PC)', f: '(n − 1)!', ex: 'Ex.: 5 pessoas\nem mesa = 4!' },
        ].map((p) => {
          const exL = p.ex.split('\n');
          return (
            <g key={p.t}>
              <line x1={p.x + 56} y1="196" x2={p.x + 56} y2="212" stroke="#059669" strokeWidth="2" />
              <rect x={p.x} y="212" width="112" height="122" rx="12" fill="#FFFFFF" stroke="#10B981" strokeWidth="2" />
              <text x={p.x + 56} y="236" textAnchor="middle" fill="#065F46" fontSize="11.5" fontWeight="900">{p.t}</text>
              <rect x={p.x + 8} y="248" width="96" height="28" rx="6" fill="#ECFDF5" />
              <text x={p.x + 56} y="266" textAnchor="middle" fill="#047857" fontSize="12" fontWeight="900">{p.f}</text>
              <text x={p.x + 56} y="298" textAnchor="middle" fill="#475569" fontSize="10">{exL[0]}</text>
              <text x={p.x + 56} y="314" textAnchor="middle" fill="#475569" fontSize="10">{exL[1]}</text>
            </g>
          );
        })}

        {/* Direita: PERGUNTA 2 — A ORDEM IMPORTA? */}
        <rect x="460" y="126" width="270" height="46" rx="12" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2.2" />
        <text x="595" y="146" textAnchor="middle" fill="#1E40AF" fontSize="10.5" fontWeight="800">PERGUNTA 2</text>
        <text x="595" y="164" textAnchor="middle" fill="#1E3A8A" fontSize="13.5" fontWeight="900">A ORDEM dos escolhidos importa?</text>

        <polyline points="535,172 535,194 494,194 494,212" fill="none" stroke="#7C3AED" strokeWidth="2.2" markerEnd="url(#arr-comb)" />
        <polyline points="655,172 655,194 696,194 696,212" fill="none" stroke="#D97706" strokeWidth="2.2" markerEnd="url(#arr-comb)" />

        {/* Arranjo */}
        <rect x="412" y="214" width="166" height="120" rx="12" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="2.2" />
        <text x="495" y="236" textAnchor="middle" fill="#5B21B6" fontSize="12" fontWeight="900">SIM → ARRANJO</text>
        <rect x="424" y="246" width="142" height="28" rx="6" fill="#7C3AED" />
        <text x="495" y="264" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="900">A(n,p) = n! ÷ (n−p)!</text>
        <text x="495" y="294" textAnchor="middle" fill="#334155" fontSize="10.5">Pódio (1º, 2º, 3º),</text>
        <text x="495" y="309" textAnchor="middle" fill="#334155" fontSize="10.5">senhas, Presidente + Vice</text>
        <text x="495" y="325" textAnchor="middle" fill="#6D28D9" fontSize="10" fontWeight="700">(Trocar ordem = outro caso!)</text>

        {/* Combinação */}
        <rect x="600" y="214" width="176" height="120" rx="12" fill="#FFFBEB" stroke="#D97706" strokeWidth="2.2" />
        <text x="688" y="236" textAnchor="middle" fill="#92400E" fontSize="12" fontWeight="900">NÃO → COMBINAÇÃO</text>
        <rect x="610" y="246" width="156" height="28" rx="6" fill="#D97706" />
        <text x="688" y="264" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="900">C(n,p) = n! ÷ [p!(n−p)!]</text>
        <text x="688" y="294" textAnchor="middle" fill="#334155" fontSize="10.5">Comissão, equipe, duplas,</text>
        <text x="688" y="309" textAnchor="middle" fill="#334155" fontSize="10.5">subconjuntos, jogos/cartas</text>
        <text x="688" y="325" textAnchor="middle" fill="#B45309" fontSize="10" fontWeight="700">(Ana+Bia = Bia+Ana!)</text>

        {/* Rodapé PFC */}
        <rect x="24" y="352" width="752" height="58" rx="12" fill="#0F172A" />
        <text x="400" y="376" textAnchor="middle" fill="#93C5FD" fontSize="12.5" fontWeight="900">
          Princípio Fundamental da Contagem (PFC):  "E" (etapas simultâneas) → MULTIPLICA (×)   |   "OU" (casos disjuntos) → SOMA (+)
        </text>
        <text x="400" y="396" textAnchor="middle" fill="#E2E8F0" fontSize="11">
          Dica de ouro: Comece SEMPRE preenchendo as posições com RESTRIÇÕES primeiro!
        </text>
      </svg>
    ),
  },

  // 8. Probabilidade + Regra de Três DP/IP & Porcentagem (rlm-12, rlm-13)
  {
    id: 'rlm-probability-proportion',
    itemIds: ['rlm-12', 'rlm-13'],
    topicMatchKeywords: ['probabilidade', 'proporcoes', 'porcentagem', 'regra de tres'],
    discipline: 'RLM',
    badge: 'Árvore & Setas',
    title: 'Árvore de Probabilidade (E/OU/Complementar) e Regra de Três (DP × IP) & Fator %',
    subtitle:
      'Visualização rápida da probabilidade complementar ("pelo menos um") e método das setas para grandezas proporcionais.',
    takeaway:
      '"Pelo menos um" em probabilidade = 1 − P(nenhum)! Em porcentagem, aumentos/descontos sucessivos NÃO se somam: multiplique os fatores (ex.: +20% e −20% → 1,2 × 0,8 = 0,96 = −4%)!',
    renderSvg: () => (
      <svg viewBox="0 0 800 390" className="w-full h-auto" role="img" aria-label="Probabilidade e Proporcionalidade DP IP">
        <rect width="800" height="390" rx="16" fill="#F8FAFC" />

        {/* ESQUERDA: PROBABILIDADE */}
        <rect x="24" y="22" width="368" height="346" rx="14" fill="#FFFFFF" stroke="#0891B2" strokeWidth="2" />
        <rect x="24" y="22" width="368" height="36" rx="12" fill="#0891B2" />
        <text x="208" y="45" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="900">
          1. Probabilidade — Árvore &amp; Complementar
        </text>

        {/* Mini árvore */}
        <circle cx="62" cy="128" r="12" fill="#0F172A" />
        <line x1="74" y1="122" x2="152" y2="92" stroke="#059669" strokeWidth="2.5" />
        <line x1="74" y1="134" x2="152" y2="164" stroke="#E11D48" strokeWidth="2.5" />
        <rect x="154" y="72" width="92" height="36" rx="8" fill="#DCFCE7" stroke="#059669" />
        <text x="200" y="94" textAnchor="middle" fill="#065F46" fontSize="11" fontWeight="800">Evento A</text>
        <rect x="154" y="146" width="92" height="36" rx="8" fill="#FFE4E6" stroke="#E11D48" />
        <text x="200" y="168" textAnchor="middle" fill="#9F1239" fontSize="11" fontWeight="800">Não A (Aᶜ)</text>

        <line x1="246" y1="84" x2="294" y2="76" stroke="#2563EB" strokeWidth="2" />
        <line x1="246" y1="98" x2="294" y2="112" stroke="#64748B" strokeWidth="2" />
        <text x="334" y="80" textAnchor="middle" fill="#1E40AF" fontSize="10.5" fontWeight="800">P(A) × P(B|A)</text>
        <text x="334" y="116" textAnchor="middle" fill="#475569" fontSize="10.5" fontWeight="700">P(A) × P(Bᶜ|A)</text>

        <rect x="40" y="204" width="336" height="44" rx="10" fill="#ECFEFF" stroke="#0891B2" />
        <text x="208" y="222" textAnchor="middle" fill="#164E63" fontSize="11.5" fontWeight="900">
          ★ P(pelo menos 1) = 1 − P(nenhum)
        </text>
        <text x="208" y="239" textAnchor="middle" fill="#0E7490" fontSize="10.5">
          Atalho infalível quando há vários lançamentos/sorteios!
        </text>

        <rect x="40" y="260" width="336" height="42" rx="10" fill="#EFF6FF" stroke="#3B82F6" />
        <text x="208" y="286" textAnchor="middle" fill="#1E3A8A" fontSize="11.5" fontWeight="800">
          União ("OU"): P(A ∪ B) = P(A) + P(B) − P(A ∩ B)
        </text>

        <rect x="40" y="312" width="336" height="42" rx="10" fill="#F5F3FF" stroke="#7C3AED" />
        <text x="208" y="338" textAnchor="middle" fill="#4C1D95" fontSize="11.5" fontWeight="800">
          Condicional ("Dado que B"): P(A|B) = P(A ∩ B) ÷ P(B)
        </text>

        {/* DIREITA: DP vs IP + PORCENTAGEM */}
        <rect x="408" y="22" width="368" height="346" rx="14" fill="#FFFFFF" stroke="#2563EB" strokeWidth="2" />
        <rect x="408" y="22" width="368" height="36" rx="12" fill="#2563EB" />
        <text x="592" y="45" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="900">
          2. Regra de Três (DP × IP) &amp; Fator %
        </text>

        {/* DP */}
        <rect x="424" y="72" width="160" height="104" rx="12" fill="#DCFCE7" stroke="#059669" strokeWidth="2" />
        <text x="504" y="96" textAnchor="middle" fill="#064E3B" fontSize="12.5" fontWeight="900">↑ ↑  DP</text>
        <text x="504" y="116" textAnchor="middle" fill="#047857" fontSize="11" fontWeight="700">Diretamente Prop.</text>
        <text x="504" y="138" textAnchor="middle" fill="#334155" fontSize="10.5">Mesmo sentido</text>
        <text x="504" y="158" textAnchor="middle" fill="#065F46" fontSize="11" fontWeight="900">MANTÉM a fração</text>

        {/* IP */}
        <rect x="600" y="72" width="160" height="104" rx="12" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
        <text x="680" y="96" textAnchor="middle" fill="#78350F" fontSize="12.5" fontWeight="900">↑ ↓  IP</text>
        <text x="680" y="116" textAnchor="middle" fill="#B45309" fontSize="11" fontWeight="700">Inversamente Prop.</text>
        <text x="680" y="138" textAnchor="middle" fill="#334155" fontSize="10.5">Mais devs → menos dias</text>
        <text x="680" y="158" textAnchor="middle" fill="#92400E" fontSize="11" fontWeight="900">INVERTE a fração!</text>

        {/* Fator de Porcentagem */}
        <rect x="424" y="194" width="336" height="160" rx="12" fill="#0F172A" />
        <text x="592" y="220" textAnchor="middle" fill="#93C5FD" fontSize="12.5" fontWeight="900">
          Fator Multiplicativo de Porcentagem
        </text>
        <text x="444" y="250" fill="#6EE7B7" fontSize="12" fontWeight="800">• Aumento de i%:  multiplica por (1 + i)</text>
        <text x="456" y="268" fill="#CBD5E1" fontSize="10.5">Ex.: +20% → × 1,20</text>
        <text x="444" y="294" fill="#FDA4AF" fontSize="12" fontWeight="800">• Desconto de i%: multiplica por (1 − i)</text>
        <text x="456" y="312" fill="#CBD5E1" fontSize="10.5">Ex.: −20% → × 0,80</text>
        <text x="592" y="340" textAnchor="middle" fill="#FCD34D" fontSize="11.5" fontWeight="900">
          +20% e depois −20% → 1,20 × 0,80 = 0,96 (−4% líquido!)
        </text>
      </svg>
    ),
  },
];
