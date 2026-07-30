import React from 'react';
import { Sword, Star, Clock, ShieldCheck, Zap, Users, TrendingUp, Gamepad2, ChevronRight, Sparkles, Shield, Crown, Target, Swords, ScrollText, Gem, Binary, Calculator } from 'lucide-react';
import Footer from '../components/Footer';
import type { Page } from '../App';

interface ServiceCard {
  icon: React.ElementType; title: string; desc: string; price: number; badge: string; color: string; features: string[]; link?: Page; image?: string;
}

const services: ServiceCard[] = [
  { icon: Zap, title: 'Leveling 1-80', desc: 'Powerleveling Midnight • 24h disponível • Opção AFK', price: 190, badge: '⚡ Rápido', color: 'from-amber-500 to-orange-600', features: ['1-80 em até 3 dias', 'Modo Piloted ou Self-Play', 'VPN inclusa'], link: 'leveling-calc', image: 'https://wow.zamimg.com/images/wow/icons/large/achievement_level_80.jpg' },
  { icon: Target, title: 'Mythic+ Rating', desc: 'Keystone Master • 2500 • 3000 IO • Keys específicas', price: 250, badge: '🔥 Popular', color: 'from-blue-500 to-cyan-600', features: ['+10 a +20 Keys', 'Weekly Vault 269+', 'x3 FREE Traders'], link: 'calc-mythic', image: 'https://wow.zamimg.com/images/wow/icons/large/inv_sword_04.jpg' },
  { icon: Shield, title: 'Raid Progress', desc: 'Nerub\'ar Palace Normal/HC/Mythic • AOTC • Full Clear', price: 380, badge: '👑 VIP', color: 'from-purple-500 to-violet-600', features: ['AOTC Garantido', 'Loot Trade', 'Horário flexível'], link: 'calc-raid', image: 'https://wow.zamimg.com/images/wow/icons/large/achievement_boss_lichking.jpg' },
  { icon: Swords, title: 'PvP & Gladiador', desc: 'Arena 2v2/3v3 • Blitz • Gladiator 2400', price: 890, badge: '🏆 Elite', color: 'from-red-500 to-rose-600', features: ['Rating 1800-2400', 'Equipamento PvP', 'Estratégia personalizada'], link: 'calc-pvp', image: 'https://wow.zamimg.com/images/wow/icons/large/achievement_arena_2v2_7.jpg' },
  { icon: Gem, title: 'Ouro WoW', desc: 'Qualquer quantidade • Entrega rápida • Preço mais barato', price: 62, badge: '💰 Barato', color: 'from-yellow-500 to-amber-600', features: ['10k a 10M gold', 'Entrega em 15min', '100% seguro'], link: 'calc-gold', image: 'https://wow.zamimg.com/images/wow/icons/large/inv_misc_coin_01.jpg' },
  { icon: Binary, title: 'Delves & Season', desc: 'Delves T8 • Mounts • Achievement • Eventos sazonais', price: 99, badge: '🎯 Variedade', color: 'from-green-500 to-emerald-600', features: ['Delves +8', 'Mounts e Transmog', 'Ajuda com achievements'], link: 'calc-mythic', image: 'https://wow.zamimg.com/images/wow/icons/large/inv_misc_map_01.jpg' },
  { icon: Crown, title: 'Powerleveling VIP', desc: '1-80 + Gear + Mounts + Reputação • Pacote completo', price: 579, badge: '⭐ Premium', color: 'from-pink-500 to-rose-600', features: ['Level + Gear + Mounts', 'Reputação máxima', 'Suporte dedicado'], link: 'leveling-calc', image: 'https://wow.zamimg.com/images/wow/icons/large/inv_misc_gem_01.jpg' },
  { icon: ScrollText, title: 'Conselho & Coaching', desc: 'Aprenda sua spec • Rotação • Macros • Arena coaching', price: 150, badge: '📚 Aprenda', color: 'from-indigo-500 to-blue-600', features: ['Coaching ao vivo', 'Análise de logs', 'Rotação e macros'], link: 'leveling-calc', image: 'https://wow.zamimg.com/images/wow/icons/large/inv_misc_book_01.jpg' },
];

