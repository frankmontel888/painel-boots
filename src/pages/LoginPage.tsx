import React, { useState } from 'react';
import { Sword, Mail, Lock, User, Eye, EyeOff, ArrowLeft, ChevronRight, Shield, Check } from 'lucide-react';
import Footer from '../components/Footer';
import type { Page } from '../App';

type LoginView = 'login' | 'register' | 'forgot' | 'forgot-sent';

interface Props {
  onNavigate: (page: Page) => void;
}

function cn(...classes: (string | false | undefined | null)[]) {
  return classes.filter(Boolean).join(' ');
}

export default function LoginPage({ onNavigate }: Props) {
  const [view, setView] = useState<LoginView>('login');
  const [showPass, setShowPass] = useState(false);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return alert('Preencha todos os campos.');
    alert('✅ Login realizado com sucesso! Bem-vindo(a) de volta.');
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !password) return alert('Preencha todos os campos.');
    alert('🎉 Conta criada com sucesso! Faça login para continuar.');
    setView('login');
  };

  const handleForgot = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return alert('Digite seu e-mail.');
    setView('forgot-sent');
  };

  return (
    <>
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="max-w-md mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center mx-auto mb-4 shadow-lg shadow-amber-500/20">
              <Sword className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-2xl font-black text-white">
              {view === 'login' && 'Entrar na sua conta'}
              {view === 'register' && 'Criar nova conta'}
              {view === 'forgot' && 'Recuperar senha'}
              {view === 'forgot-sent' && 'E-mail enviado!'}
            </h1>
            <p className="text-sm text-slate-400 mt-1">
              {view === 'login' && 'Acesse sua conta GC GAMES'}
              {view === 'register' && 'Crie sua conta para gerenciar pedidos'}
              {view === 'forgot' && 'Digite seu e-mail para redefinir a senha'}
              {view === 'forgot-sent' && 'Verifique sua caixa de entrada'}
            </p>
          </div>

          {/* Login Form */}
          {view === 'login' && (
            <form onSubmit={handleLogin} className="rounded-2xl bg-panel border border-boost-800/40 p-6 space-y-4">
              <div>
                <label className="text-xs text-slate-400 font-semibold mb-1.5 block">E-mail</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                  <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="seu@email.com"
                    className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-surface border border-boost-800/40 text-white placeholder-slate-500 focus:border-amber-500/50 focus:outline-none text-sm" />
                </div>
              </div>
              <div>
                <label className="text-xs text-slate-400 font-semibold mb-1.5 block">Senha</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                  <input type={showPass ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••"
                    className="w-full pl-10 pr-10 py-2.5 rounded-lg bg-surface border border-boost-800/40 text-white placeholder-slate-500 focus:border-amber-500/50 focus:outline-none text-sm" />
                  <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white">
                    {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
              <div className="flex items-center justify-between text-xs">
                <label className="flex items-center gap-2 text-slate-400">
                  <input type="checkbox" className="w-3.5 h-3.5 rounded border-boost-800/40 bg-surface text-amber-500 focus:ring-amber-500" />
                  Lembrar-me
                </label>
                <button type="button" onClick={() => setView('forgot')} className="text-amber-400 hover:text-amber-300 font-semibold">Esqueceu a senha?</button>
              </div>
              <button type="submit" className="w-full py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-bold text-sm transition-all shadow-lg shadow-amber-500/30">Entrar</button>
              <p className="text-xs text-slate-500 text-center">
                Não tem conta?{' '}
                <button type="button" onClick={() => setView('register')} className="text-amber-400 hover:text-amber-300 font-semibold">Cadastre-se</button>
              </p>
            </form>
          )}

          {/* Register Form */}
          {view === 'register' && (
            <form onSubmit={handleRegister} className="rounded-2xl bg-panel border border-boost-800/40 p-6 space-y-4">
              <div>
                <label className="text-xs text-slate-400 font-semibold mb-1.5 block">Nome</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                  <input type="text" value={name} onChange={e => setName(e.target.value)} placeholder="Seu nome"
                    className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-surface border border-boost-800/40 text-white placeholder-slate-500 focus:border-amber-500/50 focus:outline-none text-sm" />
                </div>
              </div>
              <div>
                <label className="text-xs text-slate-400 font-semibold mb-1.5 block">E-mail</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                  <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="seu@email.com"
                    className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-surface border border-boost-800/40 text-white placeholder-slate-500 focus:border-amber-500/50 focus:outline-none text-sm" />
                </div>
              </div>
              <div>
                <label className="text-xs text-slate-400 font-semibold mb-1.5 block">Senha</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                  <input type={showPass ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)} placeholder="Mínimo 6 caracteres"
                    className="w-full pl-10 pr-10 py-2.5 rounded-lg bg-surface border border-boost-800/40 text-white placeholder-slate-500 focus:border-amber-500/50 focus:outline-none text-sm" />
                  <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white">
                    {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
              <div className="space-y-1.5 text-xs text-slate-500">
                <div className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-emerald-400" />Ao criar uma conta você concorda com nossos Termos de Serviço</div>
              </div>
              <button type="submit" className="w-full py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-bold text-sm transition-all shadow-lg shadow-amber-500/30">Criar Conta</button>
              <p className="text-xs text-slate-500 text-center">
                Já tem conta?{' '}
                <button type="button" onClick={() => setView('login')} className="text-amber-400 hover:text-amber-300 font-semibold">Fazer login</button>
              </p>
            </form>
          )}

          {/* Forgot Password */}
          {view === 'forgot' && (
            <form onSubmit={handleForgot} className="rounded-2xl bg-panel border border-boost-800/40 p-6 space-y-4">
              <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs text-slate-400 mb-2">
                <Shield className="w-4 h-4 text-amber-400 inline mr-1" />
                Digite o e-mail da sua conta e enviaremos um link para redefinir sua senha.
              </div>
              <div>
                <label className="text-xs text-slate-400 font-semibold mb-1.5 block">E-mail</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                  <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="seu@email.com"
                    className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-surface border border-boost-800/40 text-white placeholder-slate-500 focus:border-amber-500/50 focus:outline-none text-sm" />
                </div>
              </div>
              <button type="submit" className="w-full py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-bold text-sm transition-all shadow-lg shadow-amber-500/30">Enviar Link</button>
              <button type="button" onClick={() => setView('login')} className="w-full text-center text-xs text-slate-500 hover:text-white flex items-center justify-center gap-1">
                <ArrowLeft className="w-3 h-3" /> Voltar ao login
              </button>
            </form>
          )}

          {/* Forgot Success */}
          {view === 'forgot-sent' && (
            <div className="rounded-2xl bg-panel border border-boost-800/40 p-6 text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center mx-auto">
                <Check className="w-8 h-8 text-emerald-400" />
              </div>
              <p className="text-sm text-slate-400">
                Enviamos um e-mail para <strong className="text-white">{email}</strong> com as instruções para redefinir sua senha.
              </p>
              <p className="text-xs text-slate-500">Não recebeu? Verifique a caixa de spam ou tente novamente.</p>
              <button onClick={() => setView('forgot')} className="text-xs text-amber-400 hover:text-amber-300 font-semibold">Reenviar e-mail</button>
              <button onClick={() => setView('login')} className="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-bold text-xs transition-all">Voltar ao Login</button>
            </div>
          )}
        </div>
      </div>
      <Footer />
    </>
  );
}
