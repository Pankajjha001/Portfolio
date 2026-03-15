import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

// Apply saved theme (dark/light) before React mounts to avoid flicker
try {
  const saved = typeof window !== 'undefined' ? localStorage.getItem('theme') : null;
  if (saved) {
    const root = document.documentElement;
    const other = saved === 'dark' ? 'light' : 'dark';
    root.classList.remove(other);
    root.classList.add(saved);
  }
} catch (e) {
  // ignore
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
