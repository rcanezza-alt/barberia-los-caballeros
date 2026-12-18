import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import config from './config';
import './styles/base.css';
import './styles/landing.css';
import './styles/booking.css';
import './styles/admin.css';

// Aplica el tema de config.js como variables CSS y carga las fuentes configuradas.
const root = document.documentElement;
const { colors, fonts } = config.theme;
Object.entries(colors).forEach(([k, v]) => root.style.setProperty(`--${k.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)}`, v));
root.style.setProperty('--font-display', fonts.display);
root.style.setProperty('--font-body', fonts.body);
const link = document.createElement('link');
link.rel = 'stylesheet';
link.href = fonts.googleUrl;
document.head.appendChild(link);
document.title = `${config.brand.name} – ${config.brand.subtitle}`;

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>,
);
