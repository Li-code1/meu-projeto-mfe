import React from 'react';
import { createRoot } from 'react-dom/client';
import OrderList from './OrderList';

const container = document.getElementById('root');
const root = createRoot(container);
root.render(<OrderList />);