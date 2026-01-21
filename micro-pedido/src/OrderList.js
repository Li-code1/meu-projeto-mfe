import React, { useState, useEffect } from 'react';
import './OrderList.css';

export default function OrderList() {
  const [itens, setItens] = useState([]);

  useEffect(() => {
    const escutar = (e) => {
      setItens(prev => [...prev, { ...e.detail, instanceId: Math.random() }]);
    };
    globalThis.addEventListener('ADICIONAR_ITEM', escutar);
    return () => globalThis.removeEventListener('ADICIONAR_ITEM', escutar);
  }, []);

  const removerItem = (id) => {
    setItens(prev => prev.filter(item => item.instanceId !== id));
  };

  return (
    <div className="pedido-container">
      <h2 className="title-pedido">🛒 Seu Pedido</h2>
      {itens.length === 0 ? (
        <p className="carrinho-vazio">O carrinho está vazio.</p>
      ) : (
        <ul className="lista-pedido">
          {itens.map((item) => (
            <li key={item.instanceId} className="item-pedido">
              <div className="item-texto">
                <span className="item-nome">{item.nome}</span>
                <small className="item-desc">{item.desc}</small>
              </div>
              <button className="btn-excluir" onClick={() => removerItem(item.instanceId)}>
                X
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}