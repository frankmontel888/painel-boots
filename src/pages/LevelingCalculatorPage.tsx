import React, { useState, useMemo } from 'react';
import { Zap, Sparkles, ShoppingCart, Check, Minus, Plus, Timer, Crown, Users, Layers, ChevronRight, Shield, Sword, Star, Clock, Gem } from 'lucide-react';
import Footer from '../components/Footer';
import { useCart } from '../context/CartContext';
import type { Page } from '../App';

const addons = [
  { id: 'heroic', label: 'Pacote Heroico Nerub\'ar Palace (8/8 + Loot)', price: 25 },
  { id: 'mythic0', label: 'Mythic+10 Grátis + Weekly Vault 272', price: 20 },
  { id: 'campaign', label: 'Campanha Midnight Completa', price: 24 },
  { id: 'renown', label: 'Renown 25 — Todas as Facções', price: 30 },
  { id: 'glyphs', label: 'Todos os Skyriding Glyphs', price: 10 },
  { id: 'gear', label: 'Gear PvE 270+ iLvl', price: 35 },
];

const gearOptions = [
  { key: 'none', label: 'Não necessário', price: 0 },
  { key: 'honor', label: 'Honor PVP 285 iLvl', price: 25 },
  { key: 'conquest', label: 'Conquest PVP 298 iLvl', price: 50 },
  { key: 'pve250', label: '250 iLvl PvE Gear', price: 35 },
  { key: 'pve270', label: '270 iLvl PvE Gear', price: 60 },
] as const;

function cn(...classes: (string | false | undefined | null)[]) {
  return classes.filter(Boolean).join(' ');
}

function StarRating({ rating, count }: { rating: number; count: number }) {
  return (
    <div className="flex items-center gap-1.5">
      <div className="flex">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} className={`w-3 h-3 ${i < Math.floor(rating) ? 'text-amber-400 fill-amber-400' : 'text-slate-600'}`} />
        ))}
      </div>
      <span className="text-xs text-slate-400">{rating.toFixed(1)}</span>
      <span className="text-xs text-slate-600">({count.toLocaleString()} avaliações)</span>
    </div>
  );
}

interface Props {
  onNavigate: (page: Page) => void;
}

