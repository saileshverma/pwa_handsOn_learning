import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';

// 📦 Importing the SW helper file that connects React app to service worker
import * as serviceWorkerRegistration from './serviceWorkerRegistration';

// 🔑 PWA SWITCH - THIS ONE LINE TURNS YOUR APP INTO A PWA
// register()   → SW is ON  → app works offline + shows install button
// unregister() → SW is OFF → normal web app, no offline support
serviceWorkerRegistration.register();

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

reportWebVitals();