import React from 'react';
import './Menu.css';

const PRATOS = [
  { id: 1, nome: 'Pizza Margherita', desc: 'Molho de tomate artesanal, muçarela e manjericão fresco.' },
  { id: 2, nome: 'Hambúrguer Blend', desc: 'Carne bovina 180g, queijo cheddar e pão brioche selado.' },
  { id: 3, nome: 'Salada Caesar', desc: 'Alface americana, croutons, queijo parmesão e molho especial.' }
];

export default function Menu() {
  const adicionar = (prato) => {
    const evento = new CustomEvent('ADICIONAR_ITEM', { detail: prato });
    globalThis.dispatchEvent(evento);
  };

  return (
    <div className="cardapio-container">
      <h2 className="title">🍴 Cardápio Digital</h2>
      {PRATOS.map(prato => (
        <div key={prato.id} className="prato-item">
          <div className="prato-info">
            <strong>{prato.nome}</strong>
            <p className="prato-desc">{prato.desc}</p>
          </div>
          <button onClick={() => adicionar(prato)}>Adicionar ao pedido</button>
        </div>
      ))}
    </div>
  );
}