import './bootstrap';
import React from 'react';
import { createRoot } from 'react-dom/client';
import OrderDetailRoot from './clientside/orderdetail/OrderDetailRoot';

const rootElement = document.getElementById('app');

if (rootElement) {
    createRoot(rootElement).render(<OrderDetailRoot />);
}
