import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.tsx'

// BASE_URL is injected by Vite from `base` in vite.config.ts.
// Setting it as router basename means the same code works at `/spiewnik/`
// (GitHub Pages) and at `/` (local override via VITE_BASE=/).
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
