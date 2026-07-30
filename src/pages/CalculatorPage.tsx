import React, { useState, useMemo } from 'react';
import { Calculator, Target, Shield, Swords, Gem, ShoppingCart, Info, Sparkles, Minus, Plus, ArrowLeft, Check } from 'lucide-react';
import Footer from '../components/Footer';
import { useCart } from '../context/CartContext';
import type { Page } from '../App';

export type ServiceType = 'mythic' | 'raid' | 'pvp' | 'gold';

const serviceMeta: Record<ServiceType, { icon: React.ElementType; label: string; desc: string; color: string; page: Page }> = {
  mythic: { icon: Target, label: 'Mythic+', desc: 'Keys & Rating', color: 'from-blue-500 to-cyan-600', page: 'calc-mythic' },
  raid: { icon: Shield, label: 'Raid', desc: "Nerub'ar Palace", color: 'from-purple-500 to-violet-600', page: 'calc-raid' },
  pvp: { icon: Swords, label: 'PvP', desc: 'Conquest & Arena', color: 'from-red-500 to-rose-600', page: 'calc-pvp' },
  gold: { icon: Gem, label: 'Ouro', desc: 'WoW Gold', color: 'from-yellow-500 to-amber-600', page: 'calc-gold' },
};

const conquestExtras = [
  { id: 'honor', label: 'Honor Gear (+R$ 15)', price: 15 },
  { id: 'ajuda', label: 'Ajuda / Coaching (+R$ 25)', price: 25 },
];

function cn(...classes: (string | false | undefined | null)[]) { return classes.filter(Boolean).join(' '); }

const quickLinks: { key: ServiceType; label: string; icon: React.ElementType; color: string }[] = [
  { key: 'mythic', label: 'Mythic+', icon: Target, color: 'text-blue-400' },
  { key: 'raid', label: 'Raid', icon: Shield, color: 'text-purple-400' },
  { key: 'pvp', label: 'PvP', icon: Swords, color: 'text-red-400' },
  { key: 'gold', label: 'Ouro', icon: Gem, color: 'text-yellow-400' },
];

interface Props { service: ServiceType; onNavigate: (page: Page) => void; }

