import React, { Suspense } from 'react';

// Importação dos micros via Module Federation
const RemoteMenu = React.lazy(() => import('cardapio/Menu'));
const RemotePedido = React.lazy(() => import('pedido/OrderList'));

export default function App() {
  return (
    <div style={{ padding: '40px', fontFamily: 'Arial, sans-serif', backgroundColor: '#f4f4f4', minHeight: '100vh' }}>
      <h1 style={{ textAlign: 'center', color: '#333' }}>🍔 FoodApp Delivery</h1>
      <hr style={{ margin: '30px 0' }} />
      
      <div style={{ display: 'flex', gap: '40px', justifyContent: 'center', flexWrap: 'wrap' }}>
        <Suspense fallback={<div style={{ padding: '20px', border: '1px solid #ccc' }}>Carregando Cardápio...</div>}>
          <RemoteMenu />
        </Suspense>

        <Suspense fallback={<div style={{ padding: '20px', border: '1px solid #ccc' }}>Carregando Pedido...</div>}>
          <RemotePedido />
        </Suspense>
      </div>
    </div>
  );
}