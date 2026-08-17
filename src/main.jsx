import React from 'react';
import ReactDOM from 'react-dom/client';
import AppRouter from './components/routes/router';
import { initTheme } from './utils/theme';
import './index.css';

// Initialize dark/light mode theme on launch
initTheme();

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AppRouter />
  </React.StrictMode>
);