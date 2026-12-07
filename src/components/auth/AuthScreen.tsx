import { useState, type FormEvent } from 'react';
import { Award, BookOpenCheck, CheckCircle2, Lock, Mail, ShieldCheck, User } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { isSupabaseConfigured } from '../../lib/supabase';

const EXAM_MATRIX = [
  { name: 'Conhecimentos Específicos', q: 20, w: 2, pts: 40, highlight: true },
  { name: 'Legislação', q: 10, w: 2, pts: 20, highlight: true },
  { name: 'Raciocínio Lógico', q: 10, w: 2, pts: 20, highlight: true },
  { name: 'Língua Portuguesa', q: 15, w: 1, pts: 15, highlight: false },
  { name: 'Língua Inglesa', q: 5, w: 1, pts: 5, highlight: false },
];

export function AuthScreen() {
  const { signIn, signUp } = useAuth();
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);
    setSubmitting(true);

    try {
      if (mode === 'login') {
        const { error } = await signIn(email.trim(), password);
        if (error) setErrorMsg(error);
      } else {
        const { error, needsConfirmation } = await signUp(email.trim(), password, fullName.trim());
        if (error) {
          setErrorMsg(error);
        } else if (needsConfirmation) {
          setSuccessMsg(
            'Conta criada! Verifique seu e-mail para confirmar o cadastro ou desative a confirmação de e-mail nas configurações do Supabase Auth.',
          );
        }
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-5xl grid lg:grid-cols-12 bg-white rounded-2xl shadow-2xl overflow-hidden border border-slate-200/20">
        {/* Coluna informativa do Edital */}
        <div className="lg:col-span-6 bg-slate-900 text-white p-8 sm:p-10 flex flex-col justify-between">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-200 text-xs font-semibold mb-6">
              <Award className="w-3.5 h-3.5" />
              TAE UFMS 2026 • Campo Grande (40h)
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight">
              Cargo 503 — Analista de TI
              <span className="block text-blue-400 text-lg sm:text-xl font-semibold mt-1">
                Gestão de Projetos de Software
              </span>
            </h1>
            <p className="text-slate-300 text-sm mt-4 leading-relaxed">
              Plataforma pessoal de estudo ativo com resumos em Markdown, questões comentadas alternativa por alternativa,
              simulados ponderados no padrão oficial e caderno de erros com repetição espaçada.
            </p>

            <div className="mt-7 bg-slate-800/70 border border-slate-700/80 rounded-xl p-4">
              <div className="flex items-center justify-between text-xs uppercase tracking-wider text-slate-400 font-semibold mb-3">
                <span>Matriz Oficial do Edital</span>
                <span className="text-blue-300">60 questões • 100 pts</span>
              </div>
              <div className="space-y-2">
                {EXAM_MATRIX.map((item) => (
                  <div
                    key={item.name}
                    className="flex items-center justify-between text-xs sm:text-sm py-1.5 border-b border-slate-700/60 last:border-0"
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className={`w-2 h-2 rounded-full ${item.highlight ? 'bg-blue-400' : 'bg-slate-500'}`}
                      />
                      <span className="text-slate-100 font-medium">{item.name}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span
                        className={`px-1.5 py-0.5 rounded text-[11px] font-semibold ${
                          item.highlight
                            ? 'bg-violet-500/25 text-violet-200 border border-violet-400/30'
                            : 'bg-slate-700 text-slate-300'
                        }`}
                      >
                        Peso {item.w}
                      </span>
                      <span className="text-slate-300 tabular-nums w-14 text-right font-semibold">
                        {item.pts} pts
                      </span>
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-3 text-[11px] text-blue-300/90 flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                Disciplinas de Peso 2 concentram 80% da pontuação total da prova.
              </p>
            </div>
          </div>

          <div className="mt-8 pt-5 border-t border-slate-800 flex items-center gap-2 text-xs text-slate-400">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
            Dados isolados com Supabase Auth + Row Level Security (RLS)
          </div>
        </div>

        {/* Coluna do Formulário */}
        <div className="lg:col-span-6 p-8 sm:p-10 flex flex-col justify-center">
          <div className="flex items-center gap-2 text-blue-700 font-bold text-sm mb-2">
            <BookOpenCheck className="w-5 h-5" />
            <span>Acesso ao Guia Pessoal</span>
          </div>
          <h2 className="text-2xl font-bold text-slate-900">
            {mode === 'login' ? 'Entrar na sua conta' : 'Criar conta de estudos'}
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            {mode === 'login'
              ? 'Continue de onde parou com seu progresso salvo na nuvem.'
              : 'Crie seu acesso individual para salvar anotações, simulados e caderno de erros.'}
          </p>

          {!isSupabaseConfigured && (
            <div className="mt-4 p-3 rounded-lg bg-amber-50 border border-amber-200 text-amber-800 text-xs">
              <strong>Atenção:</strong> variáveis <code>VITE_SUPABASE_URL</code> e{' '}
              <code>VITE_SUPABASE_ANON_KEY</code> não detectadas no ambiente.
            </div>
          )}

          <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-lg mt-6">
            <button
              type="button"
              onClick={() => {
                setMode('login');
                setErrorMsg(null);
                setSuccessMsg(null);
              }}
              className={`py-2 text-sm font-semibold rounded-md transition ${
                mode === 'login' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Entrar
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('signup');
                setErrorMsg(null);
                setSuccessMsg(null);
              }}
              className={`py-2 text-sm font-semibold rounded-md transition ${
                mode === 'signup' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Cadastrar
            </button>
          </div>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {mode === 'signup' && (
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">Nome</label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Seu nome"
                    className="w-full pl-9 pr-3 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">E-mail</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="voce@exemplo.com"
                  className="w-full pl-9 pr-3 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">Senha</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Mínimo 6 caracteres"
                  className="w-full pl-9 pr-3 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>

            {errorMsg && (
              <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 text-xs font-medium">
                {errorMsg}
              </div>
            )}

            {successMsg && (
              <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-medium">
                {successMsg}
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-2.5 px-4 rounded-lg bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white font-semibold text-sm transition shadow-sm"
            >
              {submitting
                ? 'Processando...'
                : mode === 'login'
                  ? 'Acessar Plataforma'
                  : 'Criar Conta Gratuita'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
