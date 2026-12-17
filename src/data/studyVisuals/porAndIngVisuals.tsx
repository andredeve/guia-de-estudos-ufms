import type { StudyVisualDiagram } from '../../types/studyVisuals';

export const POR_AND_ING_VISUALS: StudyVisualDiagram[] = [
  // 1. Esquema de Roman Jakobson — 6 Funções da Linguagem (por-03)
  {
    id: 'por-jakobson-functions',
    itemIds: ['por-03'],
    topicMatchKeywords: ['funcoes da linguagem', 'jakobson'],
    discipline: 'POR',
    badge: 'Esquema Clássico',
    title: 'Esquema de Roman Jakobson — 6 Elementos da Comunicação ↔ 6 Funções da Linguagem',
    subtitle:
      'Cada função da linguagem corresponde diretamente ao elemento da comunicação colocado em foco no texto.',
    takeaway:
      'Referencial = Foco no Referente (notícia/edital, 3ª pessoa); Emotiva = Emissor (1ª pessoa); Conativa = Receptor (imperativo/propaganda); Metalinguística = Código explicando o próprio código (dicionário)!',
    renderSvg: () => (
      <svg viewBox="0 0 800 410" className="w-full h-auto" role="img" aria-label="Esquema das 6 Funções da Linguagem de Jakobson">
        <defs>
          <marker id="arr-jak" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569" />
          </marker>
        </defs>
        <rect width="800" height="410" rx="16" fill="#F8FAFC" />

        {/* TOPO: REFERENTE */}
        <rect x="260" y="20" width="280" height="68" rx="12" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2.2" />
        <text x="400" y="44" textAnchor="middle" fill="#1E3A8A" fontSize="13" fontWeight="900">REFERENTE / CONTEXTO</text>
        <text x="400" y="62" textAnchor="middle" fill="#1D4ED8" fontSize="11.5" fontWeight="800">→ Função REFERENCIAL (Denotativa)</text>
        <text x="400" y="78" textAnchor="middle" fill="#475569" fontSize="10">Objetivo, informativo • Editais, notícias</text>

        {/* MEIO: EMISSOR -> MENSAGEM -> RECEPTOR */}
        <rect x="24" y="148" width="204" height="86" rx="12" fill="#FFE4E6" stroke="#E11D48" strokeWidth="2.2" />
        <text x="126" y="174" textAnchor="middle" fill="#9F1239" fontSize="13" fontWeight="900">EMISSOR (1ª pessoa)</text>
        <text x="126" y="194" textAnchor="middle" fill="#BE123C" fontSize="11.5" fontWeight="800">→ Função EMOTIVA</text>
        <text x="126" y="214" textAnchor="middle" fill="#475569" fontSize="10">Subjetividade, sentimentos,</text>
        <text x="126" y="227" textAnchor="middle" fill="#475569" fontSize="10">diários, interjeições</text>

        <line x1="230" y1="191" x2="274" y2="191" stroke="#475569" strokeWidth="2.5" markerEnd="url(#arr-jak)" />

        <rect x="278" y="148" width="244" height="86" rx="12" fill="#EDE9FE" stroke="#7C3AED" strokeWidth="2.5" />
        <text x="400" y="174" textAnchor="middle" fill="#4C1D95" fontSize="13" fontWeight="900">MENSAGEM (Forma)</text>
        <text x="400" y="194" textAnchor="middle" fill="#6D28D9" fontSize="11.5" fontWeight="800">→ Função POÉTICA</text>
        <text x="400" y="214" textAnchor="middle" fill="#475569" fontSize="10">Estética, ritmo, metáforas,</text>
        <text x="400" y="227" textAnchor="middle" fill="#475569" fontSize="10">poemas, slogans criativos</text>

        <line x1="524" y1="191" x2="568" y2="191" stroke="#475569" strokeWidth="2.5" markerEnd="url(#arr-jak)" />

        <rect x="572" y="148" width="204" height="86" rx="12" fill="#FEF3C7" stroke="#D97706" strokeWidth="2.2" />
        <text x="674" y="174" textAnchor="middle" fill="#78350F" fontSize="13" fontWeight="900">RECEPTOR (2ª pessoa)</text>
        <text x="674" y="194" textAnchor="middle" fill="#B45309" fontSize="11.5" fontWeight="800">→ Função CONATIVA (Apel.)</text>
        <text x="674" y="214" textAnchor="middle" fill="#475569" fontSize="10">Persuasão, imperativo, vocativo</text>
        <text x="674" y="227" textAnchor="middle" fill="#475569" fontSize="10">"Inscreva-se já!", publicidade</text>

        {/* Conectores verticais */}
        <line x1="400" y1="88" x2="400" y2="148" stroke="#94A3B8" strokeWidth="2" strokeDasharray="4 4" />
        <line x1="400" y1="234" x2="400" y2="274" stroke="#94A3B8" strokeWidth="2" strokeDasharray="4 4" />

        {/* BASE: CANAL + CÓDIGO */}
        <rect x="76" y="276" width="302" height="96" rx="12" fill="#ECFDF5" stroke="#059669" strokeWidth="2.2" />
        <text x="227" y="302" textAnchor="middle" fill="#064E3B" fontSize="13" fontWeight="900">CANAL / CONTATO</text>
        <text x="227" y="322" textAnchor="middle" fill="#047857" fontSize="11.5" fontWeight="800">→ Função FÁTICA</text>
        <text x="227" y="344" textAnchor="middle" fill="#334155" fontSize="10.5">Testa, abre, mantém ou fecha o canal:</text>
        <text x="227" y="360" textAnchor="middle" fill="#065F46" fontSize="10.5" fontWeight="700">"Alô?", "Está me ouvindo?", "Oi, tudo bem?"</text>

        <rect x="422" y="276" width="302" height="96" rx="12" fill="#ECFEFF" stroke="#0891B2" strokeWidth="2.2" />
        <text x="573" y="302" textAnchor="middle" fill="#164E63" fontSize="13" fontWeight="900">CÓDIGO (A própria língua)</text>
        <text x="573" y="322" textAnchor="middle" fill="#0E7490" fontSize="11.5" fontWeight="800">→ Função METALINGUÍSTICA</text>
        <text x="573" y="344" textAnchor="middle" fill="#334155" fontSize="10.5">Código explicando o próprio código:</text>
        <text x="573" y="360" textAnchor="middle" fill="#155E75" fontSize="10.5" fontWeight="700">Dicionário, gramática, poema sobre poesia</text>
      </svg>
    ),
  },

  // 2. Escada da Acentuação Gráfica & Hífen (por-07, por-08)
  {
    id: 'por-accentuation-hyphen',
    itemIds: ['por-07', 'por-08'],
    topicMatchKeywords: ['acentuacao', 'ortografia', 'hifen'],
    discipline: 'POR',
    badge: 'Esquema Ortográfico',
    title: 'Escada da Acentuação Gráfica (Acordo Ortográfico) & Regra Visual do Hífen',
    subtitle:
      'Regra de espelho entre Oxítonas e Paroxítonas + 3 regras práticas do Novo Acordo que resolvem 95% das questões de hífen.',
    takeaway:
      'TODAS as proparoxítonas são acentuadas! No hífen: iguais SEPARAM (micro-ondas, anti-inflamatório); diferentes JUNTAM (autoestima, infraestrutura) — se começar por R ou S, DOBRA (minissaia, contrarregra)!',
    renderSvg: () => (
      <svg viewBox="0 0 800 410" className="w-full h-auto" role="img" aria-label="Escada da Acentuação Gráfica e Regra do Hífen">
        <rect width="800" height="410" rx="16" fill="#F8FAFC" />

        <text x="32" y="32" fill="#0F172A" fontSize="14" fontWeight="800">
          1. Posição da Sílaba Tônica (Contando da Direita para a Esquerda)
        </text>

        {/* Proparoxítona */}
        <rect x="28" y="48" width="236" height="148" rx="14" fill="#DCFCE7" stroke="#059669" strokeWidth="2.5" />
        <text x="146" y="74" textAnchor="middle" fill="#064E3B" fontSize="13.5" fontWeight="900">PROPAROXÍTONA</text>
        <text x="146" y="94" textAnchor="middle" fill="#047857" fontSize="11" fontWeight="700">Antepenúltima sílaba</text>
        <rect x="46" y="106" width="200" height="32" rx="8" fill="#059669" />
        <text x="146" y="127" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="900">TODAS são acentuadas!</text>
        <text x="146" y="160" textAnchor="middle" fill="#065F46" fontSize="11">Ex.: ló-gi-ca, pú-bli-co,</text>
        <text x="146" y="177" textAnchor="middle" fill="#065F46" fontSize="11">cór-re-go, mé-di-co</text>

        {/* Paroxítona */}
        <rect x="282" y="48" width="236" height="148" rx="14" fill="#EFF6FF" stroke="#2563EB" strokeWidth="2.2" />
        <text x="400" y="74" textAnchor="middle" fill="#1E3A8A" fontSize="13.5" fontWeight="900">PAROXÍTONA</text>
        <text x="400" y="94" textAnchor="middle" fill="#1D4ED8" fontSize="11" fontWeight="700">Penúltima sílaba (Regra inversa!)</text>
        <text x="400" y="120" textAnchor="middle" fill="#1E3A8A" fontSize="11.5" fontWeight="800">Acentua: L, I(S), N, U(S), R, X,</text>
        <text x="400" y="138" textAnchor="middle" fill="#1E3A8A" fontSize="11.5" fontWeight="800">PS, Ã(S), ÃO(S), UM/ON + ditongo</text>
        <text x="400" y="162" textAnchor="middle" fill="#BE123C" fontSize="10.5" fontWeight="800">✗ SEM acento: itens, hifens, ideia,</text>
        <text x="400" y="178" textAnchor="middle" fill="#BE123C" fontSize="10.5" fontWeight="800">assembleia, voo, enjoo, feiura</text>

        {/* Oxítona */}
        <rect x="536" y="48" width="236" height="148" rx="14" fill="#FEF3C7" stroke="#D97706" strokeWidth="2.2" />
        <text x="654" y="74" textAnchor="middle" fill="#78350F" fontSize="13.5" fontWeight="900">OXÍTONA (e Monossílabo)</text>
        <text x="654" y="94" textAnchor="middle" fill="#B45309" fontSize="11" fontWeight="700">Última sílaba tônica</text>
        <rect x="556" y="106" width="196" height="32" rx="8" fill="#D97706" />
        <text x="654" y="127" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="900">Terminadas em A, E, O, EM(ENS)</text>
        <text x="654" y="160" textAnchor="middle" fill="#78350F" fontSize="11">Ex.: café, cipó, parabéns,</text>
        <text x="654" y="177" textAnchor="middle" fill="#78350F" fontSize="11">herói, papéis, chapéu (dit. abertos)</text>

        {/* HÍFEN — NOVO ACORDO */}
        <line x1="28" y1="216" x2="772" y2="216" stroke="#E2E8F0" strokeWidth="1.5" />
        <text x="32" y="242" fill="#0F172A" fontSize="14" fontWeight="800">
          2. Regra de Ouro do Hífen com Prefixos (Acordo Ortográfico)
        </text>

        <rect x="28" y="258" width="236" height="128" rx="12" fill="#FFF1F2" stroke="#E11D48" strokeWidth="2" />
        <text x="146" y="284" textAnchor="middle" fill="#9F1239" fontSize="13" fontWeight="900">IGUAIS = COM HÍFEN (-)</text>
        <text x="146" y="306" textAnchor="middle" fill="#334155" fontSize="11">Letras iguais se separam</text>
        <text x="146" y="324" textAnchor="middle" fill="#334155" fontSize="11">(ou 2ª palavra começa com H)</text>
        <text x="146" y="352" textAnchor="middle" fill="#BE123C" fontSize="11.5" fontWeight="800">micro-ondas • anti-higiênico</text>
        <text x="146" y="370" textAnchor="middle" fill="#BE123C" fontSize="11.5" fontWeight="800">inter-regional • sub-bloco</text>

        <rect x="282" y="258" width="236" height="128" rx="12" fill="#ECFDF5" stroke="#059669" strokeWidth="2" />
        <text x="400" y="284" textAnchor="middle" fill="#064E3B" fontSize="13" fontWeight="900">DIFERENTES = JUNTA TUDO</text>
        <text x="400" y="306" textAnchor="middle" fill="#334155" fontSize="11">Vogais diferentes se atraem</text>
        <text x="400" y="324" textAnchor="middle" fill="#334155" fontSize="11">(sem hífen!)</text>
        <text x="400" y="352" textAnchor="middle" fill="#047857" fontSize="11.5" fontWeight="800">autoestima • infraestrutura</text>
        <text x="400" y="370" textAnchor="middle" fill="#047857" fontSize="11.5" fontWeight="800">extraescolar • semianalfabeto</text>

        <rect x="536" y="258" width="236" height="128" rx="12" fill="#EDE9FE" stroke="#7C3AED" strokeWidth="2" />
        <text x="654" y="284" textAnchor="middle" fill="#4C1D95" fontSize="13" fontWeight="900">VOGAL + R/S = DOBRA!</text>
        <text x="654" y="306" textAnchor="middle" fill="#334155" fontSize="11">Sem hífen: dobra o RR / SS</text>
        <text x="654" y="324" textAnchor="middle" fill="#334155" fontSize="11">para manter o som forte</text>
        <text x="654" y="352" textAnchor="middle" fill="#6D28D9" fontSize="11.5" fontWeight="800">minissaia • contrarregra</text>
        <text x="654" y="370" textAnchor="middle" fill="#6D28D9" fontSize="11.5" fontWeight="800">ultrassom • antissocial</text>
      </svg>
    ),
  },

  // 3. Estrutura das Palavras (Morfemas) & Tempos Verbais (por-10, por-11)
  {
    id: 'por-morphemes-verb-tenses',
    itemIds: ['por-10', 'por-11'],
    topicMatchKeywords: ['formacao de palavras', 'morfemas', 'tempos e modos verbais'],
    discipline: 'POR',
    badge: 'Anatomia Morfológica',
    title: 'Anatomia da Palavra (Radical + VT + DMT + DNP) e Linha do Tempo Verbal',
    subtitle:
      'Dissecação visual de um verbo clássico e posicionamento dos tempos do Indicativo no eixo passado-presente-futuro.',
    takeaway:
      'Em "cantávamos": cant- (radical) + -a- (VT) + -va- (DMT: pretérito imperfeito) + -mos (DNP: 1ª p. plural). TEMA = Radical + Vogal Temática ("canta-")!',
    renderSvg: () => (
      <svg viewBox="0 0 800 380" className="w-full h-auto" role="img" aria-label="Anatomia de Morfemas e Linha do Tempo Verbal">
        <rect width="800" height="380" rx="16" fill="#F8FAFC" />

        <text x="32" y="32" fill="#0F172A" fontSize="14" fontWeight="800">
          1. Dissecação Morfológica do Verbo: "CANTÁVAMOS"
        </text>

        {/* Blocos de morfemas */}
        {[
          { x: 64, w: 170, txt: 'CANT-', lbl: 'Radical', sub: 'Base de sentido', bg: '#DBEAFE', bd: '#2563EB' },
          { x: 244, w: 112, txt: '-Á-', lbl: 'Vogal Temática (VT)', sub: '1ª conjugação (-ar)', bg: '#DCFCE7', bd: '#059669' },
          { x: 366, w: 170, txt: '-VA-', lbl: 'DMT (Modo-Temporal)', sub: 'Pret. Imperf. Indicativo', bg: '#EDE9FE', bd: '#7C3AED' },
          { x: 546, w: 190, txt: '-MOS', lbl: 'DNP (Número-Pessoal)', sub: '1ª pessoa do plural (nós)', bg: '#FEF3C7', bd: '#D97706' },
        ].map((m) => (
          <g key={m.txt}>
            <rect x={m.x} y="52" width={m.w} height="74" rx="12" fill={m.bg} stroke={m.bd} strokeWidth="2.2" />
            <text x={m.x + m.w / 2} y="86" textAnchor="middle" fill="#0F172A" fontSize="22" fontWeight="900">{m.txt}</text>
            <text x={m.x + m.w / 2} y="108" textAnchor="middle" fill="#334155" fontSize="10.5" fontWeight="800">{m.lbl}</text>
            <text x={m.x + m.w / 2} y="142" textAnchor="middle" fill="#475569" fontSize="10.5">{m.sub}</text>
          </g>
        ))}

        {/* Chave do TEMA */}
        <path d="M 66 154 L 66 164 L 354 164 L 354 154" fill="none" stroke="#059669" strokeWidth="2.2" />
        <text x="210" y="182" textAnchor="middle" fill="#065F46" fontSize="11.5" fontWeight="900">
          TEMA = Radical + VT ("canta-")
        </text>

        {/* Linha do tempo verbal */}
        <line x1="32" y1="204" x2="768" y2="204" stroke="#E2E8F0" strokeWidth="1.5" />
        <text x="32" y="232" fill="#0F172A" fontSize="14" fontWeight="800">
          2. Linha do Tempo dos Tempos do Indicativo (Foco em Diferença dos 3 Pretéritos)
        </text>

        <line x1="56" y1="288" x2="744" y2="288" stroke="#475569" strokeWidth="3.5" />
        <polygon points="744,282 758,288 744,294" fill="#475569" />

        {[
          { x: 112, t: 'Mais-que-Perfeito', ex: 'cantara', d: 'Passado do passado', c: '#7C3AED' },
          { x: 266, t: 'Pret. Imperfeito', ex: 'cantava', d: 'Hábito / inacabado', c: '#2563EB' },
          { x: 406, t: 'Pret. Perfeito', ex: 'cantou', d: 'Fato pontual acabado', c: '#0891B2' },
          { x: 544, t: 'Presente', ex: 'canta', d: 'Momento da fala', c: '#059669' },
          { x: 678, t: 'Fut. Presente', ex: 'cantará', d: 'Posterior à fala', c: '#D97706' },
        ].map((v) => (
          <g key={v.t}>
            <circle cx={v.x} cy="288" r="10" fill={v.c} stroke="#FFFFFF" strokeWidth="2.5" />
            <text x={v.x} y="266" textAnchor="middle" fill={v.c} fontSize="11" fontWeight="900">{v.t}</text>
            <text x={v.x} y="318" textAnchor="middle" fill="#0F172A" fontSize="12" fontWeight="800">{v.ex}</text>
            <text x={v.x} y="336" textAnchor="middle" fill="#64748B" fontSize="10">{v.d}</text>
          </g>
        ))}

        <text x="400" y="365" textAnchor="middle" fill="#475569" fontSize="11" fontWeight="700">
          Subjuntivo (dúvida/hipótese): Presente ("que cante") • Imperfeito ("se cantasse") • Futuro ("quando cantar")
        </text>
      </svg>
    ),
  },

  // 4. Mapa Visual da Sintaxe da Oração & Período Composto (por-12, por-13)
  {
    id: 'por-syntax-anatomy',
    itemIds: ['por-12', 'por-13'],
    topicMatchKeywords: ['sintaxe', 'periodo composto', 'termos essenciais', 'oracao'],
    discipline: 'POR',
    badge: 'Mapa Sintático',
    title: 'Anatomia da Oração (Termos Essenciais, Integrantes, Acessórios e Vocativo)',
    subtitle:
      'Classificação completa dos termos da oração + diferença visual entre Adjunto Adnominal (AA) e Complemento Nominal (CN).',
    takeaway:
      'Atenção à pegadinha AA × CN: com substantivo ABSTRATO + preposição "de", se tem sentido ATIVO (agente) = AA ("amor de mãe"); se tem sentido PASSIVO (alvo) = CN ("amor à pátria")!',
    renderSvg: () => (
      <svg viewBox="0 0 800 410" className="w-full h-auto" role="img" aria-label="Mapa Visual da Sintaxe da Oração">
        <rect width="800" height="410" rx="16" fill="#F8FAFC" />

        {/* 3 Grandes Colunas */}
        <rect x="24" y="22" width="238" height="218" rx="14" fill="#EFF6FF" stroke="#2563EB" strokeWidth="2.2" />
        <rect x="24" y="22" width="238" height="36" rx="12" fill="#2563EB" />
        <text x="143" y="45" textAnchor="middle" fill="#FFFFFF" fontSize="12.5" fontWeight="900">1. TERMOS ESSENCIAIS</text>
        <text x="40" y="84" fill="#1E3A8A" fontSize="12.5" fontWeight="800">• Sujeito</text>
        <text x="52" y="102" fill="#475569" fontSize="10.5">Simples, composto, oculto,</text>
        <text x="52" y="116" fill="#475569" fontSize="10.5">indeterminado ou inexistente</text>
        <text x="40" y="148" fill="#1E3A8A" fontSize="12.5" fontWeight="800">• Predicado</text>
        <text x="52" y="166" fill="#475569" fontSize="10.5">Verbal (ação), Nominal (estado</text>
        <text x="52" y="180" fill="#475569" fontSize="10.5">com VL) ou Verbo-Nominal</text>
        <rect x="38" y="196" width="210" height="30" rx="8" fill="#DBEAFE" />
        <text x="143" y="215" textAnchor="middle" fill="#1E40AF" fontSize="10.5" fontWeight="800">Base estrutural da oração</text>

        <rect x="281" y="22" width="238" height="218" rx="14" fill="#EDE9FE" stroke="#7C3AED" strokeWidth="2.2" />
        <rect x="281" y="22" width="238" height="36" rx="12" fill="#7C3AED" />
        <text x="400" y="45" textAnchor="middle" fill="#FFFFFF" fontSize="12.5" fontWeight="900">2. TERMOS INTEGRANTES</text>
        <text x="297" y="82" fill="#4C1D95" fontSize="12" fontWeight="800">• Objeto Direto (OD)</text>
        <text x="309" y="98" fill="#475569" fontSize="10.5">Completa VTD sem preposição</text>
        <text x="297" y="122" fill="#4C1D95" fontSize="12" fontWeight="800">• Objeto Indireto (OI)</text>
        <text x="309" y="138" fill="#475569" fontSize="10.5">Completa VTI com preposição</text>
        <text x="297" y="162" fill="#4C1D95" fontSize="12" fontWeight="800">• Complemento Nominal (CN)</text>
        <text x="309" y="178" fill="#475569" fontSize="10.5">Completa nome (sempre c/ prep.)</text>
        <text x="297" y="202" fill="#4C1D95" fontSize="12" fontWeight="800">• Agente da Passiva</text>
        <text x="309" y="218" fill="#475569" fontSize="10.5">Pratica ação na voz passiva</text>

        <rect x="538" y="22" width="238" height="218" rx="14" fill="#ECFDF5" stroke="#059669" strokeWidth="2.2" />
        <rect x="538" y="22" width="238" height="36" rx="12" fill="#059669" />
        <text x="657" y="45" textAnchor="middle" fill="#FFFFFF" fontSize="12.5" fontWeight="900">3. TERMOS ACESSÓRIOS</text>
        <text x="554" y="84" fill="#064E3B" fontSize="12" fontWeight="800">• Adjunto Adnominal (AA)</text>
        <text x="566" y="100" fill="#475569" fontSize="10.5">Caracteriza/determina substantivo</text>
        <text x="554" y="128" fill="#064E3B" fontSize="12" fontWeight="800">• Adjunto Adverbial</text>
        <text x="566" y="144" fill="#475569" fontSize="10.5">Circunstância (tempo, modo, lugar)</text>
        <text x="554" y="172" fill="#064E3B" fontSize="12" fontWeight="800">• Aposto</text>
        <text x="566" y="188" fill="#475569" fontSize="10.5">Explica/resume/enumera termo</text>
        <rect x="552" y="202" width="210" height="28" rx="8" fill="#FEF3C7" stroke="#D97706" />
        <text x="657" y="220" textAnchor="middle" fill="#92400E" fontSize="10.5" fontWeight="900">
          ★ VOCATIVO = Termo ISOLADO!
        </text>

        {/* Quadro comparativo AA vs CN */}
        <rect x="24" y="258" width="752" height="130" rx="14" fill="#0F172A" />
        <text x="400" y="286" textAnchor="middle" fill="#93C5FD" fontSize="13.5" fontWeight="900">
          Duelo Clássico de Prova: Adjunto Adnominal (AA) × Complemento Nominal (CN)
        </text>
        <rect x="44" y="302" width="340" height="70" rx="10" fill="#1E293B" stroke="#10B981" strokeWidth="1.8" />
        <text x="214" y="324" textAnchor="middle" fill="#6EE7B7" fontSize="12" fontWeight="900">Adjunto Adnominal (AA)</text>
        <text x="214" y="344" textAnchor="middle" fill="#E2E8F0" fontSize="11">Substantivo CONCRETO → sempre AA</text>
        <text x="214" y="361" textAnchor="middle" fill="#CBD5E1" fontSize="10.5">Subst. abstrato + sentido AGENTE ("crítica do reitor")</text>

        <rect x="416" y="302" width="340" height="70" rx="10" fill="#1E293B" stroke="#A78BFA" strokeWidth="1.8" />
        <text x="586" y="324" textAnchor="middle" fill="#DDD6FE" fontSize="12" fontWeight="900">Complemento Nominal (CN)</text>
        <text x="586" y="344" textAnchor="middle" fill="#E2E8F0" fontSize="11">Adjetivo ou Advérbio + prep. → sempre CN</text>
        <text x="586" y="361" textAnchor="middle" fill="#CBD5E1" fontSize="10.5">Subst. abstrato + sentido PACIENTE ("crítica ao projeto")</text>
      </svg>
    ),
  },

  // 5. Transitividade Verbal & Regra do "SE" (por-15, por-16)
  {
    id: 'por-se-particle-concordance',
    itemIds: ['por-15', 'por-16'],
    topicMatchKeywords: ['concordancia', 'regencia', 'particula se'],
    discipline: 'POR',
    badge: 'Decisão Rápida',
    title: 'Regra de Ouro do "SE" (PA × IIS) e Concordância de Verbos Impessoais',
    subtitle:
      'O macete visual de concordância que mais derruba candidatos na banca FAPEC.',
    takeaway:
      'VTD + SE = Partícula Apassivadora → verbo CONCORDA com o sujeito ("Alugam-se casas"). VTI/VI/VL + SE = IIS → verbo SEMPRE na 3ª do singular ("Precisa-se de analistas")!',
    renderSvg: () => (
      <svg viewBox="0 0 800 370" className="w-full h-auto" role="img" aria-label="Regra do SE PA vs IIS e Verbos Impessoais">
        <rect width="800" height="370" rx="16" fill="#F8FAFC" />

        {/* ESQUERDA: PA */}
        <rect x="24" y="24" width="368" height="210" rx="14" fill="#DCFCE7" stroke="#059669" strokeWidth="2.5" />
        <rect x="24" y="24" width="368" height="38" rx="12" fill="#059669" />
        <text x="208" y="48" textAnchor="middle" fill="#FFFFFF" fontSize="13.5" fontWeight="900">
          VTD / VTDI + SE  =  PA (Apassivador)
        </text>
        <text x="208" y="88" textAnchor="middle" fill="#064E3B" fontSize="13" fontWeight="900">
          O verbo CONCORDA com o sujeito paciente!
        </text>
        <rect x="44" y="106" width="328" height="58" rx="10" fill="#FFFFFF" stroke="#10B981" />
        <text x="208" y="130" textAnchor="middle" fill="#065F46" fontSize="13" fontWeight="900">"Alugam-se salas."  ✓</text>
        <text x="208" y="151" textAnchor="middle" fill="#475569" fontSize="11">Teste da voz passiva: "Salas são alugadas."</text>
        <text x="208" y="196" textAnchor="middle" fill="#047857" fontSize="11.5" fontWeight="700">
          (Sem preposição antes do termo → é Sujeito!)
        </text>

        {/* DIREITA: IIS */}
        <rect x="408" y="24" width="368" height="210" rx="14" fill="#EFF6FF" stroke="#2563EB" strokeWidth="2.5" />
        <rect x="408" y="24" width="368" height="38" rx="12" fill="#2563EB" />
        <text x="592" y="48" textAnchor="middle" fill="#FFFFFF" fontSize="13.5" fontWeight="900">
          VTI / VI / VL + SE  =  IIS (Indeterminado)
        </text>
        <text x="592" y="88" textAnchor="middle" fill="#1E3A8A" fontSize="13" fontWeight="900">
          Verbo SEMPRE na 3ª pessoa do SINGULAR!
        </text>
        <rect x="428" y="106" width="328" height="58" rx="10" fill="#FFFFFF" stroke="#3B82F6" />
        <text x="592" y="130" textAnchor="middle" fill="#1E40AF" fontSize="13" fontWeight="900">"Precisa-se de analistas."  ✓</text>
        <text x="592" y="151" textAnchor="middle" fill="#BE123C" fontSize="11" fontWeight="700">✗ ERRADO: "Precisam-se de analistas"</text>
        <text x="592" y="196" textAnchor="middle" fill="#1D4ED8" fontSize="11.5" fontWeight="700">
          (Com preposição "de/em/a" → sujeito indeterminado!)
        </text>

        {/* RODAPÉ: VERBOS IMPESSOAIS */}
        <rect x="24" y="254" width="752" height="96" rx="14" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
        <text x="400" y="280" textAnchor="middle" fill="#92400E" fontSize="13.5" fontWeight="900">
          Verbos Impessoais (Sem Sujeito → SEMPRE no Singular — Contamina o Auxiliar!)
        </text>
        <text x="400" y="306" textAnchor="middle" fill="#78350F" fontSize="12" fontWeight="700">
          • HAVER (sentido de existir/tempo): "Deve haver vagas." ✓   |   • EXISTIR tem sujeito: "Devem existir vagas." ✓
        </text>
        <text x="400" y="330" textAnchor="middle" fill="#78350F" fontSize="12" fontWeight="700">
          • FAZER (tempo/clima): "Faz dois anos que estudo." ✓   (✗ Nunca "Fazem dois anos"!)
        </text>
      </svg>
    ),
  },

  // 6. Fluxograma Infalível da Crase (por-17) — ESSENCIAL!
  {
    id: 'por-crase-decision-flow',
    itemIds: ['por-17'],
    topicMatchKeywords: ['crase'],
    discipline: 'POR',
    badge: 'Fluxograma Infalível',
    title: 'Fluxograma de Decisão da Crase (a + a = à) — Proibidos × Facultativos',
    subtitle:
      'Teste mecânico passo a passo para acertar 100% das questões de crase da FAPEC sem depender de "ouvido".',
    takeaway:
      'Regra de ouro: substitua a palavra feminina por uma MASCULINA — se virar "AO", tem crase ("À")! Com lugares: "Vou a, volto DA → crase há! Vou a, volto DE → crase pra quê?"',
    renderSvg: () => (
      <svg viewBox="0 0 800 420" className="w-full h-auto" role="img" aria-label="Fluxograma de Decisão da Crase">
        <defs>
          <marker id="arr-crase" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155" />
          </marker>
        </defs>
        <rect width="800" height="420" rx="16" fill="#F8FAFC" />

        {/* Fórmula no topo */}
        <rect x="190" y="18" width="420" height="44" rx="22" fill="#0F172A" />
        <text x="400" y="45" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="900">
          CRASE (à)  =  Preposição "a" (regência)  +  Artigo "a" (feminino)
        </text>

        {/* Passo 1 */}
        <rect x="28" y="86" width="166" height="72" rx="12" fill="#EFF6FF" stroke="#2563EB" strokeWidth="2" />
        <text x="111" y="112" textAnchor="middle" fill="#1E3A8A" fontSize="12" fontWeight="900">1. Termo anterior</text>
        <text x="111" y="131" textAnchor="middle" fill="#334155" fontSize="11">exige preposição "a"?</text>
        <text x="111" y="148" textAnchor="middle" fill="#1D4ED8" fontSize="10">(ir a, referir-se a...)</text>

        <line x1="196" y1="122" x2="228" y2="122" stroke="#334155" strokeWidth="2.2" markerEnd="url(#arr-crase)" />
        <text x="210" y="114" textAnchor="middle" fill="#059669" fontSize="10" fontWeight="900">SIM</text>

        {/* Passo 2 */}
        <rect x="232" y="86" width="174" height="72" rx="12" fill="#EDE9FE" stroke="#7C3AED" strokeWidth="2" />
        <text x="319" y="112" textAnchor="middle" fill="#4C1D95" fontSize="12" fontWeight="900">2. Termo seguinte</text>
        <text x="319" y="131" textAnchor="middle" fill="#334155" fontSize="11">é feminino e aceita "a"?</text>
        <text x="319" y="148" textAnchor="middle" fill="#6D28D9" fontSize="10">(ou aquele/aquela/aquilo)</text>

        <line x1="408" y1="122" x2="440" y2="122" stroke="#334155" strokeWidth="2.2" markerEnd="url(#arr-crase)" />
        <text x="422" y="114" textAnchor="middle" fill="#059669" fontSize="10" fontWeight="900">SIM</text>

        {/* Passo 3: Teste do AO */}
        <rect x="444" y="86" width="180" height="72" rx="12" fill="#FEF3C7" stroke="#D97706" strokeWidth="2.2" />
        <text x="534" y="110" textAnchor="middle" fill="#92400E" fontSize="12" fontWeight="900">3. Teste do MASCULINO</text>
        <text x="534" y="130" textAnchor="middle" fill="#78350F" fontSize="11">Troque por masc.:</text>
        <text x="534" y="148" textAnchor="middle" fill="#B45309" fontSize="11.5" fontWeight="900">Virou "AO"?</text>

        <line x1="626" y1="122" x2="658" y2="122" stroke="#059669" strokeWidth="2.5" markerEnd="url(#arr-crase)" />

        {/* Resultado */}
        <rect x="662" y="86" width="110" height="72" rx="12" fill="#059669" />
        <text x="717" y="118" textAnchor="middle" fill="#FFFFFF" fontSize="18" fontWeight="900">TEM À!</text>
        <text x="717" y="142" textAnchor="middle" fill="#D1FAE5" fontSize="10.5" fontWeight="700">Obrigatória</text>

        {/* Casos Proibidos vs Facultativos */}
        <rect x="28" y="182" width="368" height="214" rx="14" fill="#FFF1F2" stroke="#E11D48" strokeWidth="2" />
        <rect x="28" y="182" width="368" height="34" rx="12" fill="#E11D48" />
        <text x="212" y="204" textAnchor="middle" fill="#FFFFFF" fontSize="12.5" fontWeight="900">
          ✗ CRASE PROIBIDA (Nunca use!)
        </text>
        {[
          '• Antes de palavra MASCULINA ("a prazo", "a pé")',
          '• Antes de VERBO ("a partir de", "disposto a ajudar")',
          '• "a" no singular + palavra no PLURAL ("a pessoas")',
          '• Palavras repetidas ("face a face", "dia a dia")',
          '• Pronomes pessoais/tratamento ("a ela", "a V. Exa.")',
          '• Antes de artigo indefinido "uma" ("a uma aluna")',
        ].map((line, i) => (
          <text key={line} x="44" y={240 + i * 25} fill="#881337" fontSize="11.2" fontWeight="600">
            {line}
          </text>
        ))}

        <rect x="412" y="182" width="360" height="214" rx="14" fill="#ECFDF5" stroke="#059669" strokeWidth="2" />
        <rect x="412" y="182" width="360" height="34" rx="12" fill="#059669" />
        <text x="592" y="204" textAnchor="middle" fill="#FFFFFF" fontSize="12.5" fontWeight="900">
          ★ FACULTATIVA (3 casos) &amp; DICAS
        </text>
        <text x="428" y="240" fill="#065F46" fontSize="11.5" fontWeight="800">1. Antes de nome próprio feminino ("a / à Maria")</text>
        <text x="428" y="266" fill="#065F46" fontSize="11.5" fontWeight="800">2. Pronome possessivo fem. singular ("a / à sua sala")</text>
        <text x="428" y="292" fill="#065F46" fontSize="11.5" fontWeight="800">3. Depois da preposição "ATÉ" ("até a / à UFMS")</text>

        <rect x="428" y="314" width="328" height="66" rx="10" fill="#FFFFFF" stroke="#10B981" />
        <text x="592" y="335" textAnchor="middle" fill="#064E3B" fontSize="11.5" fontWeight="900">
          Rima de Topônimos + Horas Exatas:
        </text>
        <text x="592" y="353" textAnchor="middle" fill="#334155" fontSize="10.8">
          "Vou a, volto DA → crase há! Volto DE → crase pra quê?"
        </text>
        <text x="592" y="369" textAnchor="middle" fill="#047857" fontSize="10.5" fontWeight="700">
          Horas exatas: "às 14h" ✓ • Locuções fem.: "à vista", "às vezes" ✓
        </text>
      </svg>
    ),
  },

  // 7. Colocação Pronominal & Pontuação (Regra Proibida da Vírgula) (por-18, por-19)
  {
    id: 'por-pronouns-punctuation',
    itemIds: ['por-18', 'por-19'],
    topicMatchKeywords: ['colocacao pronominal', 'pontuacao', 'proclise', 'virgula'],
    discipline: 'POR',
    badge: 'Esquema Visual',
    title: 'Colocação Pronominal (Imã da Próclise) e Regra Proibida da Vírgula (S ✗ V ✗ O)',
    subtitle:
      'As 3 posições do pronome oblíquo átono e a barreira absoluta que proíbe separar Sujeito, Verbo e Complemento.',
    takeaway:
      'NUNCA inicie frase com pronome oblíquo ("Me empresta" → "Empresta-me") e NUNCA separe o Sujeito do Verbo ou o Verbo do Objeto por uma única vírgula!',
    renderSvg: () => (
      <svg viewBox="0 0 800 390" className="w-full h-auto" role="img" aria-label="Colocação Pronominal e Regra da Vírgula">
        <rect width="800" height="390" rx="16" fill="#F8FAFC" />

        <text x="32" y="32" fill="#0F172A" fontSize="14" fontWeight="800">
          1. Colocação Pronominal — As 3 Posições em Relação ao Verbo
        </text>

        {/* Próclise */}
        <rect x="28" y="48" width="238" height="164" rx="14" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2.2" />
        <text x="147" y="74" textAnchor="middle" fill="#1E3A8A" fontSize="13.5" fontWeight="900">PRÓCLISE (Antes)</text>
        <rect x="46" y="86" width="202" height="30" rx="8" fill="#2563EB" />
        <text x="147" y="106" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="900">[Imã] + PRONOME + Verbo</text>
        <text x="44" y="136" fill="#1E293B" fontSize="10.8">• Palavras negativas (não, nunca)</text>
        <text x="44" y="154" fill="#1E293B" fontSize="10.8">• Advérbios (sempre, já, aqui)</text>
        <text x="44" y="172" fill="#1E293B" fontSize="10.8">• Pron. relativos/indef. (que, tudo)</text>
        <text x="44" y="190" fill="#1D4ED8" fontSize="10.8" fontWeight="700">• Conjunções subord. (embora, se)</text>

        {/* Mesóclise */}
        <rect x="281" y="48" width="238" height="164" rx="14" fill="#EDE9FE" stroke="#7C3AED" strokeWidth="2.2" />
        <text x="400" y="74" textAnchor="middle" fill="#4C1D95" fontSize="13.5" fontWeight="900">MESÓCLISE (No Meio)</text>
        <rect x="299" y="86" width="202" height="30" rx="8" fill="#7C3AED" />
        <text x="400" y="106" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="900">Rad- + PRONOME + -ei/-ia</text>
        <text x="400" y="138" textAnchor="middle" fill="#1E293B" fontSize="11.2">Apenas com verbos no:</text>
        <text x="400" y="158" textAnchor="middle" fill="#5B21B6" fontSize="11.5" fontWeight="800">Futuro do Presente / Pretérito</text>
        <text x="400" y="178" textAnchor="middle" fill="#475569" fontSize="10.5">(SEM fator de próclise antes!)</text>
        <text x="400" y="198" textAnchor="middle" fill="#4C1D95" fontSize="11" fontWeight="800">Ex.: "Realizar-se-á a prova."</text>

        {/* Ênclise */}
        <rect x="534" y="48" width="238" height="164" rx="14" fill="#DCFCE7" stroke="#059669" strokeWidth="2.2" />
        <text x="653" y="74" textAnchor="middle" fill="#064E3B" fontSize="13.5" fontWeight="900">ÊNCLISE (Depois)</text>
        <rect x="552" y="86" width="202" height="30" rx="8" fill="#059669" />
        <text x="653" y="106" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="900">Verbo + -PRONOME</text>
        <text x="550" y="136" fill="#1E293B" fontSize="10.8">• Início de período (obrigatória!)</text>
        <text x="550" y="154" fill="#1E293B" fontSize="10.8">• Após pausa/vírgula sem atrativo</text>
        <text x="550" y="172" fill="#1E293B" fontSize="10.8">• Imperativo afirmativo / gerúndio</text>
        <text x="550" y="194" fill="#065F46" fontSize="11" fontWeight="800">Ex.: "Inscreva-se no edital."</text>

        {/* Parte 2: Vírgula Proibida */}
        <line x1="28" y1="232" x2="772" y2="232" stroke="#E2E8F0" strokeWidth="1.5" />
        <text x="32" y="258" fill="#0F172A" fontSize="14" fontWeight="800">
          2. Pontuação — A Barreira Absoluta da Vírgula na Ordem Direta (SVC)
        </text>

        <rect x="44" y="276" width="194" height="52" rx="12" fill="#EFF6FF" stroke="#2563EB" strokeWidth="2" />
        <text x="141" y="307" textAnchor="middle" fill="#1E3A8A" fontSize="14" fontWeight="900">SUJEITO</text>

        <circle cx="272" cy="302" r="18" fill="#DC2626" />
        <text x="272" y="308" textAnchor="middle" fill="#FFFFFF" fontSize="18" fontWeight="900">✗</text>

        <rect x="304" y="276" width="192" height="52" rx="12" fill="#EDE9FE" stroke="#7C3AED" strokeWidth="2" />
        <text x="400" y="307" textAnchor="middle" fill="#4C1D95" fontSize="14" fontWeight="900">VERBO</text>

        <circle cx="530" cy="302" r="18" fill="#DC2626" />
        <text x="530" y="308" textAnchor="middle" fill="#FFFFFF" fontSize="18" fontWeight="900">✗</text>

        <rect x="562" y="276" width="194" height="52" rx="12" fill="#DCFCE7" stroke="#059669" strokeWidth="2" />
        <text x="659" y="307" textAnchor="middle" fill="#064E3B" fontSize="14" fontWeight="900">COMPLEMENTO</text>

        <text x="400" y="356" textAnchor="middle" fill="#9F1239" fontSize="11.5" fontWeight="800">
          NUNCA use 1 vírgula entre Sujeito–Verbo ou Verbo–Objeto! (Só entram DUAS vírgulas se houver termo intercalado no meio!)
        </text>
      </svg>
    ),
  },

  // 8. Inglês: Skimming vs Scanning + Mapa de Conectivos (ing-01, ing-02, ing-03, ing-04)
  {
    id: 'ing-skimming-scanning-connectors',
    itemIds: ['ing-01', 'ing-02', 'ing-03', 'ing-04'],
    topicMatchKeywords: ['inglesa', 'skimming', 'scanning', 'cognatas', 'gramaticais'],
    discipline: 'ING',
    badge: 'Estratégia de Leitura',
    title: 'Estratégias de Leitura em Inglês (Skimming × Scanning) e Conectivos-Chave',
    subtitle:
      'Como resolver as 5 questões de Inglês da FAPEC rapidamente sem precisar traduzir palavra por palavra.',
    takeaway:
      'Skimming = leitura panorâmica (título, 1ª frase dos parágrafos, ideia central). Scanning = busca cirúrgica por âncoras (datas, siglas, números, nomes). Atenção aos conectivos de CONTRASTE (However, Although, Yet, Despite)!',
    renderSvg: () => (
      <svg viewBox="0 0 800 410" className="w-full h-auto" role="img" aria-label="Skimming vs Scanning e Conectivos em Inglês">
        <rect width="800" height="410" rx="16" fill="#F8FAFC" />

        {/* SKIMMING */}
        <rect x="24" y="22" width="368" height="176" rx="14" fill="#FFFBEB" stroke="#D97706" strokeWidth="2.2" />
        <rect x="24" y="22" width="368" height="36" rx="12" fill="#D97706" />
        <text x="208" y="45" textAnchor="middle" fill="#FFFFFF" fontSize="13.5" fontWeight="900">
          SKIMMING (Visão Aérea — Sentido Global)
        </text>
        <text x="42" y="84" fill="#78350F" fontSize="12" fontWeight="800">Para que serve: descobrir tema e tese do texto</text>
        <text x="42" y="108" fill="#334155" fontSize="11.5">1. Leia Título, Subtítulo e Fonte</text>
        <text x="42" y="128" fill="#334155" fontSize="11.5">2. Leia o 1º parágrafo + 1ª frase de cada parágrafo</text>
        <text x="42" y="148" fill="#334155" fontSize="11.5">3. Leia a conclusão e identifique palavras cognatas</text>
        <text x="42" y="176" fill="#B45309" fontSize="11" fontWeight="800">NÃO trave em vocabulário desconhecido!</text>

        {/* SCANNING */}
        <rect x="408" y="22" width="368" height="176" rx="14" fill="#EFF6FF" stroke="#2563EB" strokeWidth="2.2" />
        <rect x="408" y="22" width="368" height="36" rx="12" fill="#2563EB" />
        <text x="592" y="45" textAnchor="middle" fill="#FFFFFF" fontSize="13.5" fontWeight="900">
          SCANNING (Lupa Cirúrgica — Dado Específico)
        </text>
        <text x="426" y="84" fill="#1E3A8A" fontSize="12" fontWeight="800">Para que serve: localizar fato/número pedido no item</text>
        <text x="426" y="108" fill="#334155" fontSize="11.5">1. Leia a pergunta PRIMEIRO e destaque a âncora</text>
        <text x="426" y="128" fill="#334155" fontSize="11.5">2. Varra o texto buscando: datas, %, siglas, nomes</text>
        <text x="426" y="148" fill="#334155" fontSize="11.5">3. Leia apenas a frase anterior e posterior à âncora</text>
        <text x="426" y="176" fill="#1D4ED8" fontSize="11" fontWeight="800">Cuidado com Falsos Cognatos (pretend = fingir, actually = na verdade)!</text>

        {/* CONECTIVOS */}
        <text x="32" y="228" fill="#0F172A" fontSize="13.5" fontWeight="800">
          Conectivos Campeões de Prova em Inglês (Linking Words):
        </text>

        {[
          {
            x: 24,
            t: 'Contraste / Oposição',
            words: 'However • Although\nThough • Yet • Despite\nWhereas • Nevertheless',
            bg: '#FFE4E6',
            bd: '#E11D48',
            tc: '#9F1239',
          },
          {
            x: 214,
            t: 'Causa & Consequência',
            words: 'Because • Since • As\nTherefore • Thus\nHence • Consequently',
            bg: '#DBEAFE',
            bd: '#2563EB',
            tc: '#1E3A8A',
          },
          {
            x: 404,
            t: 'Adição & Ênfase',
            words: 'Moreover • Furthermore\nBesides • In addition\nAs well as • Indeed',
            bg: '#DCFCE7',
            bd: '#059669',
            tc: '#064E3B',
          },
          {
            x: 594,
            t: 'Condição & Finalidade',
            words: 'Unless (a menos que)\nProvided that • Whether\nIn order to • So that',
            bg: '#EDE9FE',
            bd: '#7C3AED',
            tc: '#4C1D95',
          },
        ].map((g) => {
          const lines = g.words.split('\n');
          return (
            <g key={g.t}>
              <rect x={g.x} y="242" width="180" height="142" rx="12" fill={g.bg} stroke={g.bd} strokeWidth="2" />
              <text x={g.x + 90} y="268" textAnchor="middle" fill={g.tc} fontSize="12" fontWeight="900">{g.t}</text>
              {lines.map((ln, li) => (
                <text key={ln} x={g.x + 90} y={298 + li * 26} textAnchor="middle" fill="#1E293B" fontSize="11.2" fontWeight="700">
                  {ln}
                </text>
              ))}
            </g>
          );
        })}
      </svg>
    ),
  },
];
