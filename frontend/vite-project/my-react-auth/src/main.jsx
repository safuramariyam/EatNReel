import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import App from './App.jsx'

// Add this at the top of your main.jsx file
const initializeTheme = () => {
  const savedTheme = localStorage.getItem('theme') || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);
};

initializeTheme();
// ...existing code...

createRoot(document.getElementById('root')).render(
    <App />
 
)
