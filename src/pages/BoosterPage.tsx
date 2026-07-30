import React, { useState, useEffect } from 'react';
import { db } from '../firebase';
import { collection, onSnapshot, query, where, updateDoc, doc } from 'firebase/firestore';

export const BoosterPage = () => {
  const [meusTrabalhos, setMeusTrabalhos] = useState<any[]>([]);

  // Puxa apenas os pedidos que já foram aceitos ou enviados para os boosters
  useEffect(() => {
    const q = query(collection(db, "pedidos"), where("status", "==", "em andamento"));
    
    const unsub = onSnapshot(q, (snapshot) => {
      const lista = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setMeusTrabalhos(lista);
    });
    return () => unsub();
  }, []);

  // Função para o booster marcar o trabalho como feito
  const concluirTrabalho = async (pedidoId: string) => {
    try {
      const pedidoRef = doc(db, "pedidos", pedidoId);
      await updateDoc(pedidoRef, {
        status: "concluído"
      });
      alert("Trabalho marcado como concluído! O administrador será avisado.");
    } catch (error) {
      console.error("Erro ao concluir trabalho:", error);
    }
  };

  return (
    <div style={{ padding: '20px', color: '#fff', background: '#111', minHeight: '100vh' }}>
      <h2>Painel do Booster - Seus Serviços Ativos</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginTop: '20px' }}>
        {meusTrabalhos.map((trabalho) => (
          <div key={trabalho.id} style={{ border: '1px solid #00b4d8', padding: '15px', borderRadius: '8px' }}>
            <p><strong>Serviço a Fazer:</strong> {trabalho.servico}</p>
            <p><strong>Preço/Recompensa:</strong> R$ {trabalho.preco}</p>
            <p><strong>Status:</strong> <span style={{ color: '#00b4d8' }}>{trabalho.status}</span></p>
            
            <button 
              onClick={() => concluirTrabalho(trabalho.id)}
              style={{ background: '#00b4d8', color: '#fff', border: 'none', padding: '8px 12px', cursor: 'pointer', fontWeight: 'bold', borderRadius: '4px', marginTop: '10px' }}
            >
              Marcar como Concluído
            </button>
          </div>
        ))}
        {meusTrabalhos.length === 0 && <p>Nenhum serviço em andamento atribuído a você no momento.</p>}
      </div>
    </div>
  );
};