export default function LevelingCalculatorPage({ onNavigate }: Props) {
  const { addItem } = useCart();
  const [curLevel, setCurLevel] = useState(10);
  const [tgtLevel, setTgtLevel] = useState(80);
  const [method, setMethod] = useState<'piloted' | 'selfplay' | 'remote'>('piloted');
  const [gear, setGear] = useState<string>('none');
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [quantity, setQuantity] = useState(1);
  const [speed, setSpeed] = useState<'normal' | 'express' | 'super'>('normal');

  const price = useMemo(() => {
    const levels = Math.max(0, tgtLevel - curLevel);
    const baseRates = { piloted: 3.5, selfplay: 2.0, remote: 4.5 };
    const base = levels * baseRates[method] + 10;

    const gearObj = gearOptions.find(g => g.key === gear);
    const gearPrice = gearObj ? gearObj.price : 0;

    const addonPrice = addons.filter(a => selectedAddons.includes(a.id)).reduce((s, a) => s + a.price, 0);
    const speedMult = { normal: 1, express: 1.2, super: 1.4 };
    const qtyDiscount = quantity >= 2 ? 0.95 : 1;

    const sub = (base + gearPrice + addonPrice) * speedMult[speed] * qtyDiscount;
    return Math.round(sub * 100) / 100;
  }, [curLevel, tgtLevel, method, gear, selectedAddons, quantity, speed]);

  const toggleAddon = (id: string) => {
    setSelectedAddons(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  };

  const levelsToGo = Math.max(0, tgtLevel - curLevel);
  const timeEstimate = speed === 'super' ? '24 horas' : speed === 'express' ? '1-2 dias' : '3-5 dias';

  return (
    <>
      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs text-slate-500 mb-6">
          <button onClick={() => onNavigate('home')} className="hover:text-white transition-colors">GC GAMES</button>
          <ChevronRight className="w-3 h-3" />
          <span className="text-slate-400">World of Warcraft</span>
          <ChevronRight className="w-3 h-3" />
          <span className="text-white">Powerleveling</span>
          <ChevronRight className="w-3 h-3" />
          <span className="text-amber-400">Midnight Leveling</span>
        </div>

        {/* Product Header */}
        <div className="flex flex-col lg:flex-row gap-6 mb-8">
          <div className="lg:w-2/3">
            <div className="flex items-start gap-4">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center shrink-0 shadow-lg shadow-amber-500/20">
                <Zap className="w-10 h-10 text-white" />
              </div>
              <div>
                <h1 className="text-3xl lg:text-4xl font-black text-white">Midnight Leveling</h1>
                <p className="text-sm text-slate-400 mt-1">Suba seu personagem de <strong className="text-white">{curLevel}</strong> a <strong className="text-amber-400">{tgtLevel}</strong> — Rápido, Seguro e com Garantia Anti-Ban</p>
                <div className="flex items-center gap-4 mt-3 flex-wrap">
                  <StarRating rating={4.9} count={11232} />
                  <span className="text-xs text-slate-500 flex items-center gap-1"><Clock className="w-3 h-3 text-emerald-400" /> Início em 10-15 min</span>
                  <span className="text-xs text-slate-500 flex items-center gap-1"><Shield className="w-3 h-3 text-emerald-400" /> VPN Seguro</span>
                </div>
              </div>
            </div>

            {/* Features */}
            <div className="grid grid-cols-3 gap-3 mt-6">
              {[
                { icon: Zap, label: 'Leveling Rápido', desc: '1-90 no menor tempo' },
                { icon: Crown, label: 'Preço Justo', desc: 'Melhor custo-benefício' },
                { icon: Shield, label: 'AFK Total', desc: 'Opção Self-Play AFK' },
              ].map(f => {
                const Icon = f.icon;
                return (
                  <div key={f.label} className="p-3 rounded-xl bg-panel border border-boost-800/40 text-center">
                    <Icon className="w-5 h-5 text-amber-400 mx-auto mb-1" />
                    <div className="text-xs font-bold text-white">{f.label}</div>
                    <div className="text-[10px] text-slate-500">{f.desc}</div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Quick price preview */}
          <div className="lg:w-1/3">
            <div className="p-5 rounded-2xl bg-gradient-to-br from-panel to-amber-900/10 border border-amber-500/30 text-center">
              <div className="text-xs text-amber-400 font-semibold mb-1">A partir de</div>
              <div className="text-3xl font-black text-white">R$ {price.toFixed(2)}</div>
              <div className="text-xs text-slate-500 mt-1">{levelsToGo} níveis • {quantity}x • {method === 'piloted' ? 'Piloted' : method === 'selfplay' ? 'Self-Play' : 'Remote'}</div>
              <button onClick={() => document.getElementById('calculator')?.scrollIntoView({ behavior: 'smooth' })}
                className="mt-3 w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-bold text-xs transition-all">
                Personalizar Pedido
              </button>
            </div>
          </div>
        </div>

        {/* Main Calculator */}
        <div id="calculator" className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* Left - Options */}
          <div className="lg:col-span-3 space-y-5">
            {/* Current / Desired Level */}
            <div className="rounded-2xl bg-panel border border-boost-800/40 p-6">
              <div className="grid grid-cols-2 gap-6">
                {/* Current Level */}
                <div>
                  <label className="text-xs text-slate-400 font-semibold mb-3 block">Nível Atual</label>
                  <div className="flex items-center gap-2 mb-3">
                    <button onClick={() => setCurLevel(Math.max(1, curLevel - 1))}
                      className="w-10 h-10 rounded-xl bg-surface border border-boost-800/40 text-white hover:bg-boost-900/20 flex items-center justify-center shrink-0"><Minus className="w-4 h-4" /></button>
                    <div className="flex-1 text-center py-2 rounded-xl bg-amber-500/10 border border-amber-500/40">
                      <span className="text-2xl font-black text-amber-300">{curLevel}</span>
                    </div>
                    <button onClick={() => setCurLevel(Math.min(90, curLevel + 1))}
                      className="w-10 h-10 rounded-xl bg-surface border border-boost-800/40 text-white hover:bg-boost-900/20 flex items-center justify-center shrink-0"><Plus className="w-4 h-4" /></button>
                  </div>
                  <div className="grid grid-cols-5 gap-1">
                    {[1, 10, 20, 30, 40, 50, 60, 70, 80, 90].map(l => (
                      <button key={l} onClick={() => { setCurLevel(l); if (l >= tgtLevel) setTgtLevel(Math.min(l + 1, 90)); }}
                        className={cn('py-2 rounded-lg text-xs font-bold transition-all border', curLevel === l ? 'bg-amber-500/20 border-amber-500/50 text-amber-300' : 'bg-surface border-boost-800/40 text-slate-400 hover:text-white hover:border-slate-500')}>{l}</button>
                    ))}
                  </div>
                  <div className="mt-2 text-xs text-slate-500 text-center">{levelsToGo} níveis até a meta</div>
                </div>
                {/* Target Level */}
                <div>
                  <label className="text-xs text-slate-400 font-semibold mb-3 block">Nível Desejado</label>
                  <div className="flex items-center gap-2 mb-3">
                    <button onClick={() => setTgtLevel(Math.max(curLevel + 1, tgtLevel - 1))}
                      className="w-10 h-10 rounded-xl bg-surface border border-boost-800/40 text-white hover:bg-boost-900/20 flex items-center justify-center shrink-0"><Minus className="w-4 h-4" /></button>
                    <div className="flex-1 text-center py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/40">
                      <span className="text-2xl font-black text-emerald-300">{tgtLevel}</span>
                    </div>
                    <button onClick={() => setTgtLevel(Math.min(90, tgtLevel + 1))}
                      className="w-10 h-10 rounded-xl bg-surface border border-boost-800/40 text-white hover:bg-boost-900/20 flex items-center justify-center shrink-0"><Plus className="w-4 h-4" /></button>
                  </div>
                  <div className="grid grid-cols-5 gap-1">
                    {[1, 10, 20, 30, 40, 50, 60, 70, 80, 90].map(l => {
                      const disabled = l <= curLevel;
                      return (
                        <button key={l} disabled={disabled} onClick={() => setTgtLevel(l)}
                          className={cn('py-2 rounded-lg text-xs font-bold transition-all border', tgtLevel === l ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-300' : disabled ? 'bg-surface/30 border-boost-800/20 text-slate-600 cursor-not-allowed' : 'bg-surface border-boost-800/40 text-slate-400 hover:text-white hover:border-slate-500')}>{l}</button>
                      );
                    })}
                  </div>
                  <div className="mt-2 text-xs text-slate-500 text-center">Meta: <strong className="text-emerald-400">{tgtLevel}</strong></div>
                </div>
              </div>
            </div>

            {/* Method */}
            <div className="rounded-2xl bg-panel border border-boost-800/40 p-6">
              <label className="text-xs text-slate-400 font-semibold mb-3 block">Método de Execução</label>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { key: 'piloted' as const, label: 'Piloted', desc: 'Jogamos por você via VPN', icon: Crown, feat: ['Sem esforço', 'VPN segura', 'Mais rápido'] },
                  { key: 'selfplay' as const, label: 'Self-Play', desc: 'Você joga, nós ajudamos', icon: Users, feat: ['Modo AFK', 'Compartilhe tela', '1-90 suportado'] },
                  { key: 'remote' as const, label: 'Remote', desc: 'Acesso remoto seguro', icon: Layers, feat: ['Sem compartilhar senha', 'Veja em tempo real', 'Privacidade total'] },
                ].map(m => {
                  const Icon = m.icon;
                  const active = method === m.key;
                  return (
                    <button key={m.key} onClick={() => setMethod(m.key)}
                      className={cn('p-4 rounded-xl border transition-all text-left', active ? 'bg-amber-500/20 border-amber-500/40' : 'bg-surface border-boost-800/40 hover:border-slate-600')}>
                      <Icon className={cn('w-6 h-6 mb-2', active ? 'text-amber-400' : 'text-slate-500')} />
                      <div className={cn('font-bold text-sm', active ? 'text-amber-300' : 'text-white')}>{m.label}</div>
                      <div className="text-[10px] text-slate-500 mb-2">{m.desc}</div>
                      <div className="space-y-0.5">
                        {m.feat.map(f => (
                          <div key={f} className="flex items-center gap-1 text-[9px] text-slate-600">
                            <Check className="w-2.5 h-2.5 text-emerald-500" />{f}
                          </div>
                        ))}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Gear */}
            <div className="rounded-2xl bg-panel border border-boost-800/40 p-6">
              <label className="text-xs text-slate-400 font-semibold mb-3 block">Opções de Gear</label>
              <div className="flex flex-wrap gap-2">
                {gearOptions.map(g => (
                  <button key={g.key} onClick={() => setGear(g.key)}
                    className={cn('px-4 py-2.5 rounded-xl text-xs font-bold transition-all border', gear === g.key ? 'bg-blue-500/20 border-blue-500/40 text-blue-300' : 'bg-surface border-boost-800/40 text-slate-400 hover:text-white')}>
                    {g.label} {g.price > 0 && <span className="text-blue-400 ml-1">+R$ {g.price}</span>}
                  </button>
                ))}
              </div>
            </div>

            {/* Addons */}
            <div className="rounded-2xl bg-panel border border-boost-800/40 p-6">
              <label className="text-xs text-slate-400 font-semibold mb-3 block">Opções Adicionais</label>
              <div className="space-y-2">
                {addons.map(a => (
                  <button key={a.id} onClick={() => toggleAddon(a.id)}
                    className={cn('w-full flex items-center justify-between px-4 py-3.5 rounded-xl border transition-all text-left', selectedAddons.includes(a.id) ? 'bg-amber-500/10 border-amber-500/30' : 'bg-surface border-boost-800/40 hover:border-slate-600')}>
                    <div className="flex items-center gap-3">
                      <div className={cn('w-5 h-5 rounded border-2 flex items-center justify-center transition-all', selectedAddons.includes(a.id) ? 'bg-amber-500 border-amber-500' : 'border-slate-600')}>
                        {selectedAddons.includes(a.id) && <Check className="w-3.5 h-3.5 text-white" />}
                      </div>
                      <span className="text-sm text-white font-medium">{a.label}</span>
                    </div>
                    <span className="text-sm font-bold text-emerald-400">+R$ {a.price.toFixed(2)}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity + Speed */}
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-2xl bg-panel border border-boost-800/40 p-6">
                <label className="text-xs text-slate-400 font-semibold mb-3 block">Personagens</label>
                <div className="flex items-center gap-3">
                  <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="w-10 h-10 rounded-xl bg-surface border border-boost-800/40 text-white hover:bg-boost-900/20 flex items-center justify-center"><Minus className="w-4 h-4" /></button>
                  <span className="w-10 text-center text-xl font-black text-white">{quantity}</span>
                  <button onClick={() => setQuantity(Math.min(10, quantity + 1))} className="w-10 h-10 rounded-xl bg-surface border border-boost-800/40 text-white hover:bg-boost-900/20 flex items-center justify-center"><Plus className="w-4 h-4" /></button>
                </div>
                {quantity >= 2 && <span className="text-[10px] text-emerald-400 font-semibold mt-2 block">🎉 5% de desconto por lote!</span>}
              </div>
              <div className="rounded-2xl bg-panel border border-boost-800/40 p-6">
                <label className="text-xs text-slate-400 font-semibold mb-3 block">Velocidade</label>
                <div className="space-y-1.5">
                  {[
                    { key: 'normal' as const, label: 'Normal', desc: '3-5 dias', price: 0 },
                    { key: 'express' as const, label: 'Expresso', desc: '1-2 dias', price: 0.2 },
                    { key: 'super' as const, label: 'Super Expresso', desc: '24h', price: 0.4 },
                  ].map(s => (
                    <button key={s.key} onClick={() => setSpeed(s.key)}
                      className={cn('w-full flex items-center justify-between px-3 py-2 rounded-lg border transition-all', speed === s.key ? 'bg-amber-500/20 border-amber-500/40' : 'bg-surface border-boost-800/40 hover:border-slate-600')}>
                      <div className="flex items-center gap-2">
                        <Timer className={cn('w-3.5 h-3.5', speed === s.key ? 'text-amber-400' : 'text-slate-500')} />
                        <span className={cn('text-xs font-bold', speed === s.key ? 'text-amber-300' : 'text-white')}>{s.label}</span>
                      </div>
                      <span className="text-[10px] text-slate-500">{s.desc}{s.price > 0 && <span className="text-amber-400 ml-1">+{Math.round(s.price * 100)}%</span>}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Info boxes */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-emerald-500/5 border border-emerald-500/20">
                <Shield className="w-4 h-4 text-emerald-400 mb-1" />
                <div className="text-xs font-bold text-white mb-0.5">Proteção Anti-Ban</div>
                <p className="text-[10px] text-slate-500">VPN premium • IP da sua região • Pilotos experientes</p>
              </div>
              <div className="p-4 rounded-xl bg-blue-500/5 border border-blue-500/20">
                <Gem className="w-4 h-4 text-blue-400 mb-1" />
                <div className="text-xs font-bold text-white mb-0.5">Cashback 5%</div>
                <p className="text-[10px] text-slate-500">Você recebe 5% de volta em cada compra!</p>
              </div>
            </div>
          </div>

          {/* Right - Summary */}
          <div className="lg:col-span-2">
            <div className="sticky top-24 rounded-2xl bg-gradient-to-b from-panel to-surface border border-amber-500/30 p-6">
              <span className="text-xs text-slate-400 uppercase font-bold flex items-center gap-1.5 mb-5">
                <Sparkles className="w-4 h-4 text-amber-400" /> Resumo do Pedido
              </span>

              <div className="text-center py-4 border-b border-boost-800/40">
                <div className="text-[10px] text-slate-500 uppercase mb-1">Valor Total</div>
                <div className="text-4xl sm:text-5xl font-black text-white">R$ {price.toFixed(2)}</div>
                <div className="text-xs text-slate-500 mt-1">{levelsToGo} níveis ({curLevel} → {tgtLevel})</div>
                <div className="text-[10px] text-emerald-400 mt-1">R$ 0,05 cashback após a compra</div>
              </div>

              <div className="space-y-2.5 text-xs pt-4 pb-4 border-b border-boost-800/40">
                <div className="flex justify-between"><span className="text-slate-400">Item</span><span className="text-white font-semibold">Midnight Leveling</span></div>
                <div className="flex justify-between"><span className="text-slate-400">Método</span><span className="text-white font-semibold capitalize">{method === 'piloted' ? 'Piloted' : method === 'selfplay' ? 'Self-Play' : 'Remote'}</span></div>
                <div className="flex justify-between"><span className="text-slate-400">Prazo</span><span className="text-white font-semibold">{timeEstimate}</span></div>
                <div className="flex justify-between"><span className="text-slate-400">Personagens</span><span className="text-white font-semibold">{quantity}x {quantity >= 2 && <span className="text-emerald-400">(-5%)</span>}</span></div>
                <div className="flex justify-between"><span className="text-slate-400">Anti-Ban</span><span className="text-emerald-400 font-semibold">✓ Garantido</span></div>
                <div className="flex justify-between"><span className="text-slate-400">Suporte</span><span className="text-emerald-400 font-semibold">24/7</span></div>
              </div>

              {gear !== 'none' || selectedAddons.length > 0 || speed !== 'normal' ? (
                <div className="space-y-1.5 text-xs pt-4 pb-4 border-b border-boost-800/40 text-slate-500">
                  {gear !== 'none' && <div className="flex justify-between"><span>Gear</span><span>R$ {gearOptions.find(g => g.key === gear)?.price}.00</span></div>}
                  {selectedAddons.map(id => {
                    const a = addons.find(x => x.id === id);
                    return a ? <div key={id} className="flex justify-between"><span>{a.label}</span><span>R$ {a.price.toFixed(2)}</span></div> : null;
                  })}
                  {speed !== 'normal' && <div className="flex justify-between text-amber-400"><span>Speed {speed}</span><span>+{speed === 'express' ? 20 : 40}%</span></div>}
                </div>
              ) : null}

              <button onClick={handleBuy}
                className="w-full py-4 mt-5 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-bold text-sm transition-all shadow-lg shadow-amber-500/30 flex items-center justify-center gap-2">
                <ShoppingCart className="w-4 h-4" /> Adicionar ao Carrinho
              </button>
              <p className="text-[10px] text-slate-500 text-center mt-2">Pagamento 100% seguro • Início em 10-15 min</p>
              <div className="flex items-center justify-center gap-2 mt-3">
                <span className="px-2 py-0.5 rounded text-[9px] font-bold bg-yellow-500/20 text-yellow-300 border border-yellow-500/30">PIX</span>
                <span className="px-2 py-0.5 rounded text-[9px] font-bold bg-blue-500/20 text-blue-300 border border-blue-500/30">VISA</span>
                <span className="px-2 py-0.5 rounded text-[9px] font-bold bg-red-500/20 text-red-300 border border-red-500/30">MC</span>
                <span className="px-2 py-0.5 rounded text-[9px] font-bold bg-purple-500/20 text-purple-300 border border-purple-500/30">BTC</span>
              </div>
            </div>
          </div>
        </div>

        {/* Description Section */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <h2 className="text-lg font-black text-white mb-3">Sobre o Midnight Leveling</h2>
            <p className="text-sm text-slate-400 leading-relaxed">
              Compre o WoW Midnight Leveling e prepare seu personagem para a expansão Midnight sem perder tempo com quests repetitivas ou grind lento. Nossos boosters profissionais vão subir seu personagem de forma eficiente, garantindo progresso suave e prontidão para o endgame.
            </p>
            <ul className="mt-4 space-y-2 text-sm text-slate-400">
              {[
                'Personagem levelado até o level 90',
                'Método Fully AFK com opção Self-Play',
                'Progresso de achievement Class Connoisseur',
                'Todo ouro/items adquiridos durante o serviço',
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-2"><Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-lg font-black text-white mb-3">Requisitos</h2>
            <ul className="space-y-2 text-sm text-slate-400">
              {[
                'Assinatura WoW ativa',
                'Personagem deve estar no nível solicitado (ex: 80-90 = personagem no 80)',
                'Level 90 e campanha Midnight completa para The War of Light and Shadow',
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-2"><Shield className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />{item}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* How it works */}
        <div className="mt-10 p-6 rounded-2xl bg-panel border border-boost-800/40">
          <h2 className="text-lg font-black text-white mb-6 text-center">Como funciona</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { step: '1', label: 'Escolha', desc: 'Selecione nível atual e desejado' },
              { step: '2', label: 'Personalize', desc: 'Adicione gear, addons e método' },
              { step: '3', label: 'Compra', desc: 'Pagamento seguro via PIX' },
              { step: '4', label: 'Pronto!', desc: 'Acompanhe o progresso em tempo real' },
            ].map(s => (
              <div key={s.step} className="text-center">
                <div className="w-10 h-10 rounded-full bg-amber-500/20 border border-amber-500/30 flex items-center justify-center mx-auto mb-2">
                  <span className="text-sm font-black text-amber-400">{s.step}</span>
                </div>
                <div className="text-sm font-bold text-white">{s.label}</div>
                <div className="text-[10px] text-slate-500">{s.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </>
  );

  function handleBuy() {
    const methodLabel = method === 'piloted' ? 'Piloted' : method === 'selfplay' ? 'Self-Play' : 'Remote';
    const gearObj = gearOptions.find(g => g.key === gear);
    const addonNames = addons.filter(a => selectedAddons.includes(a.id)).map(a => a.label);
    const opts: Record<string, string> = {
      Níveis: `${curLevel} → ${tgtLevel}`,
      Método: methodLabel,
      Gear: gearObj ? gearObj.label : 'Nenhum',
      Velocidade: speed === 'normal' ? 'Normal' : speed === 'express' ? 'Expresso' : 'Super Expresso',
      Quantidade: `${quantity}x`,
    };
    if (addonNames.length > 0) opts.Adicionais = addonNames.join(', ');
    addItem({ service: 'Midnight Leveling', description: `Leveling ${curLevel}→${tgtLevel} (${methodLabel}) x${quantity}`, price, quantity: 1, options: opts });
    alert(`✅ "${opts.Níveis} - ${methodLabel}" adicionado ao carrinho!`);
  }
}