export default function CalculatorPage({ service, onNavigate }: Props) {
  const { addItem } = useCart();
  const meta = serviceMeta[service];

  // Mythic+
  const [keyLevel, setKeyLevel] = useState(10);
  const [mMethod, setMMethod] = useState<'piloted' | 'selfplay'>('piloted');
  const [mQuantity, setMQuantity] = useState(1);
  const [mVip, setMVip] = useState(false);
  const [mLoot, setMLoot] = useState(false);

  // Raid
  const [raidDiff, setRaidDiff] = useState<'normal' | 'heroic' | 'mythic'>('heroic');
  const [bossCount, setBossCount] = useState(8);
  const [raidMethod, setRaidMethod] = useState<'piloted' | 'selfplay'>('piloted');
  const [raidQuantity, setRaidQuantity] = useState(1);
  const [raidVip, setRaidVip] = useState(false);
  const [raidLoot, setRaidLoot] = useState(false);

  // PvP (Conquest)
  const [conquestAmount, setConquestAmount] = useState(3400);
  const [pvpExtras, setPvpExtras] = useState<string[]>([]);

  // Gold
  const [goldAmount, setGoldAmount] = useState(100000);

  const price = useMemo(() => {
    switch (service) {
      case 'mythic': {
        const mult = mMethod === 'selfplay' ? 0.8 : 1;
        const extras = (mVip ? 20 : 0) + (mLoot ? 15 : 0);
        return Math.round(keyLevel * 15 * mult + extras) * mQuantity;
      }
      case 'raid': {
        const rates = { normal: 30, heroic: 55, mythic: 120 };
        const mult = raidMethod === 'selfplay' ? 0.8 : 1;
        const extras = (raidVip ? 20 : 0) + (raidLoot ? 15 : 0);
        return Math.round((bossCount * rates[raidDiff] * mult) + extras) * raidQuantity;
      }
      case 'pvp': {
        let base = conquestAmount * 0.0006;
        const extras = conquestExtras.filter(e => pvpExtras.includes(e.id)).reduce((s, e) => s + e.price, 0);
        return Math.round(base + extras);
      }
      case 'gold': {
        return Math.round((goldAmount / 10000) * 6);
      }
    }
  }, [service, keyLevel, mMethod, mQuantity, mVip, mLoot, raidDiff, bossCount, raidMethod, raidQuantity, raidVip, raidLoot, conquestAmount, pvpExtras, goldAmount]);

  const handleAddToCart = () => {
    let desc = '';
    let opts: Record<string, string> = {};
    switch (service) {
      case 'mythic': {
        const myExtras = [mVip && 'VIP Group', mLoot && 'Loot Traders'].filter(Boolean).join(', ');
        desc = `Mythic+${keyLevel} (${mMethod === 'piloted' ? 'Piloted' : 'Self-Play'}) x${mQuantity}${myExtras ? ' + ' + myExtras : ''}`;
        opts = { Chave: `+${keyLevel}`, Método: mMethod === 'piloted' ? 'Piloted' : 'Self-Play', Quantidade: `${mQuantity}x`, Extras: myExtras || 'Nenhum' };
        break;
      }
      case 'raid': {
        const rExtras = [raidVip && 'VIP Group', raidLoot && 'Loot Traders'].filter(Boolean).join(', ');
        desc = `Raid ${raidDiff} ${bossCount}/8 (${raidMethod === 'piloted' ? 'Piloted' : 'Self-Play'}) x${raidQuantity}${rExtras ? ' + ' + rExtras : ''}`;
        opts = { Dificuldade: raidDiff, Bosses: `${bossCount}/8`, Método: raidMethod === 'piloted' ? 'Piloted' : 'Self-Play', Quantidade: `${raidQuantity}x`, Extras: rExtras || 'Nenhum' };
        break;
      }
      case 'pvp': {
        const pExtras = pvpExtras.map(id => conquestExtras.find(e => e.id === id)?.label).filter(Boolean).join(', ');
        desc = `${(conquestAmount / 1000).toFixed(1)}k Conquest Points${pExtras ? ' + ' + pExtras : ''}`;
        opts = { 'Conquest Points': `${(conquestAmount / 1000).toFixed(1)}k`, Extras: pExtras || 'Nenhum' };
        break;
      }
      case 'gold': {
        desc = `${(goldAmount / 10000).toFixed(0)}x 10k Gold (${goldAmount.toLocaleString('pt-BR')} gold)`;
        opts = { Quantidade: `${goldAmount.toLocaleString('pt-BR')} gold` };
        break;
      }
    }
    addItem({ service: meta.label, description: desc, price, quantity: 1, options: opts });
    alert(`✅ "${desc}" adicionado ao carrinho!`);
  };

  return (
    <>
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex items-center gap-3 mb-6">
          <button onClick={() => onNavigate('home')} className="p-2 rounded-lg bg-surface border border-boost-800/40 text-slate-400 hover:text-white transition-all"><ArrowLeft className="w-4 h-4" /></button>
          <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${meta.color} flex items-center justify-center shadow-lg`}>
            <meta.icon className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-black text-white">{meta.label}</h1>
            <p className="text-sm text-slate-400">{meta.desc}</p>
          </div>
        </div>

        <div className="flex gap-1.5 mb-8 overflow-x-auto pb-1">
          {quickLinks.map(q => {
            const Icon = q.icon;
            const active = q.key === service;
            return (
              <button key={q.key} onClick={() => onNavigate(serviceMeta[q.key].page)}
                className={cn('flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-all border', active ? 'bg-white/10 border-white/20 text-white' : 'bg-surface border-boost-800/40 text-slate-400 hover:text-white hover:border-slate-600')}>
                <Icon className={cn('w-3.5 h-3.5', q.color)} />{q.label}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Form */}
          <div className="lg:col-span-2 space-y-5">

            {/* MYTHIC+ */}
            {service === 'mythic' && (
              <div className="rounded-2xl bg-panel border border-boost-800/40 p-6 space-y-5">
                <div>
                  <label className="text-xs text-slate-400 font-semibold mb-2 block">Nível da Key</label>
                  <div className="flex items-center gap-3">
                    <span className="text-lg font-black text-amber-400">+</span>
                    <input type="range" min={2} max={30} value={keyLevel} onChange={e => setKeyLevel(Number(e.target.value))} className="flex-1 accent-blue-500" />
                    <span className="text-lg font-black text-white min-w-[3ch] text-center">{keyLevel}</span>
                  </div>
                </div>
                <div>
                  <label className="text-xs text-slate-400 font-semibold mb-2 block">Método</label>
                  <div className="grid grid-cols-2 gap-2">
                    {(['piloted', 'selfplay'] as const).map(m => (
                      <button key={m} onClick={() => setMMethod(m)}
                        className={cn('px-4 py-3 rounded-xl text-sm font-bold transition-all border', mMethod === m ? 'bg-blue-500/20 border-blue-500/40 text-blue-300' : 'bg-surface border-boost-800/40 text-slate-400 hover:text-white')}>
                        {m === 'piloted' ? '⚡ Piloted' : '👥 Self-Play'}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="text-xs text-slate-400 font-semibold mb-2 block">Quantidade</label>
                  <div className="flex items-center gap-3">
                    <button onClick={() => setMQuantity(Math.max(1, mQuantity - 1))} className="w-10 h-10 rounded-xl bg-surface border border-boost-800/40 text-white hover:bg-boost-900/20 flex items-center justify-center"><Minus className="w-4 h-4" /></button>
                    <span className="w-10 text-center text-xl font-black text-white">{mQuantity}</span>
                    <button onClick={() => setMQuantity(Math.min(10, mQuantity + 1))} className="w-10 h-10 rounded-xl bg-surface border border-boost-800/40 text-white hover:bg-boost-900/20 flex items-center justify-center"><Plus className="w-4 h-4" /></button>
                    {mQuantity >= 2 && <span className="text-xs text-emerald-400 font-semibold">5% off</span>}
                  </div>
                </div>
                <div>
                  <label className="text-xs text-slate-400 font-semibold mb-2 block">Extras</label>
                  <div className="flex flex-wrap gap-3">
                    <label className="flex items-center gap-2 px-3 py-2 rounded-lg bg-surface border border-boost-800/40 cursor-pointer hover:border-blue-500/40 text-xs text-slate-300">
                      <input type="checkbox" checked={mVip} onChange={e => setMVip(e.target.checked)} className="w-4 h-4 rounded accent-blue-500" />
                      VIP Group (+R$ 20)
                    </label>
                    <label className="flex items-center gap-2 px-3 py-2 rounded-lg bg-surface border border-boost-800/40 cursor-pointer hover:border-blue-500/40 text-xs text-slate-300">
                      <input type="checkbox" checked={mLoot} onChange={e => setMLoot(e.target.checked)} className="w-4 h-4 rounded accent-blue-500" />
                      Loot Traders (+R$ 15)
                    </label>
                  </div>
                </div>
              </div>
            )}

            {/* RAID */}
            {service === 'raid' && (
              <div className="rounded-2xl bg-panel border border-boost-800/40 p-6 space-y-5">
                <div>
                  <label className="text-xs text-slate-400 font-semibold mb-2 block">Dificuldade</label>
                  <div className="grid grid-cols-3 gap-2">
                    {(['normal', 'heroic', 'mythic'] as const).map(d => (
                      <button key={d} onClick={() => setRaidDiff(d)}
                        className={cn('px-4 py-3 rounded-xl text-sm font-bold transition-all border capitalize', raidDiff === d ? 'bg-purple-500/20 border-purple-500/40 text-purple-300' : 'bg-surface border-boost-800/40 text-slate-400 hover:text-white')}>{d}</button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="text-xs text-slate-400 font-semibold mb-2 block">Bosses: {bossCount}/8</label>
                  <input type="range" min={1} max={8} value={bossCount} onChange={e => setBossCount(Number(e.target.value))} className="w-full accent-purple-500" />
                </div>
                <div>
                  <label className="text-xs text-slate-400 font-semibold mb-2 block">Método</label>
                  <div className="grid grid-cols-2 gap-2">
                    {(['piloted', 'selfplay'] as const).map(m => (
                      <button key={m} onClick={() => setRaidMethod(m)}
                        className={cn('px-4 py-3 rounded-xl text-sm font-bold transition-all border', raidMethod === m ? 'bg-purple-500/20 border-purple-500/40 text-purple-300' : 'bg-surface border-boost-800/40 text-slate-400 hover:text-white')}>
                        {m === 'piloted' ? '⚡ Piloted' : '👥 Self-Play'}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="text-xs text-slate-400 font-semibold mb-2 block">Quantidade</label>
                  <div className="flex items-center gap-3">
                    <button onClick={() => setRaidQuantity(Math.max(1, raidQuantity - 1))} className="w-10 h-10 rounded-xl bg-surface border border-boost-800/40 text-white hover:bg-boost-900/20 flex items-center justify-center"><Minus className="w-4 h-4" /></button>
                    <span className="w-10 text-center text-xl font-black text-white">{raidQuantity}</span>
                    <button onClick={() => setRaidQuantity(Math.min(10, raidQuantity + 1))} className="w-10 h-10 rounded-xl bg-surface border border-boost-800/40 text-white hover:bg-boost-900/20 flex items-center justify-center"><Plus className="w-4 h-4" /></button>
                  </div>
                </div>
                <div>
                  <label className="text-xs text-slate-400 font-semibold mb-2 block">Extras</label>
                  <div className="flex flex-wrap gap-3">
                    <label className="flex items-center gap-2 px-3 py-2 rounded-lg bg-surface border border-boost-800/40 cursor-pointer hover:border-purple-500/40 text-xs text-slate-300">
                      <input type="checkbox" checked={raidVip} onChange={e => setRaidVip(e.target.checked)} className="w-4 h-4 rounded accent-purple-500" />
                      VIP Group (+R$ 20)
                    </label>
                    <label className="flex items-center gap-2 px-3 py-2 rounded-lg bg-surface border border-boost-800/40 cursor-pointer hover:border-purple-500/40 text-xs text-slate-300">
                      <input type="checkbox" checked={raidLoot} onChange={e => setRaidLoot(e.target.checked)} className="w-4 h-4 rounded accent-purple-500" />
                      Loot Traders (+R$ 15)
                    </label>
                  </div>
                </div>
              </div>
            )}

            {/* PVP */}
            {service === 'pvp' && (
              <div className="rounded-2xl bg-panel border border-boost-800/40 p-6 space-y-5">
                <div>
                  <label className="text-xs text-slate-400 font-semibold mb-2 block">Quantidade de Conquest Points</label>
                  <input type="number" min={100} max={50000} step={100} value={conquestAmount} onChange={e => setConquestAmount(Math.max(100, Math.min(50000, Number(e.target.value) || 0)))}
                    className="w-full px-4 py-3 rounded-xl bg-surface border border-boost-800/40 text-white text-sm font-bold focus:outline-none focus:border-red-500/50 transition-all" />
                  <div className="flex justify-between text-xs text-slate-500 mt-1">
                    <span>100</span>
                    <span className="font-bold text-red-400 text-base">{conquestAmount.toLocaleString('pt-BR')} CP</span>
                    <span>50.000</span>
                  </div>
                </div>
                <div>
                  <label className="text-xs text-slate-400 font-semibold mb-3 block">Extras</label>
                  <div className="flex flex-wrap gap-3">
                    {conquestExtras.map(e => (
                      <label key={e.id} className="flex items-center gap-2 px-3 py-2 rounded-lg bg-surface border border-boost-800/40 cursor-pointer hover:border-red-500/40 text-xs text-slate-300">
                        <input type="checkbox" checked={pvpExtras.includes(e.id)} onChange={() => setPvpExtras(prev => prev.includes(e.id) ? prev.filter(x => x !== e.id) : [...prev, e.id])} className="w-4 h-4 rounded accent-red-500" />
                        {e.label}
                      </label>
                    ))}
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-red-500/5 border border-red-500/20 text-xs text-slate-400">
                  <Info className="w-3.5 h-3.5 inline text-red-400 mr-1" />
                  Método <strong className="text-white">Piloted</strong> — jogamos por você via VPN. Personagem nível 90 necessário.
                </div>
              </div>
            )}

            {/* GOLD */}
            {service === 'gold' && (
              <div className="rounded-2xl bg-panel border border-boost-800/40 p-6 space-y-5">
                <div>
                  <label className="text-xs text-slate-400 font-semibold mb-2 block">Quantidade de Ouro</label>
                  <input type="range" min={10000} max={10000000} step={10000} value={goldAmount} onChange={e => setGoldAmount(Number(e.target.value))} className="w-full accent-yellow-500" />
                  <div className="flex justify-between text-xs text-slate-500 mt-1">
                    <span>10k</span>
                    <span className="font-bold text-yellow-400 text-base">{goldAmount.toLocaleString('pt-BR')}</span>
                    <span>10M</span>
                  </div>
                </div>
                <div className="p-4 rounded-xl bg-yellow-500/5 border border-yellow-500/20 text-xs text-slate-400">
                  <Gem className="w-3.5 h-3.5 inline text-yellow-400 mr-1" />R$ 6,00 a cada 10.000 gold. Entrega em até 15 min.
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div>
            <div className="sticky top-24 rounded-2xl bg-gradient-to-b from-panel to-surface border border-amber-500/30 p-6">
              <span className="text-xs text-slate-400 uppercase font-bold flex items-center gap-1.5 mb-4"><Sparkles className="w-4 h-4 text-amber-400" /> Resumo</span>
              <div className="text-center py-4 border-b border-boost-800/40">
                <div className="text-[10px] text-slate-500 uppercase mb-1">Valor Total</div>
                <div className="text-4xl font-black text-white">R$ {price.toFixed(2)}</div>
                <div className="text-xs text-slate-500 mt-1">
                  {service === 'mythic' && `Mythic+${keyLevel} ${mMethod === 'piloted' ? 'Piloted' : 'Self-Play'} x${mQuantity}`}
                  {service === 'raid' && `Raid ${raidDiff} ${bossCount}/8 x${raidQuantity}`}
                  {service === 'pvp' && `${(conquestAmount / 1000).toFixed(1)}k Conquest${pvpExtras.length ? ' + Extras' : ''}`}
                  {service === 'gold' && `${(goldAmount / 10000).toLocaleString('pt-BR')}x 10k`}
                </div>
              </div>
              <div className="space-y-1.5 text-xs pt-4 pb-4 text-slate-500">
                <div className="flex justify-between"><span>Anti-Ban</span><span className="text-emerald-400">✓ Garantido</span></div>
                <div className="flex justify-between"><span>Suporte</span><span className="text-emerald-400">24/7</span></div>
                <div className="flex justify-between"><span>Cashback</span><span className="text-amber-400">5%</span></div>
              </div>
              <button onClick={handleAddToCart}
                className="w-full py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-bold text-sm transition-all shadow-lg shadow-amber-500/30 flex items-center justify-center gap-2">
                <ShoppingCart className="w-4 h-4" /> Adicionar ao Carrinho
              </button>
              <p className="text-[10px] text-slate-500 text-center mt-2">Pagamento via PIX</p>
            </div>
          </div>
        </div>

        {/* Description Section */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-8">
          {service === 'mythic' && (
            <>
              <div>
                <h2 className="text-lg font-black text-white mb-3">Sobre o Mythic+ Rating</h2>
                <p className="text-sm text-slate-400 leading-relaxed">
                  Compre o Boost de Mythic+ e alcance o rating que você merece nas masmorras de The War Within.
                  Nossos boosters Rank 1 completam keys do +2 ao +30 com maestria, garantindo seu weekly vault
                  e os melhores itens da temporada. Ideal para quem quer pontuação alta sem o estresse de pugs.
                </p>
                <ul className="mt-4 space-y-2 text-sm text-slate-400">
                  {[
                    'Keys +2 a +30 em todas as masmorras',
                    'Weekly Vault 269+ garantido',
                    '3 Loot Traders grátis por pedido',
                    'Progresso de IO Rating no seu personagem',
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-2"><Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />{item}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className="text-lg font-black text-white mb-3">Requisitos</h2>
                <ul className="space-y-2 text-sm text-slate-400">
                  {[
                    'Personagem nível 80 (The War Within)',
                    'iLvl mínimo 560 para keys +10',
                    'Opção Self-Play: você deve estar online no horário agendado',
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-2"><Shield className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />{item}</li>
                  ))}
                </ul>
              </div>
            </>
          )}
          {service === 'raid' && (
            <>
              <div>
                <h2 className="text-lg font-black text-white mb-3">Sobre o Raid Progress</h2>
                <p className="text-sm text-slate-400 leading-relaxed">
                  Garanta seu AOTC (Ahead of the Curve) ou Achievement da Semana com nosso serviço de Raid Boost.
                  Completamos Nerub'ar Palace do Normal ao Mythic, com loot trade incluso e horário flexível.
                  Nossos boosters são veteranos com múltiplos CE (Cutting Edge) no currículo.
                </p>
                <ul className="mt-4 space-y-2 text-sm text-slate-400">
                  {[
                    'AOTC Nerub\'ar Palace garantido',
                    'Loot Trade incluso para todos os bosses',
                    'Piloted ou Self-Play — você escolhe',
                    'Suporte VIP durante todo o raid',
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-2"><Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />{item}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className="text-lg font-black text-white mb-3">Requisitos</h2>
                <ul className="space-y-2 text-sm text-slate-400">
                  {[
                    'Personagem nível 80 (The War Within)',
                    'iLvl mínimo 580 para Heroic, 610 para Mythic',
                    'Assinatura WoW ativa e addons básicos (DBM/BigWigs)',
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-2"><Shield className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />{item}</li>
                  ))}
                </ul>
              </div>
            </>
          )}
          {service === 'pvp' && (
            <>
              <div>
                <h2 className="text-lg font-black text-white mb-3">Sobre o PvP & Conquest</h2>
                <p className="text-sm text-slate-400 leading-relaxed">
                  Domine a arena com nosso serviço de PvP Boost. Suba seu rating no 2v2, 3v3 ou Solo Shuffle
                  com boosters Gladiador. Trabalhamos com Conquest Points para liberar seu gear PvP completo
                  e alcançar as melhores recompensas da temporada.
                </p>
                <ul className="mt-4 space-y-2 text-sm text-slate-400">
                  {[
                    'Rating 1800 a 2400+ em todas as brackets',
                    'Equipamento PvP Conquest completo',
                    'Estratégia personalizada por composição',
                    'Modo Piloted com VPN segura',
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-2"><Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />{item}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className="text-lg font-black text-white mb-3">Requisitos</h2>
                <ul className="space-y-2 text-sm text-slate-400">
                  {[
                    'Personagem nível 80 (The War Within)',
                    'Honor Gear básico recomendado',
                    'Disponibilidade de 1-3 horas por sessão',
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-2"><Shield className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />{item}</li>
                  ))}
                </ul>
              </div>
            </>
          )}
          {service === 'gold' && (
            <>
              <div>
                <h2 className="text-lg font-black text-white mb-3">Sobre o Ouro WoW</h2>
                <p className="text-sm text-slate-400 leading-relaxed">
                  Compre Gold para World of Warcraft com entrega rápida e 100% segura. Trabalhamos com
                  quantidades de 10k a 10M, entregues diretamente no seu personagem via trade ou Auction House.
                  Todo ouro é farmado manualmente por nossos boosters, sem bots ou hacks.
                </p>
                <ul className="mt-4 space-y-2 text-sm text-slate-400">
                  {[
                    'Qualquer quantidade de 10k a 10M gold',
                    'Entrega em até 15 minutos',
                    'Método seguro via trade ou AH',
                    'Garantia Anti-Ban — 100% manual',
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-2"><Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />{item}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className="text-lg font-black text-white mb-3">Requisitos</h2>
                <ul className="space-y-2 text-sm text-slate-400">
                  {[
                    'Personagem nível 50+ para trade',
                    'Estar online no momento da entrega (5-15 min)',
                    'Conta em dia com assinatura ativa',
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-2"><Shield className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />{item}</li>
                  ))}
                </ul>
              </div>
            </>
          )}
        </div>

        {/* How it works */}
        <div className="mt-8 p-6 rounded-2xl bg-panel border border-boost-800/40">
          <h2 className="text-lg font-black text-white mb-6 text-center">Como funciona</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { step: '1', label: 'Escolha', desc: 'Selecione as opções do serviço' },
              { step: '2', label: 'Personalize', desc: 'Adicione VIP Group, Loot Traders e extras' },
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
}
