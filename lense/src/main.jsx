import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import OverviewFlow from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <OverviewFlow />
  </StrictMode>,
)
