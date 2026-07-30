import React, { useState } from 'react';
import { Sword, LayoutDashboard, UserCircle, Menu, X, ShoppingBag, Zap, Target, Shield, Swords, Gem, ShoppingCart, LogIn } from 'lucide-react';
import { useCart } from '../context/CartContext';
import type { Page } from '../App';

interface HeaderProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
}

const nav: { page: Page; label: string; icon: React.ElementType; color: string }[] = [
  { page: 'leveling-calc', label: 'Leveling', icon: Zap, color: 'text-amber-400' },
  { page: 'calc-mythic', label: 'Mythic+', icon: Target, color: 'text-blue-400' },
  { page: 'calc-raid', label: 'Raid', icon: Shield, color: 'text-purple-400' },
  { page: 'calc-pvp', label: 'PvP', icon: Swords, color: 'text-red-400' },
  { page: 'calc-gold', label: 'Ouro', icon: Gem, color: 'text-yellow-400' },
  { page: 'admin', label: 'Admin', icon: LayoutDashboard, color: 'text-slate-400' },
  { page: 'booster', label: 'Booster', icon: UserCircle, color: 'text-emerald-400' },
];

export default function Header({ currentPage, onNavigate }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { count } = useCart();

  return (
    <header className="sticky top-0 z-50 border-b border-boost-800/40 bg-surface/90 backdrop-blur-lg">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <button onClick={() => { onNavigate('home'); setMenuOpen(false); }} className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-orange-500 to-amber-600 flex items-center justify-center shadow-lg shadow-amber-500/20">
            <Sword className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-black text-white tracking-tight">GC<span className="text-amber-400"> GAMES</span></span>
          <span className="hidden sm:block text-[10px] text-slate-500 font-semibold bg-slate-800/60 px-2 py-0.5 rounded border border-slate-700/40">BOOST</span>
        </button>

        <nav className="hidden md:flex items-center gap-1">
          {nav.map(n => (
            <button key={n.page} onClick={() => onNavigate(n.page)}
              className={`px-3 py-2 rounded-lg text-sm font-semibold transition-all flex items-center gap-1.5 ${currentPage === n.page ? 'bg-boost-600 text-white' : 'text-slate-300 hover:text-white hover:bg-white/5'}`}>
              <n.icon className={`w-4 h-4 ${n.color}`} />
              {n.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-1.5">
          <button onClick={() => onNavigate('cart')} className="relative p-2 text-slate-300 hover:text-white transition-all">
            <ShoppingCart className="w-5 h-5" />
            {count > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-4.5 h-4.5 rounded-full bg-amber-500 text-[9px] font-black text-black flex items-center justify-center">{count}</span>
            )}
          </button>
          <button onClick={() => onNavigate('login')} className="p-2 text-slate-300 hover:text-white transition-all">
            <LogIn className="w-5 h-5" />
          </button>
          <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden p-2 text-slate-300 hover:text-white">
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden border-t border-boost-800/40 bg-panel px-4 py-3 space-y-1">
          {nav.map(n => {
            const Icon = n.icon;
            return (
              <button key={n.page} onClick={() => { onNavigate(n.page); setMenuOpen(false); }}
                className="w-full text-left px-3 py-2 rounded-lg text-sm font-semibold text-slate-200 hover:bg-white/5 flex items-center gap-2">
                <Icon className={`w-4 h-4 ${n.color}`} />{n.label}
              </button>
            );
          })}
          <button onClick={() => { onNavigate('cart'); setMenuOpen(false); }}
            className="w-full text-left px-3 py-2 rounded-lg text-sm font-semibold text-slate-200 hover:bg-white/5 flex items-center gap-2">
            <ShoppingCart className="w-4 h-4 text-amber-400" /> Carrinho {count > 0 && `(${count})`}
          </button>
          <button onClick={() => { onNavigate('login'); setMenuOpen(false); }}
            className="w-full text-left px-3 py-2 rounded-lg text-sm font-semibold text-slate-200 hover:bg-white/5 flex items-center gap-2">
            <LogIn className="w-4 h-4" /> Login
          </button>
        </div>
      )}
    </header>
  );
}
