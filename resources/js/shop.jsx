import './bootstrap';
import React from 'react';
import { createRoot } from 'react-dom/client';
import ShopRoot from './clientside/shop/ShopRoot';

const rootElement = document.getElementById('app');

if (rootElement) {
    createRoot(rootElement).render(<ShopRoot />);
}
