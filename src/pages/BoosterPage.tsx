import React, { useState, useEffect } from 'react';
import { UserCircle, Wallet, Package, TrendingUp, Clock, CheckCircle2, Loader2, Zap, Search, Hammer, DollarSign, X, ShieldCheck, Copy, ExternalLink } from 'lucide-react';
import Footer from '../components/Footer';
import type { Order, Booster } from '../types';

const BOOSTER_ID = 'b1';
const BOOSTER_NAME = 'Vaelastrasz [R1 Paladin]';

type Tab = 'wallet' | 'available' | 'active';

export default function BoosterPage() {
  const [tab, setTab] = useState<Tab>('wallet');
  const [orders, setOrders] = useState<Order[]>([]);
  const [boosters, setBoosters] = useState<Booster[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [pixKey, setPixKey] = useState('');

  const [bidModal, setBidModal] = useState<Order | null>(null);
  const [bidAmount, setBidAmount] = useState(0);

  const fetchData = () => Promise.all([
    fetch('/api/orders').then(r => r.json()),
    fetch('/api/boosters').then(r => r.json()),
  ]).then(([o, b]: [Order[], Booster[]]) => {
    setOrders(o);
    setBoosters(b);
    const me = b.find(x => x.id === BOOSTER_ID);
    if (me) setPixKey(me.pix);
    setLoading(false);
  });

  useEffect(() => { fetchData(); }, []);

  const me = boosters.find(b => b.id === BOOSTER_ID);
  const myOrders = orders.filter(o => o.boosterId === BOOSTER_ID);
  const pendingOrders = orders.filter(o => o.status === 'pending');
  const auctionOrders = orders.filter(o => o.status === 'leilao');
  const combinedAvailable = [...pendingOrders, ...auctionOrders];
  const filteredAvailable = combinedAvailable.filter(o =>
    o.id.includes(search) || o.title.toLowerCase().includes(search.toLowerCase())
  );
  const activeOrders = myOrders.filter(o => o.status === 'allocated' || o.status === 'in_progress');
  const myBids = orders.filter(o => o.status === 'leilao' && o.bids?.some(b => b.boosterId === BOOSTER_ID));

  const claimOrder = async (id: string) => {
    await fetch(`/api/orders/${id}/claim`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ boosterId: BOOSTER_ID, boosterName: BOOSTER_NAME }),
    });
    fetchData();
  };

  const placeBid = async () => {
    if (!bidModal) return;
    await fetch(`/api/orders/${bidModal.id}/bid`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ boosterId: BOOSTER_ID, boosterName: BOOSTER_NAME, amount: bidAmount }),
    });
    setBidModal(null);
    fetchData();
  };

  const completeOrder = async (id: string) => {
    await fetch(`/api/orders/${id}/complete`, { method: 'POST' });
    fetchData();
  };

  const savePix = async () => {
    await fetch(`/api/boosters/${BOOSTER_ID}`, {
      method: 'PATCH', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ pix: pixKey }),
    });
    alert('✅ Chave PIX salva com sucesso!');
    fetchData();
  };

  const requestWithdraw = () => {
    if (!me || me.releasedBRL <= 0) {
      alert('❌ Saque Negado: Seu saldo ainda está em verificação no Escrow Anti-Ban. O ADM precisa liberar primeiro.');
      return;
    }
    fetch(`/api/boosters/${BOOSTER_ID}/pay`, { method: 'POST' }).then(() => {
      alert(`🎉 Saque de R$ ${me.releasedBRL.toFixed(2)} solicitado para ${me.pix}!`);
      fetchData();
    });
  };

  const statusColor: Record<string, string> = {
    review_pending: 'bg-amber-500/20 text-amber-300 border-amber-500/30',
    pending: 'bg-sky-500/20 text-sky-300 border-sky-500/30',
    leilao: 'bg-purple-500/20 text-purple-300 border-purple-500/30',
    allocated: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
    in_progress: 'bg-boost-500/20 text-boost-300 border-boost-500/30',
    completed: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
    disputed: 'bg-red-500/20 text-red-300 border-red-500/30',
  };
  const statusLabel: Record<string, string> = {
    review_pending: 'Triagem', pending: 'Pendente', leilao: 'Em Leilão', allocated: 'Alocado', in_progress: 'Em Andamento', completed: 'Concluído', disputed: 'Disputado',
  };

  if (loading) return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <Loader2 className="w-8 h-8 text-boost-400 animate-spin" />
    </div>
  );

  return (
    <>
      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-black text-white flex items-center gap-2">
              <UserCircle className="w-6 h-6 text-amber-400" /> Painel do Booster
            </h1>
            <p className="text-sm text-slate-400">GC Games — Equipe Rank 1</p>
          </div>
          {me && (
            <div className="flex items-center gap-3 px-4 py-2 rounded-xl bg-panel border border-boost-800/40">
              <div className="w-8 h-8 rounded-full flex items-center justify-center text-white font-black text-sm" style={{ background: me.color }}>{me.name.charAt(0)}</div>
              <div className="text-right">
                <div className="flex items-center gap-1.5 justify-end">
                  <span className="font-bold text-white text-sm">{me.name}</span>
                  <span className="px-1.5 py-0.5 rounded text-[10px] font-black" style={{ background: `${me.color}20`, color: me.color, border: `1px solid ${me.color}40` }}>{me.tag}</span>
                </div>
                <span className="text-xs text-slate-400">{me.completedJobs} concluídos • {me.rating}★</span>
              </div>
            </div>
          )}
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6">
          {(['wallet', 'available', 'active'] as Tab[]).map(t => (
            <button key={t} onClick={() => setTab(t)}
              className={`px-4 py-2.5 rounded-xl text-sm font-bold transition-all ${tab === t ? (t === 'available' ? 'bg-emerald-600 text-white' : t === 'active' ? 'bg-blue-600 text-white' : 'bg-amber-500 text-black') : 'bg-panel text-slate-400 hover:text-white border border-boost-800/40'}`}>
              {t === 'wallet' && <Wallet className="w-4 h-4 inline mr-1.5" />}
              {t === 'available' && <Zap className="w-4 h-4 inline mr-1.5" />}
              {t === 'active' && <Package className="w-4 h-4 inline mr-1.5" />}
              {t === 'wallet' ? '💰 Carteira' : t === 'available' ? '⚡ Disponíveis' : '⚔️ Ativos'}
            </button>
          ))}
        </div>

        {/* === TAB: WALLET === */}
        {tab === 'wallet' && me && (
          <div>
            {/* Wallet Hero */}
            <div className="p-6 rounded-2xl bg-gradient-to-br from-panel to-boost-900/20 border-2 border-amber-500/40 mb-6 shadow-xl">
              <h2 className="text-lg font-black text-white mb-1">💰 Minha Carteira Pro</h2>
              <p className="text-xs text-slate-400 mb-5 leading-relaxed">
                <ShieldCheck className="w-3.5 h-3.5 inline text-emerald-400 mr-1" />
                Rushes concluídos entram como <strong>Saldo Pendente no Escrow</strong> para verificação anti-cheat.
                Após o ADM liberar, o valor vai para <strong>Saldo Liberado</strong> e você pode sacar via PIX.
              </p>
              <div className="grid grid-cols-3 gap-4 mb-5">
                <div className="p-4 rounded-xl bg-black/30 border border-amber-500/20">
                  <span className="text-[10px] text-slate-400 uppercase font-bold">⏳ Pendente</span>
                  <div className="text-2xl font-black text-amber-400">R$ {me.pendingBRL.toFixed(2)}</div>
                </div>
                <div className="p-4 rounded-xl bg-black/30 border border-emerald-500/20">
                  <span className="text-[10px] text-slate-400 uppercase font-bold">✅ Liberado</span>
                  <div className="text-2xl font-black text-emerald-400">R$ {me.releasedBRL.toFixed(2)}</div>
                </div>
                <div className="p-4 rounded-xl bg-black/30 border border-blue-500/20">
                  <span className="text-[10px] text-slate-400 uppercase font-bold">🏆 Concluídos</span>
                  <div className="text-2xl font-black text-blue-400">{me.completedJobs}</div>
                </div>
              </div>
              {/* PIX Key */}
              <div className="flex items-center gap-3 p-3 rounded-xl bg-black/30 border border-boost-800/40 mb-4">
                <span className="text-sm font-bold text-amber-400 shrink-0">🔑 Chave PIX:</span>
                <input type="text" value={pixKey} onChange={e => setPixKey(e.target.value)}
                  className="flex-1 px-3 py-2 rounded-lg bg-surface border border-boost-800/40 text-white text-sm focus:border-amber-500/50 focus:outline-none" />
                <button onClick={savePix} className="px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-black text-xs font-bold transition-all">Salvar</button>
              </div>
              {/* Withdraw */}
              <button onClick={requestWithdraw} disabled={me.releasedBRL <= 0}
                className={`w-full py-3.5 rounded-xl text-sm font-bold transition-all flex items-center justify-center gap-2 ${me.releasedBRL > 0 ? 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-600/30' : 'bg-slate-700/40 text-slate-500 cursor-not-allowed'}`}>
                {me.releasedBRL > 0 ? (
                  <>🚀 SOLICITAR SAQUE PIX — R$ {me.releasedBRL.toFixed(2)} DISPONÍVEL</>
                ) : (
                  <>⏳ SALDO BLOQUEADO: Aguarde o ADM liberar para sacar PIX</>
                )}
              </button>
            </div>

            {/* My bids on auctions */}
            {myBids.length > 0 && (
              <div className="p-5 rounded-xl bg-panel border border-purple-500/30 mb-6">
                <h3 className="font-bold text-white mb-4 flex items-center gap-2"><Hammer className="w-4 h-4 text-purple-400" /> Meus Lances em Leilão</h3>
                <div className="space-y-2">
                  {myBids.map(o => {
                    const myBid = o.bids?.find(b => b.boosterId === BOOSTER_ID);
                    return (
                      <div key={o.id} className="flex items-center justify-between p-3 rounded-lg bg-surface border border-boost-800/20">
                        <div>
                          <span className="text-sm font-semibold text-white">{o.id}</span>
                          <span className="text-xs text-slate-400 ml-2">{o.title}</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="text-xs text-slate-400">Base: R$ {o.basePrice || o.payoutBRL}</span>
                          <span className="text-sm font-bold text-emerald-400">Meu lance: R$ {myBid?.amount}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Active orders summary */}
            {activeOrders.length > 0 && (
              <div className="p-5 rounded-xl bg-panel border border-boost-800/40">
                <h3 className="font-bold text-white mb-4 flex items-center gap-2"><Package className="w-4 h-4 text-blue-400" /> Rushes em Andamento</h3>
                <div className="space-y-2">
                  {activeOrders.map(o => (
                    <div key={o.id} className="flex items-center justify-between p-3 rounded-lg bg-surface border border-boost-800/20">
                      <div>
                        <span className="text-sm font-semibold text-white">{o.id}</span>
                        <span className="text-xs text-slate-400 ml-2">{o.title}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${statusColor[o.status]}`}>{statusLabel[o.status]}</span>
                        <span className="text-sm font-bold text-emerald-400">R$ {o.payoutBRL.toFixed(2)}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* === TAB: AVAILABLE === */}
        {tab === 'available' && (
          <div>
            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input type="text" placeholder="Buscar pedidos disponíveis..." value={search} onChange={e => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-panel border border-boost-800/40 text-white placeholder-slate-500 focus:border-boost-500/50 focus:outline-none text-sm" />
            </div>
            <div className="p-3 mb-4 rounded-xl bg-amber-500/8 border border-amber-500/20 text-amber-200 text-xs leading-relaxed">
              💡 Pedidos recém-pagos chegam no Leilão apenas <strong>após aprovação técnica do Administrador</strong> (que checa iLvl e Spec com o cliente).
            </div>
            {filteredAvailable.length === 0 ? (
              <div className="text-center py-12 text-slate-500">Nenhum pedido disponível no momento.</div>
            ) : (
              <div className="space-y-4">
                {filteredAvailable.map(o => (
                  <div key={o.id} className={`p-5 rounded-xl border transition-all ${o.status === 'leilao' ? 'bg-panel border-purple-500/40 hover:border-purple-500/60' : 'bg-panel border-boost-800/40 hover:border-emerald-500/30'}`}>
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-bold text-white">{o.id}</span>
                          {o.status === 'leilao' && (
                            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-purple-500/20 text-purple-300 border border-purple-500/30 flex items-center gap-1"><Hammer className="w-3 h-3" />Leilão</span>
                          )}
                        </div>
                        <p className="text-sm font-semibold text-white">{o.title}</p>
                        <p className="text-xs text-slate-400">👤 {o.customer}</p>
                        <div className="mt-2 text-[11px] bg-black/30 p-2.5 rounded-lg border-l-3 border-amber-500 leading-relaxed">
                          🎮 <strong>Modo:</strong> <span className="text-amber-300">{o.playMode}</span> | ⚔️ {o.charClass} <span className="text-slate-400">({o.spec})</span><br />
                          🛡️ <strong>iLvl:</strong> <span className="text-emerald-400">{o.ilvl}</span> | 📍 {o.faction} | 🕒 {o.schedule}
                        </div>
                      </div>
                      <div className="flex items-center gap-4 shrink-0">
                        <div className="text-right">
                          <span className="text-[10px] text-slate-400 uppercase">{o.status === 'leilao' ? 'Valor Base' : 'Repasse'}</span>
                          <div className="text-2xl font-black text-emerald-400">R$ {o.status === 'leilao' ? (o.basePrice || o.payoutBRL).toFixed(2) : o.payoutBRL.toFixed(2)}</div>
                          {o.status === 'leilao' && o.bids && o.bids.length > 0 && <span className="text-[10px] text-purple-400">{o.bids.length} lances</span>}
                        </div>
                        {o.status === 'leilao' ? (
                          <button onClick={() => { setBidModal(o); setBidAmount((o.basePrice || o.payoutBRL) + 10); }}
                            className="px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold transition-all flex items-center gap-1.5">
                            <DollarSign className="w-4 h-4" /> Dar Lance
                          </button>
                        ) : (
                          <button onClick={() => claimOrder(o.id)}
                            className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-all flex items-center gap-1.5">
                            <Zap className="w-4 h-4" /> Assumir Rush
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* === TAB: ACTIVE === */}
        {tab === 'active' && (
          <div>
            {activeOrders.length === 0 ? (
              <div className="text-center py-12 text-slate-500">Nenhum rush ativo no momento. Pegue um pedido na aba Disponíveis!</div>
            ) : (
              <div className="space-y-4">
                {activeOrders.map(o => (
                  <div key={o.id} className="p-5 rounded-xl bg-panel border border-blue-500/30 hover:border-blue-500/50 transition-all">
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-bold text-white">{o.id}</span>
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${statusColor[o.status]}`}>{statusLabel[o.status]}</span>
                        </div>
                        <p className="text-sm font-semibold text-white">{o.title}</p>
                        <p className="text-xs text-slate-400">👤 {o.customer}</p>
                        <div className="mt-2 text-[11px] bg-black/30 p-2.5 rounded-lg border-l-3 border-blue-500 leading-relaxed">
                          🎮 {o.playMode} | ⚔️ {o.charClass} ({o.spec}) | 🛡️ {o.ilvl} | 📍 {o.faction} | 🕒 {o.schedule}
                        </div>
                      </div>
                      <div className="flex items-center gap-4 shrink-0">
                        <div className="text-right">
                          <span className="text-[10px] text-slate-400 uppercase">Repasse</span>
                          <div className="text-2xl font-black text-emerald-400">R$ {o.payoutBRL.toFixed(2)}</div>
                        </div>
                        {o.status === 'in_progress' && (
                          <button onClick={() => completeOrder(o.id)}
                            className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-all flex items-center gap-1.5">
                            <CheckCircle2 className="w-4 h-4" /> Concluir & Enviar Prova
                          </button>
                        )}
                        {o.status === 'allocated' && (
                          <span className="text-xs text-slate-400 italic">Aguardando início...</span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* MODAL: Dar Lance */}
      {bidModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="w-full max-w-sm rounded-2xl bg-panel border border-boost-800/60 p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-lg font-black text-white">Dar Lance</h2>
              <button onClick={() => setBidModal(null)} className="p-1 text-slate-400 hover:text-white"><X className="w-5 h-5" /></button>
            </div>
            <p className="text-sm text-slate-400 mb-1">{bidModal.id} — {bidModal.title}</p>
            <p className="text-xs text-slate-500 mb-4">Valor base: <strong className="text-white">R$ {bidModal.basePrice || bidModal.payoutBRL}</strong></p>
            <div>
              <label className="text-xs text-slate-400 font-semibold mb-1 block">Seu lance (R$)</label>
              <input type="number" value={bidAmount} onChange={e => setBidAmount(Number(e.target.value))}
                className="w-full px-3 py-2.5 rounded-lg bg-surface border border-boost-800/40 text-white placeholder-slate-500 focus:border-boost-500/50 focus:outline-none text-sm" />
            </div>
            <div className="flex gap-2 mt-6">
              <button onClick={() => setBidModal(null)} className="flex-1 py-2.5 rounded-lg border border-boost-800/40 text-slate-300 hover:text-white text-sm font-bold transition-all">Cancelar</button>
              <button onClick={placeBid} className="flex-1 py-2.5 rounded-lg bg-purple-600 hover:bg-purple-500 text-white text-sm font-bold transition-all flex items-center justify-center gap-1.5">
                <Hammer className="w-4 h-4" /> Enviar Lance
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </>
  );
}
