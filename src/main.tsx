import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import '@fortawesome/fontawesome-free/css/all.min.css';

import GameItself from './components/game-itself'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <GameItself />
  </StrictMode>,
)
