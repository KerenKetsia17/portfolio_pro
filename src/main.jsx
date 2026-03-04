// On importe StrictMode : en développement, il détecte les erreurs courantes
import { StrictMode } from 'react'

// On importe createRoot : c'est la nouvelle API React 18 pour monter l'appli
import { createRoot } from 'react-dom/client'

// On importe les styles globaux (Tailwind CSS)
import './index.css'

// On importe le composant racine de notre application
import App from './App.jsx'

// createRoot prend l'élément HTML avec id="root" (dans index.html)
// et y attache l'application React
createRoot(document.getElementById('root')).render(
  // StrictMode n'affecte pas le rendu final, il ne s'active qu'en dev
  <StrictMode>
    <App />
  </StrictMode>,
)
