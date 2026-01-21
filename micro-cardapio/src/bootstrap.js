import React from 'react';
import { createRoot } from 'react-dom/client';
import Menu from './Menu';

const container = document.getElementById('root');
const root = createRoot(container);
root.render(<Menu />);