import type { StudyVisualDiagram } from '../../types/studyVisuals';

export const LEG_VISUALS: StudyVisualDiagram[] = [
  // 1. CF/88 Arts. 37 a 41 (leg-01)
  {
    id: 'leg-cf88-adm-publica',
    itemIds: ['leg-01'],
    topicMatchKeywords: ['constituicao', '37 a 41', 'administracao publica'],
    discipline: 'LEG',
    badge: 'Mapa Constitucional',
    title: 'Administração Pública na CF/88 (Arts. 37 a 41): Pilares LIMPE, Acumulação e Estabilidade',
    subtitle:
      'Síntese visual dos 5 princípios expressos, estrutura Direta × Indireta e exceções taxativas de acumulação de cargos.',
    takeaway:
      'Dois cargos técnicos ou científicos NÃO são acumuláveis (ex.: 2 Analistas de TI)! A CF/88 só permite: 2 de professor; 1 de professor + 1 técnico/científico; ou 2 privativos de saúde.',
    renderSvg: () => (
      <svg viewBox="0 0 800 420" className="w-full h-auto" role="img" aria-label="Mapa Constitucional CF/88 Arts 37 a 41">
        <rect width="800" height="420" rx="16" fill="#F8FAFC" />

        {/* Pilares LIMPE */}
        <text x="32" y="32" fill="#0F172A" fontSize="14" fontWeight="800">
          1. Os 5 Princípios Expressos — Art. 37, caput (Mnemônico LIMPE)
        </text>
        {[
          { x: 32, l: 'L', n: 'Legalidade', d: 'Só o que a lei autoriza', c: '#2563EB', bg: '#EFF6FF' },
          { x: 184, l: 'I', n: 'Impessoalidade', d: 'Sem promoção pessoal', c: '#7C3AED', bg: '#F5F3FF' },
          { x: 336, l: 'M', n: 'Moralidade', d: 'Boa-fé e probidade', c: '#0891B2', bg: '#ECFEFF' },
          { x: 488, l: 'P', n: 'Publicidade', d: 'Transparência dos atos', c: '#059669', bg: '#ECFDF5' },
          { x: 640, l: 'E', n: 'Eficiência', d: 'EC 19/98 • Resultados', c: '#D97706', bg: '#FEF3C7' },
        ].map((p) => (
          <g key={p.l}>
            <rect x={p.x} y="46" width="136" height="86" rx="12" fill={p.bg} stroke={p.c} strokeWidth="2" />
            <circle cx={p.x + 68} cy="70" r="15" fill={p.c} />
            <text x={p.x + 68} y="75" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="900">{p.l}</text>
            <text x={p.x + 68} y="102" textAnchor="middle" fill="#0F172A" fontSize="12" fontWeight="800">{p.n}</text>
            <text x={p.x + 68} y="120" textAnchor="middle" fill="#475569" fontSize="10">{p.d}</text>
          </g>
        ))}

        {/* Acumulação + Estabilidade */}
        <rect x="32" y="152" width="364" height="244" rx="14" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="2" />
        <rect x="32" y="152" width="364" height="34" rx="12" fill="#7C3AED" />
        <text x="214" y="174" textAnchor="middle" fill="#FFFFFF" fontSize="12.5" fontWeight="900">
          2. Acumulação Remunerada (Art. 37, XVI)
        </text>
        <text x="50" y="208" fill="#9F1239" fontSize="12" fontWeight="800">
          REGRA: É VEDADA! Exceções (com compatibilidade de horários):
        </text>
        {[
          { y: 224, t: '✓ 2 cargos de Professor', bg: '#ECFDF5', c: '#065F46' },
          { y: 262, t: '✓ 1 Professor + 1 Técnico ou Científico', bg: '#ECFDF5', c: '#065F46' },
          { y: 300, t: '✓ 2 privativos de Profissionais de Saúde', bg: '#ECFDF5', c: '#065F46' },
          { y: 342, t: '✗ PROIBIDO: 2 cargos Técnicos (ex.: 2 Analistas TI)', bg: '#FFE4E6', c: '#9F1239' },
        ].map((r) => (
          <g key={r.t}>
            <rect x="48" y={r.y} width="332" height="30" rx="8" fill={r.bg} />
            <text x="62" y={r.y + 19} fill={r.c} fontSize="11.5" fontWeight="800">{r.t}</text>
          </g>
        ))}

        {/* Direita: Concurso + Estabilidade Art. 41 */}
        <rect x="412" y="152" width="364" height="244" rx="14" fill="#FFFFFF" stroke="#2563EB" strokeWidth="2" />
        <rect x="412" y="152" width="364" height="34" rx="12" fill="#1E3A8A" />
        <text x="594" y="174" textAnchor="middle" fill="#FFFFFF" fontSize="12.5" fontWeight="900">
          3. Concurso, Estabilidade (Art. 41) &amp; Perda
        </text>

        <rect x="428" y="198" width="332" height="46" rx="10" fill="#EFF6FF" stroke="#93C5FD" />
        <text x="594" y="217" textAnchor="middle" fill="#1E3A8A" fontSize="11.5" fontWeight="800">
          Validade do Concurso: até 2 anos (+1 prorrogação igual)
        </text>
        <text x="594" y="234" textAnchor="middle" fill="#1D4ED8" fontSize="10.5">
          Estabilidade: 3 anos de efetivo exercício + avaliação especial
        </text>

        <text x="430" y="268" fill="#0F172A" fontSize="11.5" fontWeight="800">
          4 Hipóteses de Perda do Cargo pelo Servidor Estável:
        </text>
        {[
          '1. Sentença judicial transitada em julgado',
          '2. Processo Administrativo Disciplinar (PAD) c/ ampla defesa',
          '3. Avaliação periódica de desempenho (na forma de LC)',
          '4. Excesso de despesa com pessoal (art. 169, § 4º)',
        ].map((h, i) => (
          <text key={h} x="434" y={292 + i * 24} fill="#334155" fontSize="11" fontWeight="600">
            {h}
          </text>
        ))}
      </svg>
    ),
  },

  // 2. Lei nº 8.112/1990 — Linha do Tempo + Provimentos + PAD (leg-02)
  {
    id: 'leg-8112-timeline-pad',
    itemIds: ['leg-02'],
    topicMatchKeywords: ['8.112', 'regime juridico', 'servidor'],
    discipline: 'LEG',
    badge: 'Linha do Tempo Legal',
    title: 'Lei nº 8.112/1990: Prazos da Investidura, Formas de Provimento e Rito do PAD',
    subtitle:
      'Os números e prazos que a FAPEC mais tenta inverter em prova (30 dias posse, 15 dias exercício, 60+60+20 dias PAD).',
    takeaway:
      'Nomeação sem posse em 30 dias = ato TORNADO SEM EFEITO. Tomou posse e não entrou em exercício em 15 dias = EXONERAÇÃO de ofício! (A investidura ocorre na POSSE!)',
    renderSvg: () => (
      <svg viewBox="0 0 800 430" className="w-full h-auto" role="img" aria-label="Linha do Tempo Lei 8.112/90">
        <defs>
          <marker id="arr-8112" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#7C3AED" />
          </marker>
        </defs>
        <rect width="800" height="430" rx="16" fill="#F8FAFC" />

        {/* 1. Linha do tempo da Investidura */}
        <text x="32" y="32" fill="#0F172A" fontSize="14" fontWeight="800">
          1. Linha do Tempo do Servidor Efetivo (Arts. 13 a 20)
        </text>

        <line x1="80" y1="88" x2="720" y2="88" stroke="#CBD5E1" strokeWidth="5" />

        {[
          { x: 96, t: 'Nomeação', sub: 'Ato originário', badge: 'Início', bg: '#2563EB' },
          { x: 300, t: 'Posse', sub: 'Investidura! (Procuração OK)', badge: 'Até 30 dias', bg: '#7C3AED' },
          { x: 504, t: 'Exercício', sub: 'Personalíssimo (sem proc.)', badge: 'Até 15 dias', bg: '#059669' },
          { x: 700, t: 'Estabilidade', sub: 'Avaliação especial', badge: '3 anos (36m)', bg: '#D97706' },
        ].map((n, i) => (
          <g key={n.t}>
            <circle cx={n.x} cy="88" r="14" fill={n.bg} stroke="#FFFFFF" strokeWidth="3" />
            <rect x={n.x - 46} y="46" width="92" height="22" rx="11" fill={n.bg} />
            <text x={n.x} y="61" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="800">{n.badge}</text>
            <text x={n.x} y="120" textAnchor="middle" fill="#0F172A" fontSize="12.5" fontWeight="900">{n.t}</text>
            <text x={n.x} y="136" textAnchor="middle" fill="#475569" fontSize="10">{n.sub}</text>
            {i < 3 && (
              <line x1={n.x + 22} y1="88" x2={n.x + 178} y2="88" stroke="#7C3AED" strokeWidth="2.5" markerEnd="url(#arr-8112)" />
            )}
          </g>
        ))}

        {/* Alerta sem efeito vs exoneração */}
        <rect x="32" y="150" width="736" height="32" rx="8" fill="#FEF3C7" stroke="#F59E0B" />
        <text x="400" y="170" textAnchor="middle" fill="#92400E" fontSize="11" fontWeight="800">
          Não tomou posse em 30d → Nomeação TORNADA SEM EFEITO  |  Tomou posse e não entrou em exercício em 15d → EXONERAÇÃO!
        </text>

        {/* 2. Formas de Provimento Derivado */}
        <text x="32" y="212" fill="#0F172A" fontSize="13.5" fontWeight="800">
          2. Formas de Provimento Derivado (Art. 8º — Mnemônico dos 4 "R" + Promoção + Aproveitamento)
        </text>

        {[
          { x: 32, t: 'Reintegração', d: 'Demissão anulada\n(estável retorna!)', bg: '#DBEAFE', bd: '#2563EB' },
          { x: 158, t: 'Recondução', d: 'Inabilitado estágio\nou reintegr. anterior', bg: '#EDE9FE', bd: '#7C3AED' },
          { x: 284, t: 'Reversão', d: 'Retorno do\nAPOSENTADO', bg: '#DCFCE7', bd: '#059669' },
          { x: 410, t: 'Readaptação', d: 'Limitação física\nou mental', bg: '#FEF3C7', bd: '#D97706' },
          { x: 536, t: 'Aproveitamento', d: 'Retorno do servidor\nem disponibilidade', bg: '#ECFEFF', bd: '#0891B2' },
          { x: 662, t: 'Promoção', d: 'Elevação vertical\nna carreira', bg: '#FFE4E6', bd: '#E11D48' },
        ].map((p) => {
          const lines = p.d.split('\n');
          return (
            <g key={p.t}>
              <rect x={p.x} y="224" width="114" height="72" rx="10" fill={p.bg} stroke={p.bd} strokeWidth="1.8" />
              <text x={p.x + 57} y="246" textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="900">{p.t}</text>
              <text x={p.x + 57} y="266" textAnchor="middle" fill="#334155" fontSize="9.8">{lines[0]}</text>
              <text x={p.x + 57} y="280" textAnchor="middle" fill="#334155" fontSize="9.8">{lines[1]}</text>
            </g>
          );
        })}

        {/* 3. Prazos Disciplinares: Sindicância vs PAD */}
        <text x="32" y="324" fill="#0F172A" fontSize="13.5" fontWeight="800">
          3. Processo Disciplinar (Prazos Máximos &amp; Penalidades)
        </text>

        <rect x="32" y="336" width="356" height="72" rx="12" fill="#EFF6FF" stroke="#2563EB" strokeWidth="2" />
        <text x="210" y="358" textAnchor="middle" fill="#1E3A8A" fontSize="12" fontWeight="900">
          Sindicância: 30d (+ 30d)
        </text>
        <text x="210" y="378" textAnchor="middle" fill="#334155" fontSize="11">
          Aplica até Advertência ou Suspensão ≤ 30 dias
        </text>
        <text x="210" y="396" textAnchor="middle" fill="#1D4ED8" fontSize="10.5" fontWeight="700">
          (Ou arquiva / instaura PAD se falta mais grave)
        </text>

        <rect x="412" y="336" width="356" height="72" rx="12" fill="#FFF1F2" stroke="#E11D48" strokeWidth="2" />
        <text x="590" y="358" textAnchor="middle" fill="#9F1239" fontSize="12" fontWeight="900">
          PAD Ordinário: 60d (+ 60d) + 20d Julgamento
        </text>
        <text x="590" y="378" textAnchor="middle" fill="#334155" fontSize="11">
          Obrigatório para Suspensão &gt; 30d, Demissão e Cassação
        </text>
        <text x="590" y="396" textAnchor="middle" fill="#BE123C" fontSize="10.5" fontWeight="700">
          Prescrição: 5 anos (Demissão) • 2 anos (Susp.) • 180d (Adv.)
        </text>
      </svg>
    ),
  },

  // 3. Lei nº 9.784/1999 — Fluxo, Prazos e Competência (leg-03)
  {
    id: 'leg-9784-processo-adm',
    itemIds: ['leg-03'],
    topicMatchKeywords: ['9.784', 'processo administrativo'],
    discipline: 'LEG',
    badge: 'Fluxograma Legal',
    title: 'Lei nº 9.784/1999: Prazos de Decisão e Recurso, Decadência e Delegação (CE-NO-RA)',
    subtitle:
      'Mapa visual dos prazos procedimentais e das 3 competências que NUNCA podem ser delegadas.',
    takeaway:
      'CE-NO-RA não se delega: Competência Exclusiva, atos NOrmativos e decisão de Recursos Administrativos! Direito de anular atos favoráveis decai em 5 anos (salvo má-fé).',
    renderSvg: () => (
      <svg viewBox="0 0 800 400" className="w-full h-auto" role="img" aria-label="Fluxograma Lei 9.784/99">
        <defs>
          <marker id="arr-9784" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563EB" />
          </marker>
        </defs>
        <rect width="800" height="400" rx="16" fill="#F8FAFC" />

        {/* Fluxo de Prazos */}
        <text x="32" y="32" fill="#0F172A" fontSize="14" fontWeight="800">
          1. Linha do Tempo dos Prazos no Processo Administrativo Federal
        </text>

        {[
          { x: 32, t: 'Instrução / Atos', p: '5 dias', s: 'Regra geral (salvo força maior)', bg: '#EFF6FF', bd: '#2563EB' },
          { x: 222, t: 'Decisão Inicial', p: '30d (+30d)', s: 'Prorrogável com motivação', bg: '#EDE9FE', bd: '#7C3AED' },
          { x: 412, t: 'Recurso Adm.', p: '10 dias', s: 'Até 3 instâncias • Sem caução', bg: '#FEF3C7', bd: '#D97706' },
          { x: 602, t: 'Reconsideração', p: '5d → 30d', s: '5d p/ retratar; 30d (+30d) julgar', bg: '#DCFCE7', bd: '#059669' },
        ].map((st, i) => (
          <g key={st.t}>
            <rect x={st.x} y="48" width="166" height="92" rx="12" fill={st.bg} stroke={st.bd} strokeWidth="2" />
            <text x={st.x + 83} y="72" textAnchor="middle" fill="#0F172A" fontSize="12" fontWeight="800">{st.t}</text>
            <rect x={st.x + 36} y="82" width="94" height="24" rx="12" fill={st.bd} />
            <text x={st.x + 83} y="98" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="900">{st.p}</text>
            <text x={st.x + 83} y="126" textAnchor="middle" fill="#475569" fontSize="9.8">{st.s}</text>
            {i < 3 && (
              <line x1={st.x + 168} y1="94" x2={st.x + 188} y2="94" stroke="#2563EB" strokeWidth="2.5" markerEnd="url(#arr-9784)" />
            )}
          </g>
        ))}

        {/* Esquerda: Delegação vs Avocação + CE-NO-RA */}
        <rect x="32" y="164" width="376" height="212" rx="14" fill="#FFFFFF" stroke="#E11D48" strokeWidth="2" />
        <rect x="32" y="164" width="376" height="34" rx="12" fill="#E11D48" />
        <text x="220" y="186" textAnchor="middle" fill="#FFFFFF" fontSize="12.5" fontWeight="900">
          2. O que NÃO se pode Delegar (Art. 13 — CE-NO-RA)
        </text>
        <text x="50" y="220" fill="#9F1239" fontSize="12" fontWeight="800">• CE — Matérias de Competência Exclusiva</text>
        <text x="50" y="246" fill="#9F1239" fontSize="12" fontWeight="800">• NO — Edição de atos de caráter NOrmativo</text>
        <text x="50" y="272" fill="#9F1239" fontSize="12" fontWeight="800">• RA — Decisão de Recursos Administrativos</text>

        <rect x="48" y="294" width="344" height="66" rx="10" fill="#F8FAFC" stroke="#CBD5E1" />
        <text x="60" y="315" fill="#0F172A" fontSize="11" fontWeight="800">Delegação: pode ser SEM hierarquia (mesmo nível!)</text>
        <text x="60" y="334" fill="#334155" fontSize="11" fontWeight="700">Avocação: EXIGE hierarquia (temporária e excepcional)</text>
        <text x="60" y="351" fill="#64748B" fontSize="10">Impedimento = objetivo (dever) • Suspeição = subjetivo</text>

        {/* Direita: Anulação vs Revogação + Decadência */}
        <rect x="424" y="164" width="344" height="212" rx="14" fill="#FFFFFF" stroke="#2563EB" strokeWidth="2" />
        <rect x="424" y="164" width="344" height="34" rx="12" fill="#1E3A8A" />
        <text x="596" y="186" textAnchor="middle" fill="#FFFFFF" fontSize="12.5" fontWeight="900">
          3. Autotutela (Art. 53) &amp; Decadência (Art. 54)
        </text>

        <rect x="440" y="210" width="312" height="58" rx="10" fill="#FFF1F2" stroke="#FDA4AF" />
        <text x="454" y="232" fill="#9F1239" fontSize="12" fontWeight="900">ANULAÇÃO (Vício de Ilegalidade)</text>
        <text x="454" y="252" fill="#334155" fontSize="11">Efeito ex tunc (retroage) • Prazo: 5 ANOS (salvo má-fé)</text>

        <rect x="440" y="280" width="312" height="58" rx="10" fill="#EFF6FF" stroke="#93C5FD" />
        <text x="454" y="302" fill="#1E3A8A" fontSize="12" fontWeight="900">REVOGAÇÃO (Mérito: Conveniência/Oport.)</text>
        <text x="454" y="322" fill="#334155" fontSize="11">Ato legal • Efeito ex nunc (não retroage) • Respeita dir. adquirido</text>

        <text x="596" y="362" textAnchor="middle" fill="#475569" fontSize="10.5" fontWeight="700">
          Recurso em regra SEM efeito suspensivo • Admite reformatio in pejus!
        </text>
      </svg>
    ),
  },

  // 4. Marco Legal de CT&I — Decreto nº 9.283/2018 (leg-04)
  {
    id: 'leg-cti-ecossistema',
    itemIds: ['leg-04'],
    topicMatchKeywords: ['9.283', 'inovacao', 'ct&i', 'ict', 'nit'],
    discipline: 'LEG',
    badge: 'Ecossistema Legal',
    title: 'Ecossistema do Marco Legal de CT&I (Decreto nº 9.283/2018)',
    subtitle:
      'Como a ICT (ex.: UFMS), seu NIT, Fundações de Apoio (ex.: FAPEC) e Empresas interagem nos instrumentos de inovação.',
    takeaway:
      'ICT privada exige 2 requisitos cumulativos: SEM fins lucrativos + constituída sob leis brasileiras. Encomenda Tecnológica (ETEC) envolve RISCO TECNOLÓGICO (dispensa licitação)!',
    renderSvg: () => (
      <svg viewBox="0 0 800 390" className="w-full h-auto" role="img" aria-label="Ecossistema do Marco Legal de CT&I">
        <rect width="800" height="390" rx="16" fill="#F8FAFC" />

        {/* Núcleo Central: ICT + NIT */}
        <rect x="268" y="34" width="264" height="126" rx="16" fill="#EDE9FE" stroke="#7C3AED" strokeWidth="2.5" />
        <text x="400" y="64" textAnchor="middle" fill="#4C1D95" fontSize="15" fontWeight="900">ICT (Ex.: UFMS)</text>
        <text x="400" y="84" textAnchor="middle" fill="#5B21B6" fontSize="11">
          Instituição Científica, Tecnológica e de Inovação
        </text>
        <rect x="292" y="98" width="216" height="46" rx="10" fill="#7C3AED" />
        <text x="400" y="118" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="900">NIT (Obrigatório na ICT Pública)</text>
        <text x="400" y="134" textAnchor="middle" fill="#DDD6FE" fontSize="10">Gere política de inovação (c/ ou s/ PJ própria)</text>

        {/* Parceiros Laterais */}
        <rect x="28" y="54" width="196" height="86" rx="12" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2" />
        <text x="126" y="84" textAnchor="middle" fill="#1E3A8A" fontSize="13" fontWeight="900">Fundação de Apoio</text>
        <text x="126" y="104" textAnchor="middle" fill="#1D4ED8" fontSize="11">(Ex.: FAPEC)</text>
        <text x="126" y="122" textAnchor="middle" fill="#475569" fontSize="10">Gestão adm. e financeira</text>

        <rect x="576" y="54" width="196" height="86" rx="12" fill="#DCFCE7" stroke="#059669" strokeWidth="2" />
        <text x="674" y="84" textAnchor="middle" fill="#064E3B" fontSize="13" fontWeight="900">Empresas / Startups</text>
        <text x="674" y="104" textAnchor="middle" fill="#047857" fontSize="11">Setor Produtivo &amp; MPEs</text>
        <text x="674" y="122" textAnchor="middle" fill="#475569" fontSize="10">Transferência de tecnologia</text>

        <line x1="224" y1="97" x2="268" y2="97" stroke="#475569" strokeWidth="2.5" strokeDasharray="5 3" />
        <line x1="532" y1="97" x2="576" y2="97" stroke="#475569" strokeWidth="2.5" strokeDasharray="5 3" />

        {/* Instrumentos de Estímulo */}
        <text x="32" y="196" fill="#0F172A" fontSize="13.5" fontWeight="800">
          Principais Instrumentos do Decreto nº 9.283/2018 (Foco em Provas):
        </text>

        {[
          {
            x: 28,
            t: 'Encomenda Tecnológica (ETEC)',
            d: 'Contratação direta de PD&I com RISCO TECNOLÓGICO. Remuneração independe de sucesso técnico pleno!',
            bg: '#FEF3C7',
            bd: '#D97706',
          },
          {
            x: 284,
            t: 'Acordo de Parceria PD&I',
            d: 'Cooperação entre ICT e empresas sem transferência de recursos públicos (contrapartida financeira/não financ.).',
            bg: '#EFF6FF',
            bd: '#2563EB',
          },
          {
            x: 540,
            t: 'Bônus & Compartilhamento',
            d: 'Bônus Tecnológico (subvenção a MPEs e médias) + uso compartilhado de laboratórios/equipamentos de ICT.',
            bg: '#ECFDF5',
            bd: '#059669',
          },
        ].map((card) => (
          <g key={card.t}>
            <rect x={card.x} y="210" width="232" height="152" rx="12" fill={card.bg} stroke={card.bd} strokeWidth="2" />
            <text x={card.x + 116} y="238" textAnchor="middle" fill="#0F172A" fontSize="12" fontWeight="900">{card.t}</text>
            <foreignObject x={card.x + 14} y="250" width="204" height="100">
              <div style={{ fontSize: '11.2px', lineHeight: 1.45, color: '#334155', textAlign: 'center', fontFamily: 'system-ui, sans-serif' }}>
                {card.d}
              </div>
            </foreignObject>
          </g>
        ))}
      </svg>
    ),
  },

  // 5. Organograma Oficial da UFMS — Estatuto & Regimento Geral (leg-05, leg-06)
  {
    id: 'leg-ufms-organograma',
    itemIds: ['leg-05', 'leg-06'],
    topicMatchKeywords: ['estatuto da ufms', 'regimento geral', 'coun', 'uas'],
    discipline: 'LEG',
    badge: 'Organograma Oficial',
    title: 'Estrutura de Governança da UFMS — Os 6 Órgãos Colegiados Superiores, Reitoria e UAS',
    subtitle:
      'Hierarquia institucional conforme o Estatuto (Res. 93-COUN/2021) e Regimento Geral (Res. 137-COUN/2021).',
    takeaway:
      'Decore os 6 Órgãos Colegiados Superiores: COUN (órgão máximo!) + CD, COGRAD, COPP, COEX e COPLAN. Diretores de UAS têm mandato e NÃO são exoneráveis ad nutum pelo Reitor!',
    renderSvg: () => (
      <svg viewBox="0 0 800 430" className="w-full h-auto" role="img" aria-label="Organograma Institucional da UFMS">
        <rect width="800" height="430" rx="16" fill="#F8FAFC" />

        {/* Topo: COUN */}
        <rect x="210" y="20" width="380" height="58" rx="14" fill="#1E3A8A" />
        <text x="400" y="45" textAnchor="middle" fill="#FFFFFF" fontSize="14.5" fontWeight="900">
          COUN — Conselho Universitário
        </text>
        <text x="400" y="64" textAnchor="middle" fill="#BFDBFE" fontSize="11">
          Órgão máximo deliberativo, normativo e consultivo da UFMS
        </text>

        {/* Conectores para os outros 5 colegiados */}
        <line x1="400" y1="78" x2="400" y2="100" stroke="#475569" strokeWidth="2.2" />
        <line x1="94" y1="100" x2="706" y2="100" stroke="#475569" strokeWidth="2.2" />

        {[
          { x: 24, code: 'CD', name: 'Conselho Diretor', desc: 'Adm. e Patrimônio', bg: '#EDE9FE', bd: '#7C3AED' },
          { x: 178, code: 'COGRAD', name: 'Graduação', desc: 'Ensino Graduação', bg: '#DBEAFE', bd: '#2563EB' },
          { x: 332, code: 'COPP', name: 'Pesquisa e Pós', desc: 'Pós-Graduação', bg: '#ECFEFF', bd: '#0891B2' },
          { x: 486, code: 'COEX', name: 'Extensão', desc: 'Cultura e Esporte', bg: '#DCFCE7', bd: '#059669' },
          { x: 640, code: 'COPLAN', name: 'Planejamento', desc: 'Orçamento / PDI', bg: '#FEF3C7', bd: '#D97706' },
        ].map((c) => (
          <g key={c.code}>
            <line x1={c.x + 68} y1="100" x2={c.x + 68} y2="116" stroke="#475569" strokeWidth="2" />
            <rect x={c.x} y="116" width="136" height="68" rx="10" fill={c.bg} stroke={c.bd} strokeWidth="2" />
            <text x={c.x + 68} y="140" textAnchor="middle" fill="#0F172A" fontSize="13" fontWeight="900">{c.code}</text>
            <text x={c.x + 68} y="157" textAnchor="middle" fill="#334155" fontSize="10.5" fontWeight="700">{c.name}</text>
            <text x={c.x + 68} y="173" textAnchor="middle" fill="#64748B" fontSize="9.8">{c.desc}</text>
          </g>
        ))}

        {/* Administração Superior: Reitoria */}
        <rect x="60" y="210" width="680" height="84" rx="14" fill="#FFFFFF" stroke="#2563EB" strokeWidth="2.2" />
        <rect x="60" y="210" width="680" height="28" rx="10" fill="#2563EB" />
        <text x="400" y="229" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="900">
          ADMINISTRAÇÃO SUPERIOR EXECUTIVA — REITORIA
        </text>
        <text x="400" y="258" textAnchor="middle" fill="#0F172A" fontSize="12" fontWeight="800">
          Reitor (Mandato 4 anos, 1 recondução)  •  Vice-Reitor  •  Pró-Reitorias (PROGEP, PROGRAD, PROPP, PROECE, PROPLAN...)
        </text>
        <text x="400" y="279" textAnchor="middle" fill="#475569" fontSize="11">
          Agências (ex.: AGETIC — Tecnologia da Informação e Comunicação) • Órgãos Suplementares • CPA
        </text>

        {/* Administração Setorial: UAS */}
        <line x1="400" y1="294" x2="400" y2="316" stroke="#475569" strokeWidth="2.2" />
        <rect x="60" y="316" width="680" height="94" rx="14" fill="#ECFDF5" stroke="#059669" strokeWidth="2.2" />
        <text x="400" y="340" textAnchor="middle" fill="#064E3B" fontSize="13" fontWeight="900">
          ADMINISTRAÇÃO SETORIAL — UAS (Unidades da Administração Setorial)
        </text>
        <text x="400" y="362" textAnchor="middle" fill="#047857" fontSize="12" fontWeight="700">
          Faculdades (ex.: FACOM)  •  Institutos (ex.: INMA)  •  Escolas (ESAN)  •  Câmpus do Interior
        </text>
        <text x="400" y="384" textAnchor="middle" fill="#065F46" fontSize="11">
          Possuem Conselho da Unidade + Diretor com mandato (ressalvados da exoneração ad nutum!)
        </text>
      </svg>
    ),
  },

  // 6. Código de Conduta Ética UFMS — Res. 496-COUN/2026 (leg-07)
  {
    id: 'leg-ufms-etica-496',
    itemIds: ['leg-07'],
    topicMatchKeywords: ['etica', '496', 'conduta'],
    discipline: 'LEG',
    badge: 'Retificação Edital 2026',
    title: 'Código de Conduta Ética da UFMS (Res. nº 496-COUN/2026) — Pilares e Apuração',
    subtitle:
      'Atenção à retificação oficial do Edital 152/2026 (substituiu a Res. 426): estrutura ética, vedações e limite sancionatório.',
    takeaway:
      'A Comissão de Ética aplica EXCLUSIVAMENTE a pena de CENSURA ÉTICA (fundamentada em parecer assinado por todos os integrantes). Ela NÃO aplica demissão nem suspensão (competência de PAD)!',
    renderSvg: () => (
      <svg viewBox="0 0 800 370" className="w-full h-auto" role="img" aria-label="Código de Conduta Ética UFMS Res 496/2026">
        <defs>
          <marker id="arr-et" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#7C3AED" />
          </marker>
        </defs>
        <rect width="800" height="370" rx="16" fill="#F8FAFC" />

        {/* 3 Blocos superiores */}
        <rect x="28" y="24" width="234" height="148" rx="14" fill="#EFF6FF" stroke="#2563EB" strokeWidth="2" />
        <text x="145" y="50" textAnchor="middle" fill="#1E3A8A" fontSize="13" fontWeight="900">1. Princípios e Deveres</text>
        <text x="44" y="76" fill="#334155" fontSize="11">• Dignidade, decoro, zelo e eficácia</text>
        <text x="44" y="96" fill="#334155" fontSize="11">• Urbanidade e cortesia ao cidadão</text>
        <text x="44" y="116" fill="#334155" fontSize="11">• Sigilo sobre informações sensíveis</text>
        <text x="44" y="136" fill="#334155" fontSize="11">• Preservação do patrimônio UFMS</text>
        <text x="44" y="156" fill="#1D4ED8" fontSize="10.5" fontWeight="700">Vale para servidores, chefias e agentes</text>

        <rect x="282" y="24" width="236" height="148" rx="14" fill="#FFF1F2" stroke="#E11D48" strokeWidth="2" />
        <text x="400" y="50" textAnchor="middle" fill="#9F1239" fontSize="13" fontWeight="900">2. Vedações Éticas</text>
        <text x="298" y="76" fill="#334155" fontSize="11">• Uso do cargo para favor pessoal</text>
        <text x="298" y="96" fill="#334155" fontSize="11">• Assédio moral, sexual ou discrim.</text>
        <text x="298" y="116" fill="#334155" fontSize="11">• Receber presentes/vantagens indev.</text>
        <text x="298" y="136" fill="#334155" fontSize="11">• Conflito de interesses não declarado</text>
        <text x="298" y="156" fill="#BE123C" fontSize="10.5" fontWeight="700">Independe de dano financeiro efetivo</text>

        <rect x="538" y="24" width="234" height="148" rx="14" fill="#EDE9FE" stroke="#7C3AED" strokeWidth="2" />
        <text x="655" y="50" textAnchor="middle" fill="#4C1D95" fontSize="13" fontWeight="900">3. Comissão de Ética</text>
        <text x="554" y="76" fill="#334155" fontSize="11">• Orientar e aconselhar servidores</text>
        <text x="554" y="96" fill="#334155" fontSize="11">• Apurar denúncias de ofício ou</text>
        <text x="554" y="112" fill="#334155" fontSize="11">  mediante representação</text>
        <text x="554" y="134" fill="#334155" fontSize="11">• Garantir contraditório e ampla</text>
        <text x="554" y="150" fill="#334155" fontSize="11">  defesa com sigilo procedimental</text>

        {/* Fluxo inferior */}
        <text x="32" y="206" fill="#0F172A" fontSize="13.5" fontWeight="800">
          Rito de Apuração e Penalidade Aplicável pela Comissão de Ética:
        </text>

        {[
          { x: 28, t: 'Denúncia / Ofício', s: 'Análise preliminar', bg: '#FFFFFF', bd: '#7C3AED' },
          { x: 222, t: 'Defesa & Instrução', s: 'Ampla defesa / sigilo', bg: '#FFFFFF', bd: '#7C3AED' },
          { x: 416, t: 'Acordo de Conduta', s: 'Alternativa preventiva', bg: '#DCFCE7', bd: '#059669' },
          { x: 610, t: 'CENSURA ÉTICA', s: 'ÚNICA pena aplicável!', bg: '#FEF3C7', bd: '#D97706' },
        ].map((st, i) => (
          <g key={st.t}>
            <rect x={st.x} y="222" width="162" height="72" rx="12" fill={st.bg} stroke={st.bd} strokeWidth="2.2" />
            <text x={st.x + 81} y="250" textAnchor="middle" fill="#0F172A" fontSize="12" fontWeight="900">{st.t}</text>
            <text x={st.x + 81} y="272" textAnchor="middle" fill="#475569" fontSize="10.5" fontWeight="700">{st.s}</text>
            {i < 3 && (
              <line x1={st.x + 164} y1="258" x2={st.x + 190} y2="258" stroke="#7C3AED" strokeWidth="2.5" markerEnd="url(#arr-et)" />
            )}
          </g>
        ))}

        <rect x="28" y="312" width="744" height="38" rx="10" fill="#0F172A" />
        <text x="400" y="335" textAnchor="middle" fill="#FCD34D" fontSize="11.5" fontWeight="800">
          Se houver indício de infração disciplinar grave (Lei 8.112) ou crime → encaminha cópia à Corregedoria / MP!
        </text>
      </svg>
    ),
  },
];
