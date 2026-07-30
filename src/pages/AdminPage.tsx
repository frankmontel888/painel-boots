import React, { useState, useEffect } from 'react';
import { LayoutDashboard, Package, Users, TrendingUp, CheckCircle2, Clock, Search, Plus, Loader2, X, Hammer, DollarSign, ShieldCheck, Edit3, Eye, Trash2, AlertTriangle, UserPlus, Pencil, Ban } from 'lucide-react';
import Footer from '../components/Footer';
import type { Order, Booster, OrderStatus } from '../types';

type Tab = 'approval' | 'orders' | 'boosters';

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

const emptyForm = {
  title: '', customer: '', game: 'World of Warcraft', totalBRL: 0, payoutBRL: 0, basePrice: 0,
  playMode: '⚡ Piloted (VPN SP)', faction: '🔴 Horda', charClass: '', spec: '', ilvl: '', schedule: 'Imediato', status: 'review_pending' as OrderStatus,
};

export default function AdminPage() {
  const [tab, setTab] = useState<Tab>('approval');
  const [orders, setOrders] = useState<Order[]>([]);
  const [boosters, setBoosters] = useState<Booster[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [form, setForm] = useState(emptyForm);

  const [viewBids, setViewBids] = useState<Order | null>(null);

  const fetchData = () => Promise.all([
    fetch('/api/orders').then(r => r.json()),
    fetch('/api/boosters').then(r => r.json()),
  ]).then(([o, b]) => {
    setOrders(o);
    setBoosters(b);
    setLoading(false);
  });

  useEffect(() => { fetchData(); }, []);

  const approvalOrders = orders.filter(o => o.status === 'review_pending');
  const activeOrders = orders.filter(o => o.status !== 'review_pending');

  const revenue = orders.filter(o => o.status === 'completed').reduce((s, o) => s + o.totalBRL, 0);
  const profit = revenue * 0.3;
  const activeCount = orders.filter(o => o.status === 'in_progress' || o.status === 'allocated').length;

  const filteredOrders = activeOrders.filter(o =>
    o.id.includes(search) || o.customer.toLowerCase().includes(search.toLowerCase())
  );

  const openCreate = () => {
    setEditId(null);
    setForm(emptyForm);
    setShowModal(true);
  };

  const openEdit = (o: Order) => {
    setEditId(o.id);
    setForm({
      title: o.title, customer: o.customer, game: o.game,
      totalBRL: o.totalBRL, payoutBRL: o.payoutBRL, basePrice: o.basePrice || 0,
      playMode: o.playMode, faction: o.faction, charClass: o.charClass,
      spec: o.spec, ilvl: o.ilvl, schedule: o.schedule, status: o.status,
    });
    setShowModal(true);
  };

  const handleSave = async () => {
    const body = { ...form };
    if (editId) {
      await fetch(`/api/orders/${editId}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    } else {
      await fetch('/api/orders', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    }
    setShowModal(false);
    fetchData();
  };

  const handleApprove = async (id: string) => {
    await fetch(`/api/orders/${id}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ status: 'pending' }) });
    fetchData();
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Excluir pedido ' + id + '?')) return;
    await fetch(`/api/orders/${id}`, { method: 'DELETE' });
    fetchData();
  };

  const handleStatus = async (id: string, status: string) => {
    await fetch(`/api/orders/${id}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ status }) });
    fetchData();
  };

  const handleAssign = async (orderId: string, boosterId: string) => {
    const b = boosters.find(x => x.id === boosterId);
    await fetch(`/api/orders/${orderId}/claim`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ boosterId, boosterName: b?.name || '' }),
    });
    fetchData();
  };

  const handleAcceptBid = async (orderId: string, boosterId: string) => {
    await fetch(`/api/orders/${orderId}/accept-bid/${boosterId}`, { method: 'POST' });
    setViewBids(null);
    fetchData();
  };

  const handleRelease = async (boosterId: string) => {
    await fetch(`/api/boosters/${boosterId}/release`, { method: 'POST' });
    fetchData();
  };

  const handlePay = async (boosterId: string) => {
    if (!confirm('Confirmar pagamento PIX?')) return;
    await fetch(`/api/boosters/${boosterId}/pay`, { method: 'POST' });
    fetchData();
  };

  const handleAddBooster = () => {
    const name = prompt('Apelido do Novo Booster:', 'Novo Booster [Rank 1]');
    if (!name) return;
    const email = prompt('E-mail de login:', 'booster@gcgames.com');
    if (!email) return;
    const password = prompt('Senha de acesso:', 'booster123');
    if (!password) return;
    fetch('/api/boosters', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password, pix: prompt('Chave PIX:', 'pix@booster.com') || '' }),
    }).then(() => fetchData());
  };

  const handleEditBooster = (b: Booster) => {
    const name = prompt('Nome do Booster:', b.name);
    if (!name) return;
    const email = prompt('E-mail:', b.email);
    if (!email) return;
    const password = prompt('Senha:', b.password);
    if (!password) return;
    const pix = prompt('Chave PIX:', b.pix);
    if (pix === null) return;
    fetch(`/api/boosters/${b.id}`, {
      method: 'PATCH', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password, pix }),
    }).then(() => fetchData());
  };

  if (loading) return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <Loader2 className="w-8 h-8 text-boost-400 animate-spin" />
    </div>
  );

  return (
    <>
      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Notice */}
        <div className="p-4 mb-5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-200 text-xs leading-relaxed">
          <strong className="flex items-center gap-1.5 text-sm mb-1"><ShieldCheck className="w-4 h-4" /> REGRA DE SEGURANÇA & ESCROW ANTI-FRAUDE:</strong>
          Todo saldo de rush concluído permanece como <strong>"Pendente"</strong> por segurança anti-ban / verificação anti-cheat. Cabe exclusivamente ao Administrador clicar em <strong>"Liberar Saldo para Saque"</strong> na carteira do Booster para autorizar o saque PIX.
        </div>

        {/* KPI */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {[
            { label: 'Faturamento Bruto Total', value: `R$ ${revenue.toFixed(2)}`, sub: '💰 Receita total', color: 'text-white' },
            { label: 'Lucro Líquido (Taxa 30%)', value: `R$ ${profit.toFixed(2)}`, sub: '✨ Receita retida', color: 'text-emerald-400' },
            { label: 'Pedidos em Execução', value: `${activeCount} Rushes`, sub: '⚡ Em andamento', color: 'text-boost-400' },
            { label: 'Boosters Conectados', value: `${boosters.filter(b => b.status === 'online').length} Online`, sub: `🏆 ${boosters.length} na equipe`, color: 'text-amber-400' },
          ].map((s, i) => (
            <div key={i} className="p-5 rounded-xl bg-panel border border-boost-800/40 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1 h-full bg-boost-500" />
              <div className="text-xs text-slate-400 uppercase font-bold mb-1">{s.label}</div>
              <div className={`text-2xl font-black ${s.color}`}>{s.value}</div>
              <div className="text-xs text-slate-500 mt-1">{s.sub}</div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 border-b border-boost-800/40 pb-4">
          {(['approval', 'orders', 'boosters'] as Tab[]).map(t => (
            <button key={t} onClick={() => setTab(t)}
              className={`px-4 py-2.5 rounded-xl text-sm font-bold transition-all ${tab === t ? 'bg-amber-500 text-black shadow-lg shadow-amber-500/30' : 'bg-panel text-slate-400 hover:text-white border border-boost-800/40'}`}>
              {t === 'approval' && <Clock className="w-4 h-4 inline mr-1.5" />}
              {t === 'orders' && <Package className="w-4 h-4 inline mr-1.5" />}
              {t === 'boosters' && <Users className="w-4 h-4 inline mr-1.5" />}
              {t === 'approval' ? `1. Triagem & Aprovação (${approvalOrders.length})` : t === 'orders' ? '2. Leilão & Pedidos' : '3. Carteiras & Equipe'}
            </button>
          ))}
        </div>

        {/* === TAB 1: APPROVAL === */}
        {tab === 'approval' && (
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="text-sm text-slate-400">⏳ Pedidos em triagem técnica. Verifique iLvl, Spec e modo antes de aprovar.</div>
              <button onClick={openCreate} className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-bold transition-all flex items-center gap-1.5"><Plus className="w-4 h-4" /> Criar Pedido</button>
            </div>
            <div className="rounded-xl bg-panel border border-boost-800/40 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-boost-800/40 text-xs text-slate-400 uppercase">
                      <th className="text-left p-4">Pedido</th>
                      <th className="text-left p-4">Serviço</th>
                      <th className="text-left p-4">Cliente</th>
                      <th className="text-left p-4">Grade Técnica</th>
                      <th className="text-right p-4">Total Pago</th>
                      <th className="text-right p-4">Repasse</th>
                      <th className="text-right p-4">Ação</th>
                    </tr>
                  </thead>
                  <tbody>
                    {approvalOrders.length === 0 ? (
                      <tr><td colSpan={7} className="text-center py-10 text-slate-500">✅ Nenhum pedido pendente de triagem.</td></tr>
                    ) : approvalOrders.map(o => (
                      <tr key={o.id} className="border-b border-boost-800/20 hover:bg-boost-900/10">
                        <td className="p-4 font-bold text-amber-400">{o.id}</td>
                        <td className="p-4"><span className="text-white font-semibold">{o.title}</span></td>
                        <td className="p-4 text-slate-300">{o.customer}</td>
                        <td className="p-4">
                          <div className="text-[11px] space-y-0.5 leading-relaxed min-w-[180px]">
                            <span className="px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 font-bold">{o.playMode}</span>{' '}
                            <span className="px-1.5 py-0.5 rounded bg-slate-700/40 text-slate-300 font-bold">{o.faction}</span><br />
                            <span className="text-white font-semibold">{o.charClass}</span>{' '}
                            <span className="text-slate-400">({o.spec})</span> • <span className="text-emerald-400">{o.ilvl}</span><br />
                            <span className="text-blue-400">🕒 {o.schedule}</span>
                          </div>
                        </td>
                        <td className="p-4 text-right font-bold text-white">R$ {o.totalBRL.toFixed(2)}</td>
                        <td className="p-4 text-right font-bold text-emerald-400">R$ {o.payoutBRL.toFixed(2)}</td>
                        <td className="p-4 text-right">
                          <div className="flex flex-col gap-1.5">
                            <button onClick={() => handleApprove(o.id)} className="px-3 py-1.5 rounded-lg text-[10px] font-bold bg-emerald-600 hover:bg-emerald-500 text-white transition-all">✅ Aprovar & Leiloar</button>
                            <button onClick={() => openEdit(o)} className="px-3 py-1.5 rounded-lg text-[10px] font-bold bg-blue-600 hover:bg-blue-500 text-white transition-all">✏️ Editar / Lance</button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* === TAB 2: ORDERS === */}
        {tab === 'orders' && (
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="relative flex-1 max-w-sm">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input type="text" placeholder="Buscar por ID ou cliente..." value={search} onChange={e => setSearch(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-panel border border-boost-800/40 text-white placeholder-slate-500 focus:border-boost-500/50 focus:outline-none text-sm" />
              </div>
              <button onClick={openCreate} className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-bold transition-all flex items-center gap-1.5"><Plus className="w-4 h-4" /> Criar Pedido / Leilão</button>
            </div>
            <div className="rounded-xl bg-panel border border-boost-800/40 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-boost-800/40 text-xs text-slate-400 uppercase">
                      <th className="text-left p-4">Pedido</th>
                      <th className="text-left p-4">Serviço</th>
                      <th className="text-left p-4">Cliente</th>
                      <th className="text-left p-4">Grade Técnica</th>
                      <th className="text-right p-4">Total</th>
                      <th className="text-right p-4">Repasse</th>
                      <th className="text-left p-4">Status</th>
                      <th className="text-right p-4">Ação ADM</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredOrders.length === 0 ? (
                      <tr><td colSpan={8} className="text-center py-10 text-slate-500">Nenhum pedido encontrado.</td></tr>
                    ) : filteredOrders.map(o => (
                      <tr key={o.id} className="border-b border-boost-800/20 hover:bg-boost-900/10">
                        <td className="p-4 font-bold text-white">{o.id}</td>
                        <td className="p-4"><span className="text-white font-semibold">{o.title}</span></td>
                        <td className="p-4 text-slate-300">{o.customer}</td>
                        <td className="p-4">
                          <div className="text-[11px] space-y-0.5 leading-relaxed min-w-[160px]">
                            <span className="px-1 py-0.5 rounded bg-amber-500/20 text-amber-300 font-bold">{o.playMode}</span>{' '}
                            <span className="px-1 py-0.5 rounded bg-slate-700/40 text-slate-300">{o.faction}</span><br />
                            <span className="text-white">{o.charClass}</span> <span className="text-slate-400">({o.spec})</span> • <span className="text-emerald-400">{o.ilvl}</span>
                          </div>
                        </td>
                        <td className="p-4 text-right font-bold text-white">R$ {o.totalBRL.toFixed(2)}</td>
                        <td className="p-4 text-right font-bold text-emerald-400">R$ {o.payoutBRL.toFixed(2)}</td>
                        <td className="p-4">
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${statusColor[o.status]}`}>{statusLabel[o.status]}</span>
                          {o.status === 'leilao' && o.bids && o.bids.length > 0 && <span className="ml-1 text-[10px] text-purple-400">({o.bids.length})</span>}
                        </td>
                        <td className="p-4 text-right">
                          <div className="flex items-center gap-1 justify-end flex-wrap">
                            <button onClick={() => openEdit(o)} className="px-2.5 py-1.5 rounded-lg text-[10px] font-bold bg-blue-600 hover:bg-blue-500 text-white"><Edit3 className="w-3 h-3 inline mr-0.5" />Editar</button>
                            {o.status === 'pending' && (
                              <div className="relative group inline-block">
                                <button className="px-2.5 py-1.5 rounded-lg text-[10px] font-bold bg-emerald-600 hover:bg-emerald-500 text-white transition-all"><UserPlus className="w-3 h-3 inline mr-0.5" />Alocar</button>
                                <div className="absolute right-0 top-full mt-1 w-52 bg-panel border border-boost-800/40 rounded-xl shadow-2xl z-50 hidden group-hover:block">
                                  <div className="p-2 space-y-1">
                                    {boosters.map(b => (
                                      <button key={b.id} onClick={() => handleAssign(o.id, b.id)}
                                        className="w-full text-left px-3 py-2 rounded-lg hover:bg-boost-900/20 text-xs text-slate-300 hover:text-white transition-all flex items-center gap-2">
                                        <span className="w-5 h-5 rounded-full flex items-center justify-center text-[9px] font-black text-white" style={{ background: b.color }}>{b.name.charAt(0)}</span>
                                        {b.name}
                                      </button>
                                    ))}
                                  </div>
                                </div>
                              </div>
                            )}
                            {o.status === 'leilao' && (
                              <button onClick={() => setViewBids(o)} className="px-2.5 py-1.5 rounded-lg text-[10px] font-bold bg-purple-600 hover:bg-purple-500 text-white"><Hammer className="w-3 h-3 inline mr-0.5" />Lances</button>
                            )}
                            {o.status === 'in_progress' && (
                              <button onClick={() => handleStatus(o.id, 'completed')} className="px-2.5 py-1.5 rounded-lg text-[10px] font-bold bg-emerald-600 hover:bg-emerald-500 text-white"><CheckCircle2 className="w-3 h-3 inline mr-0.5" />Concluir</button>
                            )}
                            {o.status === 'allocated' && (
                              <button onClick={() => handleStatus(o.id, 'in_progress')} className="px-2.5 py-1.5 rounded-lg text-[10px] font-bold bg-boost-600 hover:bg-boost-500 text-white">Iniciar</button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* === TAB 3: BOOSTERS === */}
        {tab === 'boosters' && (
          <div>
            <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
              <div className="text-sm text-slate-400">👥 Gerencie a equipe de boosters, carteiras e senhas de acesso.</div>
              <button onClick={handleAddBooster} className="px-5 py-2.5 rounded-xl font-bold text-sm bg-emerald-600 hover:bg-emerald-500 text-white transition-all flex items-center gap-1.5 shadow-lg shadow-emerald-600/30"><UserPlus className="w-4 h-4" /> Cadastrar Novo Booster</button>
            </div>
            <div className="space-y-4">
              {boosters.map(b => (
                <div key={b.id} className="p-5 rounded-xl bg-gradient-to-r from-panel to-boost-900/10 border border-boost-800/40 hover:border-amber-500/30 transition-all">
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="w-8 h-8 rounded-full flex items-center justify-center text-white font-black text-sm" style={{ background: b.color }}>{b.name.charAt(0)}</span>
                        <span className="font-bold text-white">{b.name}</span>
                        <span className="px-1.5 py-0.5 rounded text-[9px] font-black" style={{ background: `${b.color}20`, color: b.color, border: `1px solid ${b.color}40` }}>{b.tag}</span>
                        {b.verified && <span className="text-emerald-400 text-xs">✓</span>}
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${b.status === 'online' ? 'bg-emerald-500/20 text-emerald-300' : 'bg-slate-500/20 text-slate-400'}`}>{b.status}</span>
                      </div>
                      <div className="text-xs text-slate-400 space-x-3">
                        <span>📧 {b.email}</span>
                        <span>🔐 <code className="text-amber-400 bg-amber-500/10 px-1.5 py-0.5 rounded border border-amber-500/20">{b.password}</code></span>
                        <span>🔑 PIX: <strong className="text-white">{b.pix}</strong></span>
                        <span>🏆 {b.completedJobs} concluídos</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-6 shrink-0">
                      <div className="text-center">
                        <span className="text-[10px] text-slate-400 uppercase font-bold">Retido</span>
                        <div className="text-lg font-black text-amber-400">R$ {b.pendingBRL.toFixed(2)}</div>
                      </div>
                      <div className="text-center">
                        <span className="text-[10px] text-slate-400 uppercase font-bold">Liberado</span>
                        <div className="text-lg font-black text-emerald-400">R$ {b.releasedBRL.toFixed(2)}</div>
                      </div>
                      <div className="flex flex-col gap-1.5 min-w-[130px]">
                        <button onClick={() => handleEditBooster(b)} className="px-3 py-1.5 rounded-lg text-[10px] font-bold bg-blue-600 hover:bg-blue-500 text-white transition-all"><Pencil className="w-3 h-3 inline mr-1" />Editar / Senha</button>
                        <button onClick={() => handleRelease(b.id)} disabled={b.pendingBRL <= 0}
                          className={`px-3 py-1.5 rounded-lg text-[10px] font-bold transition-all flex items-center justify-center gap-1 ${b.pendingBRL > 0 ? 'bg-emerald-600 hover:bg-emerald-500 text-white' : 'bg-slate-700/40 text-slate-500 cursor-not-allowed'}`}>
                          <DollarSign className="w-3 h-3" /> Liberar R$ {b.pendingBRL.toFixed(2)}
                        </button>
                        <button onClick={() => handlePay(b.id)} disabled={b.releasedBRL <= 0}
                          className={`px-3 py-1.5 rounded-lg text-[10px] font-bold transition-all flex items-center justify-center gap-1 ${b.releasedBRL > 0 ? 'bg-purple-600 hover:bg-purple-500 text-white' : 'bg-slate-700/40 text-slate-500 cursor-not-allowed'}`}>
                          PIX R$ {b.releasedBRL.toFixed(2)}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* MODAL: Create/Edit Order */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
          <div className="w-full max-w-lg rounded-2xl bg-panel border border-boost-800/60 p-6 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-5 border-b border-boost-800/40 pb-3">
              <h2 className="text-lg font-black text-white">{editId ? '✏️ Editar Pedido' : '➕ Criar Pedido / Leilão'}</h2>
              <button onClick={() => setShowModal(false)} className="p-1 text-slate-400 hover:text-white"><X className="w-5 h-5" /></button>
            </div>
            <div className="space-y-3 text-sm">
              <div>
                <label className="text-xs text-slate-400 font-semibold mb-1 block">🏆 Título do Serviço</label>
                <input type="text" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} className="w-full px-3 py-2.5 rounded-lg bg-surface border border-boost-800/40 text-white placeholder-slate-500 focus:border-boost-500/50 focus:outline-none" placeholder="Ex: Midnight 1-80 Powerleveling VIP" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-slate-400 font-semibold mb-1 block">👤 Cliente / Realm</label>
                  <input type="text" value={form.customer} onChange={e => setForm({ ...form, customer: e.target.value })} className="w-full px-3 py-2.5 rounded-lg bg-surface border border-boost-800/40 text-white placeholder-slate-500 focus:border-boost-500/50 focus:outline-none" />
                </div>
                <div>
                  <label className="text-xs text-slate-400 font-semibold mb-1 block">📌 Status</label>
                  <select value={form.status} onChange={e => setForm({ ...form, status: e.target.value as OrderStatus })} className="w-full px-3 py-2.5 rounded-lg bg-surface border border-boost-800/40 text-white focus:border-boost-500/50 focus:outline-none">
                    <option value="review_pending">⏳ Triagem Pendente</option>
                    <option value="pending">🕒 Leilão Aberto</option>
                    <option value="in_progress">⚡ Em Execução</option>
                    <option value="completed">✅ Concluído</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 p-3 rounded-xl bg-emerald-900/10 border border-emerald-500/20">
                <div>
                  <label className="text-xs text-slate-400 font-semibold mb-1 block">💰 Total Pago (R$)</label>
                  <input type="number" step="0.01" value={form.totalBRL || ''} onChange={e => setForm({ ...form, totalBRL: Number(e.target.value) })} className="w-full px-3 py-2.5 rounded-lg bg-surface border border-emerald-700/40 text-white font-bold focus:border-emerald-500/50 focus:outline-none" />
                </div>
                <div>
                  <label className="text-xs text-emerald-400 font-semibold mb-1 block">🎯 Repasse Booster (R$)</label>
                  <input type="number" step="0.01" value={form.payoutBRL || ''} onChange={e => setForm({ ...form, payoutBRL: Number(e.target.value) })} className="w-full px-3 py-2.5 rounded-lg bg-surface border border-emerald-700/40 text-emerald-400 font-bold focus:border-emerald-500/50 focus:outline-none" />
                  <div className="text-[9px] text-slate-500 mt-0.5">*Valor que o booster receberá</div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-slate-400 font-semibold mb-1 block">🎮 Modo</label>
                  <select value={form.playMode} onChange={e => setForm({ ...form, playMode: e.target.value })} className="w-full px-3 py-2.5 rounded-lg bg-surface border border-boost-800/40 text-white focus:border-boost-500/50 focus:outline-none">
                    <option>⚡ Piloted (VPN SP)</option>
                    <option>⚡ Piloted (VPN Miami)</option>
                    <option>👥 Self-Play</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs text-slate-400 font-semibold mb-1 block">📍 Facção</label>
                  <select value={form.faction} onChange={e => setForm({ ...form, faction: e.target.value })} className="w-full px-3 py-2.5 rounded-lg bg-surface border border-boost-800/40 text-white focus:border-boost-500/50 focus:outline-none">
                    <option>🔴 Horda</option>
                    <option>🔵 Aliança</option>
                    <option>🟢 Neutro / Ambos</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="text-xs text-slate-400 font-semibold mb-1 block">⚔️ Classe</label>
                  <input type="text" value={form.charClass} onChange={e => setForm({ ...form, charClass: e.target.value })} className="w-full px-3 py-2 rounded-lg bg-surface border border-boost-800/40 text-white text-xs focus:border-boost-500/50 focus:outline-none" />
                </div>
                <div>
                  <label className="text-xs text-slate-400 font-semibold mb-1 block">🔥 Spec</label>
                  <input type="text" value={form.spec} onChange={e => setForm({ ...form, spec: e.target.value })} className="w-full px-3 py-2 rounded-lg bg-surface border border-boost-800/40 text-white text-xs focus:border-boost-500/50 focus:outline-none" />
                </div>
                <div>
                  <label className="text-xs text-slate-400 font-semibold mb-1 block">🛡️ iLvl</label>
                  <input type="text" value={form.ilvl} onChange={e => setForm({ ...form, ilvl: e.target.value })} className="w-full px-3 py-2 rounded-lg bg-surface border border-boost-800/40 text-white text-xs focus:border-boost-500/50 focus:outline-none" />
                </div>
              </div>
              <div>
                <label className="text-xs text-slate-400 font-semibold mb-1 block">🕒 Horário / Agendamento</label>
                <input type="text" value={form.schedule} onChange={e => setForm({ ...form, schedule: e.target.value })} className="w-full px-3 py-2.5 rounded-lg bg-surface border border-boost-800/40 text-white placeholder-slate-500 focus:border-boost-500/50 focus:outline-none" />
              </div>
            </div>
            <div className="flex gap-2 mt-6 pt-4 border-t border-boost-800/40">
              <button onClick={() => setShowModal(false)} className="flex-1 py-2.5 rounded-lg border border-boost-800/40 text-slate-300 hover:text-white text-sm font-bold transition-all">Cancelar</button>
              <button onClick={handleSave} className="flex-1 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-bold transition-all">💾 Salvar / Publicar</button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL: View Bids */}
      {viewBids && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="w-full max-w-md rounded-2xl bg-panel border border-boost-800/60 p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-lg font-black text-white">Lances — {viewBids.id}</h2>
              <button onClick={() => setViewBids(null)} className="p-1 text-slate-400 hover:text-white"><X className="w-5 h-5" /></button>
            </div>
            <p className="text-sm text-slate-400 mb-4">{viewBids.title} — Base: <strong className="text-white">R$ {viewBids.basePrice || viewBids.payoutBRL}</strong></p>
            {!viewBids.bids || viewBids.bids.length === 0 ? (
              <p className="text-center py-6 text-slate-500">Nenhum lance ainda.</p>
            ) : (
              <div className="space-y-2">
                {[...(viewBids.bids || [])].sort((a, b) => b.amount - a.amount).map(bid => (
                  <div key={bid.boosterId} className="flex items-center justify-between p-3 rounded-xl bg-surface border border-boost-800/40">
                    <span className="text-sm font-bold text-white">{bid.boosterName}</span>
                    <div className="flex items-center gap-3">
                      <span className="text-lg font-black text-emerald-400">R$ {bid.amount.toFixed(2)}</span>
                      <button onClick={() => handleAcceptBid(viewBids.id, bid.boosterId)} className="px-3 py-1.5 rounded-lg text-[10px] font-bold bg-emerald-600 hover:bg-emerald-500 text-white transition-all">Aceitar</button>
                    </div>
                  </div>
                ))}
              </div>
            )}
            <button onClick={() => setViewBids(null)} className="w-full py-2.5 rounded-lg border border-boost-800/40 text-slate-300 hover:text-white text-sm font-bold transition-all mt-4">Fechar</button>
          </div>
        </div>
      )}

      <Footer />
    </>
  );
}
