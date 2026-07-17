import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';

// Styling foundations
import 'bootstrap/dist/css/bootstrap.min.css';
import './assets/styles/index.css';

// PWA Service Worker registrar
import { registerSW } from './registerSW';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);

// Register service worker for installable caching PWA features
registerSW();