const reviews = [
  { name: 'Second_son', text: 'Comprei o Midnight Leveling e em 2 dias estava 80. Profissional e rápido.', time: '1 dia atrás', rating: 5 },
  { name: 'SilvaSurfer', text: 'Mythic+ 15 feito sem estresse. O booster explicou cada pull.', time: '1 dia atrás', rating: 5 },
  { name: 'Benjamin Viera', text: 'AOTC garantido como prometido. Recomendo para quem quer raid sem dor de cabeça.', time: '3 dias atrás', rating: 5 },
  { name: 'forbidden_fearz', text: 'Já usei outros sites, o GC GAMES é mais organizado e os preços são justos.', time: '3 dias atrás', rating: 5 },
  { name: 'Kiramarazzi', text: 'Primeira compra, suporte tirou todas as dúvidas. Muito paciente.', time: '4 dias atrás', rating: 5 },
  { name: 'BUBBA', text: 'Segunda vez comprando gold. Entrega em menos de 10 minutos.', time: '6 dias atrás', rating: 5 },
];

interface Props {
  onNavigate: (page: Page) => void;
}

export default function HomePage({ onNavigate }: Props) {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-boost-800/40">
        <div className="absolute inset-0 bg-gradient-to-b from-amber-900/10 via-transparent to-surface" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-b from-amber-600/10 via-amber-500/5 to-transparent blur-3xl" />
        <div className="max-w-7xl mx-auto px-4 pt-16 pb-20 relative z-10">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Especialistas em World of Warcraft</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.1]">
              Sua jornada em<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-orange-500">Azeroth começa aqui</span>
            </h1>
            <p className="text-base sm:text-lg text-slate-400 max-w-xl mx-auto">
              Leveling, Mythic+, Raid, PvP e muito mais. Boosters Rank 1 prontos para elevar seu jogo.
            </p>
            <div className="flex items-center justify-center gap-4 text-sm flex-wrap">
              <span className="flex items-center gap-1.5 text-slate-400"><Users className="w-4 h-4 text-amber-400" /> 14K+ pedidos concluídos</span>
              <span className="flex items-center gap-1.5 text-slate-400"><Star className="w-4 h-4 text-amber-400" /> 4.9 avaliação</span>
              <span className="flex items-center gap-1.5 text-slate-400"><Clock className="w-4 h-4 text-emerald-400" /> Suporte 24/7</span>
              <span className="flex items-center gap-1.5 text-slate-400"><ShieldCheck className="w-4 h-4 text-emerald-400" /> Anti-Ban Seguro</span>
            </div>
            <div className="flex items-center justify-center gap-3 pt-2">
              <button onClick={() => onNavigate('calc-mythic')}
                className="px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-bold text-sm transition-all shadow-lg shadow-amber-500/30 flex items-center gap-2">
                <Calculator className="w-4 h-4" /> Calcular Preço
              </button>
              <a href="#services" className="px-6 py-3 rounded-xl border border-boost-800/40 text-slate-300 hover:text-white font-bold text-sm transition-all">
                Ver Serviços
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* WOW THEME BANNER */}
      <section className="border-y border-boost-800/40 bg-gradient-to-r from-amber-900/10 via-boost-900/10 to-amber-900/10 py-8">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-center gap-8 flex-wrap">
          <div className="flex items-center gap-3 text-sm text-slate-400">
            <Sword className="w-5 h-5 text-amber-400" />
            <span><strong className="text-white">The War Within</strong> — Season 1</span>
          </div>
          <div className="flex items-center gap-3 text-sm text-slate-400">
            <Target className="w-5 h-5 text-emerald-400" />
            <span><strong className="text-white">iLvl 625+</strong> Gear disponível</span>
          </div>
          <div className="flex items-center gap-3 text-sm text-slate-400">
            <Users className="w-5 h-5 text-blue-400" />
            <span><strong className="text-white">14 Boosters</strong> Rank 1 Online</span>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="max-w-7xl mx-auto px-4 py-16">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-black text-white">Serviços World of Warcraft</h2>
          <p className="text-sm text-slate-400 mt-2">Escolha o serviço que você precisa. Preços a partir de R$ 62.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {services.map(s => (
            <div key={s.title} className="group rounded-2xl bg-panel border border-boost-800/40 overflow-hidden hover:border-amber-500/30 transition-all hover:shadow-lg hover:shadow-amber-500/5 flex flex-col">
              <div className={`relative h-28 bg-gradient-to-br ${s.color} flex items-center justify-center overflow-hidden`}>
                {s.image && <img src={s.image} alt="" className="absolute inset-0 w-full h-full object-cover opacity-30 group-hover:scale-110 transition-transform duration-500" />}
                <div className="absolute inset-0 bg-gradient-to-t from-panel via-panel/50 to-transparent" />
                <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between z-10">
                  <span className="font-bold text-white text-sm drop-shadow-lg">{s.title}</span>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-black bg-white/20 text-white border border-white/30 backdrop-blur-sm">{s.badge}</span>
                </div>
              </div>
              <div className="p-4 flex flex-col flex-1">
                <p className="text-xs text-slate-400 mb-3 leading-relaxed">{s.desc}</p>
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {s.features.map(f => (
                    <span key={f} className="px-2 py-0.5 rounded-md text-[10px] font-medium bg-amber-900/20 text-amber-300 border border-amber-700/30">{f}</span>
                  ))}
                </div>
                <div className="mt-auto flex items-center justify-between pt-2 border-t border-boost-800/40">
                  <div>
                    <span className="text-[10px] text-slate-500">A partir de</span>
                    <div className="text-xl font-black text-white">R$ {s.price}</div>
                  </div>
                  <button onClick={() => onNavigate(s.link || 'leveling-calc')}
                    className="px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold transition-all flex items-center gap-1">
                    Comprar <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CALCULATOR CTA */}
      <section className="max-w-7xl mx-auto px-4 pb-8">
        <div className="rounded-2xl bg-gradient-to-r from-amber-900/20 via-panel to-amber-900/20 border border-amber-500/30 p-8 text-center">
          <Calculator className="w-10 h-10 text-amber-400 mx-auto mb-4" />
          <h2 className="text-2xl font-black text-white mb-2">Preço personalizado para seu personagem</h2>
          <p className="text-sm text-slate-400 mb-6 max-w-lg mx-auto">Use nossa calculadora para saber o valor exato baseado no seu iLvl, rating atual e meta desejada.</p>
          <button onClick={() => onNavigate('leveling-calc')}
            className="px-8 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-bold text-sm transition-all shadow-lg shadow-amber-500/30 inline-flex items-center gap-2">
            <Calculator className="w-4 h-4" /> Abrir Calculadora
          </button>
        </div>
      </section>

      {/* STATS */}
      <section className="border-y border-boost-800/40 bg-panel py-10">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { icon: Gamepad2, value: '12+', label: 'Anos de WoW' },
            { icon: Users, value: '14', label: 'Boosters Rank 1' },
            { icon: TrendingUp, value: '14K+', label: 'Pedidos concluídos' },
            { icon: Star, value: '4.9', label: 'Avaliação média' },
          ].map((s, i) => (
            <div key={i}>
              <s.icon className="w-6 h-6 text-amber-400 mx-auto mb-2" />
              <div className="text-2xl font-black text-white">{s.value}</div>
              <div className="text-xs text-slate-400">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* REVIEWS */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-2xl font-black text-white mb-8 text-center">O que nossos clientes dizem</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {reviews.map((r, i) => (
            <div key={i} className="p-4 rounded-xl bg-panel border border-boost-800/40 hover:border-amber-500/20 transition-all">
              <div className="flex items-center gap-1 text-amber-400 mb-2">
                {Array.from({ length: r.rating }).map((_, j) => (
                  <Star key={j} className="w-3.5 h-3.5 fill-amber-400" />
                ))}
              </div>
              <p className="text-sm text-slate-300 mb-3">"{r.text}"</p>
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-white">{r.name}</span>
                <span className="text-slate-500">{r.time}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </>
  );
}
