import React from 'react';
import { ShoppingCart, Trash2, ArrowLeft, CreditCard, ShieldCheck, ChevronRight, Sword, Minus, Plus, PackageOpen } from 'lucide-react';
import Footer from '../components/Footer';
import { useCart } from '../context/CartContext';
import type { Page } from '../App';

interface Props {
  onNavigate: (page: Page) => void;
}

export default function CartPage({ onNavigate }: Props) {
  const { items, removeItem, clearCart, total, count } = useCart();

  const handleCheckout = () => {
    if (items.length === 0) return;
    alert(`🎉 Pedido realizado com sucesso!\n\n${items.map(i => `${i.service} — R$ ${(i.price * i.quantity).toFixed(2)}`).join('\n')}\n\nTotal: R$ ${total.toFixed(2)}\n\nEnviado para aprovação.`);
    clearCart();
  };

  return (
    <>
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center">
            <ShoppingCart className="w-5 h-5 text-amber-400" />
          </div>
          <div>
            <h1 className="text-2xl font-black text-white">Carrinho</h1>
            <p className="text-sm text-slate-400">{count} {count === 1 ? 'item' : 'itens'} no carrinho</p>
          </div>
        </div>

        {count === 0 ? (
          <div className="text-center py-20">
            <div className="w-20 h-20 rounded-full bg-panel border border-boost-800/40 flex items-center justify-center mx-auto mb-4">
              <PackageOpen className="w-10 h-10 text-slate-500" />
            </div>
            <h2 className="text-lg font-black text-white mb-2">Carrinho vazio</h2>
            <p className="text-sm text-slate-400 mb-6">Adicione serviços pela calculadora para começar.</p>
            <button onClick={() => onNavigate('leveling-calc')}
              className="px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-bold text-sm transition-all shadow-lg shadow-amber-500/30">
              Ver Serviços
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Items */}
            <div className="lg:col-span-2 space-y-3">
              {items.map(item => (
                <div key={item.id} className="p-5 rounded-2xl bg-panel border border-boost-800/40 hover:border-amber-500/30 transition-all">
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0 flex-1">
                      <h3 className="font-bold text-white">{item.service}</h3>
                      <p className="text-xs text-slate-400 mt-1">{item.description}</p>
                      <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2 text-[11px] text-slate-500">
                        {Object.entries(item.options).map(([key, val]) => (
                          <span key={key}><strong className="text-slate-300">{key}:</strong> {val}</span>
                        ))}
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="text-base font-black text-white">R$ {(item.price * item.quantity).toFixed(2)}</div>
                      {item.quantity > 1 && <div className="text-[10px] text-slate-500">{item.quantity}x R$ {item.price.toFixed(2)}</div>}
                    </div>
                  </div>
                  <div className="flex items-center justify-between mt-3 pt-3 border-t border-boost-800/40">
                    <span className="text-xs text-slate-500">Qtd: {item.quantity}</span>
                    <button onClick={() => removeItem(item.id)}
                      className="text-xs text-red-400 hover:text-red-300 font-semibold flex items-center gap-1">
                      <Trash2 className="w-3.5 h-3.5" /> Remover
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Summary */}
            <div>
              <div className="sticky top-24 rounded-2xl bg-gradient-to-b from-panel to-surface border border-amber-500/30 p-6">
                <h3 className="font-bold text-white mb-4">Resumo</h3>
                <div className="space-y-2 text-sm border-b border-boost-800/40 pb-4 mb-4">
                  {items.map(i => (
                    <div key={i.id} className="flex justify-between text-xs">
                      <span className="text-slate-400 truncate mr-2">{i.service} x{i.quantity}</span>
                      <span className="text-white font-semibold">R$ {(i.price * i.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>
                <div className="flex justify-between items-center mb-4">
                  <span className="text-sm text-slate-400">Total</span>
                  <span className="text-2xl font-black text-white">R$ {total.toFixed(2)}</span>
                </div>
                <button onClick={handleCheckout}
                  className="w-full py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-bold text-sm transition-all shadow-lg shadow-amber-500/30 flex items-center justify-center gap-2">
                  <CreditCard className="w-4 h-4" /> Finalizar Pedido
                </button>
                <div className="flex items-center justify-center gap-1.5 mt-3 text-[10px] text-slate-500">
                  <ShieldCheck className="w-3 h-3 text-emerald-400" /> Pagamento 100% seguro via PIX
                </div>
                <button onClick={() => onNavigate('leveling-calc')}
                  className="w-full mt-3 text-xs text-slate-500 hover:text-white flex items-center justify-center gap-1">
                  <ArrowLeft className="w-3 h-3" /> Continuar comprando
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
      <Footer />
    </>
  );
}
