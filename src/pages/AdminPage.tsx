import React, { useState, useEffect } from 'react';
import { db } from '../firebase';
import { collection, onSnapshot, updateDoc, doc } from 'firebase/firestore';

export const AdminPage = () => {
  const [pedidos, setPedidos] = useState<any[]>([]);

  // Puxa os pedidos do Firebase em tempo real
  useEffect(() => {
    const unsub = onSnapshot(collection(db, "pedidos"), (snapshot) => {
      const listaPedidos = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setPedidos(listaPedidos);
    });
    return () => unsub();
  }, []);

  // Envia o pedido para o Booster mudando o status e adicionando o booster selecionado
  const enviarParaBooster = async (pedidoId: string, boosterNome: string) => {
    try {
      const pedidoRef = doc(db, "pedidos", pedidoId);
      await updateDoc(pedidoRef, {
        status: "em andamento",
        boosterResponsavel: boosterNome
      });
      alert("Pedido repassado para o booster com sucesso!");
    } catch (error) {
      console.error("Erro ao atualizar pedido:", error);
    }
  };

  return (
    <div style={{ padding: '20px', color: '#fff', background: '#111', minHeight: '100vh' }}>
      <h2>Painel do Administrador - Pedidos</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginTop: '20px' }}>
        {pedidos.map((pedido) => (
          <div key={pedido.id} style={{ border: '1px solid #ffb703', padding: '15px', borderRadius: '8px' }}>
            <p><strong>Serviço:</strong> {pedido.servico || 'Não informado'}</p>
            <p><strong>Preço:</strong> R$ {pedido.preco}</p>
            <p><strong>Status Atual:</strong> <span style={{ color: pedido.status === 'pendente' ? 'red' : 'green' }}>{pedido.status}</span></p>
            
            {pedido.status === 'pendente' && (
              <div style={{ marginTop: '10px' }}>
                <button 
                  onClick={() => enviarParaBooster(pedido.id, "Booster Robô 1")}
                  style={{ background: '#ffb703', color: '#000', border: 'none', padding: '8px 12px', cursor: 'pointer', fontWeight: 'bold', borderRadius: '4px' }}
                >
                  Enviar para Booster
                </button>
              </div>
            )}
          </div>
        ))}
        {pedidos.length === 0 && <p>Nenhum pedido recebido ainda no banco de dados.</p>}
      </div>
    </div>
  );
};
